(() => {
  const ico = (n, t) => AIDE.icone(n, t);
  const concertDe = (D, id) => D.concerts.find((c) => c.id === id) || D.concerts.find((c) => c.etat === 'prochain');
  const moyenne = (c) => Math.round(c.morceaux.reduce((s, m) => s + m.etoiles, 0) / c.morceaux.length);
  const etoile = (x, y, r, plein = true) => {
    const pts = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? r * 0.46 : r; return `${(x + k * Math.cos(a)).toFixed(1)},${(y + k * Math.sin(a)).toFixed(1)}`; }).join(' ');
    return `<polygon points="${pts}" fill="${plein ? '#ffc552' : 'none'}" stroke="${plein ? '#ffc552' : '#8d86b0'}" stroke-width="2.5" stroke-linejoin="round"/>`;
  };

  /* ---------- Les salles de concert : des bâtiments, sans personnages ---------- */
  // Chaque salle est dessinée de face dans une boîte 160 × 120, posée sur le sol à y = 116.
  const R = (x, y, l, h, f, rx = 0, plus = '') => `<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="${rx}" fill="${f}" ${plus}/>`;
  const C = (x, y, r, f, plus = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${plus}/>`;
  const P = (d, f, plus = '') => `<path d="${d}" fill="${f}" ${plus}/>`;
  const T = (d, s, l, plus = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round" ${plus}/>`;
  const texte = (x, y, t, k, c, e = 1.5) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${k}" font-weight="800" letter-spacing="${e}" fill="${c}">${t}</text>`;
  const LUM = '#ffd98a';
  // Fenêtre éclairée, droite ou cintrée, avec ses petits bois.
  const fen = (x, y, l, h, cadre, arc = false) => {
    const d = arc ? `M${x} ${y + h}V${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V${y + h}z` : `M${x} ${y}h${l}v${h}h${-l}z`;
    return P(d, LUM, `stroke="${cadre}" stroke-width="2"`) + T(`M${x + l / 2} ${y + 1}V${y + h - 1}M${x + 1} ${y + h * 0.55}H${x + l - 1}`, cadre, 1.2);
  };
  // Chapelet d'ampoules suivant une courbe.
  const ampoules = (x1, y1, x2, y2, f, n) => T(`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + 2 * f} ${x2} ${y2}`, '#4a3a42', 1) + Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + 4 * f * t * (1 - t) + 2.5;
    return C(x.toFixed(1), y.toFixed(1), 4.5, LUM, 'opacity=".3"') + C(x.toFixed(1), y.toFixed(1), 2, '#fff3c9');
  }).join('');
  const sol = '<ellipse cx="80" cy="116" rx="76" ry="4" fill="#0b0a1c" opacity=".28"/>';

  const SALLES = {
    // Chapiteau rayé de la fête du village.
    fete: () => {
      const toit = 'M18 58Q56 50 80 16Q104 50 142 58z';
      return R(28, 58, 104, 58, '#f6ead2') + [28, 54, 80, 106].map((x) => R(x, 58, 13, 58, '#d9553f')).join('')
        + P('M64 116V84q16-22 32 0v32z', '#3a1f2c') + P('M68 116V86q12-15 24 0v30z', LUM) + P('M64 84q4 20-6 32h6zM96 84q-4 20 6 32h-6z', '#b23f2e')
        + P(toit, '#d9553f') + P('M80 16Q70 46 46 56h14Q74 46 80 16zM80 16Q90 46 114 56h-14Q86 46 80 16z', '#f6ead2')
        + P(`M18 58${Array.from({ length: 8 }, () => 'q7.75 13 15.5 0').join('')}z`, '#f2b33d')
        + T('M80 16V3', '#5a3a2a', 2) + P('M80 3l18 5-18 6z', '#2f7f6d') + ampoules(2, 36, 42, 46, 7, 4) + ampoules(118, 46, 158, 36, 7, 4)
        + T('M2 36V116M158 36V116', '#6b4a3a', 2.5);
    },
    // Grange en bois, toit à pans, grandes portes ouvertes.
    grange: () => R(24, 56, 112, 60, '#a4432f') + P('M24 56L42 26 80 12l38 14 18 30z', '#a4432f')
      + Array.from({ length: 10 }, (_, i) => T(`M${34 + i * 10.4} ${i > 2 && i < 8 ? 30 : 42}V114`, '#8b3525', 1.4)).join('')
      + T('M16 60L38 24 80 8l42 16 22 36', '#4a3040', 8) + T('M18 56L39 22 80 6l41 16 21 34', '#6a4658', 2)
      + P('M50 116V68h60v48z', '#3b2118') + P('M55 116V73h50v43z', LUM) + P('M50 68h16v48H50zM94 68h16v48H94z', '#c4633f', 'stroke="#f0d9b5" stroke-width="2"')
      + T('M50 68l16 48M66 68l-16 48M94 68l16 48M110 68l-16 48', '#f0d9b5', 1.6) + C(80, 40, 11, '#3b2118', 'stroke="#f0d9b5" stroke-width="2.5"') + C(80, 40, 7, LUM)
      + T('M80 33v14M73 40h14', '#3b2118', 1.2) + ampoules(30, 58, 130, 58, 7, 9)
      + [[6, 102], [134, 102]].map(([x, y]) => R(x, y, 20, 14, '#e0b04a', 3) + T(`M${x + 6} ${y}v14M${x + 14} ${y}v14`, '#9a7220', 1.3)).join(''),
    // Café-concert : façade verte, store rayé, grandes vitrines.
    cafe: () => R(30, 26, 100, 90, '#e9dcc0') + R(26, 22, 108, 8, '#8d4a3c', 2) + R(42, 10, 10, 12, '#8d4a3c') + [40, 69, 98].map((x) => fen(x, 36, 22, 24, '#5a6b5c', true)).join('')
      + R(30, 66, 100, 50, '#24594d') + R(40, 68, 80, 13, '#14352e', 3) + texte(80, 78, 'CAFÉ', 10, '#ffe3a3', 4)
      + P(`M32 84h96l8 11${Array.from({ length: 8 }, () => 'q-7 9 -14 0').join('')}z`, '#f6ead2') + [0, 2, 4, 6].map((i) => P(`M${32 + i * 12} 84h12l14 11q-7 9-14 0z`, '#d9553f')).join('')
      + fen(38, 100, 30, 15, '#14352e') + fen(92, 100, 30, 15, '#14352e') + R(72, 98, 16, 18, '#7a4a30', 2) + C(84, 108, 1.4, LUM)
      + [16, 144].map((x) => `<ellipse cx="${x}" cy="104" rx="11" ry="3" fill="#c98a5a"/>` + T(`M${x} 104v11M${x - 5} 115h10`, '#6b4a3a', 2)).join(''),
    // Bar à concerts : pignon de brique et enseigne au chat.
    chat: () => R(36, 34, 88, 82, '#b8604a') + P('M36 34L80 8l44 26z', '#b8604a') + Array.from({ length: 8 }, (_, i) => T(`M38 ${44 + i * 9}H122`, '#a24f3c', 1)).join('')
      + T('M30 38L80 7l50 31', '#4a2b45', 7) + C(80, 36, 17, '#2a1830', 'stroke="#ff8fb0" stroke-width="2.5"')
      + P('M70 44q-1-13 5-15l-1-8 7 6h0l7-6-1 8q6 2 5 15q-11 6-22 0z', '#ffc552') + C(77, 35, 1.6, '#2a1830') + C(85, 35, 1.6, '#2a1830')
      + fen(43, 62, 20, 22, '#4a2b45') + fen(97, 62, 20, 22, '#4a2b45') + P('M66 116V74q14-16 28 0v42z', '#4a2b45') + P('M70 116V77q10-11 20 0v39z', '#8d3f5a') + C(85, 98, 1.8, LUM) + C(80, 84, 5, LUM)
      + fen(43, 94, 20, 14, '#4a2b45') + fen(97, 94, 20, 14, '#4a2b45') + T('M124 58h16', '#3a2a35', 2) + R(132, 60, 22, 17, '#2a1830', 4, 'stroke="#63d6bd" stroke-width="2"') + T('M139 72v-8l8-2v8', '#63d6bd', 1.6) + C(138, 72, 2, '#63d6bd') + C(146, 70, 2, '#63d6bd'),
    // Club en sous-sol : voûte de pierre et lumière bleue.
    club: () => R(22, 30, 116, 86, '#4d5478') + R(18, 24, 124, 9, '#343a5c', 2) + Array.from({ length: 24 }, (_, i) => R(26 + (i % 6) * 19 + (Math.floor(i / 6) % 2) * 6, 38 + Math.floor(i / 6) * 19, 12, 7, '#636a90', 2)).join('')
      + P('M42 116V82a38 38 0 0 1 76 0v34z', '#8d92b4') + P('M50 116V83a30 30 0 0 1 60 0v33z', '#0f1c4d') + P('M56 116V86a24 24 0 0 1 48 0v30z', '#2b59c8') + P('M64 116V92a16 16 0 0 1 32 0v24z', '#6fa4ff')
      + T('M52 109h56M58 102h44M64 95h32', '#bcd6ff', 2) + T('M50 83a30 30 0 0 1 60 0', '#63d6bd', 2.5)
      + R(50, 33, 60, 17, '#0f1c4d', 5, 'stroke="#6fa4ff" stroke-width="2"') + texte(80, 45.5, 'CAVE', 11, '#dbe8ff', 4)
      + [32, 128].map((x) => C(x, 78, 9, '#6fa4ff', 'opacity=".35"') + R(x - 4, 72, 8, 12, '#cfe0ff', 3) + T(`M${x} 66v6`, '#2b2f48', 2)).join(''),
    // Salle de musiques actuelles : volumes modernes, auvent à ampoules.
    salle: () => R(16, 44, 46, 72, '#4f4796') + R(56, 24, 90, 92, '#3a3470') + R(52, 18, 98, 8, '#ffc552', 2)
      + Array.from({ length: 8 }, (_, i) => R(64 + i * 10, 32, 5, 36, i % 3 ? '#8d86d8' : LUM, 2)).join('')
      + [52, 64].map((y) => fen(24, y, 30, 8, '#2b2760')).join('') + R(20, 76, 130, 16, '#f6ead2', 3) + texte(85, 88, 'LIVE', 12, '#3a3470', 7)
      + Array.from({ length: 17 }, (_, i) => C(24 + i * 7.6, 94.5, 1.9, i % 2 ? '#ff7a9a' : '#fff3c9')).join('')
      + R(28, 97, 114, 19, '#221e4a') + [32, 54, 76, 98, 120].map((x) => R(x, 99, 18, 17, LUM, 1.5) + T(`M${x + 9} 100v15`, '#3a3470', 1.2)).join(''),
    // Théâtre à fronton, colonnes et lanternes.
    theatre: () => R(20, 46, 120, 70, '#f1e4c8') + P('M12 46L80 8l68 38z', '#f1e4c8', 'stroke="#c9a45c" stroke-width="3" stroke-linejoin="round"') + C(80, 31, 9, '#8d2338', 'stroke="#c9a45c" stroke-width="2"') + C(80, 31, 3, LUM)
      + R(14, 46, 132, 9, '#c9a45c', 1) + R(22, 57, 116, 8, '#8d2338') + [42, 74, 106].map((x) => P(`M${x} 108V80a6 6 0 0 1 12 0v28z`, '#8d2338') + P(`M${x + 2.5} 108V81a3.5 3.5 0 0 1 7 0v27z`, LUM)).join('')
      + [26, 58, 90, 122].map((x) => R(x, 68, 11, 40, '#fbf5e6') + T(`M${x + 3.5} 70v36M${x + 7.5} 70v36`, '#d8c8a4', 1) + R(x - 2, 65, 15, 4, '#c9a45c') + R(x - 2, 106, 15, 4, '#c9a45c')).join('')
      + R(14, 110, 132, 6, '#a89b84') + [[8, 84], [152, 84]].map(([x, y]) => T(`M${x} 116V${y}`, '#3a2a35', 2.5) + C(x, y - 5, 10, LUM, 'opacity=".35"') + R(x - 4, y - 11, 8, 11, '#ffe9b0', 2) + P(`M${x - 6} ${y - 11}h12l-6-6z`, '#3a2a35')).join(''),
    // Grande halle des docks : voûte métallique et verrière.
    docks: () => P('M14 116V60Q80-6 146 60v56z', '#b0603f') + T('M12 62Q80-8 148 62', '#3f5572', 8) + T('M16 58Q80-8 144 58', '#6e8aa8', 2)
      + P('M34 74Q80 20 126 74z', LUM, 'stroke="#3f5572" stroke-width="3" stroke-linejoin="round"') + T('M80 48v26M58 58l8 16M102 58l-8 16M44 68l6 6M116 68l-6 6M46 62h68', '#3f5572', 1.8)
      + R(22, 76, 116, 8, '#3f5572') + [26, 108].map((x) => [88, 102].map((y) => fen(x, y, 26, 10, '#5a3426')).join('')).join('')
      + R(60, 88, 40, 28, '#24344c', 2) + R(64, 91, 14, 25, LUM) + R(82, 91, 14, 25, LUM) + texte(80, 83, 'DOCKS', 7.5, '#fbf5e6', 3)
      + T('M150 116V34M150 34h-20M150 44l-12-10M134 34v10', '#e2a62b', 2.5) + R(130, 44, 8, 7, '#e2a62b', 1),
    // Zénith : grande toile tendue, mâts et projecteurs.
    zenith: () => P('M10 76Q46 68 56 28Q80 44 104 28Q114 68 150 76z', '#eef0f8') + P('M56 28Q80 44 104 28L94 76H66z', '#d6d9ec') + T('M56 28Q54 58 34 74M104 28q2 30 22 46M80 37v39', '#b7bbd6', 1.5)
      + T('M56 28V6M104 28V6M56 8L6 74M104 8l50 66', '#8f94b8', 1.5) + C(56, 6, 3, '#ff7a9a') + C(104, 6, 3, '#63d6bd')
      + R(10, 74, 140, 42, '#4b4496') + R(10, 74, 140, 6, '#ffc552') + Array.from({ length: 12 }, (_, i) => R(16 + i * 11, 85, 7, 22, i % 4 === 1 ? '#ff9fb4' : LUM, 3)).join('')
      + R(52, 90, 56, 26, '#201c48', 3) + [56, 73, 90].map((x) => R(x, 94, 14, 22, LUM, 1.5)).join('') + R(46, 57, 68, 15, '#201c48', 4) + texte(81, 68, 'ZÉNITH', 9.5, '#ffe3a3', 3),
  };
  const batiment = (id) => sol + SALLES[id]();

  // La salle en grand, un soir de concert : ciel étoilé, deux faisceaux, le bâtiment.
  const SCENE = 164;
  const lieu = (id, p) => {
    const g = `${p}-${id}`;
    const etoiles = Array.from({ length: 34 }, (_, i) => C((hasard(i + 3) * 343).toFixed(1), (hasard(i + 71) * 96 + 6).toFixed(1), i % 7 ? 0.9 : 1.7, '#fff', `opacity="${i % 3 ? 0.55 : 0.9}"`)).join('');
    return `<svg viewBox="0 0 343 ${SCENE}" width="100%" aria-hidden="true" style="display:block"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0d2a"/><stop offset=".7" stop-color="#27285c"/><stop offset="1" stop-color="#5a3f70"/></linearGradient></defs>`
      + R(0, 0, 343, SCENE, `url(#${g})`) + etoiles + P('M70 150L4 0h46zM273 150L339 0h-46z', '#ffe3a3', 'opacity=".11"') + P('M90 150L84 0h34zM253 150l6-150h-34z', '#8fb4ff', 'opacity=".09"')
      + R(0, 148, 343, 16, '#1a1836') + `<g transform="translate(75.5 ${148 - 116 * 1.2}) scale(1.2)">${batiment(id)}</g></svg>`;
  };

  /* ---------- Cours : la route ---------- */
  const GAUCHE = 100, DROITE = 275, MILIEU = 187;
  const BANDE = 76; // hauteur du bandeau texte d'une affiche
  const trace = (pts) => pts.slice(1).reduce((s, [x, y], i) => { const [a, b] = pts[i], k = (y - b) * 0.74; return `${s}C${a} ${b + k} ${x} ${y - k} ${x} ${y}`; }, `M${pts[0][0]} ${pts[0][1]}`);

  /* ---------- Paysage : carte illustrée en légère perspective, de la campagne à la ville à la tombée du soir ---------- */
  // Une seule convention : sol vu de dessus, volumes debout vus de face avec leur flanc droit.
  // Chaque objet est dessiné au sol en (0, 0) ; sa boîte est [x0, y0, largeur, hauteur].
  const hasard = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const ombre = (r) => `<ellipse cx="3" cy="0" rx="${r}" ry="${(r * 0.22).toFixed(1)}" fill="#1d2a1c" opacity=".2"/>`;
  const vitres = (x, y, cols, rangs, px, py, c) => Array.from({ length: cols * rangs }, (_, i) => `<rect x="${x + (i % cols) * px}" y="${y + Math.floor(i / cols) * py}" width="4" height="6" fill="${c}" opacity="${(i * 7) % 5 ? 1 : 0.35}"/>`).join('');

  // Maison à pignon : façade l × h, profondeur p, faîte à f au-dessus des murs.
  const pignon = (l, h, p, f, mur, flanc, toit, detail = '') => {
    const x = -(l + p) / 2, d = x + l, q = p / 2;
    return `${ombre((l + p) / 2 + 2)}<path d="M${d} 0l${p} ${-q}v${-h}l${-p} ${q}z" fill="${flanc}"/><path d="M${x} 0v${-h}l${l / 2} ${-f}l${l / 2} ${f}V0z" fill="${mur}"/>
    <path d="M${x + l / 2} ${-h - f}l${p} ${-q}l${l / 2} ${f}l${-p} ${q}z" fill="${toit}"/><path d="M${x - 2} ${-h + 1}l${l / 2 + 2} ${-f - 2}l${l / 2 + 2} ${f + 2}" fill="none" stroke="${toit}" stroke-width="3" stroke-linejoin="round"/>${detail}`;
  };
  // Immeuble à toit plat.
  const bloc = (l, h, p, mur, flanc, dessus, detail = '') => {
    const x = -(l + p) / 2, d = x + l, q = p / 2;
    return `<path d="M${x + 3} 1H${d}L${d + p} ${-q}l6 ${q - 2}l-6 ${5}H${x + 9}z" fill="#1d2233" opacity=".24"/><path d="M${d} 0l${p} ${-q}v${-h}l${-p} ${q}z" fill="${flanc}"/><path d="M${x} 0v${-h}h${l}V0z" fill="${mur}"/><path d="M${x} ${-h}l${p} ${-q}h${l}l${-p} ${q}z" fill="${dessus}"/>${detail}`;
  };
  const fenetres = (x, y, cols, rangs, c) => vitres(x, y, cols, rangs, 10, 12, c);
  const porte = (x, c = '#6b4a3a', h = 11) => `<path d="M${x - 4} 0v${-h}h8V0z" fill="${c}"/>`;

  const OBJETS = {
    arbre: { b: [-12, -33, 24, 35], s: (v = 0) => UI.arbre(0, 0, 33, v % 7, { touffes: 20, tons: ['#3c6a41', '#54874a', '#77a558'] }) },
    sapin: { b: [-9, -34, 18, 36], s: (v = 0) => UI.peuplier(0, 0, 34, v % 5, { tons: ['#2f5a43', '#427250', '#5c8d5d'] }) },
    buisson: { b: [-11, -13, 22, 15], s: () => `${ombre(10)}<circle cx="-5" cy="-5" r="6" fill="#4f8a4a"/><circle cx="4" cy="-6" r="7" fill="#5d9a50"/>` },
    meule: { b: [-13, -19, 27, 21], s: () => `${ombre(12)}<circle cx="-3" cy="-9" r="9" fill="#dcae46"/><circle cx="-3" cy="-9" r="4" fill="none" stroke="#9a7220" stroke-width="1.5"/><circle cx="7" cy="-6" r="6" fill="#e8bd55"/>` },
    vache: { b: [-17, -23, 34, 25], s: () => `${ombre(15)}<path d="M-11-6v6M-6-6v6M5-6v6M10-6v6" stroke="#2b2430" stroke-width="2.5"/><rect x="-15" y="-18" width="27" height="13" rx="6" fill="#fbf7ee"/><path d="M-9-17q8-1 6 6t-8 2z" fill="#3a2f36"/><rect x="7" y="-22" width="10" height="10" rx="4" fill="#fbf7ee"/><rect x="9" y="-16" width="8" height="5" rx="2.5" fill="#e8a39a"/>` },
    ferme: { b: [-36, -48, 72, 51], s: () => `${ombre(12).replace('cx="3"', 'cx="-26"')}<rect x="-34" y="-38" width="13" height="38" rx="3" fill="#c9c3b8"/><path d="M-34-37q6.500-12 13 0z" fill="#8d8a86"/><g transform="translate(9 0)">${pignon(36, 21, 16, 16, '#b9503c', '#8f3b30', '#6e2f27', `<path d="M-15 0v-14h13V0zM-15-14l13 14M-2-14l-13 14" fill="#7d3429" stroke="#f0d9b5" stroke-width="1.3"/>`)}</g>` },
    maison: { b: [-20, -38, 41, 40], s: (v) => { const t = ['#c0603f', '#a8503c', '#7a5a78', '#b8743f'][v % 4]; return pignon(26, 18, 10, 13, '#f3e3c3', '#d3bd96', t, `${porte(-5)}<path d="M-14-14h6v6h-6z" fill="#6f93b5"/>`); } },
    eglise: { b: [-30, -82, 62, 85], s: () => `<g transform="translate(9 0)">${pignon(30, 26, 14, 17, '#e9dcc0', '#cbbb98', '#a8503c', `${porte(-7, '#7a5a48', 14)}<circle cx="-7" cy="-27" r="4" fill="#55607a"/>`)}</g><g transform="translate(-19 0)">${bloc(16, 50, 6, '#f2e8d0', '#d3c6a6', '#cbbb98', `<circle cx="-3" cy="-39" r="3.500" fill="#55607a"/>${porte(-3, '#7a5a48', 10)}`)}<path d="M-12-50L-2-74 9-52z" fill="#55607a"/><path d="M-2-74v-6M-5-77h6" stroke="#55607a" stroke-width="1.8"/></g>` },
    fontaine: { b: [-24, -26, 48, 33], s: () => `<ellipse cy="-4" rx="23" ry="10" fill="#e4d2ac"/><ellipse cy="-6" rx="14" ry="5" fill="#a9a29a"/><ellipse cy="-7" rx="11" ry="3.500" fill="#7fc0d8"/><path d="M0-7v-12" stroke="#a9a29a" stroke-width="3.500"/><path d="M0-20q-8-3-9 11M0-20q8-3 9 11" fill="none" stroke="#7fc0d8" stroke-width="1.8"/>` },
    boutique: { b: [-22, -42, 50, 46], s: (v) => { const a = ['#2f7f6d', '#c4533f', '#55607a'][v % 3]; return bloc(32, 34, 10, ['#d9a58a', '#e6c98f', '#c9a3b0'][v % 3], '#a9877c', '#7b5f58', `${vitres(-15, -30, 3, 1, 10, 10, '#4f5f86')}<path d="M-18-12v12h22v-12z" fill="#ffe0a0"/>${porte(7)}<path d="M-22-18h34l2 6h-36z" fill="${a}"/>`); } },
    rangee: { b: [-31, -40, 64, 42], s: (v) => [-17, 0, 17].map((x, i) => `<g transform="translate(${x} 0)">${pignon(17, 22 + ((v + i) % 2) * 4, 7, 9, ['#f3e3c3', '#e2b99c', '#cdd6c2'][(v + i) % 3], '#bda68c', ['#8d4a3c', '#55607a', '#a8603c'][(v + i) % 3], `${porte(-3, '#6b4a3a', 9)}<path d="M-8-18h4v5h-4zM-1-18h4v5h-4z" fill="#6f93b5"/>`)}</g>`).join('') },
    immeuble: { b: [-23, -68, 52, 72], s: (v) => { const h = 46 + (v % 3) * 7; return bloc(30, h, 12, ['#d8c3a5', '#c98f76', '#cfc9bf'][v % 3], ['#b09c80', '#9c6a58', '#a39e97'][v % 3], '#6d7280', `${vitres(-17, 6 - h, 3, Math.floor((h - 12) / 10), 9, 10, '#ffd98a')}${porte(-6, '#4a4668', 8)}`); } },
    tour: { b: [-19, -88, 46, 92], s: (v) => { const h = 62 + (v % 3) * 8; return bloc(24, h, 12, ['#c3ccd4', '#d5c4a8', '#b99a8c'][v % 3], ['#939da8', '#a9977c', '#8e7267'][v % 3], '#767c88', `${vitres(-15, 7 - h, 3, Math.floor((h - 10) / 9), 8, 9, '#ffd98a')}<path d="M-12 ${-h - 3}h9v-4h-9z" fill="#8b909b"/>`); } },
    lampadaire: { b: [-10, -38, 24, 40], s: () => `<circle cx="6" cy="-29" r="8" fill="#ffd27a" opacity=".3"/><path d="M-2 0v-28q0-5 8-3" fill="none" stroke="#35324f" stroke-width="2.5"/><circle cx="6" cy="-29" r="3" fill="#ffe9b0"/>` },
  };
  // Pour chaque ambiance, quelques silhouettes seulement au bord de la route : l'air compte autant que le décor.
  const ZONES = {
    campagne: { bord: ['arbre', 'sapin', 'maison', 'arbre', 'meule'], pas: 105 },
    village: { bord: ['maison', 'arbre', 'maison', 'maison'], pas: 68 },
    ville: { bord: ['rangee', 'arbre', 'boutique', 'lampadaire'], pas: 74 },
    grandeville: { bord: ['immeuble', 'lampadaire', 'immeuble', 'arbre'], pas: 74 },
    metropole: { bord: ['tour', 'lampadaire', 'tour', 'immeuble'], pas: 82 },
  };
  const ORDRE = ['campagne', 'village', 'ville', 'grandeville', 'metropole'];

  const RAYON = 17; // demi-largeur de la route, bordure comprise
  const echantillons = (d) => {
    const v = d.match(/-?\d+(\.\d+)?/g).map(Number), pts = [];
    let x0 = v[0], y0 = v[1];
    for (let i = 2; i + 5 < v.length; i += 6) {
      const [a, b, c, e, x, y] = v.slice(i, i + 6);
      for (let k = 0; k <= 60; k++) { const t = k / 60, u = 1 - t; pts.push([u * u * u * x0 + 3 * u * u * t * a + 3 * u * t * t * c + t * t * t * x, u * u * u * y0 + 3 * u * u * t * b + 3 * u * t * t * e + t * t * t * y]); }
      x0 = x; y0 = y;
    }
    return pts;
  };
  // Distance d'un rectangle [x, y, l, h] à l'axe de la route (0 si l'axe le traverse).
  const distance = (pts, [x, y, l, h]) => pts.reduce((m, [px, py]) => Math.min(m, Math.hypot(Math.max(x - px, 0, px - x - l), Math.max(y - py, 0, py - y - h))), Infinity);
  const touche = ([x, y, l, h], [a, b, c, d], m = 0) => x < a + c + m && a < x + l + m && y < b + d + m && b < y + h + m;

  const paysage = (items, total, axe, reserves) => {
    // Une zone s'arrête au-dessus du dernier concert qui porte son décor.
    const fin = (d) => Math.min(...items.filter((i) => i.c && i.c.decor === d).map((i) => i.y));
    const bornes = ORDRE.slice(0, 4).map(fin);
    const rang = (y) => { const i = bornes.findIndex((f) => y >= f); return i < 0 ? 4 : i; };
    // Transition douce : près d'une limite, les deux ambiances se mélangent.
    const zone = (y, n) => ORDRE[rang(y + (hasard(n) - 0.5) * 220)];
    const [c, v, u, g] = bornes;
    const stops = [[0, '#b7b4b0'], [g, '#bfbbb4'], [u, '#cdc6ba'], [v, '#d9cbae'], [c - 80, '#eadb9f'], [c + 140, '#b7d488'], [total - 260, '#a9cf80'], [total, '#e6d9a0']];
    const part = (y) => (Math.min(total, Math.max(0, y)) / total).toFixed(3);

    const pris = reserves.slice(), sol = [], objets = [];
    const libre = (b, marge, ecart = 2) => b[0] >= 1 && b[0] + b[2] <= 374 && b[1] >= HORIZON + 4 && b[1] + b[3] <= total - 4 && !pris.some((q) => touche(b, q, ecart)) && distance(axe, b) >= RAYON + marge;
    // 0 en plein jour, 1 tout en haut : la soirée avance à mesure qu'on monte.
    const tombee = (y) => Math.min(1, Math.max(0, (u + 150 - y) / (u - 100)));
    const lueurs = [];
    const poser = (nom, x, y, n, marge = 6) => {
      const o = OBJETS[nom], b = [x + o.b[0], y + o.b[1], o.b[2], o.b[3]];
      if (!libre(b, marge, 9)) return false;
      pris.push(b);
      const t = `translate(${x.toFixed(1)} ${y.toFixed(1)})`, soir = tombee(y);
      let k = n, dessin = o.s(n);
      // Les fenêtres sont vitrées le jour et s'allument une à une à mesure que le soir tombe.
      dessin = dessin.replace(/<rect [^>]*fill="#ffd98a"[^>]*\/>/g, (f) => {
        if (hasard(++k * 3.7 + x) < soir) lueurs.push(`<g transform="${t}">${f}</g>`);
        return f.replace('#ffd98a', '#5f7290');
      });
      if (nom === 'lampadaire' && soir > 0.15) lueurs.push(`<g transform="${t}"><circle cx="6" cy="-29" r="13" fill="#ffd27a" opacity="${(soir * 0.4).toFixed(2)}"/><circle cx="6" cy="-29" r="3" fill="#fff0c2"/></g>`);
      objets.push({ y, s: `<g transform="${t}" data-boite="${b.map((q) => q.toFixed(1)).join(' ')}">${dessin}</g>` });
      return true;
    };
    // Cherche une place libre au plus près de la hauteur voulue.
    const chercher = (nom, ycible, n) => {
      for (let dy = 0; dy < 260; dy += 8) for (const s of [1, -1]) for (let x = 30; x <= 346; x += 8) {
        const xx = n % 2 ? x : 376 - x;
        if (poser(nom, xx, ycible + s * dy, n)) return [xx, ycible + s * dy];
      }
    };

    // 1. Deux repères seulement : une ferme à la campagne, le clocher du village.
    chercher('ferme', c + 260, 1);
    chercher('eglise', (c + v) / 2, 3);

    // 2. Quelques grands champs unis, sans haies ni détails.
    let nc = 0, dernier = total;
    for (let y = total - 130; y > c; y -= 30) for (const gauche of nc % 2 ? [false, true] : [true, false]) {
      const [l, h] = [112, 72], x = gauche ? 3 : 372 - l, b = [x, y, l, h];
      if (dernier - y < 240 || !libre(b, 10, 16)) continue;
      pris.push(b);
      sol.push(`<rect data-boite="${b.join(' ')}" x="${x}" y="${y}" width="${l}" height="${h}" rx="18" fill="${['#cbd774', '#e2c466', '#98c46e'][nc++ % 3]}" opacity=".6"/>`);
      dernier = y;
    }

    // 3. Au bord de la route, une silhouette à la fois, d'un côté puis de l'autre.
    let parcouru = 0, seuil = 0, n = 0, cote = 1;
    for (let i = 1; i < axe.length; i++) {
      parcouru += Math.hypot(axe[i][0] - axe[i - 1][0], axe[i][1] - axe[i - 1][1]);
      if (parcouru < seuil) continue;
      const [px, py] = axe[i];
      seuil = parcouru + ZONES[ORDRE[rang(py)]].pas;
      const z = ZONES[zone(py, ++n)], nom = z.bord[n % z.bord.length], [bx, , bl, bh] = OBJETS[nom].b;
      // Si le côté prévu est occupé, on essaie l'autre.
      cote = -cote;
      essai: for (const k of [cote, -cote]) for (let ecart = RAYON + 14; ecart < RAYON + 60; ecart += 4) {
        if (poser(nom, px + k * (ecart + (k > 0 ? -bx : bl + bx)), py + bh / 2, n)) break essai;
      }
    }

    const s = `<defs><linearGradient id="tc-sol" x1="0" y1="0" x2="0" y2="${total}" gradientUnits="userSpaceOnUse">${stops.map(([y, k]) => `<stop offset="${part(y)}" stop-color="${k}"/>`).join('')}</linearGradient>
      <linearGradient id="tc-trottoir" x1="0" y1="0" x2="0" y2="${total}" gradientUnits="userSpaceOnUse">${[[0, '#e6e1d8', 1], [u, '#e9e2d4', 1], [v, '#eaddbd', 0.9], [c - 60, '#eaddbd', 0]].map(([y, k, o]) => `<stop offset="${part(y)}" stop-color="${k}" stop-opacity="${o}"/>`).join('')}</linearGradient>
      <linearGradient id="tc-soir" x1="0" y1="0" x2="0" y2="${total}" gradientUnits="userSpaceOnUse">${[[0, 0.42], [g, 0.34], [u, 0.14], [u + 250, 0]].map(([y, o]) => `<stop offset="${part(y)}" stop-color="#24345f" stop-opacity="${o}"/>`).join('')}</linearGradient>
      <radialGradient id="tc-matin"><stop offset="0" stop-color="#fff0b8" stop-opacity=".9"/><stop offset="1" stop-color="#fff0b8" stop-opacity="0"/></radialGradient></defs>
      <rect width="375" height="${total}" fill="url(#tc-sol)"/><ellipse cx="340" cy="${total - 60}" rx="200" ry="170" fill="url(#tc-matin)"/>`;
    return `<svg class="paysage" viewBox="0 0 375 ${total}" width="375" height="${total}" aria-hidden="true">${s}${sol.join('')}<path d="M${axe.filter((_, i) => i % 4 === 0).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}" fill="none" stroke="url(#tc-trottoir)" stroke-width="39" stroke-linecap="round" stroke-linejoin="round"/>${objets.sort((a, b) => a.y - b.y).map((o) => o.s).join('')}<rect width="375" height="${total}" fill="url(#tc-soir)"/>${lueurs.join('')}</svg>`;
  };

  /* ---------- Le Stade : le but, posé dans la ville, sous le ciel étoilé ---------- */
  const HORIZON = 480;
  const stade = () => {
    const al = (n) => hasard(n * 3.3 + 5);
    const f1 = (v) => v.toFixed(1);
    const pose = (x, y, dessin) => `<g transform="translate(${x} ${y})">${dessin}</g>`;
    const etoiles = Array.from({ length: 140 }, (_, i) => C(f1(al(i) * 375), f1(al(i + 400) ** 1.3 * 260), (0.4 + al(i + 800) * 0.9).toFixed(2), i % 9 ? '#fff' : '#ffe9b0', `opacity="${(0.35 + al(i + 90) * 0.6).toFixed(2)}"${i % 6 ? '' : ` class="st-clin" style="animation-delay:-${(al(i + 7) * 3).toFixed(1)}s"`}`)).join('');
    const lune = C(322, 42, 25, '#fff3c9', 'opacity=".1"') + P('M328 28a16 16 0 1 0 8 26a13.500 13.500 0 0 1-8-26z', '#fff3c9');
    // Projecteurs de scène : chaque faisceau part du toit et balaie le ciel.
    const faisceaux = [[62, 'bleu', 6.5, 0], [112, 'rose', 8, 2.5], [160, 'or', 5.5, 1], [214, 'blanc', 7, 4], [262, 'vert', 6, 3], [312, 'bleu', 7.5, 5]]
      .map(([x, c, duree, delai]) => `<g class="st-balai" style="transform-origin:${x}px 262px;animation-duration:${duree}s;animation-delay:-${delai}s">${P(`M${x - 3} 262L${x - 30} -20h60L${x + 3} 262z`, `url(#st-${c})`)}${P(`M${x - 1.5} 262L${x - 9} -20h18L${x + 1.5} 262z`, `url(#st-${c})`)}</g>`).join('');
    // Feux d'artifice : la fusée monte, puis le bouquet s'ouvre et retombe.
    const feu = (x, y, r, c, c2, delai) => {
      const gerbe = (k, rayon, coul, dec) => Array.from({ length: k }, (_, i) => {
        const a = (i * Math.PI * 2) / k + dec, long = rayon * (0.85 + al(i + x) * 0.3), x2 = x + Math.cos(a) * long, y2 = y + Math.sin(a) * long;
        return T(`M${f1(x + Math.cos(a) * long * 0.4)} ${f1(y + Math.sin(a) * long * 0.4)}Q${f1(x + Math.cos(a) * long * 0.8)} ${f1(y + Math.sin(a) * long * 0.8 - 2)} ${f1(x2)} ${f1(y2 + 3)}`, coul, 1.3, 'opacity=".75"') + C(f1(x2), f1(y2 + 3), 1.7, coul) + C(f1(x2), f1(y2 + 3), 4, coul, 'opacity=".22"');
      }).join('');
      const t = `animation-delay:${delai}s`;
      return `<g class="st-fusee" style="${t}">${T(`M${x} ${y}v22`, `url(#st-trainee)`, 2)}${C(x, y, 2, '#fff')}</g><g class="st-feu" style="transform-origin:${x}px ${y}px;${t}">${C(x, y, r * 0.8, c, 'opacity=".1"')}${gerbe(20, r, c, 0)}${gerbe(12, r * 0.55, c2, 0.26)}${C(x, y, 3, '#fff')}</g>`;
    };
    const feux = feu(72, 84, 38, '#ff8fb1', '#ffe9b0', 0) + feu(290, 110, 32, '#8fe3d2', '#fff', -2.6) + feu(182, 56, 44, '#ffd27a', '#ff7a6b', -1.3) + feu(130, 150, 24, '#9fc0ff', '#fff', -3.3) + feu(246, 62, 22, '#c9a0ff', '#ffe9b0', -0.6);
    // Au fond, la ville : sa ligne de toits repose sur l'horizon.
    const loin = Array.from({ length: 15 }, (_, i) => { const x = i * 26 + 3, h = 10 + al(i + 30) * 18; return R(x, f1(308 - h), 12, f1(h + 6), i % 3 ? '#1b1e44' : '#222552') + Array.from({ length: 4 }, (_, j) => (al(i * 7 + j) > 0.45 ? R(x + 2 + (j % 2) * 5, f1(308 - h + 5 + Math.floor(j / 2) * 8), 2.5, 3.5, LUM, 0, 'opacity=".7"') : '')).join(''); }).join('');
    const sol2 = R(0, 306, 375, HORIZON - 306, 'url(#st-sol)');
    // Grands mâts d'éclairage, plantés dans le sol de part et d'autre.
    const tete = (x, y) => C(x, y + 7, 24, '#fff3c9', 'opacity=".14"') + C(x, y + 7, 13, '#fff3c9', 'opacity=".25"') + R(x - 13, y, 26, 15, '#3a3f70', 3) + Array.from({ length: 8 }, (_, i) => C(x - 9 + (i % 4) * 6, y + 4.500 + Math.floor(i / 4) * 6, 2.2, '#fffbe8')).join('');
    const mats = [[14, 160], [361, 160]].map(([x, y]) => `<ellipse cx="${x}" cy="384" rx="10" ry="3" fill="#0b0c24" opacity=".5"/>` + T(`M${x - 5} 384L${x} ${y + 12}L${x + 5} 384M${x - 4} 340L${x + 3} 300M${x + 4} 340L${x - 3} 300M${x - 3} 260L${x + 2} 220`, '#8f94c4', 1.8) + tete(x, y)).join('')
      + [[58, 196], [316, 196]].map(([x, y]) => T(`M${x} 262V${y + 12}`, '#8f94c4', 3) + tete(x, y)).join('');
    // Le bâtiment : ombre au sol, façade droite, toit annulaire et pelouse.
    const courbe = (x, base) => base + 30 * Math.sqrt(Math.max(0, 1 - ((x - 187) / 160) ** 2));
    const ombreSol = '<ellipse cx="194" cy="362" rx="172" ry="30" fill="#0b0c24" opacity=".55"/>';
    const facade = P('M27 262C27 279 99 292 187 292S347 279 347 262V352C347 369 275 382 187 382S27 369 27 352z', 'url(#st-mur)')
      + Array.from({ length: 23 }, (_, i) => {
        const x = 34 + i * 13.9, h = courbe(x, 262), b = courbe(x, 352);
        return T(`M${f1(x + 7)} ${f1(h + 2)}V${f1(b - 1)}`, '#f4f4fc', 2.6, 'opacity=".75"')
          + P(`M${f1(x - 3.5)} ${f1(h + 40)}V${f1(h + 16)}a3.500 3.500 0 0 1 7 0V${f1(h + 40)}z`, LUM) + R(f1(x - 3.5), f1(h + 50), 7, 20, LUM, 1, 'opacity=".85"');
      }).join('')
      + T('M27 270C27 287 99 300 187 300S347 287 347 270', '#ffc552', 3.5) + T('M27 308C27 325 99 338 187 338S347 325 347 308', '#ff7a9a', 2)
      + P('M27 344C27 361 99 374 187 374S347 361 347 344v8C347 369 275 382 187 382S27 369 27 352z', '#4a4a72');
    const toit = '<ellipse cx="187" cy="262" rx="160" ry="30" fill="#eef0fa"/><ellipse cx="187" cy="263" rx="160" ry="26" fill="none" stroke="#b9bcd8" stroke-width="1.5"/><ellipse cx="187" cy="264" rx="138" ry="21" fill="#2b2c5e"/>'
      + Array.from({ length: 230 }, (_, i) => { const a = al(i + 1000) * Math.PI * 2, k = Math.sqrt(al(i + 1500)) * 0.96; return C(f1(187 + Math.cos(a) * 138 * k), f1(264 + Math.sin(a) * 21 * k), 1.1, ['#ffe9b0', '#ff9fb4', '#8fe3d2', '#fff'][i % 4]); }).join('');
    // L'entrée d'honneur : un grand porche cintré, trois portes vitrées éclairées et un perron.
    const portes = [145, 175, 205].map((x) => P(`M${x} 376V346a12 12 0 0 1 24 0V376z`, LUM) + T(`M${x + 12} 336V375M${x + 1} 350H${x + 23}`, '#8a6432', 1.3)).join('');
    const piliers = [138, 169, 199, 229].map((x) => R(x, 338, 7, 38, '#e9e7f5') + R(x - 1.5, 334, 10, 5, '#ffc552', 1)).join('');
    const guirlande = Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (1 - i / 16); return C(f1(187 + Math.cos(a) * 62), f1(318 - Math.sin(a) * 30), 1.7, '#fff3c9', `class="st-clin" style="animation-delay:-${(i % 3) * 0.4}s"`); }).join('');
    const drapeaux = [118, 256].map((x) => T(`M${x} 376V308`, '#c9cbe6', 1.8) + P(`M${x - 6} 312h12v34l-6-6l-6 6z`, '#d9553f') + C(x, 323, 3, '#ffc552')).join('');
    const perron = [[134, 376, 106, '#e4e2ee'], [128, 381, 118, '#cfccdd'], [122, 386, 130, '#b7b4ca']].map(([x, y, l, c]) => R(x, y, l, 5, c, 1)).join('');
    const entree = drapeaux + P('M125 376V320C125 298 152 285 187 285S249 298 249 320V376z', '#1c1a3c', 'stroke="#ffc552" stroke-width="3"') + guirlande
      + R(143, 307, 88, 23, '#141126', 6, 'stroke="#ffc552" stroke-width="1.5"') + texte(189, 324, 'STADE', 15, '#ffe9b0', 4)
      + portes + piliers + perron;
    // Devant : la route s'arrête, puis une allée piétonne, bordée de bornes lumineuses, monte jusqu'au perron.
    const allee = P('M154 391H220L234 440H140z', '#c9c5d2') + P('M162 391H212L222 440H152z', '#dcd8e2') + P('M160 391H214L232 422H142z', 'url(#st-halo)')
      + [[148, 399], [142, 416], [136, 433]].map(([x, y]) => [x, 374 - x].map((bx) => C(bx, y - 5, 6, '#ffd98a', 'opacity=".25"') + R(bx - 1.2, y - 5, 2.4, 8, '#35324f') + C(bx, y - 5, 2.2, '#fff0c2')).join('')).join('');
    const route = R(170, 440, 34, HORIZON - 440, '#c9b893') + R(173, 443, 28, HORIZON - 443, '#e9e5da') + R(174.5, 444.5, 25, HORIZON - 444.5, '#4a4954') + T(`M187 ${HORIZON - 4}V452`, '#f4efe2', 1.6, 'stroke-dasharray="9 9"');
    const devant = pose(62, 452, OBJETS.arbre.s(0)) + pose(96, 424, OBJETS.arbre.s(1)) + pose(278, 424, OBJETS.arbre.s(3)) + pose(312, 452, OBJETS.arbre.s(2));
    const defs = `<defs><linearGradient id="st-ciel" x1="0" y1="0" x2="0" y2="310" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#03051a"/><stop offset=".55" stop-color="#141a4a"/><stop offset=".86" stop-color="#3b3578"/><stop offset="1" stop-color="#7a4f7e"/></linearGradient>
      ${[['bleu', '#6fa4ff'], ['rose', '#ff7a9a'], ['or', '#ffd27a'], ['vert', '#63d6bd'], ['blanc', '#ffffff']].map(([n, c]) => `<linearGradient id="st-${n}" x1="0" y1="262" x2="0" y2="-20" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${c}" stop-opacity=".42"/><stop offset=".6" stop-color="${c}" stop-opacity=".12"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`).join('')}
      <linearGradient id="st-trainee" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c9"/><stop offset="1" stop-color="#fff3c9" stop-opacity="0"/></linearGradient>
      <radialGradient id="st-halo"><stop offset="0" stop-color="#ffe3a3" stop-opacity=".55"/><stop offset="1" stop-color="#ffe3a3" stop-opacity="0"/></radialGradient>
      <linearGradient id="st-mur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#57548c"/><stop offset=".45" stop-color="#c9cbe6"/><stop offset="1" stop-color="#57548c"/></linearGradient>
      <linearGradient id="st-sol" x1="0" y1="306" x2="0" y2="${HORIZON}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2a2d52"/><stop offset=".4" stop-color="#4a4e70"/><stop offset="1" stop-color="#797e8e"/></linearGradient></defs>`;
    return `<svg viewBox="0 0 375 ${HORIZON}" width="375" height="${HORIZON}" role="img" aria-label="Le stade illuminé, au milieu de la ville">${defs}${R(0, 0, 375, 310, 'url(#st-ciel)')}${etoiles}${lune}${faisceaux}${feux}${loin}<g class="st-bas">${sol2}</g>${ombreSol}${mats}${facade}${toit}${entree}<g class="st-bas">${allee}${route}${devant}</g></svg>`;
  };

  // Le garage du départ, 220 × 150, posé en (12, y).
  const garage = (y) => `<svg class="garage" style="top:${y}px" viewBox="0 0 220 150" width="220" height="150" role="img" aria-label="Un petit garage, porte ouverte">
    <ellipse cx="112" cy="142" rx="106" ry="8" fill="#2c3a20" opacity=".25"/>
    <path d="M198 142l16-9V57l-16 5z" fill="#c4ad85"/><path d="M110 14l16-9 92 49-8 12z" fill="#83352b"/>
    <path d="M22 142V62l88-44 88 44v80z" fill="#e8d5b0"/><path d="M10 66L110 14l100 52" fill="none" stroke="#a8473a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44 142V68h132v74z" fill="#4a2f22"/><path d="M50 142V72h120v70z" fill="#ffd98a"/><path d="M50 122h120v20H50z" fill="#c98a5a"/>
    <path d="M44 62h132v14H44z" fill="#8d8f98"/><path d="M44 67h132M44 72h132" stroke="#5f626c" stroke-width="1.5"/>
    <path d="M110 76v12" stroke="#3a2a22" stroke-width="2"/><path d="M100 96q10-16 20 0z" fill="#2f7f6d"/><circle cx="110" cy="97" r="4" fill="#fff8d8"/><path d="M106 98L74 140h72l-32-42z" fill="#fff8d8" opacity=".35"/>
    <path d="M58 90h30M58 90v-7h6v7M68 90V80h7v10M80 90v-6h6v6" stroke="#7a4530" stroke-width="2.5" fill="none"/>
    <circle cx="14" cy="134" r="10" fill="#4f8a4a"/><circle cx="24" cy="138" r="7" fill="#5d9a50"/><circle cx="208" cy="136" r="8" fill="#4f8a4a"/></svg>`;

  // Largeur d'un libellé, estimée pour réserver sa place.
  const largeur = (t, k = 8.2) => Math.ceil(t.length * k) + 24;

  // Hauteur de route visible au-delà de la barrière.
  const APERCU = 380;
  // On peut tirer vers le haut pour deviner la suite, puis la route revient à la position actuelle.
  if (typeof document !== 'undefined') {
    let attente, doigt = false;
    const revenir = (z) => {
      clearTimeout(attente);
      attente = setTimeout(() => {
        const ici = z.querySelector('[data-ici]'), cadre = z.closest('.cadre');
        if (doigt || !ici || !z.isConnected || cadre?.dataset.haut || z.querySelector('.route.tout')) return;
        const r = z.getBoundingClientRect(), i = ici.getBoundingClientRect(), k = r.height / z.clientHeight;
        const cible = Math.max(0, z.scrollTop + (i.top + i.height / 2 - r.top - r.height / 2) / k);
        if (z.scrollTop < cible - 4) z.scrollTo({ top: cible, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
      }, 450);
    };
    const zone = (ev) => (ev.target.closest ? ev.target.closest('.v-cours .u-corps') : null);
    document.addEventListener('scroll', (ev) => { const z = zone(ev); if (z) revenir(z); }, true);
    document.addEventListener('touchstart', () => { doigt = true; }, { passive: true });
    document.addEventListener('touchend', (ev) => { doigt = false; const z = zone(ev); if (z) revenir(z); }, { passive: true });
  }

  const route = (D) => {
    // Du garage (bas) vers l'horizon (haut).
    const items = [{ t: 'depart', h: 270 }];
    let palier = '', np = 0, cote = 0;
    // « Devant le concert » (test) : les niveaux qui précèdent le prochain concert sont considérés comme réussis.
    const prochain = D.concerts.find((c) => c.etat === 'prochain');
    const devant = typeof window !== 'undefined' && !!window.DEVANT;
    const niveaux = D.niveaux.map((n) => (devant && n.numero <= prochain.apres ? { ...n, etat: 'fait' } : n));
    // Le concert ne s'affiche en grand que lorsqu'on en est là : tous les niveaux d'avant réussis, concert pas encore joué.
    const auConcert = niveaux.every((n) => n.numero > prochain.apres || n.etat === 'fait');
    niveaux.forEach((n) => {
      if (n.palier !== palier) { palier = n.palier; items.push({ t: 'palier', h: 84, avenir: n.etat === 'avenir', nom: palier, n: ++np, g: cote % 2 === 0 }); }
      items.push({ t: 'niveau', h: 96, n, g: cote++ % 2 === 0 });
      D.concerts.filter((c) => c.apres === n.numero).forEach((c) => items.push(c === prochain && auConcert ? { t: 'affiche', h: SCENE + BANDE + 40, c } : { t: 'concert', h: 128, c, g: cote++ % 2 === 0 }));
    });
    items.push({ t: 'horizon', h: HORIZON });
    let y = 0;
    [...items].reverse().forEach((it) => { it.y = y; y += it.h; });
    const total = y;
    let ici = 0, debut = '';
    const pts = [], html = [], reserves = [];
    items.forEach((it) => {
      const cy = it.y + it.h / 2;
      if (it.t === 'depart') {
        const sol = it.y + 182;
        // L'allée sort du garage, rejoint le bord droit et devient la route.
        debut = `M122 ${sol - 6}C122 ${sol + 34} 300 ${sol + 34} 300 ${sol - 28}`;
        pts.push([300, sol - 28], [300, it.y + 36]);
        reserves.push([12, it.y + 40, 220, 150], [62, it.y + 218, 250, 48]);
        html.push(`<button class="chez-toi" data-go="theme:E" aria-label="${D.depart.nom} : les essentiels">${garage(it.y + 40)}<span class="depart" style="top:${it.y + 218}px"><b>${D.depart.nom}</b><span>Les essentiels, avant de jouer</span></span></button>`);
      } else if (it.t === 'palier') {
        // Un panneau au bord de la route, jamais en travers.
        const x = it.g ? GAUCHE : DROITE, gauche = it.g ? 173 : 12;
        pts.push([x, cy]);
        reserves.push([gauche, cy - 30, 189, 52]);
        html.push(`<div class="palier ${it.avenir ? 'avenir' : ''}" style="top:${cy - 30}px;left:${gauche}px"><small>Palier ${it.n}</small><b>${it.nom}</b></div>`);
      } else if (it.t === 'niveau') {
        const n = it.n, g = it.g, x = g ? GAUCHE : DROITE, courant = n.etat === 'courant', r = courant ? 34 : 28;
        pts.push([x, cy]);
        const l = Math.min(225, courant ? largeur(n.nom, 9) : largeur(n.nom));
        reserves.push([x - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8], [g ? x + 48 : x - 48 - l, cy - (courant ? 29 : 18), l, courant ? 58 : 36]);
        if (courant) ici = pts.length - 1;
        html.push(`<button class="noeud ${n.etat}" data-go="niveau:${n.numero}" ${courant ? 'data-ici' : ''} aria-label="Niveau ${n.numero}, ${n.nom}" style="left:${x - r}px;top:${cy - r}px">${n.etat === 'fait' ? ico('coche', 26) : n.numero}</button>
          <button class="nom ${n.etat} ${g ? 'd' : 'g'}" data-go="niveau:${n.numero}" style="top:${cy - 28}px;left:${g ? x + 48 : x - 48 - 225}px"><span>${courant ? '<small>Tu es ici</small>' : ''}<b>${n.nom}</b></span></button>`);
      } else if (it.t === 'concert') {
        const c = it.c, g = it.g, x = g ? GAUCHE : DROITE, l = Math.max(132, largeur(c.nom)), tout = 62 + l, gauche = g ? x - 58 : x + 58 - tout;
        pts.push([x, cy]);
        reserves.push([x - 62, cy - 50, 124, 100], [g ? x + 60 : x - 60 - l, cy - 28, l, 56]);
        html.push(`<button class="etape ${c.etat} ${g ? 'd' : 'g'}" data-go="concert:${c.id}" style="top:${cy - 46}px;left:${gauche}px;width:${tout}px"><span class="maison"><svg viewBox="0 0 160 120" width="116" height="87" aria-hidden="true">${batiment(c.id)}</svg></span><span class="titre" style="width:${l}px"><b>${c.nom}</b>${c.etat === 'joue' ? UI.etoiles(moyenne(c), 15) : '<small>Concert à venir</small>'}</span></button>`);
      } else if (it.t === 'affiche') {
        const c = it.c, haut = it.y + 20, hc = SCENE + BANDE;
        pts.push([MILIEU, haut + hc - 4], [MILIEU, haut + 4]);
        reserves.push([12, haut - 6, 351, hc + 12]);
        ici = pts.length - 1;
        html.push(`<button class="aff" data-go="concert:${c.id}" data-ici style="top:${haut}px;height:${hc}px">${lieu(c.id, 'tc-route')}<span class="bande"><b>${c.nom}</b><span class="ligne"><i>Prochain concert</i><em>À toi de jouer</em></span></span></button>`);
      } else {
        pts.push([MILIEU, it.y + it.h - 2]);
        html.push(`<div class="horizon" style="height:${it.h}px">${stade()}</div>`);
      }
    });
    // Au-dessus du niveau en cours, il ne reste que le décor (route, paysage, bâtiments) : ni niveau, ni
    // texte. Il devient flou puis s'efface, et le reste de la route est coupé. Sauf en mode « Tout débloquer ».
    let coupe = 0;
    if (!(typeof window !== 'undefined' && window.TOUT)) {
      const courant = items.find((it) => it.t === 'niveau' && it.n.etat === 'courant');
      const affiche = items.find((it) => it.t === 'affiche');
      const seuil = courant ? courant.y + courant.h / 2 - 50 : affiche.y + 8;
      html.forEach((h, i) => {
        const haut = /top:(-?[\d.]+)px/.exec(h);
        if (!haut || +haut[1] >= seuil) return;
        html[i] = /class="etape /.test(h)
          ? h.replace(/ data-go="[^"]*"/, ' disabled aria-hidden="true"').replace(/<span class="titre"[\s\S]*<\/span>(?=<\/button>)/, '')
          : '';
      });
      coupe = Math.max(0, Math.round(seuil - APERCU));
      html.push(`<div class="voile" style="top:${coupe}px;height:${seuil - coupe}px" aria-hidden="true"><i></i><i></i><i></i></div>`);
    }
    const tracer = (l) => debut + trace(l).replace(/^M[^C]*/, '');
    const d = tracer(pts);
    return `<div class="route ${typeof window !== 'undefined' && window.TOUT ? 'tout' : ''}" style="height:${total}px;margin-top:-${coupe}px">${paysage(items, total, echantillons(d), reserves)}
      <svg class="fond" viewBox="0 0 375 ${total}" width="375" height="${total}" aria-hidden="true">
        <path d="${d}" class="bord"/><path d="${d}" class="chaussee"/><path d="${d}" class="asphalte"/><path d="${d}" class="axe"/>
        <path d="${tracer(pts.slice(0, ici))}" class="fait"/></svg>${html.join('')}</div>`;
  };

  /* Les fiches d'une ressource : tout est consultable, quel que soit le niveau. */
  // Les Ressources : d'abord les thèmes, puis les cours d'un thème.
  // Un thème réunit ses fiches hors parcours et les cours des niveaux.
  const THEMES = [
    ['E', 'Les essentiels', 'La guitare, la posture, le médiator, les cordes.', 'outils', ''],
    ['A', 'Accords', 'Les poser et les enchaîner.', 'accords', 'accords'],
    ['G', 'Gammes', 'Majeure, mineure, blues, septièmes.', 'gammes', 'gammes'],
    ['M', 'Manche', 'Les notes et les repères.', 'manche', 'manche'],
    ['R', 'Rythme', 'La pulsation et les rythmiques.', 'rythme', 'rythme'],
    ['O', 'Oreille', 'Reconnaître ce qu’on entend.', 'oreille', 'oreille'],
    ['T', 'Théorie', 'Comprendre ce qu’on joue.', 'theorie', 'theorie'],
  ];
  const coursDe = (t) => [
    ...(FICHES_PLUS[t] || []).map((c, k) => [c.titre, `${c.duree} min`, `fiche:${t}-${k}`]),
    ...PROGRAMME.flatMap((n, a) => n.objectifs.flatMap((o, i) => {
      if (o.t !== t) return [];
      let k = 0;
      return o.blocs.flatMap((b) => { const f = b.cours ? [[b.cours.titre, `Utile au niveau ${a + 1}`, `etape:${a + 1}-${i}-${k}.r`]] : []; k += (b.cours ? 1 : 0) + b.exercices.length; return f; });
    })),
  ];
  ECRAN('ressource', [{
    id: 'ressource', nom: 'Les thèmes',
    idee: 'Le bouton « Ressources » ouvre les thèmes. Chacun mène à ses cours, consultables quel que soit ton niveau.',
    html: (D) => `${UI.tete('Ressources', { retour: 'cours' })}<div class="u-corps">
      ${THEMES.map(([t, nom, mot, icone]) => `<button class="th${t === 'E' ? ' large' : ''}" data-go="theme:${t}">${ico(icone, 24)}<b>${nom}</b><small>${mot}</small><em>${coursDe(t).length} cours</em></button>`).join('')}
      </div>${UI.nav('cours')}`,
    css: `.v-ressource{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-ressource .u-corps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-content:start;padding:8px 16px 16px}
.v-ressource button.th{display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-height:132px;padding:14px;text-align:left;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-ressource button.th.large{grid-column:1/-1;min-height:104px;border:2px solid var(--accent)}
.v-ressource .th svg{color:var(--accent)}
.v-ressource .th b{font:800 17px var(--titre)}
.v-ressource .th small{font-size:12px;font-weight:600;color:var(--doux)}
.v-ressource .th em{margin-top:auto;font-style:normal;font-size:12px;font-weight:700;color:var(--doux)}`,
  }]);
  ECRAN('theme', [{
    id: 'theme', nom: 'Un thème', idee: 'Les cours d’un thème.',
    html: (D, p) => {
      const [t, nom, , , atelier] = THEMES.find((x) => x[0] === p) || THEMES[0];
      return `${UI.tete(nom, { retour: 'ressource' })}<div class="u-corps">
      ${coursDe(t).map(([titre, mot, go]) => `<button class="fiche-r" data-go="${go}"><b>${titre}</b><small>${mot}</small></button>`).join('')}
      </div>${atelier ? `<div class="pied"><button class="u-cta" data-go="atelier:${atelier}">${ico('repete', 18)}M’entraîner</button></div>` : ''}${UI.nav('cours')}`;
    },
    css: `.v-theme{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-theme .u-corps{padding:8px 16px 16px}
.v-theme .pied{flex:none;padding:10px 16px}
.v-theme .fiche-r{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:56px;margin-bottom:8px;padding:10px 14px;text-align:left;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-theme .fiche-r b{font:800 15px var(--titre)}
.v-theme .fiche-r small{flex:none;font-size:12px;font-weight:700;color:var(--doux)}`,
  }]);

  ECRAN('cours', [{
    id: 'cours', nom: 'La route des concerts',
    idee: 'Une seule route part du garage à la campagne et traverse village et ville jusqu’au stade, pendant que le soir tombe. Les concerts sont des étapes compactes ; un concert ne s’affiche en grand que lorsque tu es devant lui.',
    html: (D) => `${UI.tete(D.parcours, { profil: D.prenom[0] })}
      <div class="barre"><button class="res-bouton" data-go="ressource">${ico('cours', 18)}<span>Ressources</span></button></div>
      <div class="u-corps">${route(D)}</div>${UI.nav('cours')}`,
    css: `
.v-cours{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-cours .barre{flex:none;position:relative;display:grid;gap:8px;padding:0 16px 10px;display:grid;grid-template-columns:minmax(0,1fr);border-bottom:1px solid var(--ligne);z-index:3}
.v-cours button.res-bouton{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;border-radius:999px;background:var(--carte);border:1px solid var(--ligne);font-size:13px;font-weight:700}
.v-cours .route{position:relative;width:375px;overflow:hidden}
.v-cours .fond,.v-cours .paysage{position:absolute;left:0;top:0;pointer-events:none}
.amb-nuit .v-cours .paysage{filter:brightness(.55) saturate(.75)}
.amb-affiche .v-cours .paysage{filter:sepia(.55) saturate(.85)}
.amb-nuit .v-cours .garage{filter:brightness(.85)}
.amb-affiche .v-cours .garage{filter:sepia(.4)}
.v-cours .garage{position:absolute;left:12px}
.v-cours button.chez-toi{display:contents;cursor:pointer}
.v-cours .chez-toi>*{cursor:pointer}
.v-cours .fond .bord,.v-cours .fond .chaussee,.v-cours .fond .asphalte,.v-cours .fond .axe,.v-cours .fond .fait{fill:none;stroke-linecap:round}
.v-cours .fond .bord{stroke:#c9b893;stroke-width:34}
.v-cours .fond .chaussee{stroke:#e9e5da;stroke-width:28}
.v-cours .fond .asphalte{stroke:#4a4954;stroke-width:25}
.v-cours .fond .axe{stroke:#f4efe2;stroke-width:1.6;stroke-dasharray:9 9}
.v-cours .fond .fait{stroke:var(--accent);stroke-width:3.5}
.v-cours .noeud{position:absolute;width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--carte);border:3px solid var(--ligne);color:var(--doux);font:800 19px var(--titre)}
.v-cours .noeud.fait{background:var(--encre);border-color:var(--carte);color:var(--fond)}
.v-cours .noeud.courant{width:68px;height:68px;font-size:26px;background:var(--accent);border-color:var(--carte);color:var(--sur-accent);box-shadow:0 0 0 4px var(--accent)}
.v-cours .nom{position:absolute;width:225px;height:56px;display:flex;align-items:center}
.v-cours .nom.g{justify-content:flex-end;text-align:right}
.v-cours .nom span{display:block;max-width:100%;padding:4px 8px;border-radius:10px;background:var(--carte);border:1px solid var(--ligne);font-size:14px;line-height:1.25}
.v-cours .nom b{display:block}
.v-cours .nom.avenir b{font-weight:600;color:var(--doux)}
.v-cours .nom.courant span{background:var(--carte);border:2px solid var(--accent);padding:6px 12px;font-size:15px}
.v-cours .nom small{display:block;font-size:12px;font-weight:800;color:var(--accent)}
.v-cours .palier{position:absolute;width:189px;height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--carte);border-radius:var(--rayon);border-top:2px solid var(--encre);border-bottom:2px solid var(--encre);line-height:1.2}
.v-cours .palier small{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
.v-cours .palier b{font:800 16px var(--titre);white-space:nowrap}
.v-cours .depart{position:absolute;left:62px;width:250px;min-height:46px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:var(--rayon);background:var(--carte);border:2px solid var(--encre);line-height:1.25;text-align:center}
.v-cours .depart b{font:800 16px var(--titre)}
.v-cours .depart span{font-size:12px;color:var(--doux)}
.v-cours button.aff{position:absolute;left:16px;width:343px;overflow:hidden;border-radius:var(--rayon);background:#141126;color:#fbf5e6;display:flex;flex-direction:column;box-shadow:0 0 0 4px var(--or),0 10px 22px rgba(10,6,30,.28)}
.v-cours button.etape{position:absolute;height:92px;display:flex;align-items:center;justify-content:space-between}
.v-cours button.etape.g{flex-direction:row-reverse}
.v-cours .maison{flex:none;width:116px;height:87px}
.v-cours .maison svg{display:block;overflow:visible}
.v-cours .titre{flex:none;height:52px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px;border-radius:12px;background:#141126;color:#fbf5e6;line-height:1.2;white-space:nowrap}
.v-cours .titre b{font:800 14px var(--titre)}
.v-cours .titre small{font-size:12px;color:#c9c2e0}
/* Tout ce qui est au-dessus du niveau en cours est grisé (rien n’est grisé en mode « Tout débloquer »). */
.v-cours .route:not(.tout) .noeud.avenir{background:#cfccc6;border-color:#eeece8;color:#514f59}
.v-cours .route:not(.tout) .nom.avenir span{background:#dedcd7;border-color:#c6c3bd;color:#514f59}
.v-cours .route:not(.tout) .nom.avenir b{color:#514f59}
.v-cours .route:not(.tout) .palier.avenir{background:#dedcd7;border-color:#8b8992;color:#514f59}
.v-cours .route:not(.tout) .palier.avenir small{color:#514f59}
.v-cours .voile{position:absolute;left:0;width:375px;z-index:2;pointer-events:none}
.v-cours .voile i{position:absolute;inset:0;-webkit-backdrop-filter:blur(1.5px);backdrop-filter:blur(1.5px);-webkit-mask-image:linear-gradient(#000 65%,transparent);mask-image:linear-gradient(#000 65%,transparent)}
.v-cours .voile i:nth-child(2){-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);-webkit-mask-image:linear-gradient(#000 35%,transparent 75%);mask-image:linear-gradient(#000 35%,transparent 75%)}
.v-cours .voile i:nth-child(3){-webkit-backdrop-filter:blur(9px);backdrop-filter:blur(9px);-webkit-mask-image:linear-gradient(#000 15%,transparent 50%);mask-image:linear-gradient(#000 15%,transparent 50%)}
.v-cours .voile::after{content:'';position:absolute;inset:0;background:linear-gradient(var(--fond) 4%,color-mix(in srgb,var(--fond) 50%,transparent) 35%,transparent 70%)}
.v-cours button.etape:disabled{cursor:default}
.v-cours .bande{flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 14px;text-align:center;line-height:1.25}
.v-cours .bande b{font:800 20px var(--titre);text-transform:uppercase;letter-spacing:.03em;white-space:nowrap}
.v-cours .bande>span{font-size:12px;color:#c9c2e0}
.v-cours .bande .ligne{display:flex;align-items:center;justify-content:center;gap:10px;min-height:28px;margin-top:2px}
.v-cours .ligne em{font-style:normal;font-weight:700}
.v-cours .ligne i{font-style:normal;font-weight:800;padding:3px 10px;border-radius:999px;background:#ffc552;color:#1b1233}
.v-cours .horizon{position:absolute;left:0;top:0;width:375px}
.v-cours .horizon svg{display:block}
.amb-nuit .v-cours .horizon .st-bas{filter:brightness(.6)}
.v-cours .st-balai{transform-box:view-box;animation:st-balai 7s ease-in-out infinite alternate}
.v-cours .st-feu{transform-box:view-box;animation:st-feu 3.9s ease-out infinite backwards}
.v-cours .st-fusee{animation:st-fusee 3.9s ease-out infinite backwards}
.v-cours .st-clin{animation:st-clin 2.4s ease-in-out infinite}
.v-cours .route:not(.tout) .horizon *{animation-play-state:paused}
@keyframes st-balai{from{transform:rotate(-26deg)}to{transform:rotate(26deg)}}
@keyframes st-feu{0%,24%{opacity:0;transform:scale(.04)}27%{opacity:1;transform:scale(.18)}55%{opacity:1;transform:scale(.95)}90%{opacity:0;transform:translateY(12px) scale(1.12)}100%{opacity:0;transform:scale(1.12)}}
@keyframes st-fusee{0%{opacity:0;transform:translateY(150px)}3%{opacity:1}24%{opacity:1;transform:translateY(0)}27%,100%{opacity:0;transform:translateY(0)}}
@keyframes st-clin{50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.v-cours .horizon *{animation:none !important}.v-cours .st-fusee{opacity:0}}
`,
  }]);

  /* ---------- Concert : la page « boss » ---------- */
  ECRAN('concert', [{
    id: 'concert', nom: 'L’affiche du soir',
    idee: 'Une affiche en grand, puis la setlist posée comme une feuille : les morceaux, les deux critères et le score du concert.',
    html: (D, param) => {
      const c = concertDe(D, param), joue = c.etat === 'joue';
      return `<div class="u-corps">
        <div class="affiche"><button class="retour" data-go="cours" aria-label="Retour">${ico('retour', 20)}</button>
          <p class="sur">${c.etat === 'prochain' ? 'Prochain concert' : joue ? 'Concert joué' : 'En concert'}</p>
          <h2>${c.nom}</h2>${lieu(c.id, 'tc-page')}</div>
        <p class="expli">Un soir d’évaluation : tout ce que tu as appris jusqu’ici, enchaîné sur scène.</p>
        <section class="setlist"><h3>Au programme</h3>${c.morceaux.map((m, i) => `<button data-go="morceau:${c.id}"><i>${i + 1}</i><span><b>${m.nom}</b><small>${m.domaine}</small></span>${UI.etoiles(m.etoiles, 15)}</button>`).join('')}</section>
        <div class="criteres"><div><b>Temps</b><span>Le chrono tourne pendant chaque morceau</span></div><div><b>Précision</b><span>Chaque note juste et en place compte</span></div></div>
        <div class="score"><span><b>Score du concert</b><small>${joue ? 'Ton meilleur passage' : 'Pas encore joué'}</small></span>${UI.etoiles(joue ? moyenne(c) : 0, 28)}</div>
      </div><div class="pied"><button class="u-cta" data-go="morceau:${c.id}">${ico('lecture', 18)} Monter sur scène</button></div>`;
    },
    css: `
.v-concert{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-concert .affiche{position:relative;background:#141126;color:#fbf5e6;text-align:center;padding-top:18px}
.v-concert .affiche .retour{position:absolute;left:12px;top:12px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:1px solid #6b648f;color:#fbf5e6}
.v-concert .sur{font-size:12px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#ffc552;min-height:32px;line-height:32px}
.v-concert .affiche h2{font-size:30px;font-weight:800;text-transform:uppercase;letter-spacing:.02em;padding:12px 16px 14px}
.v-concert .expli{padding:14px 24px 0;text-align:center;font-size:13px;color:var(--doux)}
.v-concert .setlist{margin:14px 16px 0;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon);padding:12px 12px 4px}
.v-concert .setlist h3{font-size:13px;letter-spacing:.14em;text-transform:uppercase;text-align:center;padding-bottom:8px;border-bottom:2px solid var(--encre)}
.v-concert .setlist button{display:flex;align-items:center;gap:10px;width:100%;min-height:60px;padding:6px 0;border-bottom:1px solid var(--ligne)}
.v-concert .setlist button:last-child{border-bottom:0}
.v-concert .setlist i{flex:none;width:24px;font:800 20px var(--titre);font-style:normal;color:var(--accent);text-align:center}
.v-concert .setlist button>span:nth-child(2){flex:1;min-width:0;line-height:1.25}
.v-concert .setlist b{display:block;font-size:14px}
.v-concert .setlist small{display:block;font-size:12px;color:var(--doux)}
.v-concert .criteres{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 16px 0}
.v-concert .criteres div{border-top:3px solid var(--accent2);padding-top:6px;font-size:12px;line-height:1.35;color:var(--doux)}
.v-concert .criteres b{display:block;font-size:14px;color:var(--encre)}
.v-concert .score{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:14px 16px 16px;padding:12px 14px;border:2px dashed var(--ligne);border-radius:var(--rayon)}
.v-concert .score b,.v-concert .score small{display:block}
.v-concert .score small{font-size:12px;color:var(--doux)}
.v-concert .pied{flex:none;padding:10px 16px 18px;border-top:1px solid var(--ligne)}
`,
  }]);

  /* ---------- Morceau : sur scène ---------- */
  ECRAN('morceau', [{
    id: 'morceau', nom: 'Sous les projecteurs',
    idee: 'La salle s’éteint : il ne reste que le morceau, le chrono, la jauge de précision et la tablature sous la lumière.',
    html: (D, param) => {
      const c = concertDe(D, param), n = c.morceaux.length, m = c.morceaux[1], t = D.exercice.tab.split(' ');
      return `<svg class="lumiere" viewBox="0 0 375 812" width="375" height="812" aria-hidden="true"><path d="M20 0h36l190 440H-20zM319 0h36l40 440H129z" fill="#ffe3a3" opacity=".07"/></svg>
        <header><button data-go="concert:${c.id}" aria-label="Quitter le concert">${ico('fermer', 20)}</button><span><b>${c.nom}</b><small>Morceau 2 sur ${n}</small></span><i></i></header>
        <div class="segments" aria-hidden="true">${c.morceaux.map((_, i) => `<i class="${i < 1 ? 'fait' : i === 1 ? 'ici' : ''}"></i>`).join('')}</div>
        <div class="u-corps"><h2>${m.nom}</h2><p class="consigne">${D.exercice.consigne}</p>
          <div class="mesures"><div><small>Chrono</small><b>0:47</b></div><div class="jauge"><small>Précision</small>
            <svg viewBox="0 0 140 72" width="140" height="72" role="img" aria-label="Précision 91 %"><path d="M10 66a60 60 0 0 1 120 0" fill="none" stroke="#38325c" stroke-width="10" stroke-linecap="round"/><path d="M10 66a60 60 0 0 1 120 0" fill="none" stroke="var(--or)" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="91 100"/><text x="70" y="64" text-anchor="middle" font-size="26" font-weight="800" fill="#fbf5e6">91 %</text></svg></div></div>
          <div class="partition">${AIDE.tab(t.slice(0, 8).join(' '), { largeur: 319, actif: 2, accent: 'var(--or)' })}${AIDE.tab(t.slice(8).join(' '), { largeur: 319, accent: 'var(--or)' })}</div>
          <p class="tempo">${D.exercice.bpm} BPM</p></div>
        <div class="pied"><button class="u-cta" data-go="resultat:${c.id}">Terminer le morceau</button></div>
        <svg class="salle" viewBox="0 0 375 34" width="375" height="34" aria-hidden="true">${Array.from({ length: 17 }, (_, i) => `<circle cx="${i * 24}" cy="${28 + ((i * 7) % 5)}" r="${13 + (i % 3)}" fill="#04030a"/>`).join('')}</svg>`;
    },
    css: `
.v-morceau.ecran{display:flex;flex-direction:column;overflow:hidden;position:relative;background:#0f0c1f;color:#fbf5e6}
.v-morceau .lumiere,.v-morceau .salle{position:absolute;left:0;pointer-events:none}
.v-morceau .lumiere{top:0}
.v-morceau .salle{bottom:0}
.v-morceau header{flex:none;position:relative;display:flex;align-items:center;gap:10px;padding:16px 16px 10px;text-align:center}
.v-morceau header button{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:1px solid #6b648f}
.v-morceau header span{flex:1;min-width:0;line-height:1.3}
.v-morceau header b,.v-morceau header small{display:block}
.v-morceau header b{font-size:13px;letter-spacing:.12em;text-transform:uppercase}
.v-morceau header small{font-size:12px;color:#ffc552;font-weight:700}
.v-morceau header i{width:44px}
.v-morceau .segments{flex:none;display:flex;gap:6px;padding:0 16px}
.v-morceau .segments i{flex:1;height:4px;border-radius:2px;background:#38325c}
.v-morceau .segments .fait{background:#ffc552}
.v-morceau .segments .ici{background:#fbf5e6}
.v-morceau .u-corps{position:relative;padding:18px 16px 0;text-align:center}
.v-morceau h2{font-size:23px;font-weight:800}
.v-morceau .consigne{padding-top:6px;font-size:14px;color:#c9c2e0}
.v-morceau .mesures{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:end;margin-top:18px}
.v-morceau .mesures small{display:block;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#a9a1c8}
.v-morceau .mesures b{display:block;font:800 52px/1.1 var(--titre);font-variant-numeric:tabular-nums}
.v-morceau .jauge svg{display:block;margin:4px auto 0}
.v-morceau .partition{margin-top:20px;padding:10px 11px 4px;border-radius:var(--rayon);background:#1d1936;border:1px solid #38325c;color:#fbf5e6}
.v-morceau .tempo{margin-top:12px;font-size:12px;font-weight:700;color:#a9a1c8}
.v-morceau .pied{flex:none;position:relative;padding:10px 16px 44px}
`,
  }]);

  /* ---------- Résultat : fin de concert ---------- */
  const EXEMPLES = [{ e: 2, t: 84, p: 92 }, { e: 3, t: 58, p: 97 }, { e: 2, t: 101, p: 88 }, { e: 2, t: 72, p: 90 }];
  const duree = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  ECRAN('resultat', [{
    id: 'resultat', nom: 'Le rappel',
    idee: 'Les étoiles tombent sur la scène, puis le bilan : temps, précision, détail par morceau et le disque gagné.',
    html: (D, param) => {
      const c = concertDe(D, param), r = c.morceaux.map((m, i) => ({ ...m, ...EXEMPLES[i % 4] }));
      const note = Math.round(r.reduce((s, m) => s + m.e, 0) / r.length), temps = r.reduce((s, m) => s + m.t, 0), prec = Math.round(r.reduce((s, m) => s + m.p, 0) / r.length);
      return `<div class="u-corps">
        <div class="final"><p class="sur">Fin du concert</p><h2>${c.nom}</h2>
          <svg viewBox="0 0 343 112" width="100%" role="img" aria-label="${note} étoiles sur 3"><path d="M130 0h83l60 112H70z" fill="#ffe3a3" opacity=".09"/>${etoile(91, 68, 28, note >= 1)}${etoile(171.5, 54, 40, note >= 2)}${etoile(252, 68, 28, note >= 3)}</svg>
          <div class="chiffres"><div><b>${duree(temps)}</b><span>Temps</span></div><div><b>${prec} %</b><span>Précision</span></div></div></div>
        <div class="disque">${UI.disque('r', { ...(D.disques.find((q) => q.concert === c.id) || D.disques[0]), obtenu: true }, 72)}
          <span><small>Récompense</small><b>${(D.disques.find((q) => q.concert === c.id) || D.disques[0]).nom}</b><span>${c.nom}</span></span></div>
        <section class="detail">${r.map((m) => `<div><span><b>${m.nom}</b><small>${duree(m.t)} · précision ${m.p} %</small></span>${UI.etoiles(m.e, 15)}</div>`).join('')}</section>
      </div><div class="pied"><button class="rejouer" data-go="morceau:${c.id}">Rejouer</button><button class="u-cta" data-go="cours">Reprendre la route</button></div>`;
    },
    css: `
.v-resultat{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-resultat .final{background:#141126;color:#fbf5e6;text-align:center;padding:22px 16px 16px}
.v-resultat .sur{font-size:12px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#ffc552}
.v-resultat .final h2{font-size:26px;font-weight:800;text-transform:uppercase;padding-top:4px}
.v-resultat .final svg{display:block;margin-top:8px}
.v-resultat .chiffres{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:10px;border-top:1px solid #38325c;padding-top:10px}
.v-resultat .chiffres div+div{border-left:1px solid #38325c}
.v-resultat .chiffres b{display:block;font:800 30px/1.15 var(--titre)}
.v-resultat .chiffres span{font-size:12px;color:#c9c2e0;font-weight:700}
.v-resultat .disque{display:flex;align-items:center;gap:14px;margin:14px 16px 0;padding:10px 14px;background:var(--carte);border:2px solid var(--or);border-radius:var(--rayon)}
.v-resultat .disque svg{flex:none}
.v-resultat .disque>span{min-width:0;line-height:1.3}
.v-resultat .disque small,.v-resultat .disque b,.v-resultat .disque span span{display:block}
.v-resultat .disque small{font-size:12px;font-weight:700;color:var(--doux)}
.v-resultat .disque b{font:800 20px var(--titre)}
.v-resultat .disque span span{font-size:13px}
.v-resultat .detail{margin:6px 16px 8px}
.v-resultat .detail div{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:54px;padding:6px 0;border-bottom:1px solid var(--ligne)}
.v-resultat .detail div>span:first-child{flex:1;min-width:0;line-height:1.3}
.v-resultat .detail b,.v-resultat .detail small{display:block}
.v-resultat .detail b{font-size:14px}
.v-resultat .detail small{font-size:12px;color:var(--doux)}
.v-resultat .pied{flex:none;display:grid;grid-template-columns:110px minmax(0,1fr);gap:10px;padding:10px 16px 18px;border-top:1px solid var(--ligne)}
.v-resultat .rejouer{min-height:52px;border-radius:999px;border:2px solid var(--ligne);text-align:center;font-weight:800}
`,
  }]);
})();
