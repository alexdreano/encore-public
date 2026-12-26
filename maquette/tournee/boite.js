// La boîte à outils : accordeur, métronome, poste de radio, les deux dictionnaires.
(() => {
  const r = (x, y, w, h, f, rx = 0, plus = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${plus}/>`;
  const c = (x, y, ra, f, plus = '') => `<circle cx="${x}" cy="${y}" r="${ra}" fill="${f}" ${plus}/>`;
  const p = (d, f = 'none', s = 'none', sw = 0, plus = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${plus}/>`;
  const t = (x, y, txt, taille, f, plus = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${taille}" fill="${f}" ${plus}>${txt}</text>`;
  // data-main : un manche ou un accord, retourné pour qui gratte de la main gauche (univers/style.css).
  const miroir = (...a) => svg(...a).replace('<svg ', '<svg data-main ');
  const svg = (w, h, contenu, label = '') => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${contenu}</svg>`;
  const grad = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, col]) => `<stop offset="${o}" stop-color="${col}"/>`).join('')}</linearGradient>`;
  const ic = (n, taille = 18) => UI.icone(n, taille);
  const son = (taille = 18) => `<svg width="${taille}" height="${taille}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>`;

  // Notes : accordage standard, de la corde 6 (grave) à la corde 1.
  const OUVERTES = [40, 45, 50, 55, 59, 64];
  const NOMS = ['Do', 'Do♯', 'Ré', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si'];
  const note = (corde, f) => NOMS[(OUVERTES[corde] + f) % 12];

  const base = (id) => `.v-${id}{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-${id} svg{display:block;flex:none}
.v-${id} .corps{padding:0 16px 16px}
.v-${id} .pied{flex:none;padding:10px 16px 16px}
.v-${id} h3{font-size:18px;font-weight:800}
`;

  /* ================= Accordeur ================= */
  const CORDES = [['Mi', '82,4'], ['La', '110,0'], ['Ré', '146,8'], ['Sol', '196,0'], ['Si', '246,9'], ['Mi', '329,6']];
  const MESURES = {
    attente: { cents: null, hz: '—', titre: 'Joue une corde à vide', aide: 'Une seule à la fois, sans appuyer sur le manche.', teinte: '#8b9690' },
    bas: { cents: -30, hz: '108,1 Hz', titre: 'Trop bas', aide: 'Tends la corde doucement, l’aiguille doit monter.', teinte: '#d9772b' },
    juste: { cents: 0, hz: '110,0 Hz', titre: 'C’est juste !', aide: 'Cette corde est prête. Passe à la suivante.', teinte: '#1f8a4c' },
    haut: { cents: 24, hz: '111,5 Hz', titre: 'Trop haut', aide: 'Détends la corde, puis remonte jusqu’à la note.', teinte: '#c93a2b' },
  };
  const boitier = (m) => {
    const a = m.cents || 0;
    const pt = (deg, ra) => `${(170 + Math.sin((deg * Math.PI) / 180) * ra).toFixed(1)} ${(172 - Math.cos((deg * Math.PI) / 180) * ra).toFixed(1)}`;
    const grads = Array.from({ length: 21 }, (_, i) => {
      const d = -50 + i * 5, long = i % 5 === 0 ? 15 : 8;
      return p(`M${pt(d, 134)}L${pt(d, 134 - long)}`, 'none', Math.abs(d) <= 5 ? '#1f8a4c' : '#41594c', i % 5 === 0 ? 3 : 1.6);
    }).join('');
    const juste = m.cents === 0, led = (x, on, col) => `${on ? c(x, 253, 15, col, 'opacity=".28"') : ''}${c(x, 253, 8, on ? col : '#55383a')}`;
    return svg(343, 278, `<defs>${grad('bo-boitier', [[0, '#4a4d55'], [0.45, '#2c2e35'], [1, '#1b1c21']])}${grad('bo-ecran', juste ? [[0, '#d8ffd8'], [1, '#8fe0a4']] : [[0, '#eefbee'], [1, '#c4e8cb']])}</defs>
      ${r(2, 2, 339, 274, 'url(#bo-boitier)', 26)}${r(6, 6, 331, 266, 'none', 22, 'stroke="#fff" stroke-opacity=".16" stroke-width="1.5"')}
      ${r(16, 18, 311, 214, '#0d0e11', 14)}${r(21, 23, 301, 204, 'url(#bo-ecran)', 10)}
      ${grads}
      ${t(46, 82, '−50', 12, '#41594c', 'font-weight="700"')}${t(170, 36, '0', 12, '#1f8a4c', 'font-weight="800"')}${t(296, 82, '+50', 12, '#41594c', 'font-weight="700"')}
      <g class="aig${m.cents === null ? ' veille' : ''}">${p(`M${pt(a, 70)}L${pt(a, 130)}`, 'none', m.teinte, 4.5)}${c(...pt(a, 70).split(' '), 5, m.teinte)}</g>
      ${t(170, 165, m.cents === null ? '· ·' : 'La', 68, '#12301f', 'font-weight="800"')}
      ${t(60, 160, '♭', 34, a < 0 ? '#d9772b' : '#8fae9a', 'font-weight="800"')}${t(282, 160, '♯', 34, a > 0 ? '#c93a2b' : '#8fae9a', 'font-weight="800"')}
      ${t(170, 191, m.hz, 15, '#12301f', 'font-weight="700"')}
      ${t(170, 214, m.cents === null ? 'en écoute' : `${m.cents > 0 ? '+' : ''}${m.cents} centièmes`, 13, '#41594c', 'font-weight="700"')}
      ${p('M27 30H120L52 220H27Z', '#fff', 'none', 0, 'opacity=".18"')}
      ${led(122, a < 0, '#ff9f3f')}${led(170, juste, '#4fe08a')}${led(218, a > 0, '#ff6450')}`, 'Écran de l’accordeur');
  };
  const cordes = (choisie) => `<div class="cordes">${CORDES.map(([n, hz], i) => `<button class="${i === choisie ? 'on' : ''}" aria-pressed="${i === choisie}" aria-label="Corde ${6 - i}, ${n}, ${hz} hertz"><i style="height:${7 - i}px"></i><b>${n}</b><small>${6 - i}</small></button>`).join('')}</div>`;
  ECRAN('accordeur', [{
    id: 'accordeur',
    nom: 'Le boîtier',
    idee: 'Le même accordeur que sur l’étagère, en grand : une note, une aiguille, trois voyants.',
    etats: [['attente', 'En attente'], ['bas', 'Trop bas'], ['juste', 'Juste'], ['haut', 'Trop haut'], ['micro', 'Micro refusé']],
    html: (D, etat) => {
      const tete = UI.tete('Accordeur', { retour: 'outils', sur: 'Accordage standard' });
      if (etat === 'micro') return `${tete}<div class="u-corps corps">
<div class="refus">${svg(150, 150, `${c(75, 75, 72, 'var(--fond2)')}${r(57, 30, 36, 58, '#4a4d55', 18)}${[46, 56, 66].map((y) => p(`M63 ${y}H87`, 'none', '#8b8f99', 3)).join('')}${p('M46 72a29 29 0 0 0 58 0M75 101v18M58 119h34', 'none', '#4a4d55', 6)}${p('M36 34L116 114', 'none', 'var(--fond2)', 14)}${p('M36 34L116 114', 'none', 'var(--accent)', 7)}`)}
<h3>Le micro est bloqué</h3><p>Sans lui, l’accordeur n’entend pas ta guitare. Le son reste sur ton appareil, rien n’est enregistré.</p></div>
<ol><li>Ouvre les réglages du site, près de l’adresse.</li><li>Choisis « Micro », puis « Autoriser ».</li><li>Reviens ici et réessaie.</li></ol>
<h3 class="or">En attendant, accorde à l’oreille</h3><p class="note">Touche une corde pour entendre sa note.</p>${cordes(1)}
</div><div class="pied"><button class="u-cta" data-go="accordeur:attente">Réessayer</button></div>`;
      const k = MESURES[etat] ? etat : 'attente', m = MESURES[k];
      return `${tete}<div class="u-corps corps">
<div class="seg" role="group" aria-label="Mode"><button class="${k === 'attente' ? 'on' : ''}">Automatique</button><button class="${k === 'attente' ? '' : 'on'}">Corde par corde</button></div>
${boitier(m)}
<div class="verdict ${k}"><h3>${m.titre}</h3><p>${m.aide}</p></div>
${cordes(k === 'attente' ? -1 : 1)}
<div class="pied-acc"><button class="sec">${son()}Entendre la note</button><span>La 440 Hz</span></div>
</div>`;
    },
    css: `${base('accordeur')}
.v-accordeur .seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;margin-bottom:14px;background:var(--fond2);border-radius:999px}
.v-accordeur .seg button{min-height:44px;border-radius:999px;text-align:center;font-weight:800;font-size:14px;color:var(--doux)}
.v-accordeur .seg button.on{background:var(--carte);color:var(--encre);box-shadow:0 2px 6px #0002}
.v-accordeur .veille{opacity:.55;animation:bo-veille 2.4s ease-in-out infinite;transform-origin:170px 172px}
@keyframes bo-veille{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
.v-accordeur .verdict{text-align:center;padding:14px 0 12px;min-height:96px}
.v-accordeur .verdict h3{font-size:26px}
.v-accordeur .verdict p{font-size:14px;color:var(--doux);font-weight:600}
.v-accordeur .verdict.juste h3{color:var(--accent2)}
.v-accordeur .verdict.haut h3,.v-accordeur .verdict.bas h3{color:var(--accent)}
.v-accordeur .cordes{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.v-accordeur .cordes button{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;min-height:72px;padding:8px 0;background:var(--carte);border:2px solid var(--ligne);border-radius:var(--rayon)}
.v-accordeur .cordes i{display:block;width:70%;border-radius:4px;background:var(--or);margin-bottom:auto}
.v-accordeur .cordes b{font-size:16px}
.v-accordeur .cordes small{font-size:12px;color:var(--doux)}
.v-accordeur .cordes button.on{border-color:var(--accent);background:var(--accent);color:var(--sur-accent)}
.v-accordeur .cordes button.on small{color:var(--sur-accent)}
.v-accordeur .cordes button.on i{background:var(--sur-accent)}
.v-accordeur .pied-acc{display:flex;align-items:center;justify-content:space-between;margin-top:12px;font-size:12px;font-weight:700;color:var(--doux)}
.v-accordeur .sec{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:2px solid var(--ligne);border-radius:999px;background:var(--carte);color:var(--encre);font-size:14px;font-weight:800}
.v-accordeur .refus{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px}
.v-accordeur .refus p{font-size:14px;font-weight:600;color:var(--doux)}
.v-accordeur ol{margin:14px 0 0;padding:12px 16px 12px 34px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon);font-size:14px;font-weight:600}
.v-accordeur li{padding:3px 0}
.v-accordeur h3.or{margin-top:18px}
.v-accordeur .note{font-size:13px;color:var(--doux);margin-bottom:8px}
`,
  }]);

  /* ================= Métronome ================= */
  const metro = (marche) => svg(200, 232, `<defs>${grad('bo-metro', [[0, '#6a371c'], [0.5, '#a5643a'], [1, '#5c2f18']], 1, 0)}</defs>
    ${p('M73 6H127L180 218H20Z', 'url(#bo-metro)', '#43200f', 3)}
    ${p('M79 24H121L148 176H52Z', '#f4e7c8', '#43200f', 2)}
    ${Array.from({ length: 11 }, (_, i) => p(`M${92 - i} ${38 + i * 12}H${108 + i}`, 'none', '#7a6242', 1.8)).join('')}
    <g class="${marche ? 'balancier' : 'repos'}">${p('M100 170V28', 'none', '#3c3f46', 5)}${p('M86 66H114L108 90H92Z', '#c9ced8', '#3c3f46', 2)}${c(100, 28, 5, '#3c3f46')}</g>
    ${c(100, 170, 10, '#c9a24a', 'stroke="#43200f" stroke-width="2"')}
    ${r(28, 180, 144, 34, '#7b4223', 4)}${r(70, 189, 60, 16, '#d9b866', 3)}
    ${r(24, 217, 26, 14, '#43200f', 4)}${r(150, 217, 26, 14, '#43200f', 4)}`, marche ? 'Métronome en marche' : 'Métronome à l’arrêt');
  const figure = (n) => {
    const xs = n === 1 ? [20] : n === 2 ? [11, 29] : n === 3 ? [7, 20, 33] : [5, 15, 25, 35];
    return `<svg width="44" height="30" viewBox="0 0 44 30" fill="currentColor" aria-hidden="true">${xs.map((x) => `<ellipse cx="${x}" cy="24" rx="4.2" ry="3.2"/><path d="M${x + 3.2} 23V6h1.6v17z"/>`).join('')}${n > 1 ? `<path d="M${xs[0] + 3.2} 5H${xs[xs.length - 1] + 4.8}V8.5H${xs[0] + 3.2}z"/>` : ''}${n === 4 ? `<path d="M${xs[0] + 3.2} 11H${xs[3] + 4.8}V13.5H${xs[0] + 3.2}z"/>` : ''}${n === 3 ? '<text x="22" y="4" font-size="12" text-anchor="middle">3</text>' : ''}</svg>`;
  };
  ECRAN('metronome', [{
    id: 'metronome',
    nom: 'Le métronome en bois',
    idee: 'Le balancier bat la mesure ; le tempo se lit de loin, guitare en main.',
    etats: [['arret', 'À l’arrêt'], ['marche', 'En marche']],
    html: (D, etat) => {
      const marche = etat === 'marche';
      return `${UI.tete('Métronome', { retour: 'outils', sur: 'Bats la mesure' })}<div class="u-corps corps">
<div class="scene">${metro(marche)}</div>
<div class="tempo"><button class="pm" aria-label="Ralentir">${ic('moins', 26)}</button><div><b>92</b><span>Andante · BPM</span></div><button class="pm" aria-label="Accélérer">${ic('plus', 26)}</button></div>
<div class="temps" role="group" aria-label="Temps et accents">${[1, 2, 3, 4].map((n) => `<button class="${n === 1 ? 'fort' : ''}" style="animation-delay:${((n - 1) * 0.652 - 2.608).toFixed(3)}s" aria-pressed="${n === 1}" aria-label="Temps ${n}${n === 1 ? ', accentué' : ''}"><i></i>${n}</button>`).join('')}</div>
<p class="aide">Touche un temps pour l’accentuer.</p>
<div class="duo"><button class="carte"><small>Mesure</small><b>4/4</b></button><button class="carte tap"><small>Trouve le tempo</small><b>Tape ici</b></button></div>
<div class="sub" role="group" aria-label="Subdivision">${[['Noires', 1], ['Croches', 2], ['Triolets', 3], ['Doubles', 4]].map(([n, k]) => `<button class="${k === 1 ? 'on' : ''}" aria-pressed="${k === 1}">${figure(k)}<span>${n}</span></button>`).join('')}</div>
</div><div class="pied"><button class="u-cta" data-go="metronome:${marche ? 'arret' : 'marche'}">${marche ? `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="12" height="12" rx="2" fill="currentColor"/></svg>Arrêter` : `${ic('lecture')}Démarrer`}</button></div>`;
    },
    css: `${base('metronome')}
.v-metronome .scene{display:flex;justify-content:center;padding:2px 0 8px;background:radial-gradient(closest-side,var(--fond2),transparent)}
.v-metronome .repos{transform-origin:100px 170px}
.v-metronome .balancier{transform-origin:100px 170px;animation:bo-bat .652s cubic-bezier(.45,0,.55,1) infinite alternate}
@keyframes bo-bat{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
.v-metronome .tempo{display:flex;align-items:center;justify-content:space-between;text-align:center}
.v-metronome .tempo b{display:block;font:800 64px/1 var(--titre)}
.v-metronome .tempo span{font-size:13px;font-weight:700;color:var(--doux)}
.v-metronome button.pm{display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:var(--carte);border:2px solid var(--ligne)}
.v-metronome .temps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:12px}
.v-metronome .temps button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:56px;border-radius:var(--rayon);background:var(--carte);border:2px solid var(--ligne);font-weight:800}
.v-metronome .temps i{display:block;width:14px;height:14px;border-radius:50%;background:var(--ligne)}
.v-metronome .temps button.fort{border-color:var(--accent)}
.v-metronome .temps .fort i{width:20px;height:20px;margin:-3px 0;background:var(--accent)}
.v-metronome .u-corps:has(.balancier) .temps button{animation:bo-temps 2.608s steps(1) infinite}
@keyframes bo-temps{0%{background:var(--or);color:#241d45}25%,100%{background:var(--carte);color:var(--encre)}}
.v-metronome .aide{margin-top:4px;text-align:center;font-size:12px;color:var(--doux);font-weight:600}
.v-metronome .duo{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.v-metronome .carte{min-height:60px;text-align:center;background:var(--carte);border:2px solid var(--ligne);border-radius:var(--rayon)}
.v-metronome .carte small{display:block;font-size:12px;font-weight:700;color:var(--doux)}
.v-metronome .carte b{font:800 22px var(--titre)}
.v-metronome .carte.tap{border-style:dashed;border-color:var(--accent2)}
.v-metronome .sub{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-top:10px;padding:4px;background:var(--fond2);border-radius:var(--rayon)}
.v-metronome .sub button{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:56px;border-radius:var(--rayon);font-size:12px;font-weight:800;color:var(--doux)}
.v-metronome .sub button.on{background:var(--carte);color:var(--encre)}
`,
  }]);

  /* ================= Improviser ================= */
  const poste = (joue) => {
    const bouton = (x, y) => `${c(x, y, 17, '#2b211c')}${c(x, y, 11, 'url(#bo-laiton)')}${p(`M${x} ${y}l5-8`, 'none', '#4a3516', 2.4)}`;
    return svg(343, 128, `<defs>${grad('bo-bois', [[0, '#b06a38'], [0.35, '#8c4a24'], [1, '#5a2c14']])}${grad('bo-laiton', [[0, '#f6e2a0'], [0.55, '#c89c46'], [1, '#8a6526']], 1, 1)}${grad('bo-cadran', [[0, '#fff3cf'], [1, '#f3cf7f']])}</defs>
      ${p('M2 36Q2 6 38 5Q171 -3 305 5Q341 6 341 36V116Q341 126 331 126H12Q2 126 2 116Z', 'url(#bo-bois)', '#3c1d0d', 2)}
      ${r(14, 22, 84, 92, 'url(#bo-laiton)', 14)}${r(19, 27, 74, 82, '#d9c49a', 10)}
      ${Array.from({ length: 8 }, (_, i) => p(`M${25 + i * 9} 31V105`, 'none', '#a88d5f', 3)).join('')}
      ${[46, 66, 86].map((y) => r(19, y, 74, 5, 'url(#bo-laiton)', 2)).join('')}
      ${r(108, 22, 172, 92, 'url(#bo-laiton)', 10)}${r(113, 27, 162, 82, 'url(#bo-cadran)', 7)}
      ${t(140, 48, 'BLUES', 12, '#b8432f', 'font-weight="900"')}${t(194, 48, 'FOLK', 12, '#5a3a12', 'font-weight="700"')}${t(247, 48, 'ROCK', 12, '#5a3a12', 'font-weight="700"')}
      ${Array.from({ length: 31 }, (_, i) => p(`M${122 + i * 4.8} 56v${i % 5 === 0 ? 12 : 7}`, 'none', '#8a6526', 1.3)).join('')}
      ${p('M140 53V76', 'none', '#d93a2b', 3)}
      ${t(194, 97, 'La · 12 mesures', 14, '#3c1d0d', 'font-weight="800"')}
      ${bouton(311, 46)}${bouton(311, 90)}
      ${c(311, 115, 4, joue ? '#ff6a3d' : '#5a2a28')}${joue ? c(311, 115, 9, '#ff6a3d', 'class="lampe" opacity=".35"') : ''}`, 'Poste de radio réglé sur le blues en La');
  };
  const PENTA = [[5, 8], [5, 7], [5, 7], [5, 7], [5, 8], [5, 8]];
  const mancheH = (visees) => {
    const x = (f) => 30 + (f - 5) * 76, y = (corde) => 18 + (5 - corde) * 23;
    return miroir(343, 164, `${r(30, 8, 304, 135, '#6b3f26', 6)}
      ${[0, 1, 2, 3, 4].map((i) => p(`M${30 + i * 76} 8V143`, 'none', '#d8d2c4', 3)).join('')}
      ${c(258, 75.5, 5, '#f4e7c8', 'opacity=".35"')}${c(106, 75.5, 5, '#f4e7c8', 'opacity=".35"')}
      ${[0, 1, 2, 3, 4, 5].map((s) => p(`M30 ${y(s)}H334`, 'none', '#efe6d0', 1 + (5 - s) * 0.35, 'opacity=".75"'))
      .join('')}
      ${[0, 1, 2, 3, 4, 5].map((s) => t(14, y(s) + 4, NOMS[OUVERTES[s] % 12], 12, 'var(--doux)', 'font-weight="700"')).join('')}
      ${PENTA.map((cases, s) => cases.map((f) => {
        const n = note(s, f), vise = visees.includes(n), X = x(f) + 38, Y = y(s);
        return `${vise ? c(X, Y, 13, 'none', 'stroke="#ffd15c" stroke-width="3"') : ''}${c(X, Y, 10.5, n === 'La' ? '#d9553f' : '#fff8ea')}${t(X, Y + 4.2, n, 12, n === 'La' ? '#fff' : '#241d45', 'font-weight="800"')}`;
      }).join('')).join('')}
      ${[5, 6, 7, 8].map((f) => t(x(f) + 38, 160, `case ${f}`, 12, 'var(--doux)', 'font-weight="700"')).join('')}`, 'Manche, gamme pentatonique mineure de La, cases 5 à 8');
  };
  const GRILLE = ['La7', 'La7', 'La7', 'La7', 'Ré7', 'Ré7', 'La7', 'La7', 'Mi7', 'Ré7', 'La7', 'Mi7'];
  const puces = (label, liste, on) => `<div class="rang"><span>${label}</span><div>${liste.map((n) => `<button class="${n === on ? 'on' : ''}" aria-pressed="${n === on}">${n}</button>`).join('')}</div></div>`;
  ECRAN('improviser', [{
    id: 'improviser',
    nom: 'Le poste de radio',
    idee: 'La radio joue l’accompagnement ; la grille avance et le manche montre quoi viser.',
    etats: [['arret', 'À l’arrêt'], ['lecture', 'En lecture']],
    html: (D, etat) => {
      const joue = etat === 'lecture';
      return `${UI.tete('Improviser', { retour: 'outils', sur: joue ? 'Mesure 5 sur 12 · 84 BPM' : 'Choisis, puis lance' })}<div class="u-corps corps">
${poste(joue)}
${puces('Ton', ['La', 'Mi', 'Sol', 'Do', 'Ré'], 'La')}
${puces('Style', ['Blues', 'Folk', 'Rock', 'Ballade'], 'Blues')}
<div class="grille" aria-label="Grille de 12 mesures">${GRILLE.map((a, i) => `<div class="${joue && i === 4 ? 'ici' : ''}"><small>${i + 1}</small>${a}</div>`).join('')}</div>
<p class="quoi">${joue ? 'Sur <b>Ré7</b>, pose-toi sur les notes cerclées d’or.' : 'Joue ces notes : <b>La</b> pentatonique mineure.'}</p>
${mancheH(joue ? ['Ré', 'La', 'Do'] : [])}
</div><div class="pied"><button class="u-cta" data-go="improviser:${joue ? 'arret' : 'lecture'}">${joue ? `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="12" height="12" rx="2" fill="currentColor"/></svg>Couper la radio` : `${ic('lecture')}Allumer la radio`}</button></div>`;
    },
    css: `${base('improviser')}
.v-improviser .lampe{animation:bo-lampe 1.4s ease-in-out infinite}
@keyframes bo-lampe{50%{opacity:.08}}
.v-improviser .rang{display:flex;align-items:center;gap:8px;margin-top:8px}
.v-improviser .rang>span{flex:none;width:38px;font-size:12px;font-weight:800;color:var(--doux)}
.v-improviser .rang>div{display:flex;gap:6px;min-width:0;overflow-x:auto;scrollbar-width:none}
.v-improviser .rang button{flex:none;min-width:52px;min-height:44px;padding:0 12px;text-align:center;border-radius:999px;background:var(--carte);border:2px solid var(--ligne);font-weight:800;font-size:14px}
.v-improviser .rang button.on{background:var(--encre);border-color:var(--encre);color:var(--fond)}
.v-improviser .grille{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-top:12px}
.v-improviser .grille div{position:relative;height:42px;display:grid;place-items:center;background:var(--carte);border:1px solid var(--ligne);border-radius:8px;font:800 17px var(--titre)}
.v-improviser .grille small{position:absolute;left:5px;top:2px;font:600 12px var(--texte);color:var(--doux)}
.v-improviser .grille .ici{background:var(--accent);border-color:var(--accent);color:var(--sur-accent);animation:bo-ici .714s ease-in-out infinite alternate}
.v-improviser .grille .ici small{color:var(--sur-accent)}
@keyframes bo-ici{to{transform:scale(1.05)}}
.v-improviser .quoi{margin:12px 0 8px;font-size:14px;font-weight:600}
`,
  }]);

  /* ================= Dictionnaire d'accords ================= */
  // cases et doigts : de la corde 6 à la corde 1 ; -1 = étouffée, 0 = à vide.
  const diagramme = ({ cases, doigts }, W, grand) => {
    const depart = Math.max(...cases) <= 4 ? 1 : Math.min(...cases.filter((f) => f > 0));
    const x = (s) => 30 + s * 28, y = (f) => 34 + (f - depart + 0.5) * 36;
    const ra = grand ? 12 : 13; // les petits diagrammes n’ont pas de chiffres de doigts : illisibles à cette taille
    const barres = cases.filter((f, s) => f === depart && doigts[s] === 1).length;
    const premiere = cases.findIndex((f, s) => f === depart && doigts[s] === 1), derniere = 5 - [...doigts].reverse().indexOf(1);
    const h = grand ? 232 : 186;
    return `<svg data-main width="${W}" height="${Math.round((W * h) / 192)}" viewBox="0 0 192 ${h}" role="img" aria-label="Diagramme ${cases.map((f) => (f < 0 ? 'x' : f)).join(' ')}">
      ${[0, 1, 2, 3, 4].map((i) => p(`M30 ${34 + i * 36}H170`, 'none', 'currentColor', i === 0 && depart === 1 ? 6 : 1.4, i ? 'opacity=".45"' : '')).join('')}
      ${[0, 1, 2, 3, 4, 5].map((s) => p(`M${x(s)} 34V178`, 'none', 'currentColor', 2.2 - s * 0.25, 'opacity=".7"')).join('')}
      ${depart > 1 ? t(10, y(depart) + 5, `${depart}`, grand ? 14 : 27, 'currentColor', 'font-weight="800"') : ''}
      ${barres > 1 ? r(x(premiere) - ra, y(depart) - ra, x(derniere) - x(premiere) + ra * 2, ra * 2, '#b8432f', ra) : ''}
      ${cases.map((f, s) => {
        if (f < 0) return p(`M${x(s) - 6} 12l12 12m0-12l-12 12`, 'none', 'currentColor', 2.4);
        if (f === 0) return c(x(s), 18, 7, 'none', 'stroke="currentColor" stroke-width="2.4"');
        return `${c(x(s), y(f), ra, '#b8432f')}${grand ? t(x(s), y(f) + 5, doigts[s], 14, '#fff', 'font-weight="800"') : ''}`;
      }).join('')}
      ${grand ? cases.map((f, s) => t(x(s), 200, f < 0 ? '–' : note(s, f), 13, 'currentColor', 'font-weight="700"')).join('') + t(100, 224, 'grave à gauche, aigu à droite', 12, 'currentColor', 'opacity=".65"') : ''}
    </svg>`;
  };
  const TYPES = [
    ['La', 'Majeur', 'La · Do♯ · Mi', [-1, 0, 2, 2, 2, 0], [0, 0, 1, 2, 3, 0]],
    ['Lam', 'Mineur', 'La · Do · Mi', [-1, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0]],
    ['La7', 'Septième', 'La · Do♯ · Mi · Sol', [-1, 0, 2, 0, 2, 0], [0, 0, 2, 0, 3, 0]],
    ['Lamaj7', 'Majeur 7', 'La · Do♯ · Mi · Sol♯', [-1, 0, 2, 1, 2, 0], [0, 0, 2, 1, 3, 0]],
    ['Lam7', 'Mineur 7', 'La · Do · Mi · Sol', [-1, 0, 2, 0, 1, 0], [0, 0, 2, 0, 1, 0]],
    ['Lasus2', 'Sus 2', 'La · Si · Mi', [-1, 0, 2, 2, 0, 0], [0, 0, 1, 2, 0, 0]],
    ['Lasus4', 'Sus 4', 'La · Ré · Mi', [-1, 0, 2, 2, 3, 0], [0, 0, 1, 2, 3, 0]],
  ];
  const POSITIONS = [
    ['Ouverte', { cases: [-1, 0, 2, 2, 1, 0], doigts: [0, 0, 2, 3, 1, 0] }],
    ['Barré, case 5', { cases: [5, 7, 7, 5, 5, 5], doigts: [1, 3, 4, 1, 1, 1] }],
    ['Case 7', { cases: [-1, -1, 7, 9, 10, 8], doigts: [0, 0, 1, 3, 4, 2] }],
  ];
  const racines = (on) => `<div class="racines" role="group" aria-label="Note de départ">${['Do', 'Do♯', 'Ré', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'].map((n) => `<button class="${n === on ? 'on' : ''}" aria-pressed="${n === on}">${n}</button>`).join('')}</div>`;
  const couverture = (id, titre, sur) => `<div class="couv"><small>${sur}</small><b>${titre}</b></div>`;
  const cssLivre = (id, teinte, dos) => `${base(id)}
.v-${id} .couv{position:relative;margin-bottom:12px;padding:12px 16px 12px 30px;border-radius:8px 14px 14px 8px;background:linear-gradient(90deg,${dos} 0 9px,${teinte} 9px 13px,${dos} 13px 16px,${teinte} 16px);color:#fff8ea;box-shadow:0 6px 14px #0003}
.v-${id} .couv small{display:block;font-size:12px;font-weight:700;opacity:.85}
.v-${id} .couv b{font:900 24px var(--titre);letter-spacing:.08em}
.v-${id} .racines{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px}
.v-${id} .racines button{min-height:44px;text-align:center;border-radius:10px;background:var(--carte);border:2px solid var(--ligne);font-weight:800;font-size:14px}
.v-${id} .racines button.on{background:${teinte};border-color:${teinte};color:#fff8ea}
.v-${id} .page{margin-top:12px;background:var(--carte);border:1px solid var(--ligne);border-left:5px solid ${teinte};border-radius:6px var(--rayon) var(--rayon) 6px;overflow:hidden}
`;
  ECRAN('accords', [{
    id: 'accords',
    nom: 'Le livre rouge',
    idee: 'Choisis une note, puis un type : chaque accord a sa page, avec ses doigtés.',
    etats: [['liste', 'La liste'], ['fiche', 'La fiche d’un accord']],
    html: (D, etat) => {
      if (etat === 'fiche') return `${UI.tete('La mineur', { retour: 'accords:liste', sur: 'Dictionnaire d’accords' })}<div class="u-corps corps">
<div class="page fiche"><div class="nom"><b>Lam</b><span>La · Do · Mi<br><em>fondamentale, tierce mineure, quinte</em></span></div>
<div class="grand">${diagramme(POSITIONS[0][1], 208, true)}</div>
<p class="doigts">1 index · 2 majeur · 3 annulaire · 4 auriculaire</p></div>
<h3>Ses positions</h3>
<div class="positions">${POSITIONS.map(([n, d], i) => `<button class="${i ? '' : 'on'}" aria-pressed="${!i}">${diagramme(d, 88, false)}<span>${n}</span></button>`).join('')}</div>
</div><div class="pied duo"><button class="u-cta">${son()}Écouter</button><button class="sec">Note par note</button></div>`;
      return `${UI.tete('Accords', { retour: 'outils', sur: 'Le dictionnaire' })}<div class="u-corps corps">
${couverture('accords', 'ACCORDS', '12 notes · 7 familles')}
${racines('La')}
<div class="page">${TYPES.map(([sym, type, notes, cases, doigts]) => `<button class="ligne" data-go="accords:fiche">${diagramme({ cases, doigts }, 58, false)}<span><b>${sym}</b><small>${type}</small><small>${notes}</small></span>${ic('suite', 16)}</button>`).join('')}</div>
</div>`;
    },
    css: `${cssLivre('accords', '#b8432f', '#8c2f20')}
.v-accords .ligne{display:flex;align-items:center;gap:14px;width:100%;min-height:68px;padding:5px 12px;border-top:1px solid var(--ligne)}
.v-accords .ligne:first-child{border-top:0}
.v-accords .ligne span{flex:1;min-width:0}
.v-accords .ligne b{font:800 19px var(--titre);margin-right:8px}
.v-accords .ligne small{font-size:12px;font-weight:700;color:var(--doux)}
.v-accords .ligne small+small{display:block}
.v-accords .fiche{margin-top:0;padding:12px}
.v-accords .nom{display:flex;align-items:center;gap:14px}
.v-accords .nom b{font:900 38px var(--titre);color:#b8432f}
.amb-nuit .v-accords .nom b{color:var(--accent)}
.v-accords .nom span{font-size:15px;font-weight:800}
.v-accords .nom em{font-style:normal;font-size:12px;font-weight:600;color:var(--doux)}
.v-accords .grand{display:flex;justify-content:center;margin:6px 0 2px}
.v-accords .doigts{text-align:center;font-size:12px;font-weight:600;color:var(--doux)}
.v-accords h3{margin:14px 0 8px}
.v-accords .positions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.v-accords .positions button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 2px;background:var(--carte);border:2px solid var(--ligne);border-radius:var(--rayon);font-size:12px;font-weight:800}
.v-accords .positions button.on{border-color:#b8432f}
.v-accords .pied.duo{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}
.v-accords .sec{min-height:52px;padding:0 18px;border:2px solid var(--ligne);border-radius:999px;background:var(--carte);font-weight:800}
`,
  }]);

  /* ================= Dictionnaire de gammes ================= */
  const DEGRES = [['La', '1', '#d9553f', '#fff'], ['Do', '♭3', '#22695c', '#fff'], ['Ré', '4', '#f4e7c8', '#241d45'], ['Mi', '5', '#e9a92b', '#241d45'], ['Sol', '♭7', '#6a5aa6', '#fff']];
  const mancheV = () => {
    const x = (s) => 62 + s * 48, y = (f) => (f === 0 ? 20 : 40 + (f - 0.5) * 34);
    return miroir(343, 474, `${r(46, 40, 272, 408, '#6b3f26', 4)}${r(46, 36, 272, 6, '#f4e7c8', 2)}
      ${Array.from({ length: 12 }, (_, i) => p(`M46 ${40 + (i + 1) * 34}H318`, 'none', '#d8d2c4', 2.4)).join('')}
      ${[3, 5, 7, 9].map((f) => c(182, y(f), 6, '#f4e7c8', 'opacity=".3"')).join('')}${c(134, y(12), 6, '#f4e7c8', 'opacity=".3"')}${c(230, y(12), 6, '#f4e7c8', 'opacity=".3"')}
      ${[0, 1, 2, 3, 4, 5].map((s) => p(`M${x(s)} 40V448`, 'none', '#efe6d0', 3 - s * 0.38, 'opacity=".75"')).join('')}
      ${[3, 5, 7, 9, 12].map((f) => t(22, y(f) + 4, f, 13, 'var(--doux)', 'font-weight="800"')).join('')}
      ${[0, 1, 2, 3, 4, 5].map((s) => Array.from({ length: 13 }, (_, f) => {
        const d = DEGRES.find((g) => g[0] === note(s, f));
        if (!d) return '';
        return `${c(x(s), y(f), 14, d[2], d[1] === '1' ? 'stroke="#fff" stroke-width="2.5"' : 'stroke="#2b1a10" stroke-width="1"')}${t(x(s), y(f) + 4.5, d[0], 12, d[3], 'font-weight="800"')}`;
      }).join('')).join('')}
      ${t(182, 468, 'grave à gauche, aigu à droite', 12, 'var(--doux)', 'font-weight="600"')}`, 'Manche de la gamme pentatonique mineure de La, à vide jusqu’à la case 12');
  };
  const GAMMES = [
    ['Pentatonique mineure', 'La Do Ré Mi Sol', 'Blues, rock : pour débuter'],
    ['Pentatonique majeure', 'La Si Do♯ Mi Fa♯', 'Claire et chantante'],
    ['Blues', 'La Do Ré Mi♭ Mi Sol', 'La penta avec sa note bleue'],
    ['Majeure', 'La Si Do♯ Ré Mi Fa♯ Sol♯', 'La gamme de référence'],
    ['Mineure naturelle', 'La Si Do Ré Mi Fa Sol', 'Douce, mélancolique'],
    ['Mineure harmonique', 'La Si Do Ré Mi Fa Sol♯', 'Couleur orientale'],
    ['Dorien', 'La Si Do Ré Mi Fa♯ Sol', 'Mineur lumineux, funk'],
    ['Mixolydien', 'La Si Do♯ Ré Mi Fa♯ Sol', 'Majeur un peu rock'],
  ];
  ECRAN('gammes', [{
    id: 'gammes',
    nom: 'Le livre vert',
    idee: 'La gamme dessinée sur tout le manche : une couleur par degré, la fondamentale en rouge.',
    etats: [['manche', 'Sur le manche'], ['liste', 'Le catalogue']],
    html: (D, etat) => {
      if (etat === 'liste') return `${UI.tete('Gammes', { retour: 'outils', sur: 'Le dictionnaire' })}<div class="u-corps corps">
${couverture('gammes', 'GAMMES', '12 notes · 8 gammes')}
${racines('La')}
<div class="page">${GAMMES.map(([n, notes, idee]) => `<button class="ligne" data-go="gammes:manche"><span><b>${n}</b><small>${idee}</small><em>${notes.split(' ').join(' · ')}</em></span>${ic('suite', 16)}</button>`).join('')}</div>
</div>`;
      return `${UI.tete('La penta mineure', { retour: 'outils', sur: 'Dictionnaire de gammes' })}<div class="u-corps corps">
<button class="changer" data-go="gammes:liste">${ic('gammes', 20)}<span>Changer de gamme</span>${ic('suite', 16)}</button>
<div class="degres">${DEGRES.map(([n, d, f, e]) => `<div><i style="background:${f};color:${e}">${d}</i>${n}</div>`).join('')}</div>
<div class="vues"><button class="on" aria-pressed="true">Tout le manche</button><button aria-pressed="false">Position 1</button><button aria-pressed="false">Position 2</button></div>
${mancheV()}
</div><div class="pied"><button class="u-cta">${son()}Écouter la gamme</button></div>`;
    },
    css: `${cssLivre('gammes', '#22695c', '#144a40')}
.v-gammes .ligne{display:flex;align-items:center;gap:10px;width:100%;min-height:74px;padding:8px 12px;border-top:1px solid var(--ligne)}
.v-gammes .ligne:first-child{border-top:0}
.v-gammes .ligne span{flex:1;min-width:0}
.v-gammes .ligne b{display:block;font:800 17px var(--titre)}
.v-gammes .ligne small{display:block;font-size:12px;font-weight:600;color:var(--doux)}
.v-gammes .ligne em{display:block;font-style:normal;font-size:12px;font-weight:800;color:var(--accent2)}
.v-gammes .changer{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;padding:0 14px;border-radius:8px 14px 14px 8px;background:#22695c;color:#fff8ea;font-weight:800}
.v-gammes .changer span{flex:1}
.v-gammes .degres{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));margin-top:10px;text-align:center;font-size:13px;font-weight:800}
.v-gammes .degres i{display:grid;place-items:center;width:32px;height:32px;margin:0 auto 2px;border-radius:50%;border:1px solid var(--ligne);font-style:normal}
.v-gammes .vues{display:flex;gap:6px;margin:10px 0}
.v-gammes .vues button{flex:1;min-height:44px;text-align:center;border-radius:999px;background:var(--carte);border:2px solid var(--ligne);font-size:13px;font-weight:800}
.v-gammes .vues button.on{background:var(--encre);border-color:var(--encre);color:var(--fond)}
`,
  }]);

  /* ================= Le manche ================= */
  const SEPT = ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const touche = (choix) => {
    const x = (s) => 62 + s * 48, y = (f) => (f === 0 ? 20 : 40 + (f - 0.5) * 34);
    return svg(343, 456, `${r(46, 40, 272, 408, '#6b3f26', 4)}${r(46, 36, 272, 6, '#f4e7c8', 2)}
      ${Array.from({ length: 12 }, (_, i) => p(`M46 ${40 + (i + 1) * 34}H318`, 'none', '#d8d2c4', 2.4)).join('')}
      ${[3, 5, 7, 9].map((f) => c(182, y(f), 6, '#f4e7c8', 'opacity=".3"')).join('')}${c(134, y(12), 6, '#f4e7c8', 'opacity=".3"')}${c(230, y(12), 6, '#f4e7c8', 'opacity=".3"')}
      ${[0, 1, 2, 3, 4, 5].map((s) => p(`M${x(s)} 40V448`, 'none', '#efe6d0', 3 - s * 0.38, 'opacity=".75"')).join('')}
      ${[3, 5, 7, 9, 12].map((f) => t(22, y(f) + 4, f, 13, 'var(--doux)', 'font-weight="800"')).join('')}
      ${[0, 1, 2, 3, 4, 5].map((s) => Array.from({ length: 13 }, (_, f) => {
        const n = note(s, f);
        if (choix === 'tout' ? !SEPT.includes(n) : n !== choix) return '';
        return `${c(x(s), y(f), 14, choix === 'tout' ? '#f4e7c8' : '#d9553f', 'stroke="#2b1a10" stroke-width="1"')}${t(x(s), y(f) + 4.5, n, 12, choix === 'tout' ? '#241d45' : '#fff', 'font-weight="800"')}`;
      }).join('')).join('')}`, choix === 'tout' ? 'Manche avec les notes naturelles' : `Manche avec toutes les notes ${choix}`);
  };
  ECRAN('touche', [{
    id: 'touche', nom: 'Le manche',
    idee: 'Choisis une note : elle s’allume partout sur le manche.',
    etats: [['La', 'Une note'], ['tout', 'Toutes les notes']],
    html: (D, etat) => {
      const choix = etat === 'tout' || SEPT.includes(etat) ? etat : 'La';
      return `${UI.tete('Le manche', { retour: 'outils', sur: 'Où sont les notes' })}<div class="u-corps corps">
        <div class="notes">${[...SEPT, 'tout'].map((n) => `<button data-go="touche:${n}" class="${n === choix ? 'on' : ''}" aria-pressed="${n === choix}">${n === 'tout' ? 'Toutes' : n}</button>`).join('')}</div>
        ${touche(choix)}</div>`;
    },
    css: `${base('touche')}
.v-touche .notes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-bottom:12px}
.v-touche .notes button{min-height:44px;text-align:center;border-radius:999px;background:var(--carte);border:2px solid var(--ligne);font-weight:800}
.v-touche .notes button.on{background:var(--accent);border-color:var(--accent);color:var(--sur-accent)}
.v-touche svg{margin:0 auto}`,
  }]);

  /* ================= Changer ses cordes ================= */
  const dessin = (contenu, label) => svg(300, 200, `${r(0, 0, 300, 200, 'var(--fond2)', 18)}${contenu}`, label);
  const chevalet = () => `${r(40, 110, 220, 40, '#4a2a18', 20)}${[0, 1, 2, 3, 4, 5].map((i) => c(75 + i * 30, 130, 7, '#f4e7c8', 'stroke="#2b1a10"')).join('')}`;
  const meca = (tours) => `${r(30, 70, 240, 70, '#a5643a', 16)}${r(140, 30, 20, 60, '#c9ced8', 6)}${Array.from({ length: tours }, (_, i) => p(`M138 ${44 + i * 9}q12 8 24 0`, 'none', '#a8803a', 3.5)).join('')}${c(150, 30, 10, '#e4e7ec', 'stroke="#3c3f46" stroke-width="2"')}`;
  const ETAPES_CORDES = [
    ['retirer', 'Détends, puis retire', 'Détends chaque corde avant de la couper.',
      () => `${meca(1)}${p('M150 62Q90 100 40 180', 'none', '#8c9099', 3, 'stroke-dasharray="8 7"')}`],
    ['placer', 'Cale la boule au chevalet', 'Boule dans le trou, cheville par-dessus, puis tire un coup sec.',
      () => `${chevalet()}${p('M135 130V40', 'none', '#a8803a', 3.5)}${c(135, 134, 7, '#c9a24a')}`],
    ['enrouler', 'Enroule vers le bas', 'Deux ou trois tours, l’un sous l’autre.',
      () => `${meca(4)}${p('M138 72Q100 130 70 190', 'none', '#a8803a', 3.5)}`],
    ['etirer', 'Étire la corde', 'Tire doucement sur toute la longueur, puis réaccorde.',
      () => `${p('M20 120Q150 40 280 120', 'none', '#a8803a', 3.5)}${p('M150 80V40M138 52l12-12 12 12', 'none', 'var(--accent)', 6)}${c(20, 120, 8, '#4a2a18')}${c(280, 120, 8, '#4a2a18')}`],
  ];
  const JEUX = [['Souple', '10 · 47', 'Jeu léger, doigts qui débutent'], ['Polyvalent', '11 · 52', 'Un peu de tout'], ['Ferme', '12 · 53', 'Gratte fort, son plein']];
  ECRAN('cordes', [{
    id: 'cordes', nom: 'Le paquet de cordes',
    idee: 'Un geste par écran, très peu de texte. Pour finir, l’accordeur.',
    etats: [['paquet', 'Quel paquet'], ...ETAPES_CORDES.map(([k, titre]) => [k, titre])],
    html: (D, etat) => {
      const i = ETAPES_CORDES.findIndex(([k]) => k === etat);
      if (i < 0) return `${UI.tete('Changer ses cordes', { retour: 'outils', sur: 'Guitare folk' })}<div class="u-corps corps"><h3>Ton jeu ?</h3>
        ${JEUX.map(([n, g, idee]) => `<button class="jeu" data-go="cordes:retirer"><span><b>${n}</b><small>${idee}</small></span><em>${g}</em></button>`).join('')}</div>`;
      const [, titre, texte, art] = ETAPES_CORDES[i], avant = i ? ETAPES_CORDES[i - 1][0] : 'paquet', apres = ETAPES_CORDES[i + 1];
      return `${UI.tete('Changer ses cordes', { retour: `cordes:${avant}`, sur: `Geste ${i + 1} sur ${ETAPES_CORDES.length}` })}<div class="u-corps corps">
        ${dessin(art(), titre)}<h3>${titre}</h3><p>${texte}</p></div>
        <div class="pied"><button class="u-cta" data-go="${apres ? `cordes:${apres[0]}` : 'accordeur'}">${apres ? 'Suivant' : 'Accorder'}</button></div>`;
    },
    css: `${base('cordes')}
.v-cordes .corps{text-align:center}
.v-cordes .corps svg{margin:0 auto 20px;max-width:100%}
.v-cordes h3{font-size:22px;margin-bottom:8px}
.v-cordes p{font-size:15px;font-weight:600;color:var(--doux)}
.v-cordes .jeu{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:76px;margin-top:10px;padding:10px 16px;text-align:left;background:var(--carte);border:2px solid var(--ligne);border-radius:var(--rayon)}
.v-cordes .jeu b{display:block;font:800 17px var(--titre)}
.v-cordes .jeu small{display:block;font-size:13px;color:var(--doux)}
.v-cordes .jeu em{font:800 18px var(--titre);font-style:normal;white-space:nowrap}`,
  }]);
})();
