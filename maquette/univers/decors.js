// Les quatre univers : objets au bord de la route, salles de concert, ciels et sols. Sans personnages.
const DECORS = (() => {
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
  // Un pin : trois étages, éclairés par la droite.
  const pin = (x, y, h) => { const f = (v) => v.toFixed(1); return R(f(x - h * 0.03), f(y - h * 0.16), f(h * 0.06), f(h * 0.16), '#5a3a26') + [[0.12, 0.27, 0.42], [0.36, 0.21, 0.36], [0.6, 0.15, 0.4]].map(([b, l, k]) => P(`M${f(x - h * l)} ${f(y - h * b)}L${f(x)} ${f(y - h * (b + k))}L${f(x + h * l)} ${f(y - h * b)}Q${f(x)} ${f(y - h * (b - 0.05))} ${f(x - h * l)} ${f(y - h * b)}z`, '#2f5743') + P(`M${f(x)} ${f(y - h * (b + k))}L${f(x + h * l)} ${f(y - h * b)}Q${f(x + h * l * 0.5)} ${f(y - h * (b - 0.03))} ${f(x + h * 0.02)} ${f(y - h * (b - 0.02))}z`, '#4a7a58')).join(''); };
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
    // Camping : une bâche tendue entre deux pins, une petite scène en planches.
    camping: () => pin(20, 116, 104) + pin(142, 116, 96) + P('M22 44Q80 66 138 44L128 74Q80 58 32 74z', '#d98a35') + P('M22 44Q80 66 138 44L135 53Q80 73 25 53z', '#f0b45c')
      + R(34, 100, 92, 14, '#8a5a34', 2) + T('M34 105H126M50 100v14M68 100v14M86 100v14M104 100v14', '#5f3b20', 1.2) + R(38, 82, 14, 18, '#2b2430', 2) + C(45, 91, 5, '#5c5266') + R(108, 82, 14, 18, '#2b2430', 2) + C(115, 91, 5, '#5c5266')
      + T('M80 100V78', '#d9dce6', 2) + C(80, 76, 3, '#d9dce6') + ampoules(28, 50, 132, 50, 11, 9),
    // Refuge : un chalet en rondins, fenêtres allumées, bois empilé.
    refuge: () => `<ellipse cx="72" cy="119" rx="82" ry="11" fill="#5f9cb0"/>` + T('M20 121h26M60 125h30M104 120h22', '#b5dbe2', 1.8) + R(26, 62, 108, 54, '#8a5230') + Array.from({ length: 6 }, (_, i) => T(`M26 ${70 + i * 9}H134`, '#6a3c20', 1.6)).join('') + P('M12 66L80 14l68 52z', '#8a5230') + T('M10 68L80 14l70 54', '#4a2c22', 9) + T('M12 63L80 10l68 53', '#b5633a', 3)
      + R(108, 18, 12, 24, '#7d7b80') + T('M114 14q-6-6 0-10t0-8', '#e9e6ee', 3, 'opacity=".55"') + C(80, 46, 9, LUM, 'stroke="#4a2c22" stroke-width="2.5"') + T('M80 37v18M71 46h18', '#4a2c22', 1.4)
      + fen(36, 76, 22, 20, '#4a2c22') + fen(102, 76, 22, 20, '#4a2c22') + R(68, 78, 24, 38, '#4a2c22', 2) + R(71, 81, 18, 35, LUM, 1) + C(86, 99, 1.6, '#4a2c22')
      + [0, 1, 2, 3].map((i) => C(8 + i * 8, 111, 4.5, '#c08a58', 'stroke="#6a3c20" stroke-width="1.5"')).join('') + [0, 1, 2].map((i) => C(12 + i * 8, 103, 4.5, '#c98f5c', 'stroke="#6a3c20" stroke-width="1.5"')).join(''),
    // La clairière : le grand feu, des bancs en rondins, des guirlandes entre les pins.
    clairiere: () => pin(12, 116, 112) + pin(148, 116, 112) + pin(34, 112, 84) + pin(126, 112, 80) + ampoules(16, 34, 80, 26, 10, 6) + ampoules(80, 26, 144, 34, 10, 6)
      + `<ellipse cx="80" cy="96" rx="50" ry="36" fill="#ffb347" opacity=".22"/><ellipse cx="80" cy="98" rx="32" ry="26" fill="#ffd27a" opacity=".3"/>`
      + P('M80 38c18 20 26 34 24 50c-1 14-11 20-24 20s-23-6-24-20c-1-10 5-18 10-26c1 8 4 12 7 12c-3-14 0-24 7-36z', '#f0742b') + P('M80 60c10 12 15 21 14 31c-1 10-7 15-14 15s-13-5-14-14c0-7 4-12 7-17c1 5 2 7 4 7c-1-8 0-15 3-22z', '#ffb93c') + P('M80 80c5 6 7 10 7 15a7 8 0 0 1-14 0c0-5 4-9 7-15z', '#fff0b8')
      + T('M54 112L106 100M106 112L54 100', '#5f3b20', 7) + T('M54 112L106 100M106 112L54 100', '#8a5a34', 3) + [[22, 108], [112, 108]].map(([x, y]) => R(x, y, 28, 8, '#9a6a40', 4) + C(x + 26, y + 4, 4, '#d3a676')).join(''),
    // Guinguette sur pilotis, store rayé et ampoules.
    guinguette: () => [28, 60, 92, 126].map((x) => T(`M${x} 88V116`, '#7a5638', 4)).join('') + R(18, 84, 124, 7, '#b98a5a', 2) + R(30, 46, 100, 38, '#f7efdf') + R(38, 56, 60, 28, '#1f5f6b') + R(38, 74, 60, 10, '#c98f5c') + R(104, 54, 18, 30, '#2b8a93', 2) + C(118, 70, 1.5, LUM)
      + P('M22 34H138L146 52H14z', '#fff') + [0, 2, 4, 6].map((i) => P(`M${22 + i * 14.5} 34h14.500l${(-3.5 + i) * 0.9 + 1} 18h-16.500z`, '#ef6f55')).join('') + R(46, 14, 68, 18, '#1f5f6b', 5) + texte(81, 27, 'BUVETTE', 9.5, '#ffe9b0', 2)
      + [48, 64, 80].map((x) => R(x, 66, 5, 8, ['#ffc552', '#ef6f55', '#8fe3d2'][(x / 16) % 3 | 0], 1)).join('') + ampoules(4, 40, 30, 36, 6, 3) + ampoules(130, 36, 156, 40, 6, 3) + T('M4 40V116M156 40V116', '#7a5638', 2.5),
    // Ponton : une scène flottante sous une voile.
    ponton: () => `<ellipse cx="80" cy="112" rx="74" ry="7" fill="#fff" opacity=".35"/>` + R(14, 92, 132, 14, '#b98a5a', 3) + T('M14 98H146', '#8f6438', 1.5) + [28, 54, 80, 106, 132].map((x) => T(`M${x} 92v14`, '#8f6438', 1.2)).join('') + [24, 66, 108].map((x) => R(x, 104, 28, 9, '#2b8a93', 4)).join('')
      + T('M30 92V22M130 92V36', '#6b4a3a', 4) + P('M30 20Q74 42 134 32L126 58Q78 58 30 44z', '#fff') + P('M30 20Q74 42 134 32L131 42Q76 51 30 31z', '#ef6f55') + R(40, 72, 16, 20, '#24343c', 2) + C(48, 82, 6, '#51707a') + R(104, 72, 16, 20, '#24343c', 2) + C(112, 82, 6, '#51707a') + T('M80 92V68', '#24343c', 2) + C(80, 66, 3, '#24343c'),
    // Le phare sur son rocher, avec sa petite scène.
    phare: () => P('M108 34L4 8v34zM108 34L160 18v32z', '#fff3c0', 'opacity=".5"') + P('M20 116Q30 92 62 96Q74 84 100 88Q140 86 150 116z', '#6d7a80') + P('M20 116Q30 100 58 104Q84 96 104 102Q130 98 140 116z', '#8a979b')
      + P('M94 96L99 44h18l5 52z', '#fff') + P('M97.500 60h21l1.200 13H96.200zM95 84h26l1.200 12H94z', '#e2523f') + R(96, 40, 24, 5, '#37474f', 1) + R(101, 26, 14, 14, '#fff3c0') + T('M101 26v14M108 26v14M115 26v14', '#37474f', 1.5) + P('M98 26L108 14l10 12z', '#e2523f') + R(105, 88, 7, 9, '#37474f', 2)
      + R(26, 92, 58, 8, '#b98a5a', 2) + T('M30 92V62M80 92V66', '#6b4a3a', 2.5) + ampoules(30, 62, 80, 66, 7, 6) + T('M54 92V76', '#24343c', 2) + C(54, 74, 2.6, '#24343c'),
    // Station de radio perdue dans le désert.
    station: () => T('M124 116L136 6L148 116M127 88h18M129 64h14M131 42h10M127 88l16-24M145 88l-16-24M129 64l12-22M143 64l-12-22', '#b8a9ea', 2) + C(136, 5, 3.5, '#ff5d6c') + C(136, 5, 9, '#ff5d6c', 'opacity=".3"') + [16, 25].map((r) => T(`M${136 - r} ${5 - r * 0.5}a${r} ${r} 0 0 0 0 ${r}M${136 + r} ${5 - r * 0.5}a${r} ${r} 0 0 1 0 ${r}`, '#8fe3d2', 2, 'opacity=".7"')).join('')
      + R(14, 62, 100, 54, '#8b5a86') + R(10, 56, 108, 8, '#5d3a68', 2) + R(24, 34, 74, 20, '#1b1440', 5, 'stroke="#ff7ab8" stroke-width="2.5"') + texte(62, 48.5, 'ON AIR', 11, '#ffd3ea', 2) + T('M36 56v-2M86 56v-2', '#5d3a68', 3)
      + fen(22, 74, 40, 22, '#3a2450') + R(74, 76, 24, 40, '#3a2450', 2) + R(78, 80, 16, 14, LUM, 1) + C(94, 100, 1.6, LUM) + T('M14 104H72', '#6e446e', 1.5),
    // Le grand radiotélescope, tourné vers le ciel.
    telescope: () => R(38, 104, 84, 12, '#4a3f7c', 3) + T('M54 104L80 70L106 104M62 94h36M70 84h20M54 104L90 84M106 104L70 84', '#b8a9ea', 3) + C(80, 70, 7, '#6a5cae')
      + `<g transform="rotate(-24 80 52)">${P('M18 40Q80 104 142 40z', '#e9e5fb')}${P('M80 72Q122 70 142 40H80z', '#bdb2e6')}<ellipse cx="80" cy="40" rx="62" ry="13" fill="#8d80cf"/><ellipse cx="80" cy="41" rx="50" ry="9" fill="#6a5cae"/>${T('M40 40L80 4L120 40M80 4V46', '#f4f1ff', 2)}${C(80, 3, 5, '#ff7ab8')}${C(80, 3, 11, '#ff7ab8', 'opacity=".3"')}</g>`
      + [54, 70, 86, 102].map((x) => R(x, 107, 5, 5, LUM, 1)).join(''),
    // Club en sous-sol : voûte de pierre et lumière bleue.
    club: () => R(22, 30, 116, 86, '#4d5478') + R(18, 24, 124, 9, '#343a5c', 2) + Array.from({ length: 24 }, (_, i) => R(26 + (i % 6) * 19 + (Math.floor(i / 6) % 2) * 6, 38 + Math.floor(i / 6) * 19, 12, 7, '#636a90', 2)).join('')
      + P('M42 116V82a38 38 0 0 1 76 0v34z', '#8d92b4') + P('M50 116V83a30 30 0 0 1 60 0v33z', '#0f1c4d') + P('M56 116V86a24 24 0 0 1 48 0v30z', '#2b59c8') + P('M64 116V92a16 16 0 0 1 32 0v24z', '#6fa4ff')
      + T('M52 109h56M58 102h44M64 95h32', '#bcd6ff', 2) + T('M50 83a30 30 0 0 1 60 0', '#63d6bd', 2.5)
      + R(50, 33, 60, 17, '#0f1c4d', 5, 'stroke="#6fa4ff" stroke-width="2"') + texte(80, 45.5, 'CAVE', 11, '#dbe8ff', 4)
      + [32, 128].map((x) => C(x, 78, 9, '#6fa4ff', 'opacity=".35"') + R(x - 4, 72, 8, 12, '#cfe0ff', 3) + T(`M${x} 66v6`, '#2b2f48', 2)).join(''),
    // Théâtre à fronton, colonnes et lanternes.
    theatre: () => R(20, 46, 120, 70, '#f1e4c8') + P('M12 46L80 8l68 38z', '#f1e4c8', 'stroke="#c9a45c" stroke-width="3" stroke-linejoin="round"') + C(80, 31, 9, '#8d2338', 'stroke="#c9a45c" stroke-width="2"') + C(80, 31, 3, LUM)
      + R(14, 46, 132, 9, '#c9a45c', 1) + R(22, 57, 116, 8, '#8d2338') + [42, 74, 106].map((x) => P(`M${x} 108V80a6 6 0 0 1 12 0v28z`, '#8d2338') + P(`M${x + 2.5} 108V81a3.5 3.5 0 0 1 7 0v27z`, LUM)).join('')
      + [26, 58, 90, 122].map((x) => R(x, 68, 11, 40, '#fbf5e6') + T(`M${x + 3.5} 70v36M${x + 7.5} 70v36`, '#d8c8a4', 1) + R(x - 2, 65, 15, 4, '#c9a45c') + R(x - 2, 106, 15, 4, '#c9a45c')).join('')
      + R(14, 110, 132, 6, '#a89b84') + [[8, 84], [152, 84]].map(([x, y]) => T(`M${x} 116V${y}`, '#3a2a35', 2.5) + C(x, y - 5, 10, LUM, 'opacity=".35"') + R(x - 4, y - 11, 8, 11, '#ffe9b0', 2) + P(`M${x - 6} ${y - 11}h12l-6-6z`, '#3a2a35')).join(''),
    // Le vieux moulin et sa roue.
    moulin: () => '<ellipse cx="60" cy="116" rx="76" ry="8" fill="#5f9cb0"/>' + R(58, 46, 78, 70, '#d9c7a4') + P('M50 50L97 14L144 50z', '#7a4030') + Array.from({ length: 9 }, (_, i) => R(62 + (i % 3) * 26 + (Math.floor(i / 3) % 2) * 8, 60 + Math.floor(i / 3) * 18, 12, 6, '#c2ad86', 2)).join('') + fen(80, 58, 16, 18, '#5a3626') + fen(108, 58, 16, 18, '#5a3626') + R(94, 86, 20, 30, '#5a3626', 2) + R(97, 89, 14, 16, LUM, 1)
      + C(44, 80, 33, 'none', 'stroke="#6b4228" stroke-width="6"') + C(44, 80, 23, 'none', 'stroke="#8a5a36" stroke-width="2.5"') + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, x = Math.cos(a), y = Math.sin(a); return T(`M44 80L${(44 + x * 32).toFixed(1)} ${(80 + y * 32).toFixed(1)}`, '#6b4228', 3) + T(`M${(44 + x * 36 - y * 7).toFixed(1)} ${(80 + y * 36 + x * 7).toFixed(1)}L${(44 + x * 36 + y * 7).toFixed(1)} ${(80 + y * 36 - x * 7).toFixed(1)}`, '#8a5a36', 5); }).join('') + C(44, 80, 6, '#4a2c1c') + ampoules(60, 50, 136, 50, 6, 7),
    // La scierie : grand hangar ouvert, troncs empilés, scène au fond.
    scierie: () => R(18, 48, 124, 68, '#6b4632') + P('M8 52L80 20L152 52z', '#8d3b2c') + P('M8 52L80 20L152 52L148 58L80 28L12 58z', '#6b2a20') + R(34, 60, 92, 56, '#2a1c1e') + P('M56 60L44 116H84zM104 60L76 116H116z', '#ffd98a', 'opacity=".28"') + R(46, 100, 68, 8, '#b98a5a', 2) + R(52, 82, 16, 18, '#4d5a4f', 2) + C(60, 91, 6, '#262f29') + R(92, 82, 16, 18, '#4d5a4f', 2) + C(100, 91, 6, '#262f29') + T('M80 100V80', '#d9d2c4', 2) + C(80, 78, 2.8, '#d9d2c4')
      + [[8, 110], [22, 110], [15, 98], [140, 110], [154, 110], [147, 98]].map(([x, y]) => C(x, y, 7, '#b5793f') + C(x, y, 4, 'none', 'stroke="#e0b47c" stroke-width="1.6"')).join('') + ampoules(34, 60, 126, 60, 6, 8),
    // Le kiosque à musique : huit pans, colonnes fines, lampions.
    kiosque: () => '<ellipse cx="80" cy="115" rx="74" ry="7" fill="#6b5a34" opacity=".45"/>' + R(22, 98, 116, 17, '#c9b48c', 2) + R(22, 98, 116, 5, '#e6d6b2', 2) + R(62, 104, 36, 12, '#a8916a', 1) + T('M62 108H98M62 112H98', '#8a7450', 1.2) + R(34, 52, 92, 46, '#3a2a24', 0, 'opacity=".35"')
      + P('M60 98L80 54L100 98z', '#ffd98a', 'opacity=".35"') + [30, 52, 104, 126].map((x) => R(x, 48, 5, 50, '#f4ead2') + R(x - 1.5, 94, 8, 4, '#d8c8a4')).join('') + T('M35 84H52M109 84H126M35 90H52M109 90H126', '#f4ead2', 2) + P('M14 50Q48 40 66 18H94Q112 40 146 50z', '#2f6b57') + P('M94 18Q112 40 146 50H104Q98 34 84 18z', '#1f4c3e') + R(16, 48, 128, 6, '#e8b04a', 2) + R(70, 10, 20, 9, '#f4ead2', 1) + P('M66 11Q80 0 94 11z', '#2f6b57') + T('M80 4V-4', '#e8b04a', 2.5) + ampoules(32, 58, 128, 58, 8, 7) + T('M80 98V78', '#24343c', 2) + C(80, 76, 3, '#24343c'),
    // La crique : une arche de roche, une barque, un feu.
    crique: () => '<ellipse cx="80" cy="114" rx="78" ry="8" fill="#e8cf97"/>' + P('M4 116Q2 40 40 24Q84 4 128 26Q160 44 156 116H122Q126 66 82 60Q42 64 42 116z', '#b98564') + P('M128 26Q160 44 156 116H122Q126 82 108 68Q134 62 128 26z', '#96664c') + P('M36 28Q84 4 128 26Q112 32 96 26Q80 36 64 28Q50 36 36 28z', '#7fa05a') + P('M54 116Q50 74 82 70Q114 74 112 116z', '#8fdcd8', 'opacity=".55"') + R(56, 100, 52, 7, '#b98a5a', 2) + T('M82 100V84', '#24343c', 2) + C(82, 82, 2.8, '#24343c') + R(62, 88, 11, 12, '#24343c', 2) + R(92, 88, 11, 12, '#24343c', 2) + ampoules(46, 78, 118, 78, -4, 7) + P('M8 108H40L34 118H14z', '#d9483f') + T('M8 108H40', '#fff', 2),
    // L'observatoire : coupole fendue, télescope.
    observatoire: () => '<ellipse cx="80" cy="115" rx="70" ry="6" fill="#1c1440" opacity=".6"/>' + R(34, 70, 92, 46, '#8d7fc4') + R(102, 70, 24, 46, '#6f61a8') + P('M28 72a52 54 0 0 1 104 0z', '#d5cdf2') + P('M96 22a52 54 0 0 1 36 50H108Q112 44 96 22z', '#a79bd6') + P('M66 72Q66 36 80 18Q92 22 94 28Q86 48 88 72z', '#241a4a') + `<g transform="rotate(24 80 46)">${R(74, 6, 13, 46, '#ffb84d', 3)}${R(72, 2, 17, 8, '#ffe0a3', 2)}</g>` + R(28, 70, 104, 6, '#5a4c92', 2) + [44, 62, 104].map((x) => fen(x, 84, 11, 15, '#3a2d6e')).join('') + R(78, 88, 18, 28, '#3a2d6e', 2) + R(81, 91, 12, 14, LUM, 1),
    // Le toit-terrasse : scène entre les cheminées, guirlandes.
    toit: () => R(22, 66, 116, 50, '#5a5488') + R(16, 60, 128, 9, '#8b84b8', 2) + Array.from({ length: 12 }, (_, i) => R(30 + (i % 6) * 18, 78 + Math.floor(i / 6) * 18, 9, 11, i % 3 ? LUM : '#3b3668', 1)).join('') + T('M34 60V24M126 60V24', '#d5d2dc', 2.5) + ampoules(34, 24, 126, 24, 9, 10) + ampoules(34, 34, 126, 34, 7, 9) + R(118, 34, 22, 20, '#a4533f', 3) + P('M115 36L129 24L143 36z', '#6d3228') + T('M121 54V60M137 54V60', '#6d3228', 2.5) + R(56, 52, 46, 8, '#b98a5a', 2) + R(60, 38, 12, 14, '#24203f', 2) + C(66, 45, 4, '#7d76ad') + R(86, 38, 12, 14, '#24203f', 2) + C(92, 45, 4, '#7d76ad') + T('M79 52V36', '#f4efe4', 2) + C(79, 34, 2.8, '#f4efe4') + P('M22 60q4-12 9 0zM40 60q3-9 7 0z', '#5f9a68'),
    // Le glacier : une salle ouverte dans la glace.
    glacier: () => '<ellipse cx="80" cy="115" rx="76" ry="6" fill="#fff"/>' + P('M4 116L16 54L34 66L50 22L70 44L92 8L110 40L128 26L142 64L156 116z', '#a9d6e8') + P('M92 8L110 40L128 26L142 64L156 116H112z', '#7fb6d0') + P('M50 22L70 44L62 62L44 56zM92 8L104 36L88 44L78 34zM16 54L28 62L22 80z', '#e4f6fb') + P('M44 116L56 66L80 54L106 68L116 116z', '#123a63') + P('M56 116L64 74L80 66L98 76L104 116z', '#1f6d96') + R(56, 102, 48, 7, '#e4f6fb', 2) + T('M80 102V84', '#fff', 2) + C(80, 82, 2.8, '#fff') + R(62, 88, 10, 14, '#0c2745', 2) + R(88, 88, 10, 14, '#0c2745', 2) + ampoules(54, 74, 106, 76, 5, 7),
    // Le stade : grand anneau éclairé, quatre mâts.
    stade: () => [[14, 20], [146, 20], [36, 8], [124, 8]].map(([x, y]) => T(`M${x} ${y}V104`, '#8f94c4', 2.4) + C(x, y, 13, '#fff3c9', 'opacity=".25"') + R(x - 8, y - 5, 16, 9, '#3a3f70', 2) + [-5, 0, 5].map((k) => C(x + k, y - 0.5, 1.8, '#fffbe8')).join('')).join('')
      + P('M6 62V98Q6 116 80 116T154 98V62z', '#7b80b4') + P('M6 62V98Q6 116 80 116V62z', '#a9add4', 'opacity=".45"') + Array.from({ length: 13 }, (_, i) => { const x = 13 + i * 11, k = 15 * Math.sqrt(Math.max(0, 1 - ((x - 80) / 76) ** 2)); return R(x - 2.5, (70 + k).toFixed(1), 5, 16, LUM, 2); }).join('')
      + '<ellipse cx="80" cy="62" rx="74" ry="17" fill="#eef0fa"/><ellipse cx="80" cy="63" rx="62" ry="12" fill="#2b2c5e"/><ellipse cx="80" cy="66" rx="44" ry="6" fill="#3f8a5a"/>' + Array.from({ length: 90 }, (_, i) => { const a = i * 2.399, k = 0.74 + (i % 5) * 0.05; return C((80 + Math.cos(a) * 62 * k).toFixed(1), (63 + Math.sin(a) * 12 * k).toFixed(1), 1, ['#ffe9b0', '#ff9fb4', '#8fe3d2', '#fff'][i % 4]); }).join('')
      + R(56, 92, 48, 22, '#1c1a3c', 4, 'stroke="#ffc552" stroke-width="2"') + texte(81, 107, 'STADE', 11, '#ffe9b0', 2),
    // Bar d'altitude : terrasse en bois sous la neige.
    altitude: () => P('M4 116Q40 104 80 108T156 116z', '#fff') + R(30, 56, 100, 54, '#8a5a3c') + Array.from({ length: 5 }, (_, i) => T(`M30 ${64 + i * 10}H130`, '#6a4028', 1.4)).join('') + P('M16 60L80 18L144 60z', '#6a4028') + P('M10 60Q14 48 80 10Q146 48 150 60Q140 66 134 58Q120 62 112 50L80 28L46 52Q38 62 28 58Q20 66 10 60z', '#fff')
      + fen(38, 70, 26, 20, '#4a2c22') + fen(96, 70, 26, 20, '#4a2c22') + R(70, 74, 20, 36, '#4a2c22', 2) + R(73, 77, 14, 18, LUM, 1) + R(20, 100, 120, 8, '#b98a5a', 2) + [28, 54, 106, 132].map((x) => T(`M${x} 108V116`, '#8f6438', 3)).join('') + ampoules(20, 66, 140, 66, 6, 10) + T('M146 116L152 62M152 116L156 64', '#d9483f', 3),
    // L'igloo : une scène de glace éclairée de l'intérieur.
    igloo: () => '<ellipse cx="80" cy="113" rx="74" ry="7" fill="#fff"/>' + C(80, 90, 62, '#8fe3f0', 'opacity=".18"') + P('M20 114a60 66 0 0 1 120 0z', '#d5ecf6') + P('M80 48a60 66 0 0 1 60 66H104z', '#aed3e6') + T('M27 84Q80 74 133 84M40 64Q80 56 120 64M22 100H48M112 100H138M80 48V60M58 54V68M102 54V68M48 68V80M112 68V80M36 82V98M124 82V98', '#8fbdd4', 1.8)
      + P('M50 114V98a30 30 0 0 1 60 0V114z', '#7aa9c4') + P('M57 114V98a23 23 0 0 1 46 0V114z', '#1f4a78') + P('M57 114V104q23-8 46 0V114z', '#6fd6e8') + T('M80 106V90', '#fff', 2) + C(80, 88, 3, '#fff') + ampoules(57, 92, 103, 92, -8, 5),
    // Le sommet : un dernier piton, une scène, le drapeau.
    sommet: () => P('M4 116L52 58L66 70L98 12L128 62L138 54L158 116z', '#7d93b4') + P('M98 12L128 62L138 54L158 116H112z', '#5f7699') + P('M98 12L78 48l9-3l8 8l10-9l12 8zM52 58L36 77l8-2l7 6l8-7l7 3v-7zM138 54l-7 12l7-1l8 6z', '#fff') + T('M98 12V-8', '#4a3a42', 2) + P('M98-8l20 6l-20 7z', '#d9483f')
      + P('M14 116Q50 98 92 104T146 116z', '#fff') + R(38, 94, 64, 9, '#b98a5a', 2) + T('M42 94V70M98 94V70', '#6b4a3a', 2.5) + ampoules(42, 70, 98, 70, 7, 7) + T('M70 94V80', '#24343c', 2) + C(70, 78, 2.8, '#24343c'),
  };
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
  Object.assign(OBJETS, {
    // Forêt
    pin: { b: [-13, -48, 26, 50], s: (v = 0) => ombre(11) + pin(0, 0, 40 + (v % 3) * 4) },
    erable: { b: [-13, -38, 26, 40], s: (v = 0) => UI.arbre(0, 0, 38, v % 7, { touffes: 20, tons: [['#a8441f', '#cf6a28', '#eb9a3c'], ['#a3701a', '#cf9a2a', '#ecc353'], ['#8a2f22', '#b9482d', '#dd7446']][v % 3] }) },
    tente: { b: [-19, -25, 40, 27], s: (v = 0) => { const [a, b] = [['#e0a33a', '#b57a1f'], ['#3f8a86', '#2b6562'], ['#c9553c', '#983b28']][v % 3]; return ombre(18) + P('M-17 0L-3-22L20-6L11 0z', b) + P('M-17 0L-3-22L11 0z', a) + P('M-8 0L-3-15L2 0z', '#3a2a2a') + T('M-3-22V-25', '#5a3a2a', 1.6); } },
    cabane: { b: [-24, -42, 48, 44], s: () => pignon(28, 18, 12, 15, '#9a6238', '#6f4424', '#4f3a34', `${Array.from({ length: 3 }, (_, i) => T(`M-20 ${-4 - i * 5}H8`, '#7a4a28', 1)).join('')}${porte(-6, '#4a2c1c')}<rect x="-17" y="-14" width="4" height="6" fill="#ffd98a"/><rect x="2" y="-14" width="4" height="6" fill="#ffd98a"/>`) },
    feu: { b: [-14, -24, 28, 28], s: () => `<circle cy="-8" r="13" fill="#ffb347" opacity=".25"/>` + T('M-9 0L9-5M9 0L-9-5', '#6a4326', 3.5) + P('M0-22c6 7 8 10 7 15a7 6 0 0 1-14 0c0-4 2-6 4-8c0 3 1 4 2 4c-1-4 0-7 1-11z', '#f0742b') + P('M0-13c3 4 4 6 4 8a4 4 0 0 1-8 0c0-3 2-5 4-8z', '#ffd36b') + [-11, -5, 5, 11].map((x) => C(x, 1, 2.6, '#8d8a86')).join('') },
    buches: { b: [-13, -16, 26, 18], s: () => ombre(12) + [[-8, -4], [0, -4], [8, -4], [-4, -11], [4, -11]].map(([x, y]) => C(x, y, 4.4, '#d3a676', 'stroke="#7a4a28" stroke-width="1.6"')).join('') },
    // Bord de mer
    palmier: { b: [-20, -48, 40, 50], s: (v = 0) => { const k = v % 2 ? 1 : -1; return ombre(11) + `<g transform="scale(${k} 1)">` + T('M0 0Q-1-20 7-38', '#9a6f45', 4) + T('M0-8h3M1-16h3M3-24h3', '#7a5434', 1) + [[-20, -34], [-15, -46], [4, -50], [22, -45], [25, -32], [10, -28]].map(([x, y], i) => P(`M7-38Q${(7 + x) / 2} ${y - 7} ${x} ${y}Q${(7 + x) / 2 + 1} ${y - 1} 7-38z`, i % 2 ? '#2f8a5a' : '#47a86c')).join('') + C(6, -36, 2, '#7a4a28') + '</g>'; } },
    parasol: { b: [-17, -29, 34, 31], s: (v = 0) => { const a = ['#ef6f55', '#2b8a93', '#e9a92b'][v % 3]; return R(4, -3, 16, 4, ['#8fd0d6', '#ffd98f', '#f2a48f'][v % 3], 2) + T('M-2 0V-24', '#8f6438', 1.8) + P('M-16-15Q-2-34 12-15q-3.500-3-7 0q-3.500-3-7 0q-3.500-3-7 0q-3.500-3-7 0z', '#fff') + P('M-16-15Q-13-24-2-25Q-8-21-9-15q-3.500-3-7 0zM-2-15Q-2-22-2-25Q4-21 5-15q-3.500-3-7 0z', a); } },
    cabine: { b: [-13, -34, 28, 36], s: (v = 0) => { const a = ['#3f9aa8', '#ef6f55', '#e9a92b'][v % 3]; return ombre(12) + R(-10, -22, 20, 22, '#fff') + [-10, -2, 6].map((x) => R(x, -22, 4, 22, a)).join('') + P('M-13-21L0-33L13-21z', a) + R(-4, -15, 8, 15, '#fff', 1, `stroke="${a}" stroke-width="1.2"`); } },
    planches: { b: [-13, -30, 26, 32], s: () => ombre(11) + [[-7, '#ef6f55', -8], [0, '#ffd98f', 0], [7, '#3f9aa8', 8]].map(([x, c, r]) => `<ellipse cx="${x}" cy="-14" rx="3.600" ry="14" fill="${c}" transform="rotate(${r} ${x} 0)"/>`).join('') + T('M-13-9H13', '#8f6438', 2) },
    voilier: { b: [-17, -42, 34, 46], s: (v = 0) => `<ellipse cy="2" rx="17" ry="3" fill="#fff" opacity=".5"/>` + T('M0-6V-40', '#6b4a3a', 1.6) + P('M2-38Q16-20 13-9H2z', '#fff') + P('M-2-34Q-12-18-11-9H-2z', ['#ef6f55', '#ffd27a', '#dff1fb'][v % 3]) + P('M-15-7H15L10 2H-10z', '#8d4a3c') },
    barque: { b: [-16, -11, 32, 15], s: (v = 0) => `<ellipse cy="2" rx="17" ry="3" fill="#fff" opacity=".45"/>` + P('M-15-8Q0-3 15-8Q12 2 6 2H-6Q-12 2-15-8z', ['#ef6f55', '#fff', '#e9a92b'][v % 3]) + T('M-12-5Q0-1 12-5', '#5a3a2a', 1.3) },
    ile: { b: [-30, -50, 60, 60], s: (v = 0) => `<ellipse cy="1" rx="30" ry="9" fill="#fff" opacity=".45"/><ellipse cy="-1" rx="26" ry="7.500" fill="#f3dca6"/><ellipse cx="2" cy="-3" rx="17" ry="4.500" fill="#8fc27a"/><g transform="translate(${v % 2 ? 4 : -4} -3)">${OBJETS.palmier.s(v)}</g>` },
    bouee: { b: [-7, -18, 14, 21], s: () => `<ellipse cy="1" rx="8" ry="2" fill="#fff" opacity=".5"/>` + P('M-6 0L-3-13H3L6 0z', '#e2523f') + P('M-4.600-6h9.200l-1-4h-7.200z', '#fff') + C(0, -15, 2.4, '#ffe9b0') },
    // Neige
    pinneige: { b: [-14, -48, 28, 50], s: (v = 0) => ombre(11) + pin(0, 0, 42 + (v % 3) * 3) + [[-14, -20, 1], [-8, -33, 0.7]].map(([x, y, k]) => P(`M${x + 4} ${y}Q0 ${y - 13 * k} ${-x - 4} ${y}Q${-x / 2} ${y - 3} 0 ${y - 2}Q${x / 2} ${y - 3} ${x + 4} ${y}z`, '#fff', 'opacity=".95"')).join('') + P('M-3-38L0-44L3-38Q0-36-3-38z', '#fff') },
    bosse: { b: [-22, -14, 44, 17], s: () => P('M-22 0Q-14-16-2-12Q12-16 22 0z', '#fff') + P('M-2-12Q12-16 22 0H4Q6-8-2-12z', '#c5dbe8') },
    rocneige: { b: [-18, -24, 36, 26], s: () => ombre(16) + P('M-17 0L-11-15L-2-22L10-14L17 0z', '#7d8fa8') + P('M-2-22L10-14L17 0H4L2-12z', '#62748f') + P('M-13-11L-2-22L12-12Q6-9 2-13Q-4-8-13-11z', '#fff') },
    skis: { b: [-10, -34, 20, 36], s: (v = 0) => { const c = ['#d9483f', '#e9a92b', '#2b8a93'][v % 3]; return '<ellipse rx="10" ry="3" fill="#fff"/>' + T('M-4 0L-6-32M3 0L5-32', c, 3.4) + T('M-8 0L1-26M8 0L-1-26', '#4a5568', 1.3); } },
    pylone: { b: [-17, -62, 34, 64], s: () => ombre(9) + T('M0 0V-54M-13-54H13', '#5a6a80', 3) + [-12, 12].map((x) => T(`M${x}-54V-42M${x - 5}-34V-42H${x + 5}V-34`, '#5a6a80', 1.8) + R(x - 6, -34, 12, 4, '#d9483f', 1)).join('') },
    chaletneige: { b: [-24, -44, 48, 46], s: () => OBJETS.cabane.s() + P('M-24-19L-6-37L6-43L24-26Q20-24 16-27L6-37L-5-31L-18-17Q-22-16-24-19z', '#fff') },
    // Désert, la nuit
    cactus: { b: [-12, -36, 24, 38], s: (v = 0) => `<g transform="scale(${v % 2 ? -1 : 1} 1)">` + ombre(9) + T('M0-2V-31', '#2f7f78', 7) + T('M0-12H-9V-22M0-9H9V-25', '#2f7f78', 5) + T('M-1.500-3V-31', '#57aba0', 1.4) + '</g>' },
    mesa: { b: [-27, -34, 56, 37], s: () => `<ellipse cx="4" cy="0" rx="27" ry="4" fill="#0d0a2a" opacity=".35"/>` + P('M-26 0L-18-22L-14-30H12L17-22L26 0z', '#7a4a7c') + P('M12-30L17-22L26 0H8L6-22z', '#573565') + T('M-19-20H6M-22-10H7', '#935d8d', 1.6) },
    antenne: { b: [-13, -66, 26, 68], s: () => ombre(10) + T('M-8 0L0-54L8 0M-6-14H6M-4-28H4M-3-40H3M-6-14L4-28M6-14L-4-28', '#a99be0', 1.8) + C(0, -56, 7, '#ff5d6c', 'opacity=".3"') + `<circle class="ro-clin" cy="-56" r="2.800" fill="#ff5d6c"/>` },
    parabole: { b: [-19, -36, 38, 38], s: (v = 0) => `<g transform="scale(${v % 2 ? -1 : 1} 1)">` + ombre(12) + T('M-7 0L0-14L7 0', '#a99be0', 2.6) + `<g transform="rotate(-32 0 -18)">${P('M-17-22Q0 0 17-22z', '#e9e5fb')}<ellipse cy="-22" rx="17" ry="4" fill="#8d80cf"/>${T('M0-22V-32', '#f4f1ff', 1.6)}${C(0, -33, 2, '#ff7ab8')}</g></g>` },
    neon: { b: [-17, -46, 34, 48], s: (v = 0) => { const c = ['#ff7ab8', '#8fe3d2', '#ffd27a'][v % 3]; return ombre(8) + T('M-6 0V-26M6 0V-26', '#4a3f7c', 2.4) + C(0, -34, 17, c, 'opacity=".18"') + R(-14, -43, 28, 18, '#1b1440', 4, `stroke="${c}" stroke-width="2"`) + [T('M-4-30v-7l7-2v7', c, 1.8) + C(-5.500, -30, 2, c) + C(1.500, -32, 2, c), T('M-8-34q4-7 8 0t8 0', c, 2), T('M-7-34h11M0-39l5 5l-5 5', c, 2)][v % 3]; } },
    poteau: { b: [-10, -44, 20, 46], s: () => ombre(6) + T('M0 0V-42M-9-37H9M-7-30H7', '#6b5a86', 2.4) + [-8, 8].map((x) => C(x, -39, 1.6, '#8fe3d2')).join('') },
  });

  /* ---------- Les départs : boîte 220 × 150, sol à y = 142 ---------- */
  const bus = (x, y, k) => `<g transform="translate(${x} ${y - 34 * k}) scale(${k})">${UI.vehicule()}</g>`;
  const DEPARTS = {
    feu: () => '<ellipse cx="112" cy="142" rx="106" ry="8" fill="#2a1f14" opacity=".28"/>' + pin(24, 138, 112) + pin(60, 132, 86) + pin(196, 136, 104) + bus(62, 138, 2) + `<g transform="translate(34 146) scale(1.5)">${OBJETS.tente.s(0)}</g><g transform="translate(192 147) scale(1.200)">${OBJETS.feu.s()}</g>`,
    cap: () => '<ellipse cx="112" cy="142" rx="106" ry="8" fill="#a07b45" opacity=".3"/>' + `<g transform="translate(40 138) scale(2.300)">${OBJETS.palmier.s(1)}</g><g transform="translate(190 138) scale(1.900)">${OBJETS.palmier.s(0)}</g>` + bus(48, 140, 2.1) + `<g transform="translate(26 146) scale(1.300)">${OBJETS.planches.s()}</g><g transform="translate(192 147) scale(1.200)">${OBJETS.parasol.s(0)}</g>`,
    ondes: () => '<ellipse cx="112" cy="142" rx="106" ry="8" fill="#0d0a2a" opacity=".4"/>' + T('M168 142V34M196 142V34', '#4a3f7c', 5) + C(182, 38, 46, '#ff7ab8', 'opacity=".14"') + R(146, 12, 70, 42, '#1b1440', 8, 'stroke="#ff7ab8" stroke-width="3"') + texte(182, 31, 'AIRE DE', 9, '#8fe3d2', 1) + texte(182, 45, 'REPOS', 12, '#ffd3ea', 2) + `<g transform="translate(30 140) scale(1.800)">${OBJETS.cactus.s(0)}</g>` + bus(44, 140, 2),
    gratte: () => '<ellipse cx="112" cy="142" rx="106" ry="8" fill="#14132e" opacity=".35"/>' + `<g transform="translate(34 138) scale(1.700)">${OBJETS.immeuble.s(1)}</g><g transform="translate(182 138) scale(1.550)">${OBJETS.tour.s(2)}</g><g transform="translate(112 132) scale(1.200)">${OBJETS.immeuble.s(0)}</g>` + bus(46, 142, 2.1) + `<g transform="translate(206 146) scale(1.400)">${OBJETS.lampadaire.s()}</g>`,
    piste: () => '<ellipse cx="112" cy="142" rx="106" ry="9" fill="#fff"/>' + `<g transform="translate(26 140) scale(2.200)">${OBJETS.pinneige.s(1)}</g><g transform="translate(192 138) scale(2)">${OBJETS.pinneige.s(0)}</g>` + bus(48, 140, 2.1) + `<g transform="translate(192 147) scale(1.100)">${OBJETS.skis.s(0)}</g><g transform="translate(44 148) scale(1.200)">${OBJETS.bosse.s()}</g>`,
  };

  /* ---------- Les univers ---------- */
  // sol : du départ (0) à l'arrivée (1). ciel : haut, milieu, bas. soir : lumière du jour qui tombe, 0 à 1.
  // zones : [jusqu'à, silhouettes, pas]. Route : bord, chaussée, asphalte, axe (couleur, épaisseur, tirets).
  const UNIVERS = {
    garage: { accent: '#d9553f', sur: '#fff', brume: '#fbf1dc', ciel: ['#6fa9dc', '#b9dcee', '#ffe6bd'], clair: false,
      sol: ['#a9cf80', '#b7d488', '#d3d78f', '#eadb9f', '#e2d2a8'], voile: ['#24345f', 0.22], soir: (p) => Math.max(0, (p - 0.7) * 2),
      route: { bord: '#c9b893', chaussee: '#e9e5da', asphalte: '#4a4954', axe: ['#f4efe2', 1.6, '9 9'] },
      zones: [[0.55, ['arbre', 'meule', 'sapin', 'maison', 'arbre'], 92], [1, ['maison', 'arbre', 'maison', 'buisson'], 72]], reperes: [['ferme', 0.3], ['eglise', 0.72]],
      aplat: (x, y, l, h, n) => R(x, y, l, h, ['#cbd774', '#e2c466', '#98c46e'][n % 3], 18, 'opacity=".6"') },
    feu: { accent: '#c2451e', sur: '#fff', brume: '#f6e6cb', ciel: ['#45366b', '#b4587a', '#ffb06a'], clair: true,
      sol: ['#dcb95f', '#c9a850', '#9fa354', '#6f9256', '#4c7d57'], voile: ['#1c2352', 0.28], soir: (p) => Math.max(0, (p - 0.3) * 1.5),
      route: { bord: '#8a6238', chaussee: '#b98d58', asphalte: '#cda472', axe: ['#b98d58', 6, '1 0'] },
      zones: [[0.35, ['erable', 'pin', 'tente', 'erable', 'buches'], 74], [0.7, ['pin', 'erable', 'cabane', 'pin', 'feu'], 66], [1, ['pin', 'pin', 'feu', 'tente', 'pin'], 58]], reperes: [['cabane', 0.2], ['cabane', 0.86]],
      aplat: (x, y, l, h, n) => { const c = x + l / 2, d = y + h / 2; return `<ellipse cx="${c}" cy="${d}" rx="${l / 2}" ry="${h / 2}" fill="#d9c58a" opacity=".7"/><ellipse cx="${c}" cy="${d}" rx="${l / 2 - 5}" ry="${h / 2 - 4}" fill="#5f9cb0"/>` + T(`M${c - 24} ${d - 6}h18M${c + 2} ${d + 5}h22M${c - 12} ${d + 13}h14`, '#a9d3dc', 1.8) + (n % 2 ? '' : `<g transform="translate(${c + 12} ${d - 4}) scale(.8)">${OBJETS.barque.s(0)}</g>`); } },
    cap: { accent: '#c23f2c', sur: '#fff', brume: '#e8f6f3', ciel: ['#3f9fd0', '#9fdbe6', '#fff0c9'], clair: true, mer: 0.36,
      sol: ['#f6dfa6', '#f3dca0', '#f0d79a', '#f0d79a', '#f0d79a'], voile: ['#0f4f7a', 0], soir: (p) => Math.max(0, (p - 0.55) * 2),
      route: { bord: '#8f6438', chaussee: '#a97a48', asphalte: '#d8b07c', axe: ['#a97a48', 25, '1.4 9'], butt: true },
      zones: [[0.33, ['palmier', 'parasol', 'cabine', 'palmier', 'planches'], 70], [1, ['voilier', 'ile', 'bouee', 'barque', 'ile'], 92]], reperes: [], aplat: null },
    ondes: { accent: '#ffb84d', barre: '#6a4fb8', sur: '#1b1440', brume: '#1b1645', ciel: ['#070720', '#241c5c', '#7a4a8c'], clair: true, nuit: true,
      sol: ['#5b4080', '#4b3878', '#3a2f6c', '#2b265e', '#1f1c4e'], voile: ['#070720', 0.18], soir: () => 1,
      route: { bord: '#8d7be0', chaussee: '#2a2356', asphalte: '#191538', axe: ['#ffd27a', 1.8, '9 9'] },
      zones: [[0.4, ['cactus', 'neon', 'mesa', 'cactus', 'poteau'], 84], [1, ['antenne', 'cactus', 'parabole', 'mesa', 'antenne'], 88]], reperes: [['mesa', 0.12], ['parabole', 0.55]],
      aplat: (x, y, l, h, n) => { const c = x + l / 2, d = y + h / 2; return [0.45, 0.7, 0.95].map((k) => `<ellipse cx="${c}" cy="${d}" rx="${(l / 2) * k}" ry="${(h / 2) * k}" fill="none" stroke="${['#8fe3d2', '#ff7ab8'][n % 2]}" stroke-width="2" opacity="${(0.62 - k * 0.45).toFixed(2)}"/>`).join('') + C(c, d, 3, ['#8fe3d2', '#ff7ab8'][n % 2]); } },
  };

  // Les deux tournées tardives : la grande ville au crépuscule, la montagne sous la neige.
  Object.assign(UNIVERS, {
    gratte: { accent: '#a82f5c', sur: '#fff', brume: '#4a4474', ciel: ['#1f2458', '#7d3f82', '#ff9a72'], clair: true, etoiles: 40, herbe: '#6a6c8c',
      sol: ['#a7a4b4', '#9896ae', '#7f7fa2', '#646793', '#4b4f7e'], voile: ['#1a1b4a', 0.35], soir: (p) => 0.35 + p,
      route: { bord: '#d5d2dc', chaussee: '#8f8da2', asphalte: '#3b3a4c', axe: ['#ffd27a', 1.8, '9 9'] },
      zones: [[0.35, ['boutique', 'lampadaire', 'immeuble', 'rangee'], 78], [1, ['tour', 'lampadaire', 'immeuble', 'tour'], 84]], reperes: [], aplat: (x, y, l, h, n) => R(x, y, l, h, '#6f9a6a', 12, 'opacity=".75"') + [18, 46, 74].map((k, i) => `<g transform="translate(${x + k} ${y + 36 + (i % 2) * 14}) scale(.7)">${OBJETS.arbre.s(i + n)}</g>`).join('') },
    piste: { accent: '#c8382c', sur: '#fff', brume: '#e6f1f7', ciel: ['#3b6fb0', '#8fc3e6', '#fbe3e0'], clair: true, herbe: '#b5cfdf',
      sol: ['#f4f9fc', '#eaf3f8', '#dfedf5', '#d2e4f0', '#c3d9ea'], voile: ['#3a5a9a', 0.22], soir: (p) => Math.max(0, (p - 0.4) * 1.6),
      route: { bord: '#8fb0c6', chaussee: '#b8d2e1', asphalte: '#cfe2ee', axe: ['#a3c1d3', 7, '1 0'] },
      zones: [[0.4, ['pinneige', 'chaletneige', 'pinneige', 'skis', 'bosse'], 74], [1, ['pinneige', 'rocneige', 'pylone', 'bosse', 'pinneige'], 78]], reperes: [['chaletneige', 0.25]],
      aplat: (x, y, l, h) => { const c = x + l / 2, e = y + h / 2; return `<ellipse cx="${c}" cy="${e}" rx="${l / 2}" ry="${h / 2}" fill="#fff"/><ellipse cx="${c}" cy="${e}" rx="${l / 2 - 5}" ry="${h / 2 - 5}" fill="#a9dcea"/>` + T(`M${c - 24} ${e - 8}l20 14M${c + 4} ${e - 10}l18 12`, '#e4f6fb', 2); } },
  });

  UNIVERS.ultime = { ...UNIVERS.gratte, accent: '#c93a12', brume: '#2a0a08', barre: '#b8330f' };

  /* ---------- Vue de profil : cartes, introductions et arrivées ---------- */
  const LOINTAINS = {
    garage: (s) => P(`M0 ${s - 46}q48-40 98-12t92-6q52-30 98 2t87 16V${s}H0z`, '#8fb59a') + P(`M0 ${s - 22}q70-30 150-6t120-8q56-14 105 14V${s + 6}H0z`, '#86ad66'),
    feu: (s) => P(`M0 ${s - 40}L46 ${s - 96}L84 ${s - 58}L132 ${s - 122}L190 ${s - 54}L232 ${s - 100}L286 ${s - 50}L330 ${s - 84}L375 ${s - 40}V${s}H0z`, '#6b4a80') + P(`M132 ${s - 122}l-16 21l9-3l7 7l8-8l10 5zM46 ${s - 96}l-11 13l7-2l5 5l5-6l6 2zM232 ${s - 100}l-11 13l7-2l5 5l5-6l6 2z`, '#f6dfe0') + P(`M0 ${s - 22}${Array.from({ length: 15 }, (_, i) => `l12.500 ${i % 2 ? -26 : -20}l12.500 ${i % 2 ? 26 : 20}`).join('')}V${s + 4}H0z`, '#4a3b52'),
    cap: (s) => P(`M20 ${s - 30}q26-26 56-6t52 6zM230 ${s - 30}q36-34 70-10t46 10z`, '#6fb3b8') + R(0, s - 30, 375, 36, '#2f9db0') + T(`M10 ${s - 20}h40M84 ${s - 12}h52M170 ${s - 22}h36M230 ${s - 10}h60M318 ${s - 18}h40`, '#bfeaec', 2),
    ondes: (s) => P(`M0 ${s - 18}H24L34 ${s - 58}H86L98 ${s - 18}H168L176 ${s - 38}H214L222 ${s - 18}H262L276 ${s - 76}H322L334 ${s - 18}H375V${s + 2}H0z`, '#4a2f6e') + T(`M34 ${s - 48}H88M276 ${s - 62}H322M274 ${s - 48}H326`, '#6a4286', 3),
  };
  Object.assign(LOINTAINS, {
    gratte: (s) => Array.from({ length: 15 }, (_, i) => { const h = 44 + hasard(i + 11) * 96; return R(i * 25, (s - h).toFixed(1), 22, (h + 4).toFixed(1), i % 2 ? '#4a3a78' : '#3a3068') + Array.from({ length: 10 }, (_, j) => (hasard(i * 9 + j) > 0.5 ? R(i * 25 + 4 + (j % 2) * 9, (s - h + 8 + Math.floor(j / 2) * 13).toFixed(1), 4, 6, '#ffd98a', 0, 'opacity=".8"') : '')).join(''); }).join(''),
    piste: (s) => P(`M0 ${s - 60}L58 ${s - 138}L104 ${s - 80}L166 ${s - 168}L228 ${s - 76}L276 ${s - 124}L332 ${s - 66}L375 ${s - 60}V${s}H0z`, '#8aa6c8') + P(`M58 ${s - 138}l-24 32l14-5l10 11l12-12l14 6zM166 ${s - 168}l-30 43l17-6l12 15l15-15l16 7zM276 ${s - 124}l-22 22l12-2l9 9l11-10l14 4z`, '#fff') + P(`M0 ${s - 26}q90-34 190-8t185 8V${s + 4}H0z`, '#dcebf4'),
  });
  const BANDES = {
    garage: [['arbre', 26, 1.9], ['maison', 96, 1.9], ['arbre', 150, 1.4], ['meule', 232, 1.5], ['arbre', 286, 2], ['sapin', 336, 1.9]],
    feu: [['pin', 22, 2], ['erable', 64, 1.7], ['tente', 122, 1.7], ['pin', 176, 1.7], ['erable', 236, 2], ['pin', 284, 2.1], ['cabane', 336, 1.5]],
    cap: [['palmier', 30, 2], ['cabine', 88, 1.6], ['cabine', 122, 1.6], ['palmier', 196, 1.6], ['parasol', 252, 1.6], ['palmier', 320, 2.2]],
    ondes: [['cactus', 26, 1.8], ['antenne', 82, 1.9], ['mesa', 150, 1.4], ['cactus', 216, 1.4], ['parabole', 272, 1.9], ['cactus', 340, 1.9]],
  };
  Object.assign(BANDES, { gratte: [['immeuble', 34, 1.8], ['lampadaire', 84, 1.7], ['tour', 134, 1.6], ['boutique', 206, 1.5], ['lampadaire', 262, 1.7], ['tour', 324, 1.9]], piste: [['pinneige', 24, 2], ['chaletneige', 92, 1.6], ['pinneige', 156, 1.6], ['rocneige', 226, 1.5], ['pinneige', 284, 2], ['pylone', 340, 1.7]] });
  const PREMIER = { garage: '#7fa857', feu: '#5c7a4a', cap: '#f3dca0', ondes: '#4b3878', gratte: '#6d6f8e', piste: '#eef6fa' };
  let nid = 0;
  // batiment : id de salle, posé au milieu (l'arrivée). bus : le tour bus roule. fixe : pas d'animation.
  const profil = (u, { h = 260, l = 375, salle = '', roule = false, avecBus = true, k = 1, sol = h - 58 } = {}) => {
    const U = UNIVERS[u], g = `un-${u}-${++nid}`, s = sol;
    const bande = (dessin, duree) => `<g class="${roule ? 'enc-defile' : ''}" style="animation-duration:${duree}s">${dessin}<g transform="translate(375 0)">${dessin}</g></g>`;
    const etoiles = U.nuit || u === 'feu' || U.etoiles ? Array.from({ length: U.nuit ? 90 : 26 }, (_, i) => C((hasard(i + 3) * 375).toFixed(1), (hasard(i + 71) * (s - (U.nuit ? 70 : 150))).toFixed(1), i % 7 ? 0.9 : 1.6, '#fff', `opacity="${i % 3 ? 0.5 : 0.95}"`)).join('') : '';
    const astre = U.nuit ? C(312, s * 0.24, 26, '#fff3c9', 'opacity=".12"') + P(`M318 ${s * 0.24 - 14}a16 16 0 1 0 8 26a13.500 13.500 0 0 1-8-26z`, '#fff3c9') : C(292, s - 96, 34, '#fff3c9', 'opacity=".35"') + C(292, s - 96, 18, '#fff3d2');
    const strip = BANDES[u].filter(([, x]) => !salle || x < 70 || x > 300).map(([n, x, e], i) => `<g transform="translate(${x} ${s + 4}) scale(${e * k})">${OBJETS[n].s(i + 1)}</g>`).join('');
    const r = U.route;
    return `<svg viewBox="0 0 ${l} ${h}" width="100%" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="display:block">${roule ? UI.styleScene : ''}<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${U.ciel[0]}"/><stop offset=".6" stop-color="${U.ciel[1]}"/><stop offset="1" stop-color="${U.ciel[2]}"/></linearGradient></defs>`
      + R(0, 0, 375, s + 4, `url(#${g})`) + etoiles + astre + (roule && !U.nuit ? UI.nuage(0, 40, 0.8, 38, 12, '#fff', 0.45) + UI.nuage(0, 96, 0.5, 52, 40, '#fff', 0.35) : '')
      + bande(LOINTAINS[u](s), 44) + R(0, s, 375, h - s, PREMIER[u]) + bande(strip, 13)
      + (salle ? `<g transform="translate(${187 - 80 * 1.75} ${s + 62 - 116 * 1.75}) scale(1.75)">${SALLES[salle]()}</g>`
        : R(0, s + 12, 375, 30, r.bord) + R(0, s + 14, 375, 26, u === 'cap' ? r.asphalte : r.asphalte) + `<path class="${roule ? 'enc-tirets' : ''}" d="M0 ${s + 27}H420" stroke="${r.axe[0]}" stroke-width="${u === 'cap' ? 26 : u === 'feu' || u === 'piste' ? 4 : 2.6}" stroke-dasharray="${u === 'cap' ? '2 20' : u === 'feu' ? '30 14' : '24 20'}"/>`)
      + (avecBus && !salle ? `<g class="${roule ? 'enc-roule' : ''}"><g transform="translate(112 ${s + 34 - 80}) scale(2.350)"><g class="enc-cahot">${UI.vehicule()}</g></g></g>` : '') + '</svg>';
  };
  const salle = (id) => sol + SALLES[id]();
  return { R, C, P, T, texte, OBJETS, SALLES, DEPARTS, UNIVERS, profil, salle, hasard, ampoules };
})();
