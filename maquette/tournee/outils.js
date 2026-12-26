// Outils : l'étagère. Aucune étiquette : chaque objet doit se reconnaître seul.
(() => {
  const svg = (w, h, c, cl = '') => `<svg class="${cl}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${c}</svg>`;
  const r = (x, y, w, h, f, rx = 0, plus = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${plus}/>`;
  const c = (x, y, ra, f, plus = '') => `<circle cx="${x}" cy="${y}" r="${ra}" fill="${f}" ${plus}/>`;
  const p = (d, f = 'none', s = 'none', sw = 0, plus = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${plus}/>`;
  const t = (x, y, txt, taille, f, plus = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${taille}" fill="${f}" ${plus}>${txt}</text>`;
  const grad = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, col, a = 1]) => `<stop offset="${o}" stop-color="${col}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;

  // Dessin dans son repère (vw × vh, l'objet touche le bas), affiché à la largeur W.
  const pose = (vw, vh, W, contenu) => `<svg width="${W}" height="${Math.round((vh * W) / vw)}" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${contenu}</svg>`;

  /* Accordeur chromatique : grand écran, aiguille au centre, note en très gros, voyants. */
  const accordeur = () => {
    const graduations = Array.from({ length: 21 }, (_, i) => {
      const a = ((-50 + i * 5) * Math.PI) / 180, long = i % 5 === 0 ? 10 : 6, col = Math.abs(i - 10) < 2 ? '#1f8a4c' : '#41594c';
      const x = 100 + Math.sin(a) * 66, y = 100 - Math.cos(a) * 66;
      return p(`M${x.toFixed(1)} ${y.toFixed(1)}L${(100 + Math.sin(a) * (66 - long)).toFixed(1)} ${(100 - Math.cos(a) * (66 - long)).toFixed(1)}`, 'none', col, i % 5 === 0 ? 2.4 : 1.4);
    }).join('');
    return pose(200, 156, 148, `<defs>${grad('et-boitier', [[0, '#4a4d55'], [0.45, '#2c2e35'], [1, '#1b1c21']])}${grad('et-ecran', [[0, '#e9fbe9'], [1, '#bfe6c8']])}</defs>
      ${r(4, 8, 192, 148, 'url(#et-boitier)', 18)}${r(7, 11, 186, 142, 'none', 15, 'stroke="#ffffff" stroke-opacity=".16" stroke-width="1.5"')}
      ${r(16, 20, 168, 98, '#0d0e11', 10)}${r(20, 24, 160, 90, 'url(#et-ecran)', 7)}
      ${graduations}
      ${t(100, 104, 'La', 40, '#12301f', 'font-weight="800"')}
      ${t(42, 104, '♭', 22, '#41594c')}${t(158, 104, '♯', 22, '#41594c')}
      ${p('M100 66V36', 'none', '#d93a2b', 3)}${c(100, 66, 4, '#d93a2b')}
      ${p('M24 28H92L44 110H24Z', '#fff', 'none', 0, 'opacity=".22"')}
      ${c(72, 137, 7, '#5a2a28')}${c(100, 137, 9, '#4fe08a')}${c(100, 137, 14, '#4fe08a', 'opacity=".25"')}${c(128, 137, 7, '#5a2a28')}
      ${r(20, 130, 30, 14, '#6b6f79', 7)}${r(150, 130, 30, 14, '#6b6f79', 7)}
      ${r(78, 0, 44, 10, '#24262c', 3)}`);
  };

  /* Métronome mécanique en bois. */
  const metro = () => pose(120, 166, 96, `<defs>${grad('et-metro', [[0, '#6a371c'], [0.5, '#a5643a'], [1, '#5c2f18']], 1, 0)}</defs>
    ${p('M44 6H76L110 158H10Z', 'url(#et-metro)', '#43200f', 2)}
    ${p('M48 20H72L90 122H30Z', '#f4e7c8', '#43200f', 1.5)}
    ${Array.from({ length: 9 }, (_, i) => p(`M${55 - i * 1.4} ${32 + i * 10}H${65 + i * 1.4}`, 'none', '#7a6242', 1.4)).join('')}
    ${p('M60 118L81 22', 'none', '#3c3f46', 3.5)}${p('M69 49L86 53L81 68L66 65Z', '#c9ced8', '#3c3f46', 1.6)}${c(60, 118, 6, '#c9a24a', 'stroke="#43200f" stroke-width="1.5"')}
    ${r(16, 128, 88, 24, '#7b4223', 3)}${r(42, 134, 36, 11, '#d9b866', 2)}
    ${p('M104 126h9', 'none', '#c9a24a', 5)}${c(115, 126, 5, '#e3c675')}
    ${r(12, 156, 16, 10, '#43200f', 3)}${r(92, 156, 16, 10, '#43200f', 3)}`);

  /* Poste de radio des années 50 : toile tendue, cadran éclairé, deux gros boutons. */
  const radio = () => {
    const bouton = (x, y) => `${c(x, y, 19, '#2b211c')}${Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; return p(`M${(x + Math.cos(a) * 15.5).toFixed(1)} ${(y + Math.sin(a) * 15.5).toFixed(1)}L${(x + Math.cos(a) * 19).toFixed(1)} ${(y + Math.sin(a) * 19).toFixed(1)}`, 'none', '#6d5a4c', 1.6); }).join('')}${c(x, y, 11, 'url(#et-laiton)')}${p(`M${x} ${y}L${x + 6} ${y - 8}`, 'none', '#4a3516', 2.4)}`;
    return pose(316, 204, 200, `<defs>${grad('et-bois', [[0, '#b06a38'], [0.35, '#8c4a24'], [1, '#5a2c14']])}${grad('et-laiton', [[0, '#f6e2a0'], [0.55, '#c89c46'], [1, '#8a6526']], 1, 1)}${grad('et-cadran', [[0, '#fff3cf'], [1, '#f3cf7f']])}
      <pattern id="et-toile" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#d9c49a"/><path d="M0 1.5h6M0 4.5h6" stroke="#b79d6c" stroke-width="1.2"/><path d="M1.5 0v6M4.5 0v6" stroke="#ece0bf" stroke-width="1"/></pattern></defs>
      ${p('M270 24L292 6', 'none', '#b9bec8', 3)}${c(293, 6, 3, '#e4e7ec')}
      ${r(36, 192, 28, 12, '#3c1d0d', 4)}${r(252, 192, 28, 12, '#3c1d0d', 4)}
      ${p('M10 62Q10 22 56 20Q158 8 260 20Q306 22 306 62V182Q306 194 294 194H22Q10 194 10 182Z', 'url(#et-bois)', '#3c1d0d', 2)}
      ${p('M22 60Q24 33 60 31Q158 21 256 31Q292 33 294 60', 'none', '#e6b27a', 2, 'opacity=".55"')}
      ${r(24, 46, 150, 134, 'url(#et-laiton)', 20)}${r(30, 52, 138, 122, 'url(#et-toile)', 15)}
      ${[76, 98, 120, 142].map((y) => r(30, y, 138, 6, 'url(#et-laiton)', 3)).join('')}
      ${r(184, 46, 110, 66, 'url(#et-laiton)', 10)}${r(189, 51, 100, 56, 'url(#et-cadran)', 7)}
      ${t(204, 69, '88', 11, '#5a3a12', 'font-weight="700"')}${t(227, 69, '94', 11, '#5a3a12', 'font-weight="700"')}${t(251, 69, '100', 11, '#5a3a12', 'font-weight="700"')}${t(275, 69, '108', 11, '#5a3a12', 'font-weight="700"')}
      ${Array.from({ length: 23 }, (_, i) => p(`M${196 + i * 3.9} 76v${i % 4 === 0 ? 11 : 6}`, 'none', '#8a6526', 1.2)).join('')}
      ${p('M240 55V102', 'none', '#d93a2b', 3)}
      ${p('M193 54H232L204 104H193Z', '#fff', 'none', 0, 'opacity=".3"')}
      ${bouton(211, 148)}${bouton(267, 148)}
      ${c(239, 122, 4, '#ff6a3d')}${c(239, 122, 8, '#ff6a3d', 'opacity=".3"')}`);
  };

  /* Paquet de cordes : une pochette carrée, son nom et son tirant. */
  const paquet = () => pose(100, 104, 96, `${r(2, 2, 96, 102, '#2e4a3f', 6)}${r(2, 2, 96, 14, '#244036', 6)}${r(2, 12, 96, 4, '#244036')}
    ${r(40, 6, 20, 4, '#f4efe4', 2)}
    ${t(50, 50, 'CORDES', 19, '#f4efe4', 'font-weight="900" textLength="76" lengthAdjust="spacingAndGlyphs"')}
    ${r(14, 62, 72, 28, '#ffb84d', 5)}${t(50, 82, '11 - 52', 17, '#22301f', 'font-weight="900"')}`);

  /* Un manche tout seul, sans cordes : la tête et ses mécaniques, les frettes, les repères. */
  const mancheNu = () => {
    const fx = (i) => 74 + 268 * ((1 - 2 ** (-i / 12)) / (1 - 2 ** -1));
    const milieu = (i) => (fx(i - 1) + fx(i)) / 2;
    return pose(343, 56, 343, `
      ${p('M2 8Q2 2 10 2L60 8L72 12V44L60 48L10 54Q2 54 2 48z', '#a5643a', '#43200f', 1.6)}
      ${[16, 32, 48].map((x) => c(x, 3, 3.5, '#c9ced8', 'stroke="#3c3f46" stroke-width="1"') + c(x, 53, 3.5, '#c9ced8', 'stroke="#3c3f46" stroke-width="1"') + c(x, 14, 3, '#e4e7ec') + c(x, 42, 3, '#e4e7ec')).join('')}
      ${r(72, 11, 269, 34, '#4a2a18', 2)}${r(70, 11, 4, 34, '#f4e7c8')}
      ${Array.from({ length: 12 }, (_, i) => p(`M${fx(i + 1).toFixed(1)} 12V44`, 'none', '#d8d2c4', 2)).join('')}
      ${[3, 5, 7, 9].map((i) => c(milieu(i).toFixed(1), 28, 3, '#f4e7c8')).join('')}${c(milieu(12).toFixed(1), 20, 3, '#f4e7c8')}${c(milieu(12).toFixed(1), 36, 3, '#f4e7c8')}`);
  };

  /* Livre tout simple : un aplat, un dos, le titre sur toute la largeur. */
  const livre = (titre, teinte, dos) => pose(112, 150, 98, `${r(0, 0, 112, 150, teinte, 6)}${r(0, 0, 13, 150, dos, 6)}${r(7, 0, 6, 150, dos)}
    ${t(62, 83, titre, 20, '#fff8ea', 'font-weight="900" textLength="86" lengthAdjust="spacingAndGlyphs"')}
    ${r(38, 96, 48, 3, '#fff8ea', 1.5, 'opacity=".7"')}`);

  /* Le mur : un enduit peint, son grain, la lumière d'une fenêtre, une plinthe et le plancher. */
  const mur = () => {
    let g = 7;
    const h = () => (g = (g * 16807) % 2147483647) / 2147483647;
    const n = (v) => v.toFixed(1);
    const grain = Array.from({ length: 1100 }, (_, i) => c(n(h() * 375), n(h() * 650), n(0.4 + h() * 0.7), i % 3 ? '#8a6c43' : '#fff', `opacity="${n(i % 3 ? 0.22 : 0.55)}"`)).join('');
    const taches = Array.from({ length: 22 }, (_, i) => `<ellipse cx="${n(h() * 375)}" cy="${n(h() * 650)}" rx="${n(40 + h() * 80)}" ry="${n(25 + h() * 70)}" fill="url(#mur-${i % 2 ? 'clair' : 'sombre'})"/>`).join('');
    // Coups de rouleau : de longues traces verticales à peine visibles.
    const rouleau = Array.from({ length: 26 }, (_, i) => r(n(i * 14.6 + h() * 6), n(h() * 120), n(5 + h() * 8), n(300 + h() * 340), i % 2 ? '#fff' : '#9a7b4e', 4, `opacity="${i % 2 ? '.07' : '.035'}"`)).join('');
    const halo = (id, col, o) => `<radialGradient id="mur-${id}"><stop offset="0" stop-color="${col}" stop-opacity="${o}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`;
    const plancher = Array.from({ length: 6 }, (_, i) => p(`M${i * 75 + 30} 652L${(i * 75 + 30 - 187) * 1.18 + 187} 690`, 'none', '#4a2c16', 1.4)).join('');
    return `<svg class="mur" width="375" height="690" viewBox="0 0 375 690" aria-hidden="true"><defs>${halo('clair', '#fff', 0.2)}${halo('sombre', '#8a6c43', 0.1)}${grad('mur-jour', [[0, '#fff8e6', 0.55], [1, '#fff8e6', 0.12]], 1, 1)}${grad('mur-bas', [[0, '#5a3d1e', 0], [1, '#5a3d1e', 0.2]])}${grad('mur-sol', [[0, '#8a5a30'], [1, '#6a4020']])}</defs>
      ${taches}${rouleau}${grain}
      ${p('M236 0H330L196 300H102z', 'url(#mur-jour)', 'none', 0, 'opacity=".55"')}${p('M346 0H375V96L270 330H198z', 'url(#mur-jour)', 'none', 0, 'opacity=".4"')}
      ${p('M14 250l5 11-2 9 6 12-1 10 4 8', 'none', '#8a6c43', 0.9, 'opacity=".55"')}${p('M360 470l-6 9 1 8-7 13', 'none', '#8a6c43', 0.9, 'opacity=".5"')}
      ${[[338, 268], [30, 500], [352, 84]].map(([x, y]) => c(x, y, 2, '#7a5c38') + c(x - 0.6, y - 0.6, 0.8, '#fff', 'opacity=".7"')).join('')}
      ${r(0, 520, 375, 118, 'url(#mur-bas)')}
      ${r(0, 634, 375, 18, '#e9ddc4')}${r(0, 634, 375, 2.5, '#fffaf0')}${r(0, 649, 375, 3, '#b29a74')}
      ${r(0, 652, 375, 38, 'url(#mur-sol)')}${plancher}</svg>`;
  };

  const planche = (y) => `<div class="planche" style="top:${y}px">${svg(375, 40, `<defs>${grad(`et-pl${y}`, [[0, '#c9955c'], [1, '#93602f']])}</defs>
    ${r(6, 0, 363, 17, `url(#et-pl${y})`, 3)}${r(6, 0, 363, 3, '#e2b884', 1.5)}
    ${p('M22 8q60 -4 120 0t150 0M200 12q50 -3 110 0M14 6q30 2 66 0M250 5q40 3 100 1M120 14q40 -2 90 0', 'none', '#7d4f25', 1, 'opacity=".55"')}
    ${[[96, 10], [292, 7]].map(([x, yy]) => `<ellipse cx="${x}" cy="${yy}" rx="5" ry="2" fill="none" stroke="#7d4f25" stroke-width="1" opacity=".7"/>`).join('')}
    ${[38, 337].map((x) => c(x, 8, 2.4, '#5b534c') + p(`M${x - 1.6} 8h3.2`, 'none', '#d8d0c6', 0.8)).join('')}
    ${[38, 337].map((x) => p(`M${x - 4} 17V36Q${x + (x < 100 ? 14 : -14)} 30 ${x + (x < 100 ? 22 : -22)} 17`, 'none', '#3d3a38', 4)).join('')}`)}</div>`;

  // x : bord gauche ; sol : dessus de la planche sur laquelle l'objet repose.
  const objet = (id, nom, x, sol, art) => `<button class="ot" data-go="${id}" aria-label="${nom}" style="left:${x}px;bottom:calc(100% - ${sol}px)">${art}</button>`;
  const P1 = 185, P2 = 368, P3 = 612;

  // La radio sert à improviser.
  const IDEES = [
    ['outils', 'L’étagère', 'Accordeur, métronome, un poste de radio pour improviser, un paquet de cordes, un manche nu et deux dictionnaires.', radio, 36],
  ];
  ECRAN('outils', IDEES.map(([cle, nom, idee, art, x]) => ({
    id: cle, nom, idee,
    html: (D) => `${UI.tete('Outils', { profil: D.prenom[0] })}<div class="s">${mur()}
      ${planche(P1)}${planche(P2)}${planche(P3)}
      ${objet('accordeur', 'Accordeur', 34, P1, accordeur())}
      ${objet('metronome', 'Métronome', 234, P1, metro())}
      ${objet('improviser', 'Improviser', x, P2, art())}
      ${objet('cordes', 'Changer ses cordes', 254, P2, paquet())}
      ${objet('touche', 'Le manche', 16, 468, mancheNu())}
      ${objet('accords', 'Dictionnaire d’accords', 72, P3, livre('ACCORDS', '#b8432f', '#8c2f20'))}
      ${objet('gammes', 'Dictionnaire de gammes', 205, P3, livre('GAMMES', '#22695c', '#144a40'))}
    </div>${UI.nav('outils')}`,
    css: `
.v-${cle}{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-${cle} .s{flex:1;position:relative;overflow:hidden;background:radial-gradient(120% 80% at 30% 0,#f8eeda,#e6d5b6)}
.amb-nuit .v-${cle} .s{background:radial-gradient(120% 80% at 30% 0,#4a4266,#27213d)}
.amb-affiche .v-${cle} .s{background:radial-gradient(120% 80% at 30% 0,#efe3c6,#d6c097)}
.v-${cle} .mur{position:absolute;left:0;top:0;display:block}
.amb-nuit .v-${cle} .mur{filter:brightness(.42) saturate(.7)}
.amb-affiche .v-${cle} .mur{filter:sepia(.35) saturate(.85)}
.v-${cle} .planche{position:absolute;left:0;height:40px}
.v-${cle} .planche svg,.v-${cle} .ot svg{display:block}
.v-${cle} .ot{position:absolute;padding:0;line-height:0;transition:transform .15s}
.v-${cle} .ot:hover{transform:translateY(-4px)}
.v-${cle} .ot:focus-visible{outline:3px solid var(--accent);outline-offset:2px;border-radius:12px}
`,
  })));
})();
