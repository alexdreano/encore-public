(() => {
  const pos = (x, y, w, h) => `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
  const svg = (w, h, c, vb = `0 0 ${w} ${h}`, cl = '') => `<svg class="${cl}" width="${w}" height="${h}" viewBox="${vb}" aria-hidden="true">${c}</svg>`;
  const r = (x, y, w, h, f, rx = 0, plus = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${plus}/>`;
  const c = (x, y, ra, f, plus = '') => `<circle cx="${x}" cy="${y}" r="${ra}" fill="${f}" ${plus}/>`;
  const e = (x, y, a, b, f, plus = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${plus}/>`;
  const p = (d, f = 'none', s = 'none', sw = 0, plus = '') => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${plus}/>`;
  const base = (id) => `.v-${id}{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-${id} .s{position:relative;flex:1;min-height:0;width:375px;overflow:hidden}
.v-${id} .s>*{position:absolute}
.v-${id} .fd{left:0;top:0;display:block}
`;

  /* ================= Aujourd'hui ================= */
  // La setlist scotchée ; le fond suit le niveau en cours, de la maison au Zénith.
  // Le vérificateur (node) n'a pas de window : on lui donne la première séance faite.
  const faites = (D) => {
    const depart = new Set([D.seances[0].id]);
    return typeof window === 'undefined' ? depart : (window.FAITES = window.FAITES || depart);
  };
  // Traits de feutre tracés à la main, un par ligne.
  const TRAITS = [
    'M4 18C40 13 92 17 138 14S228 10 278 13M262 17C214 17 170 20 118 19',
    'M6 13C52 17 96 12 150 16S236 17 279 12M30 18C74 20 118 18 160 20',
    'M3 17C58 15 104 19 160 14S240 15 276 9M250 15C206 19 182 18 140 20',
    'M5 12C46 11 100 18 152 15S232 12 278 17M44 18C92 16 120 21 176 19',
  ];
  const ligne = (s, i, fait) => `<button class="lg${fait ? ' ok' : ''}" data-go="seance:${s.id}" aria-label="${s.nom}, ${s.duree}${fait ? ', fait' : ''}"><i>${i + 1}</i><span>${s.nom}</span><em>${s.duree}</em>${fait
    ? `<svg class="tr" viewBox="0 0 283 30" preserveAspectRatio="none" aria-hidden="true">${p(TRAITS[i % 4], 'none', '#b3341f', 3.5, 'opacity=".88"')}</svg>` : ''}</button>`;
  // La même setlist à chaque étape ; seuls le fond (dessin SVG) et le scotch changent.
  const setlist = (D, fond) => {
    const f = faites(D);
    const x = 34, y = 116, w = 307;
    return `<div class="s">${svg(375, 760, fond, undefined, 'fd')}
<button class="serie" data-go="regularite" aria-label="12 jours de suite. Voir le calendrier" style="left:22px;top:18px">${UI.icone('calendrier', 18)}<b>12</b></button>
<button class="u-rond" data-go="profil" aria-label="Mon profil" style="left:309px;top:18px">${D.prenom[0]}</button>
<div class="feuille" style="${pos(x, y, w, 440)};transform:rotate(-0.8deg)">${D.seances.map((s, i) => ligne(s, i, f.has(s.id))).join('')}</div>
<i class="sco" style="${pos(x - 19, y - 1, 76, 24)};transform:rotate(-40deg)"></i><i class="sco" style="${pos(x + w - 57, y - 5, 76, 24)};transform:rotate(38deg)"></i>
${D.seances.every((s) => f.has(s.id)) ? `<button class="pense encore" data-go="repete" style="${pos(26, 596, 138, 106)}"><b>Encore envie&nbsp;?</b><span>Va répéter</span></button>` : ''}
<button class="pense" data-go="profil" aria-label="Rappel : refaire le point. Dernier bilan le ${D.evaluation.date}" style="${pos(178, 588, 172, 118)}"><b>Refaire le point ?</b><span>dernier bilan le ${D.evaluation.date}</span></button></div>${UI.nav('jour')}`;
  };
  const cssJour = (id) => base(id) + `.v-${id} .serie{display:flex;align-items:center;gap:6px;height:44px;padding:0 14px;border-radius:999px;background:#fffdf7d9;color:#201c2b;font:800 15px var(--titre)}
.v-${id} .feuille{background:#fffdf7;color:#201c2b;padding:20px;box-shadow:0 2px 3px #0002,0 14px 28px #0004}
.v-${id} .lg{position:relative;display:flex;align-items:center;gap:12px;width:100%;height:100px;border-bottom:1px solid #ddd5c4;font-family:"Marker Felt","Noteworthy",var(--titre);text-align:left}
.v-${id} .lg:last-child{border-bottom:0}
.v-${id} .lg i{font-style:normal;font-size:30px;width:20px;color:#b3341f}
.v-${id} .lg span{flex:1;min-width:0;font-size:20px;line-height:1.2;white-space:nowrap}
.v-${id} .lg em{font-style:normal;font-size:16px;white-space:nowrap;color:#544d5f}
.v-${id} .lg.ok i,.v-${id} .lg.ok span,.v-${id} .lg.ok em{color:#6c6678}
.v-${id} .tr{position:absolute;left:-2px;top:35px;width:calc(100% + 4px);height:30px;pointer-events:none}
.v-${id} .sco{pointer-events:none;clip-path:polygon(0 4%,100% 0,95% 22%,99% 46%,94% 70%,100% 100%,0 96%,5% 74%,1% 50%,6% 26%)}
.v-${id} .pense{display:flex;flex-direction:column;justify-content:center;gap:8px;padding:14px;transform:rotate(3deg);background:linear-gradient(#f6dc6c 0 14%,#ffe97f 14%);color:#2a2440;text-align:center;font-family:"Marker Felt","Noteworthy",var(--titre);box-shadow:0 1px 2px #0003,0 8px 14px -6px #0006;border-radius:2px 2px 2px 16px}
.v-${id} .pense.encore{transform:rotate(-4deg);background:linear-gradient(#a9d8cc 0 14%,#c4ebe1 14%)}
.v-${id} .pense b{font-weight:400;font-size:21px;line-height:1.15}
.v-${id} .pense span{font-size:14px;color:#5b5270}
`;
  // Hasard à graine : toujours le même dessin, sans motif visible.
  const alea = (g) => () => { g = (g + 0x6d2b79f5) | 0; let t = Math.imul(g ^ (g >>> 15), 1 | g); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const n1 = (v) => Math.round(v * 10) / 10;
  const grain = (g, n, coul, op, ra = 1.1) => {
    const h = alea(g);
    let s = '';
    for (let i = 0; i < n; i++) s += c(n1(h() * 375), n1(h() * 760), n1(ra * (0.5 + h())), coul);
    return `<g opacity="${op}">${s}</g>`;
  };
  // Grandes taches très douces : la matière n'est jamais tout à fait unie.
  const nuages = (g, n, coul, op) => {
    const h = alea(g);
    let s = '';
    for (let i = 0; i < n; i++) s += e(n1(h() * 375), n1(h() * 760), n1(40 + h() * 90), n1(30 + h() * 80), coul, `opacity="${op}"`);
    return s;
  };
  // Craquelure : ligne brisée qui s'amenuise, avec quelques embranchements.
  const fissure = (g, x, y, angle, n, coul, sw, op) => {
    const h = alea(g);
    let s = '', d = `M${x} ${y}`, a = angle;
    for (let i = 0; i < n; i++) {
      a += (h() - 0.5) * 1.1 + (angle - a) * 0.4;
      x = n1(x + Math.cos(a) * (7 + h() * 9)); y = n1(y + Math.sin(a) * (7 + h() * 9));
      d += `L${x} ${y}`;
      if (i % 4 === 2) s += p(`M${x} ${y}l${n1(Math.cos(a + 1) * 9)} ${n1(Math.sin(a + 1) * 9)}l${n1(Math.cos(a + 0.6) * 8)} ${n1(Math.sin(a + 0.6) * 8)}`, 'none', coul, sw * 0.6);
    }
    return `<g opacity="${op}">${s}${p(d, 'none', coul, sw)}</g>`;
  };
  const lumiere = (id, ombre = 0.2, clair = 0.14) => `<defs><radialGradient id="${id}-lum" cx=".32" cy=".2" r=".98"><stop offset="0" stop-color="#fff" stop-opacity="${clair}"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${ombre}"/></radialGradient></defs>${r(0, 0, 375, 760, `url(#${id}-lum)`)}`;
  const degrade = (id, stops, horizontal = true) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${horizontal ? 1 : 0}" y2="${horizontal ? 0 : 1}">${stops.map(([o, col, a = 1]) => `<stop offset="${o}" stop-color="${col}" stop-opacity="${a}"/>`).join('')}</linearGradient></defs>`;

  /* 1. La maison : mur peint vert sauge, craquelures, trace d'un cadre décroché. */
  const maison = () => r(0, 0, 375, 760, '#b9c7b8') + nuages(11, 14, '#fff', 0.035) + grain(12, 700, '#7e917f', 0.22, 0.6) + grain(13, 350, '#e4ede2', 0.45, 0.6)
    + r(214, 566, 92, 74, '#fff', 1, 'opacity=".12"') + p('M214 640v-74h92', 'none', '#8a9c8a', 1, 'opacity=".5"') + c(260, 558, 2.2, '#5c6a5c') + p('M260 558l5 7', 'none', '#5c6a5c', 1, 'opacity=".4"')
    + fissure(14, 375, 84, 2.55, 9, '#64756a', 1, 0.55) + fissure(15, 0, 560, 0.75, 11, '#64756a', 1.1, 0.6) + fissure(16, 70, 760, -1.25, 6, '#64756a', 0.9, 0.45)
    // plinthe peinte
    + r(0, 728, 375, 32, '#d8ddd0') + p('M0 728H375', 'none', '#8a9c8a', 1.5) + lumiere('jour1', 0.14, 0.16);

  /* 2. La campagne : le tronc clair et lisse d'un arbre, quelques marques seulement. */
  const arbre = () => {
    let s = r(0, 0, 375, 760, '#ded8c6');
    [[14, 92, 16], [346, 150, 20], [22, 300, 11], [358, 392, 13], [10, 520, 18], [330, 598, 24], [52, 646, 14], [250, 730, 18], [150, 86, 10]].forEach(([x, y, L]) => {
      s += p(`M${x - L / 2} ${y}q${L / 2} -2 ${L} 0`, 'none', '#8d8673', 2.4, 'opacity=".55"');
    });
    // deux petits nœuds
    [[26, 424, 1], [344, 650, 0.8]].forEach(([x, y, k]) => {
      s += `<g transform="translate(${x} ${y}) scale(${k})">${e(0, 0, 12, 7, '#958d78', 'opacity=".55"')}${p('M-20 -3Q0 -17 20 -3', 'none', '#8d8673', 1.6, 'opacity=".45"')}</g>`;
    });
    return s + degrade('jour2-tronc', [[0, '#5a533f', 0.42], [0.12, '#5a533f', 0.08], [0.36, '#fff', 0.28], [0.62, '#fff', 0], [1, '#5a533f', 0.46]]) + r(0, 0, 375, 760, 'url(#jour2-tronc)');
  };

  /* 3. Le village : vieux crépi ocre, les pierres apparaissent où il est tombé. */
  const crepi = () => {
    let s = r(0, 0, 375, 760, '#d2b17f') + nuages(31, 16, '#8e6a3c', 0.045) + nuages(32, 8, '#fff1d0', 0.07) + grain(33, 900, '#8f7048', 0.3, 0.8) + grain(34, 420, '#f3ddb4', 0.5, 0.9);
    const trou = (cl, d, x0, y0, w, hh, g) => {
      const h = alea(g);
      let q = r(x0, y0, w, hh, '#b9a48a');
      for (let y = y0, l = 0; y < y0 + hh; y += 27, l++) for (let x = x0 - (l % 2) * 22; x < x0 + w;) {
        const L = n1(30 + h() * 30), col = ['#a68e72', '#9c8266', '#b39b7d', '#8f7a64'][Math.floor(h() * 4)];
        q += p(`M${n1(x + 6)} ${y + 3}Q${n1(x + L / 2)} ${n1(y - 1 + h() * 4)} ${n1(x + L - 4)} ${y + 4}Q${n1(x + L + 2)} ${y + 13} ${n1(x + L - 5)} ${y + 22}Q${n1(x + L / 2)} ${n1(y + 27 - h() * 4)} ${n1(x + 5)} ${y + 22}Q${n1(x - 1)} ${y + 12} ${n1(x + 6)} ${y + 3}z`, col);
        x += L + 2;
      }
      return `<defs><clipPath id="${cl}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${cl})">${q}</g>` + p(d, 'none', '#7d5f3a', 2.5, 'opacity=".45"') + p(d, 'none', '#f6e3bd', 1, 'opacity=".6" transform="translate(1.5 2)"');
    };
    s += trou('jour3-bas', 'M-6 548L24 556L38 578L74 586L88 610L128 618L134 646L112 668L120 700L86 716L76 748L40 766H-6z', -6, 540, 148, 220, 35)
      + trou('jour3-haut', 'M381 52L346 62L338 84L312 88L322 112L350 118L348 142L381 156z', 306, 48, 76, 112, 36);
    return s + fissure(37, 134, 646, -0.15, 9, '#7d5f3a', 1.1, 0.55) + fissure(38, 312, 88, 2.7, 6, '#7d5f3a', 0.9, 0.5) + lumiere('jour3', 0.18, 0.12);
  };

  /* 4. La petite ville : volet en bois peint en bleu, écaillé, avec ses pentures. */
  const volet = () => {
    const h = alea(41);
    let s = r(0, 0, 375, 760, '#3f6872');
    for (let i = 0; i < 6; i++) {
      const x = i * 63 - 2;
      s += r(x, 0, 63, 760, ['#416b75', '#3b636d', '#44707a'][(i * 2) % 3]) + p(`M${x} 0V760`, 'none', '#1f3a41', 2.5) + p(`M${x + 2.5} 0V760`, 'none', '#7fa5ac', 1, 'opacity=".45"');
      for (let k = 0; k < 4; k++) {
        const fx = n1(x + 8 + h() * 46), y = n1(h() * 700);
        s += p(`M${fx} ${y}q${n1(h() * 8 - 4)} ${n1(30 + h() * 40)} 0 ${n1(70 + h() * 90)}`, 'none', '#26474f', 0.9, 'opacity=".6"');
      }
    }
    // écailles : le bois gris-brun réapparaît
    for (let i = 0; i < 46; i++) {
      const col = Math.floor(h() * 6), x = n1(col * 63 + (h() < 0.5 ? 1 : 30 + h() * 22)), y = n1(h() * 750), w = n1(2 + h() * 7), L = n1(7 + h() * 24);
      const d = `M${x} ${y}l${w} ${n1(L * 0.2)}l${n1(-w * 0.3)} ${n1(L * 0.3)}l${n1(w * 0.4)} ${n1(L * 0.2)}l${n1(-w * 0.8)} ${n1(L * 0.35)}l${n1(-w * 0.4)} ${n1(-L * 0.5)}z`;
      s += p(d, '#a8927a', 'none', 0, 'opacity=".85"') + p(d, 'none', '#d5e3e2', 0.7, 'opacity=".5"');
    }
    // pentures en fer forgé
    [92, 604].forEach((y) => {
      s += p(`M0 ${y}H262q14 0 22 9q-8 9-22 9H0z`, '#26282b') + c(290, y + 9, 7, '#26282b') + p(`M0 ${y + 2}H260`, 'none', '#6a6d72', 1);
      [20, 110, 200, 258].forEach((x) => { s += c(x, y + 9, 3.6, '#4b4e53') + c(x - 1, y + 8, 1.2, '#9a9da2'); });
      s += p(`M24 ${y + 19}v${20}M202 ${y + 19}v${12}`, 'none', '#8a5434', 2, 'opacity=".35"');
    });
    return s + grain(42, 260, '#16323a', 0.3, 0.7) + lumiere('jour4', 0.25, 0.1);
  };

  /* 5. La ville : mur de briques. */
  const briques = () => {
    const h = alea(51), teintes = ['#8c4a39', '#95513d', '#834535', '#9b5a44', '#7b4134'];
    let s = r(0, 0, 375, 760, '#b3a091') + grain(52, 500, '#75665a', 0.35, 0.8);
    for (let l = 0; l < 29; l++) for (let k = -1; k < 5; k++) {
      const x = k * 82 + (l % 2) * 41 + 2, y = l * 27 + 2;
      s += r(x, y, 78, 23, teintes[Math.floor(h() * 5)], 2.5) + p(`M${x + 3} ${y + 1.5}h72`, 'none', '#c48670', 1, 'opacity=".35"');
      if (h() < 0.12) s += p(`M${x} ${y + 23}l${n1(8 + h() * 12)} 0l-6-${n1(5 + h() * 6)}l-7 2z`, '#b3a091', 'none', 0, 'opacity=".8"');
      if (h() < 0.07) s += p(`M${n1(x + 20 + h() * 40)} ${y}l-4 9l5 6l-3 8`, 'none', '#4f271f', 1, 'opacity=".65"');
    }
    return s + grain(53, 420, '#4a241c', 0.28, 0.9) + nuages(54, 9, '#2a120d', 0.07) + lumiere('jour5', 0.3, 0.1);
  };

  /* 6. Béton brut : banches, trous de coffrage, coulures. */
  const beton = () => {
    let s = r(0, 0, 375, 760, '#aaa9a4') + nuages(61, 20, '#56564f', 0.04) + nuages(62, 12, '#fff', 0.07) + grain(63, 800, '#5f5f59', 0.35, 0.6) + grain(64, 300, '#e6e5df', 0.6, 0.8) + grain(65, 36, '#55554f', 0.55, 1.5);
    s += p('M0 100H375M0 612H375M250 0V100M118 100V612M250 612V760', 'none', '#6f6f69', 1.4, 'opacity=".75"') + p('M0 102H375M0 614H375M120 100V612', 'none', '#dcdbd5', 1, 'opacity=".7"');
    [[18, 122], [356, 122], [18, 588], [356, 588], [142, 640], [356, 640], [40, 80], [330, 80]].forEach(([x, y]) => {
      s += c(x, y, 7, '#85857f') + c(x, y + 1, 5.5, '#62625d') + p(`M${x - 6} ${y + 3}q6 7 12 0`, 'none', '#e0dfd9', 1.2)
        + p(`M${x} ${y + 8}v${24 + (x % 5) * 5}`, 'none', '#6d6459', 3, 'opacity=".16"');
    });
    return s + fissure(66, 290, 760, -1.9, 9, '#4e4e49', 0.9, 0.55) + lumiere('jour6', 0.22, 0.14);
  };

  /* 7. Le théâtre : le parquet de la scène vu de dessus, sous un projecteur. */
  const scene = () => {
    const h = alea(71), teintes = ['#4a2c1b', '#52311e', '#44281a', '#573520'];
    let s = r(0, 0, 375, 760, '#4a2c1b');
    for (let x = 0, i = 0; x < 375; x += 47, i++) {
      s += r(x, 0, 47, 760, teintes[(i * 3) % 4]) + p(`M${x} 0V760`, 'none', '#1c0d06', 1.6);
      // joints des lames, avec leurs clous
      for (let y = 90 + h() * 220; y < 760; y += 250 + h() * 120) {
        s += p(`M${x} ${n1(y)}h47`, 'none', '#1c0d06', 1.4) + c(x + 10, n1(y - 7), 1.6, '#1c0d06') + c(x + 37, n1(y - 7), 1.6, '#1c0d06') + c(x + 10, n1(y + 7), 1.6, '#1c0d06') + c(x + 37, n1(y + 7), 1.6, '#1c0d06');
      }
    }
    // marques au sol et traces de pas
    s += p('M22 618l26 0M35 606l0 26', 'none', '#e8c24a', 6, 'opacity=".75"') + p('M318 648h30v-20', 'none', '#f1ece0', 5, 'opacity=".55"');
    for (let i = 0; i < 22; i++) s += p(`M${n1(h() * 360)} ${n1(h() * 750)}l${n1(10 + h() * 30)} ${n1(h() * 6 - 3)}`, 'none', '#caa27c', 0.7, `opacity="${n1(0.15 + h() * 0.2)}"`);
    return s + `<defs><radialGradient id="jour7-proj" cx=".5" cy=".38" r=".66"><stop offset="0" stop-color="#ffdca0" stop-opacity=".42"/><stop offset=".55" stop-color="#ffdca0" stop-opacity=".1"/><stop offset=".72" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient></defs>` + r(0, 0, 375, 760, 'url(#jour7-proj)');
  };

  /* 8. Les docks : tôle ondulée bleu acier, recouvrement riveté, un peu de rouille. */
  const tole = () => {
    let s = r(0, 0, 375, 760, '#566873') + degrade('jour8-onde', [[0, '#141e25', 0.55], [0.3, '#566873', 0], [0.52, '#d6e6ee', 0.3], [0.74, '#566873', 0], [1, '#141e25', 0.55]]);
    for (let x = -6; x < 375; x += 32) s += r(x, 0, 32, 760, 'url(#jour8-onde)');
    s += nuages(81, 10, '#1a252d', 0.06) + grain(82, 320, '#22303a', 0.3, 0.8);
    // bord de la tôle du dessus, qui suit les ondes
    let bord = 'M-6 596';
    for (let x = -6; x < 375; x += 32) bord += 'q16 7 32 0';
    s += p(bord, 'none', '#10191f', 4, 'opacity=".6"') + p(bord, 'none', '#b7c9d3', 1.2, 'opacity=".6" transform="translate(0 -3)"');
    const h = alea(83);
    for (let x = 10; x < 375; x += 64) {
      s += p(`M${x} 594q${n1(h() * 4 - 2)} 24 0 ${n1(24 + h() * 60)}`, 'none', '#a2582c', n1(2 + h() * 3), 'opacity=".38"')
        + c(x, 590, 4.5, '#8d9ca5') + c(x, 590, 2, '#3a4850') + c(x, 82, 4.5, '#8d9ca5') + c(x, 82, 2, '#3a4850');
    }
    s += e(352, 738, 46, 22, '#9a5129', 'opacity=".3"') + grain(84, 40, '#b4622f', 0.45, 1.4);
    return s + lumiere('jour8', 0.3, 0.1);
  };

  /* 9. Le Zénith : couvercle de flight case, profilés alu, coins, rivets et pochoir. */
  const flight = () => {
    let s = r(0, 0, 375, 760, '#202126') + nuages(91, 10, '#fff', 0.018) + grain(92, 1300, '#5a5d66', 0.4, 0.7) + grain(93, 500, '#08080a', 0.5, 0.8);
    // rayures de tournée
    const h = alea(94);
    for (let i = 0; i < 26; i++) s += p(`M${n1(h() * 360)} ${n1(h() * 750)}l${n1(8 + h() * 30)} ${n1(h() * 16 - 8)}`, 'none', '#c9ccd3', 0.6, `opacity="${n1(0.1 + h() * 0.2)}"`);
    s += `<text x="24" y="640" font-family="Impact,'Arial Narrow',sans-serif" font-size="34" letter-spacing="5" fill="#d9dbe0" opacity=".16" transform="rotate(-3 24 640)">ENCORE · TOUR</text>`
      + e(318, 612, 30, 30, '#d9553f', 'opacity=".5"') + e(318, 612, 23, 23, 'none', 'stroke="#f4efe2" stroke-width="1" opacity=".5"');
    // cornières en aluminium sur les quatre bords
    s += r(4, 4, 367, 733, 'none', 6, 'stroke="#a9aeb7" stroke-width="8"') + r(8.5, 8.5, 358, 724, 'none', 4, 'stroke="#000" stroke-width="1.5" opacity=".6"') + r(2, 2, 371, 737, 'none', 8, 'stroke="#e3e6ea" stroke-width="1.2"');
    for (let y = 60; y < 700; y += 92) s += c(4.5, y, 2, '#5d626b') + c(370.5, y, 2, '#5d626b');
    [[0, 0, 1, 1], [375, 0, -1, 1], [0, 741, 1, -1], [375, 741, -1, -1]].forEach(([x, y, a, b]) => {
      s += p(`M${x} ${y}h${27 * a}v${9 * b}q${-18 * a} 0 ${-18 * a} ${18 * b}h${-9 * a}z`, '#cfd3d9', '#70757e', 1)
        + c(x + 19 * a, y + 4.5 * b, 2.2, '#60656e') + c(x + 4.5 * a, y + 19 * b, 2.2, '#60656e') + c(x + 6 * a, y + 6 * b, 3, '#878c96');
    });
    // fermoir papillon
    s += r(154, 718, 66, 24, '#b9bec6', 4, 'stroke="#70757e"') + c(187, 730, 8, '#80858f') + p('M181 730h12', 'none', '#e3e6ea', 3) + c(161, 730, 2.2, '#5d626b') + c(213, 730, 2.2, '#5d626b');
    return s + lumiere('jour9', 0.3, 0.1);
  };

  /* 10. Le backstage : la porte des artistes, juste avant le Zénith. */
  const coulisses = () => {
    let s = r(0, 0, 375, 760, '#26232c') + grain(101, 700, '#000', 0.25, 0.8) + grain(207, 250, '#8a8794', 0.2, 0.6);
    // double porte métal et ses barres anti-panique
    s += r(20, 112, 335, 620, '#0f0e13', 4) + r(27, 119, 159, 613, '#3a3d48', 2) + r(189, 119, 159, 613, '#343742', 2)
      + p('M40 140h133v250H40zM202 140h133v250H202z', 'none', '#4b4f5c', 2) + r(44, 470, 126, 15, '#b9bec9', 7) + r(205, 470, 126, 15, '#b9bec9', 7)
      + [50, 154, 211, 315].map((x) => r(x, 462, 10, 31, '#6e7280', 3)).join('');
    // enseigne lumineuse
    s += r(78, 30, 219, 60, '#0f0e13', 8, 'stroke="#c9ced8" stroke-width="2"') + r(86, 38, 203, 44, '#c8452f', 4) + r(86, 38, 203, 44, '#ff8a6c', 4, 'opacity=".25"')
      + `<text x="187" y="70" text-anchor="middle" font-family="Impact,'Arial Narrow',sans-serif" font-size="30" letter-spacing="4" fill="#fff6e2">BACKSTAGE</text>`
      + `<text x="187" y="108" text-anchor="middle" font-size="11" font-weight="800" letter-spacing="3" fill="#ffc552">ACCÈS RÉSERVÉ</text>`;
    // lecteur de badge et pass au bout de son tour de cou
    s += r(343, 420, 24, 40, '#17151f', 5, 'stroke="#6e7280"') + c(355, 432, 4, '#63d6bd') + r(349, 443, 12, 9, '#3a3d48', 2)
      + p('M8 520L22 634M40 520L26 634', 'none', '#c8452f', 6) + r(4, 634, 44, 62, '#17151f', 5, 'stroke="#cfd2dc" stroke-width="1.500"') + r(5, 646, 42, 14, '#ffc552')
      + `<text x="26" y="656" text-anchor="middle" font-size="7" font-weight="800" fill="#17151f">ALL ACCESS</text>` + r(11, 668, 30, 8, '#f4efe2', 2);
    return s + lumiere('jour10', 0.34, 0.18);
  };

  // Scotch : couleur et bords déchirés.
  const SCOTCH = { blanc: '#f7f3e6e0', kraft: '#b98f5ce8', gaffer: '#1d1d20f2', argent: '#aeb3bbf0', jaune: '#e8c24ae8' };
  // Une étape : encre = salutation posée à même la matière ; halo = liseré qui la détache des détails.
  const ETAPES = [
    ['La maison', 'un mur peint, ses fines craquelures et la trace d’un cadre', maison, 'blanc', '#1f2b22', '#dbe5d9'],
    ['La campagne', 'le tronc clair et lisse d’un arbre', arbre, 'kraft', '#27231a', '#eeebdf'],
    ['Le village', 'un vieux crépi ocre où les pierres réapparaissent', crepi, 'blanc', '#33220f', '#e6cb9c'],
    ['La petite ville', 'un volet en bois peint en bleu, écaillé', volet, 'blanc', '#fff', '#10252b'],
    ['La ville', 'un mur de briques', briques, 'kraft', '#fff', '#35150e'],
    ['La grande ville', 'du béton brut et ses trous de coffrage', beton, 'gaffer', '#17181a', '#d2d1cb'],
    ['Le théâtre', 'le parquet de la scène sous un projecteur', scene, 'jaune', '#fff3e0', '#1d0c04'],
    ['Les docks', 'la tôle ondulée d’un hangar', tole, 'argent', '#fff', '#101a21'],
    ['Le flight case', 'le couvercle d’un flight case de tournée', flight, 'gaffer', '#f4f5f8', '#000'],
    ['Le backstage', 'la porte des artistes, en coulisses', coulisses, 'blanc', '#fff6e2', '#0b0a10'],
  ];
  const J = ETAPES.map(([lieu, decor, fond, sco, encre, halo], i) => {
    // Les deux derniers niveaux ont chacun leur décor : le backstage est réservé au tout dernier.
    const n = i + 1, id = `jour${n}`, apres = Math.min(2 * n, 18), niveaux = n === 9 ? '17' : n === 10 ? '18' : `${apres - 1}-${apres}`, concert = DONNEES.concerts.find((k) => k.apres === apres);
    return {
      id,
      nom: `Niv. ${niveaux} · ${lieu}`,
      idee: `Avant « ${concert.nom} » (concert après le niveau ${apres}) : ${decor}. Touche un morceau pour faire son exercice ; il se barre tout seul quand l’exercice est terminé.`,
      css: cssJour(id) + `.v-${id} .sco{background:${SCOTCH[sco]}}
`,
      html: (D) => setlist(D, fond()),
    };
  });

  ECRAN('jour', J);

  /* La régularité : un mois, les jours joués. Rien d'autre à gagner ni à perdre. */
  ECRAN('regularite', [{
    id: 'regularite', nom: 'Le calendrier',
    idee: 'La série reste discrète sur Aujourd’hui : un petit nombre. Le calendrier s’ouvre seulement si on veut voir sa régularité.',
    html: () => {
      const joues = new Set([1, 2, 3, 5, 6, 9, 10, 11, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26]);
      const AUJ = 26, DEBUT = 1; // décembre 2026 commence un mardi
      const cases = `${'<i></i>'.repeat(DEBUT)}${Array.from({ length: 31 }, (_, i) => {
        const j = i + 1, fait = joues.has(j);
        return `<span class="${fait ? 'fait' : ''}${j === AUJ ? ' auj' : ''}${j > AUJ ? ' futur' : ''}" aria-label="${j} décembre${fait ? ', joué' : ''}">${j}</span>`;
      }).join('')}`;
      return `${UI.tete('Régularité', { retour: 'jour' })}<div class="u-corps">
        <div class="duo"><p><b>12</b><small>jours de suite</small></p><p><b>12</b><small>ta meilleure série</small></p></div>
        <h3>Décembre 2026</h3>
        <div class="mois">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((j) => `<em>${j}</em>`).join('')}${cases}</div>
        <p class="regle">Une séance faite compte, même si tu passes des étapes. Un jour sans séance remet la série à zéro.</p>
      </div>${UI.nav('jour')}`;
    },
    css: `.v-regularite{display:flex;flex-direction:column;overflow:hidden}
.v-regularite .u-corps{padding:0 16px 16px}
.v-regularite .duo{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.v-regularite .duo p{text-align:center;padding:14px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-regularite .duo b{display:block;font:800 34px var(--titre)}
.v-regularite .duo small,.v-regularite .regle{font-size:13px;font-weight:600;color:var(--doux)}
.v-regularite h3{margin:22px 0 10px;font-size:18px;font-weight:800}
.v-regularite .mois{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;text-align:center}
.v-regularite .mois em{font-style:normal;font-size:12px;font-weight:800;color:var(--doux)}
.v-regularite .mois span{display:grid;place-items:center;aspect-ratio:1;border-radius:50%;font-weight:700;font-size:14px}
.v-regularite .mois span.fait{background:var(--accent2);color:#fff}
.v-regularite .mois span.auj{outline:2px solid var(--accent);outline-offset:2px}
.v-regularite .mois span.futur{opacity:.35}
.v-regularite .regle{margin-top:18px;text-align:center}`,
  }]);
})();
