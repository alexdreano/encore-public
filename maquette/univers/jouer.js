// Le son et le rythme dans les cours et les exercices, et l'écriture des notes. Le moteur est celui du niveau 9 (niveau-9/son.js) :
// des cordes calculées, rien d'enregistré. Aucun micro : l'application joue, elle n'écoute pas.
const EN_LETTRES = (() => {
  const L = { Do: 'C', 'Ré': 'D', Mi: 'E', Fa: 'F', Sol: 'G', La: 'A', Si: 'B' };
  // « La » et « Si » sont aussi des mots : en début de phrase, ce sont des notes seulement s'ils sont suivis de m, 7, ♯, ♭, « et » + note ou d'une virgule.
  const N = /(?<![\p{L}])(Do|Ré|Mi|Fa|Sol|La|Si)([♯♭])?(?: ?(m)(?![\p{L}]))?(?![\p{Ll}])/gu;
  const texte = (s) => (s.trim() === 'Do Ré Mi' ? s : s.replace(N, (tout, n, alt = '', m = '', pos) => {
    const avant = s.slice(0, pos), apres = s.slice(pos + tout.length);
    if ((n === 'La' || n === 'Si') && !alt && !m && !/^\d/.test(apres) && s !== n && !/[\p{L}\d,)→–♯♭] $|[(→–]$/u.test(avant) && !/^ (mineur(?!e)|majeur(?!e)|·|\d+ Hz)/.test(apres) && !/^(, | et | · )(Do|Ré|Mi|Fa|Sol|La|Si)(?!\p{L})/u.test(apres)) return tout;
    return L[n] + alt + m;
  }));
  return (h) => (PREF.notes === 'do' ? h : h.replace(/>([^<]+)</g, (_, s) => `>${texte(s)}<`).replace(/aria-label="([^"]+)"/g, (_, s) => `aria-label="${texte(s)}"`));
})();
// Pour qui gratte de la main gauche : les dessins sont retournés (style.css), et les mots qui les décrivent aussi.
const EN_GAUCHER = (h) => (PREF.main === 'droite' ? h : h.replace(/main (gauche|droite)/g, (_, c) => `main ${c === 'gauche' ? 'droite' : 'gauche'}`).replace(/grave à gauche, aigu à droite/g, 'aigu à gauche, grave à droite').replace(/(la plus grosse <b>|corde grave )à gauche/g, '$1à droite').replace(/Tout à droite du diagramme/g, 'Tout à gauche du diagramme'));
const JOUER = (() => {
  const ico = { on: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>', off: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="3" width="10" height="10" rx="2" fill="currentColor"/></svg>' };
  const $$ = (s) => [...document.querySelectorAll('#scene ' + s)], cases = (el) => JSON.parse(el.dataset.cases);
  const bouton = (quoi, mot) => `<button class="ecoute" data-son="${quoi}">${ico.on}<span>${mot}</span></button>`;
  // Un dessin d'accord donne tout seul son bouton : seul, on entend ses cordes une à une puis ensemble ; à deux, l'un après l'autre.
  const pour = (v) => (v && v.includes('data-cases') ? bouton('ecouter', 'Écouter') : '');
  const rythme = (r) => `<div class="ry" data-bpm="${r.bpm}" data-tours="${r.tours}"><div class="tps" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="tempo"><button data-son="moins" aria-label="Moins vite">−</button><span><b>${r.bpm}</b> par minute</span><button data-son="plus" aria-label="Plus vite">+</button></div>${bouton('rythme', 'Lancer')}</div>`;
  let actif = null;
  const repos = () => { $$('.joue').forEach((x) => x.classList.remove('joue')); $$('.tps i').forEach((x) => { x.className = ''; }); if (actif) { actif.innerHTML = `${ico.on}<span>${actif.dataset.mot}</span>`; actif = null; } };
  // Toucher un dessin d'accord : la corde la plus proche du doigt sonne, et sa note s'écrit dessous. Les cordes touchées se mélangent, comme sur la guitare.
  const NOMS = ['Do', 'Do♯', 'Ré', 'Ré♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
  let main = null;
  const lacher = () => { if (!main) return; const g = main.g; main = null; g.gain.setTargetAtTime(0, g.context.currentTime, 0.02); setTimeout(() => g.disconnect(), 300); };
  const toucher = (svg, x) => {
    if (actif) arreter();
    const loin = (c) => { const r = c.getBoundingClientRect(); return Math.abs((r.left + r.right) / 2 - x); };
    const c = [...svg.querySelectorAll('[data-corde]')].reduce((a, b) => (loin(b) < loin(a) ? b : a)), i = +c.dataset.corde, f = JSON.parse(svg.dataset.touche)[i], mot = svg.querySelector('.son');
    if (!main) { SON.reveiller(); main = SON.bus(); }
    const t = main.g.context.currentTime + 0.01;
    SON.pincer(main, t, i, SON.VIDE[i] + (f || 0), 1.2);
    if (f === null) main.voix[i].g.gain.setTargetAtTime(0, t + 0.012, 0.018); // corde à ne pas jouer : un son étouffé
    $$('.son').forEach((m) => { m.textContent = ''; }); mot.setAttribute('x', 20 + i * 22); mot.textContent = f === null ? '×' : EN_LETTRES(`>${NOMS[(SON.VIDE[i] + f) % 12]}<`).slice(1, -1);
    $$('[data-corde].joue').forEach((o) => o.classList.remove('joue')); if (f !== null) { c.classList.add('joue'); clearTimeout(toucher.fin); toucher.fin = setTimeout(() => c.classList.remove('joue'), 900); }
  };
  const arreter = () => { if (SON.enCours()) SON.stop(); lacher(); repos(); };
  const demarrer = (b) => { arreter(); actif = b; b.dataset.mot = b.innerText.trim(); b.innerHTML = `${ico.off}<span>Arrêter</span>`; };
  const montrer = (els, k) => els.forEach((x, i) => x.classList.toggle('joue', i === k));
  const FAIRE = {
    ecouter: (b) => {
      const zone = b.closest('.u-corps').querySelector('.vis'), acc = [...zone.querySelectorAll('[data-cases]')]; demarrer(b); const ev = [], quand = []; let t = 0;
      if (acc.length === 1) { const cordes = [...acc[0].querySelectorAll('[data-corde]')], c = cases(acc[0]); c.forEach((f, i) => { if (f === null) return; const x = t; ev.push([x, (q, u) => SON.pincer(q, u, i, SON.VIDE[i] + f, 1.2)]); quand.push([x, () => montrer(cordes, i)]); t += 0.7; }); const x = t + 0.3; ev.push([x, (q, u) => SON.gratter(q, u, c, { ecart: 0.03 })]); quand.push([x, () => cordes.forEach((e, i) => e.classList.toggle('joue', c[i] !== null))]); t = x; }
      else { for (let k = 0; k < acc.length * 2; k++) { const e = k % acc.length, c = cases(acc[e]), x = k * 1.8; ev.push([x, (q, u) => SON.gratter(q, u, c, { ecart: 0.03 })]); quand.push([x, () => montrer(acc, e)]); t = x; } }
      let i = 0; SON.jouer({ ev, total: t, levee: 0, queue: 2.2 }, { bpm: 60, suivre: (p) => { while (i < quand.length && quand[i][0] <= p) quand[i++][1](); }, finir: repos });
    },
    // Quatre temps pour rien, puis quatre coups par accord. Le dessin allumé est l'accord à jouer.
    rythme: (b) => {
      const z = b.closest('.ry'), acc = $$('.vis [data-cases]'), pts = [...z.querySelectorAll('.tps i')], mes = acc.length * +z.dataset.tours, ev = []; demarrer(b);
      for (let k = -4; k < mes * 4; k++) { ev.push([k, (q, u) => SON.baguette(q, u, k % 4 === 0)]); if (k >= 0) { const c = cases(acc[Math.floor(k / 4) % acc.length]); ev.push([k, (q, u) => SON.gratter(q, u, c, { vol: k % 4 ? 0.7 : 1 })]); } }
      SON.jouer({ ev, total: mes * 4, levee: 4, queue: 0.2 }, { bpm: +z.dataset.bpm, suivre: (p) => { const k = Math.floor(p); if (k < -4 || k >= mes * 4) return; pts.forEach((x, i) => { x.className = i === ((k % 4) + 4) % 4 ? (k < 0 ? 'av' : 'on') : ''; }); montrer(acc, k < 0 ? 0 : Math.floor(k / 4) % acc.length); }, finir: repos });
    },
    tempo: (b, d) => { const z = b.closest('.ry'), v = Math.max(40, Math.min(120, +z.dataset.bpm + d)), va = SON.enCours(); z.dataset.bpm = v; z.querySelector('.tempo b').textContent = v; if (va) FAIRE.rythme(z.querySelector('.ecoute')); },
    moins: (b) => FAIRE.tempo(b, -5), plus: (b) => FAIRE.tempo(b, 5),
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-son]'); if (b) { if (b === actif) arreter(); else FAIRE[b.dataset.son](b); return; } const d = e.target.closest('#scene svg[data-touche]'); if (d) toucher(d, e.clientX); }, true);
  // L'accord de Mi mineur, pour entendre la guitare qu'on choisit.
  const essai = (son) => { SON.timbre(son); SON.accords([[[0, 2, 2, 0, 0, 0], 0]], { ecart: 0.04 }); };
  const css = (v) => `.v-${v} svg[data-touche]{cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.v-${v} .ecoute{display:flex;align-items:center;justify-content:center;gap:9px;min-height:48px;margin:12px auto 0;padding:0 24px;border-radius:999px;background:var(--fond2);font-weight:800}
.v-${v} [data-corde]{transition:stroke .15s}
.v-${v} [data-corde].joue{stroke:var(--accent);opacity:1}
.v-${v} .vis svg.joue{outline:4px solid var(--or);outline-offset:2px;border-radius:14px}
.v-${v} .ry{margin-top:14px}
.v-${v} .tps{display:flex;justify-content:center;gap:14px}
.v-${v} .tps i{width:20px;height:20px;border-radius:50%;background:var(--ligne)}
.v-${v} .tps .av{background:var(--doux)}
.v-${v} .tps .on{background:var(--accent);transform:scale(1.3)}
.v-${v} .tempo{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:12px;font-size:15px;color:var(--doux)}
.v-${v} .tempo b{font:800 24px var(--titre);color:var(--encre);font-variant-numeric:tabular-nums}
.v-${v} .tempo button{width:46px;height:46px;border-radius:50%;border:2px solid var(--ligne);background:var(--carte);text-align:center;font-size:22px;font-weight:800}
`;
  return { pour, rythme, arreter, essai, css };
})();
