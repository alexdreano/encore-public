// Le groupe : guitare (cordes pincées calculées), basse, batterie, trompette. Rien d'enregistré, rien d'externe.
const SON = (() => {
  let ctx = null, sortie = null, cache = new Map();
  const VIDE = [40, 45, 50, 55, 59, 64]; // cordes 6 à 1
  // Trois guitares : tenue de la note, douceur de l'attaque, endroit où l'on pince, puis le corps de l'instrument.
  const TIMBRES = { folk: [1, 2, 0.17, [['highpass', 75], ['peaking', 115, 3], ['peaking', 230, 3], ['peaking', 2600, 2], ['lowpass', 6500]]], classique: [0.7, 7, 0.3, [['highpass', 75], ['peaking', 110, 5], ['peaking', 240, 4], ['lowpass', 3000]]], electrique: [1.5, 1, 0.12, [['highpass', 90], ['peaking', 700, 4], ['peaking', 2200, 3], ['lowpass', 4600]]] };
  let timbre = 'folk';
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);

  const bruit = (duree) => {
    const cle = `bruit${duree}`;
    if (!cache.has(cle)) {
      const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duree), ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      cache.set(cle, b);
    }
    return cache.get(cle);
  };
  function brancher(c) {
    ctx = c; cache = new Map();
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    sortie = ctx.createGain(); sortie.gain.value = 0.8;
    // Une petite pièce, pour que rien ne sonne « dans le vide ».
    const piece = ctx.createConvolver(), n = Math.ceil(ctx.sampleRate * 0.9), ir = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let v = 0; v < 2; v++) { const d = ir.getChannelData(v); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 4; }
    piece.buffer = ir;
    const envoi = ctx.createGain(); envoi.gain.value = 0.05;
    sortie.connect(comp); sortie.connect(envoi).connect(piece).connect(comp); comp.connect(ctx.destination);
  }
  const reveiller = () => {
    if (!ctx) brancher(new (window.AudioContext || window.webkitAudioContext)());
    if (ctx.state !== 'running' && ctx.resume) ctx.resume();
  };

  // Corde pincée (Karplus-Strong), accordée au centième par un retard fractionnaire.
  const corde = (midi) => {
    const cle = timbre + midi, [tenue, doux, ou] = TIMBRES[timbre];
    if (cache.has(cle)) return cache.get(cle);
    const sr = ctx.sampleRate, f = hz(midi), total = sr / f - 0.5, N = Math.floor(total - 0.1), d = total - N, C = (1 - d) / (1 + d);
    const T = (4.4 - (midi - 40) * 0.06) * tenue, perte = 10 ** (-3 / (f * T)), long = Math.ceil(sr * 3.4);
    const brut = Array.from({ length: N }, () => Math.random() * 2 - 1);
    for (let p = 0; p < doux; p++) for (let i = 0; i < N; i++) brut[i] = 0.5 * (brut[i] + brut[(i + N - 1) % N]);
    const pince = Math.max(1, Math.round(N * ou)), anneau = brut.map((x, i) => x - 0.8 * brut[(i + N - pince) % N]);
    const moyenne = anneau.reduce((a, b) => a + b, 0) / N;
    const b = ctx.createBuffer(1, long, sr), o = b.getChannelData(0);
    let av = 0, ax = 0, ay = 0, max = 0;
    for (let i = 0; i < N; i++) anneau[i] -= moyenne;
    for (let i = 0, k = 0; i < long; i++, k = (k + 1) % N) {
      const x = anneau[k], m = 0.5 * (x + av); av = x;
      const y = C * m + ax - C * ay; ax = m; ay = y;
      anneau[k] = y * perte; o[i] = x; max = Math.max(max, Math.abs(x));
    }
    const fin = sr * 0.3;
    for (let i = 0; i < long; i++) o[i] *= (0.9 / max) * Math.min(1, (long - i) / fin);
    cache.set(cle, b);
    return b;
  };

  // Un bus par lecture : l'arrêter coupe tout ce qui était prévu.
  const bus = () => {
    const g = ctx.createGain(), gtr = ctx.createGain(); gtr.gain.value = 0.34;
    const f = (type, freq, gain = 0, q = 0.8) => { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = freq; n.gain.value = gain; n.Q.value = q; return n; };
    TIMBRES[timbre][3].map((x) => f(...x)).reduce((a, n) => a.connect(n), gtr).connect(g);
    g.connect(sortie);
    return { g, gtr, voix: Array(6).fill(null) };
  };
  const taire = (b) => { if (!b) return; b.g.gain.setTargetAtTime(0, ctx.currentTime, 0.02); setTimeout(() => b.g.disconnect(), 300); };

  const pincer = (b, t, c, midi, vol) => {
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = corde(midi); g.gain.value = vol;
    s.connect(g).connect(b.gtr); s.start(t);
    couper(b, c, t); b.voix[c] = { s, g };
  };
  const couper = (b, c, t) => { const v = b.voix[c]; if (v) { v.g.gain.setTargetAtTime(0, t, 0.012); v.s.stop(t + 0.15); b.voix[c] = null; } };
  // Gratter : du grave à l'aigu vers le bas, de l'aigu au grave vers le haut (cordes aiguës surtout).
  const gratter = (b, t, cases, { haut = false, vol = 1, etouffe = false, ecart = 0.011 } = {}) => {
    const cordes = cases.map((f, c) => [f, c]).filter(([f, c]) => f !== null && (!haut || c >= 2));
    cases.forEach((f, c) => { if (f === null) couper(b, c, t); });
    (haut ? cordes.reverse() : cordes).forEach(([f, c], i) => {
      pincer(b, t + i * ecart, c, VIDE[c] + f, vol * (0.92 + Math.random() * 0.08) * (etouffe ? 0.8 : 1));
      if (etouffe) b.voix[c].g.gain.setTargetAtTime(0, t + i * ecart + 0.012, 0.018);
    });
  };
  const env = (b, t, vol, duree, attaque = 0.002) => { const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attaque); g.gain.exponentialRampToValueAtTime(0.0001, t + duree); g.connect(b.g); return g; };
  const souffle = (b, t, type, freq, vol, duree, q = 1) => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); s.buffer = bruit(1); f.type = type; f.frequency.value = freq; f.Q.value = q; s.connect(f).connect(env(b, t, vol, duree)); s.start(t, Math.random() * 0.4, duree + 0.05); };
  const ton = (b, t, type, f0, f1, vol, duree) => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + duree * 0.6); o.connect(env(b, t, vol, duree)); o.start(t); o.stop(t + duree + 0.02); };
  const grosse = (b, t, v = 0.7) => ton(b, t, 'sine', 130, 48, v, 0.24);
  const caisse = (b, t, v = 0.2) => { souffle(b, t, 'bandpass', 2200, v, 0.13, 0.7); ton(b, t, 'triangle', 210, 160, v * 0.5, 0.08); };
  const charley = (b, t, v = 0.07) => souffle(b, t, 'highpass', 7500, v, 0.05);
  const cymbale = (b, t, v = 0.12) => souffle(b, t, 'highpass', 5000, v, 0.9);
  const baguette = (b, t, fort = false) => ton(b, t, 'triangle', fort ? 1900 : 1400, fort ? 1700 : 1250, fort ? 0.4 : 0.26, 0.06);
  const basse = (b, t, midi, duree, v = 0.34) => {
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = env(b, t, v, duree, 0.008);
    o.type = 'triangle'; o.frequency.value = hz(midi); f.type = 'lowpass'; f.frequency.value = 700; o.connect(f).connect(g); o.start(t); o.stop(t + duree + 0.02);
  };
  const trompette = (b, t, midi, duree, v = 0.13) => {
    const f = ctx.createBiquadFilter(), g = ctx.createGain(), vib = ctx.createOscillator(), prof = ctx.createGain(), fin = t + duree * 0.94;
    f.type = 'lowpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(3000, t + 0.06); f.frequency.setTargetAtTime(2000, t + 0.08, 0.2);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.035); g.gain.setTargetAtTime(v * 0.75, t + 0.05, 0.15); g.gain.setTargetAtTime(0, fin - 0.04, 0.03);
    vib.frequency.value = 5.2; prof.gain.setValueAtTime(0, t); prof.gain.linearRampToValueAtTime(duree > 0.9 ? 9 : 0, t + Math.min(0.7, duree)); vib.connect(prof);
    [-4, 4].forEach((cents) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(midi); o.detune.value = cents; prof.connect(o.detune); o.connect(f); o.start(t); o.stop(fin + 0.2); });
    f.connect(g).connect(b.g); vib.start(t); vib.stop(fin + 0.2);
  };
  const bravo = (b, t) => { for (let i = 0; i < 260; i++) { const x = Math.random() * 3.4, v = Math.min(1, x * 2) * Math.min(1, (3.4 - x) / 1.6); souffle(b, t + x, 'bandpass', 900 + Math.random() * 1500, 0.6 * v + 0.001, 0.03, 0.8); } };

  // Sans la guitare de l'app, le groupe joue plus fort pour rester audible.
  const RACINE = { La: 45, 'Ré': 38, Mi: 40 };
  /* Partition : une liste d'événements [temps, action]. Le temps 0 est le premier temps de la première case. */
  const partition = ({ grille, tours = 1, style = 'quatre', guide = true, orchestre = 'sobre', melodie = null, levee = 4, oups = [], fin = true, coupe = null }) => {
    const k = guide ? 1 : 1.7, ev = [], mes = grille.length * tours, total = coupe ? coupe * 4 : mes * 4, a = (t, f) => { if (t < total || (fin && t === total)) ev.push([t, f]); };
    for (let t = -levee; t < 0; t++) a(t, (b, x) => baguette(b, x, (t + levee) % 4 === 0));
    for (let m = 0; m < mes; m++) {
      const nom = grille[m % grille.length], c = ACCORDS[nom].cases, r = RACINE[nom], o = m * 4;
      if (guide) {
        const v = { un: [[0, 0]], quatre: [[0, 0], [1, 0], [2, 0], [3, 0]], bashaut: [[0, 0], [1, 0], [1.5, 1], [2, 0], [3, 0], [3.5, 1]] }[style];
        v.forEach(([t, haut]) => { const perdu = oups.includes(m) && t >= 1; a(o + t, (b, x) => gratter(b, x, c, { haut: !!haut, vol: t === 0 ? 1 : haut ? 0.6 : 0.78, etouffe: perdu })); });
      }
      if (orchestre === 'clic') for (let t = 0; t < 4; t++) a(o + t, (b, x) => baguette(b, x, t === 0));
      if (orchestre === 'sobre' || orchestre === 'fanfare') {
        a(o, (b, x) => { basse(b, x, r, 0.9, 0.34 * k); grosse(b, x, 0.5 * k); }); a(o + 2, (b, x) => { basse(b, x, r + (nom === 'La' ? -5 : 7), 0.8, 0.28 * k); grosse(b, x, 0.35 * k); });
        for (let t = 0; t < 4; t++) a(o + t, (b, x) => charley(b, x, (t % 2 ? 0.09 : 0.05) * k));
        [1, 3].forEach((t) => a(o + t, (b, x) => caisse(b, x, (orchestre === 'fanfare' ? 0.2 : 0.1) * k)));
      }
      if (orchestre === 'fanfare') {
        [1.5, 3.5].forEach((t) => a(o + t, (b, x) => caisse(b, x, 0.07)));
        if (m % 8 === 0) a(o, (b, x) => cymbale(b, x));
      }
    }
    if (melodie) {
      for (let tour = 0; tour < tours; tour++) melodie.forEach(([m, t, d, n]) => { const x0 = (tour * grille.length + m - 1) * 4 + t - 1; ev.push([x0, (b, x, spb) => trompette(b, x, n, d * spb)]); });
    }
    if (fin && !coupe) ev.push([total, (b, x) => { gratter(b, x, ACCORDS[grille[0]].cases, { vol: guide ? 1 : 0.55, ecart: 0.02 }); basse(b, x, RACINE[grille[0]], 1.8); if (orchestre === 'fanfare') { cymbale(b, x, 0.2); grosse(b, x); } }]);
    return { ev: ev.sort((x, y) => x[0] - y[0]), total, levee };
  };

  let courant = null;
  const stop = () => { if (!courant) return; clearInterval(courant.horloge); taire(courant.b); courant = null; };
  // Joue une partition ; suivre(position en temps) à chaque pas, finir() à la fin.
  const jouer = (p, { bpm = 80, suivre = () => {}, finir = () => {} } = {}) => {
    reveiller(); stop();
    const spb = 60 / bpm, b = bus(), t0 = ctx.currentTime + 0.12 + p.levee * spb, moi = { b };
    let i = 0;
    const pas = () => {
      while (i < p.ev.length && t0 + p.ev[i][0] * spb < ctx.currentTime + 1.6) { const x = t0 + p.ev[i][0] * spb; if (x > ctx.currentTime - 0.05) p.ev[i][1](b, Math.max(x, ctx.currentTime), spb); i++; }
      const pos = (ctx.currentTime - (ctx.outputLatency || 0) - t0) / spb;
      suivre(pos);
      if (courant === moi && pos > p.total + (p.queue ?? 2)) { clearInterval(moi.horloge); courant = null; finir(); }
    };
    courant = moi; moi.horloge = setInterval(pas, 35); pas();
  };
  // Un ou plusieurs accords, espacés : [[cases, instant], …]
  const accords = (liste, { ecart = 0.03, suivre = null } = {}) => {
    const p = { ev: liste.map(([c, t]) => [t, (b, x) => gratter(b, x, c, { ecart })]), total: Math.max(...liste.map((l) => l[1])), levee: 0, queue: 2.6 };
    jouer(p, { bpm: 60, suivre: suivre || (() => {}) });
  };
  const notes = (liste) => jouer({ ev: liste.map(([c, m, t]) => [t, (b, x) => pincer(b, x, c, m, 1.3)]), total: Math.max(...liste.map((l) => l[2])), levee: 0, queue: 2.5 }, { bpm: 60 });
  const evenements = (ev, total, options) => jouer({ ev: ev.sort((x, y) => x[0] - y[0]), total, levee: options.levee || 0, queue: 1 }, options);
  return { brancher, reveiller, partition, jouer, stop, accords, notes, evenements, timbre: (t) => { timbre = TIMBRES[t] ? t : 'folk'; }, pincer, gratter, baguette, basse, bravo, bus, trompette, corde, hz, VIDE, enCours: () => !!courant };
})();
