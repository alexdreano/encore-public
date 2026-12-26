// La page Défis et les six festivals. Chaque festival garde ses couleurs et ses polices, quelle que soit l'ambiance.
(() => {
  const n = (v) => Math.round(v * 10) / 10;
  const suite = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
  const polaire = (cx, cy, r, deg) => [n(cx + r * Math.cos((deg * Math.PI) / 180)), n(cy + r * Math.sin((deg * Math.PI) / 180))];
  // Étoile à k branches (chemin).
  const astre = (cx, cy, R, r, k = 5) => 'M' + Array.from({ length: k * 2 }, (_, i) => polaire(cx, cy, i % 2 ? r : R, -90 + (i * 180) / k).join(' ')).join('L') + 'Z';
  const texte = (x, y, t, taille, police, fill, largeur, extra = '') =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family='${police}' font-size="${taille}" fill="${fill}"${largeur ? ` textLength="${largeur}" lengthAdjust="spacingAndGlyphs"` : ''} ${extra}>${t}</text>`;

  const P = {
    psy: '"Cooper Black", "Bookman Old Style", Georgia, serif',
    bau: 'Futura, "Century Gothic", "Avenir Next", sans-serif',
    punk: 'Impact, "Avenir Next Condensed", "Arial Narrow", sans-serif',
    desert: 'Copperplate, "Palatino Linotype", Georgia, serif',
    bois: 'Baskerville, "Hoefler Text", Georgia, serif',
    neon: '"Avenir Next", "Trebuchet MS", system-ui, sans-serif',
  };

  // Illustrations : repère 375 × 210, motif principal au centre (les vignettes rognent les côtés).
  const ART = {
    // Deux soleils à distance l'un de l'autre, reliés par des ondes.
    intervalles: () => {
      const onde = (y, c) => `<path d="M-20 ${y}q34-22 68 0t68 0t68 0t68 0t68 0t68 0t68 0V230H-20z" fill="${c}"/>`;
      const soleil = (x, y, r, cols) => cols.map((c, i) => `<circle cx="${x}" cy="${y}" r="${r - i * (r / cols.length)}" fill="${c}"/>`).join('');
      return `<rect width="375" height="210" fill="#3b1a5a"/>
        <g fill="none" stroke-width="11">${suite(7, (i) => `<circle cx="188" cy="112" r="${62 + i * 26}" stroke="${['#6d2477', '#a52d6b', '#d9483f', '#f07a2b'][i % 4]}" opacity=".75"/>`)}</g>
        ${soleil(122, 88, 56, ['#f7c548', '#f07a2b', '#d9483f', '#fbe9b0'])}
        ${soleil(264, 76, 34, ['#ff8fb1', '#a52d6b', '#fbe9b0'])}
        <path d="M122 88C160 20 230 20 264 76" fill="none" stroke="#fbe9b0" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 11"/>
        ${onde(150, '#f7c548')}${onde(166, '#f07a2b')}${onde(182, '#d9483f')}${onde(198, '#6d2477')}
        <g fill="#fbe9b0">${[[34, 30, 9], [336, 36, 11], [206, 122, 7], [62, 120, 6], [318, 126, 8]].map(([x, y, r]) => `<path d="${astre(x, y, r, r / 3, 4)}"/>`).join('')}</g>`;
    },
    // Trois formes pour trois notes : rond, triangle, carré, et rien d'autre.
    accords: () => `<rect width="375" height="210" fill="#1f7a72"/>
      <path d="M0 0H150A150 150 0 0 1 0 150z" fill="#e8702a"/>
      <path d="M375 210H205a170 170 0 0 1 170-170z" fill="#e8708a"/>
      <rect x="0" y="164" width="190" height="46" fill="#15130f"/><rect x="270" y="0" width="105" height="34" fill="#efe4cc"/>
      <g stroke="#efe4cc" stroke-width="3">${[176, 187, 198].map((y) => `<path d="M0 ${y}H190"/>`).join('')}</g>
      <circle cx="128" cy="92" r="66" fill="#c73a27"/>
      <path d="M212 34L284 164H140z" fill="#1f4f9a" opacity=".94"/>
      <rect x="232" y="56" width="74" height="74" fill="#f2b51d" transform="rotate(12 269 93)"/>
      <circle cx="92" cy="30" r="11" fill="#efe4cc"/><circle cx="330" cy="72" r="8" fill="#15130f"/>`,
    // Sérigraphie deux passes : métronome qui explose, trame et ruban adhésif.
    rythme: (s) => {
      const metro = 'M188 18L238 186H138z';
      return `<defs><pattern id="ryt-trame-${s}" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.3" fill="#141014"/></pattern></defs>
        <rect width="375" height="210" fill="#ff3d8b"/>
        <path d="${astre(188, 108, 190, 96, 17)}" fill="#f5e63b"/>
        <rect width="375" height="210" fill="url(#ryt-trame-${s})" opacity=".2"/>
        <path d="${metro}" fill="#2a3bd1" transform="translate(9 -5)"/>
        <path d="${metro}" fill="#141014"/>
        <path d="M188 50L209 134H167z" fill="#fff8e8"/>
        <path d="M184 168L238 40" stroke="#141014" stroke-width="13"/><path d="M184 168L238 40" stroke="#fff8e8" stroke-width="5"/>
        <rect x="215" y="55" width="26" height="20" fill="#ff3d8b" stroke="#141014" stroke-width="4" transform="rotate(23 228 65)"/>
        <circle cx="184" cy="166" r="9" fill="#ff3d8b"/>
        <g fill="#141014"><path d="M82 46l34 26-16 3 26 34-46-30 17-5z"/><path d="M296 118l-30 30 17 1-22 36 44-38-17-3z"/></g>
        <g fill="#fff8e8" opacity=".92"><rect x="44" y="160" width="74" height="22" transform="rotate(-24 81 171)"/><rect x="266" y="20" width="70" height="20" transform="rotate(21 301 30)"/></g>`;
    },
    // La piste est un manche de guitare qui file vers le soleil couchant.
    manche: (s) => {
      const y = [96, 100, 105, 112, 121, 133, 149, 170, 197];
      const demi = (v) => 9 + (v - 92) * 0.9;
      const cactus = (x, b, k) => `<g transform="translate(${x} ${b}) scale(${k})" fill="none" stroke="#2a1030" stroke-linecap="round" stroke-linejoin="round"><path d="M0 0V-70" stroke-width="15"/><path d="M0-28H-19V-50M0-40H19V-62" stroke-width="10"/></g>`;
      return `<defs><linearGradient id="man-ciel-${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1c52"/><stop offset=".3" stop-color="#b83b5e"/><stop offset=".52" stop-color="#f6a04d"/></linearGradient></defs>
        <rect width="375" height="210" fill="url(#man-ciel-${s})"/>
        <circle cx="188" cy="92" r="52" fill="#ffd27a"/><circle cx="188" cy="92" r="36" fill="#fff0c2"/>
        <path d="M-5 112V70h38l8 14h22l12 28zM380 112V58h-44l-7 16h-20l-15 38z" fill="#7c2a50"/>
        <rect y="96" width="375" height="114" fill="#d9643a"/>
        <path d="M0 150q90-24 160 60H0zM375 140q-100-10-162 70H375z" fill="#a8432f"/>
        <path d="M179 92h18L304 214H71z" fill="#4a2030"/>
        <g stroke="#f4d9a8">${y.map((v, i) => `<path d="M${n(188 - demi(v))} ${v}H${n(188 + demi(v))}" stroke-width="${n(1 + i * 0.45)}"/>`).join('')}</g>
        <g stroke="#ffe9bd" stroke-width="1" opacity=".85">${suite(6, (i) => `<path d="M${n(181 + i * 2.8)} 93L${n(94 + i * 37.6)} 214"/>`)}</g>
        <g fill="#fff0c2">${[127, 183].map((v) => `<circle cx="188" cy="${v}" r="${v > 150 ? 7 : 3.5}"/>`).join('')}</g>
        ${cactus(78, 176, 1)}${cactus(304, 158, 0.72)}${cactus(34, 206, 0.6)}`;
    },
    // Gravure : lune, sapins taillés à la pointe, chouette sur une souche.
    theorie: () => {
      const sapin = (x, b, h, l) => `<g stroke="#1f3b2c" fill="none" stroke-width="1.6" stroke-linecap="round"><path d="M${x} ${b}V${b - h}" stroke-width="2.6"/>${suite(11, (i) => {
        const yy = n(b - h + 6 + (i * (h - 18)) / 10), w = n(6 + (i * l) / 10);
        return `<path d="M${x} ${yy}q${-w / 2} 3 ${-w} 12M${x} ${yy}q${w / 2} 3 ${w} 12M${x} ${n(yy + 4)}q${-w / 3} 2 ${-w * 0.6} 9M${x} ${n(yy + 4)}q${w / 3} 2 ${w * 0.6} 9"/>`;
      })}</g>`;
      return `<rect width="375" height="210" fill="#ece3c8"/>
        <circle cx="188" cy="76" r="54" fill="#e0a93f"/>
        <g stroke="#1f3b2c" stroke-width="1" fill="none" opacity=".55">${suite(36, (i) => `<path d="M${polaire(188, 76, 62, i * 10)}L${polaire(188, 76, i % 2 ? 74 : 86, i * 10)}"/>`)}<circle cx="188" cy="76" r="48"/><circle cx="188" cy="76" r="41"/></g>
        ${sapin(40, 190, 150, 34)}${sapin(100, 186, 112, 30)}${sapin(282, 186, 122, 30)}${sapin(338, 190, 164, 36)}
        <g fill="#1f3b2c"><path d="M158 188l6-42q24 8 48 0l6 42z"/><ellipse cx="188" cy="146" rx="25" ry="8"/>
        <path d="M167 116q-5-36 3-48l9 9q9-4 18 0l9-9q8 12 3 48-4 28-21 29-17-1-21-29z"/></g>
        <g fill="#ece3c8"><circle cx="178" cy="92" r="9.5"/><circle cx="198" cy="92" r="9.5"/></g>
        <g fill="#1f3b2c"><circle cx="178" cy="92" r="4"/><circle cx="198" cy="92" r="4"/></g>
        <path d="M184 101h8l-4 9z" fill="#e0a93f"/>
        <g stroke="#ece3c8" stroke-width="1.5" fill="none">${suite(4, (i) => `<path d="M${176 + (i % 2) * 4} ${116 + i * 6}q4 4 8 0q4 4 8 0${i % 2 ? '' : 'q4 4 8 0'}"/>`)}<path d="M170 156v30M181 160v26M196 159v28M207 156v28"/></g>
        <g stroke="#1f3b2c" stroke-width="1.6" fill="none">${suite(26, (i) => `<path d="M${6 + i * 14.4} 194q2-9 ${i % 2 ? 7 : -5}-14"/>`)}<path d="M0 190q94-8 188-2t187 0M10 200h120M160 204h90M270 198h96"/></g>`;
    },
    // Synthwave : un soleil tranché posé sur l'horizon, et la grille.
    degres: (s) => `<defs><linearGradient id="deg-soleil-${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe45e"/><stop offset="1" stop-color="#ff2e88"/></linearGradient></defs>
      <rect width="375" height="210" fill="#0d0724"/>
      <circle cx="188" cy="112" r="76" fill="url(#deg-soleil-${s})"/>
      <g fill="#0d0724">${suite(5, (i) => `<rect x="100" y="${92 + i * 12}" width="176" height="${2 + i}"/>`)}</g>
      <rect y="152" width="375" height="58" fill="#160a38"/>
      <g stroke="#8d4bff" stroke-width="1.5">${[152, 160, 172, 189].map((v) => `<path d="M0 ${v}H375"/>`).join('')}${suite(9, (i) => `<path d="M${188 + (i - 4) * 24} 152L${188 + (i - 4) * 80} 210"/>`)}</g>
      <path d="M0 152H375" stroke="#2ff3e0" stroke-width="3"/>`,
  };

  // Titres d'affiche : repère 375 × 90, posés sous l'illustration (y = 210 à 300).
  const F = {
    intervalles: {
      nom: 'Les Grands Écarts', idee: 'Psychédélique des années 70 : deux astres à distance, ondes et couleurs qui vibrent, pour entendre l’écart entre deux notes.',
      police: P.psy, sur: 'Grand rassemblement des intervalles', fond: '#2a1042', papier: '#3b1a5a', encre: '#fbe9b0', doux: '#e7bfe0', accent: '#f7c548', surAccent: '#2a1042', bord: '#a52d6b', rayon: '22px',
      scenes: ['La grande prairie', 'Le chapiteau orange', 'La yourte prune', 'Le feu de l’aube'],
      titre: () => `<rect y="210" width="375" height="90" fill="#2a1042"/>${texte(190, 260, 'Les Grands Écarts', 40, P.psy, '#f07a2b', 330)}${texte(188, 257, 'Les Grands Écarts', 40, P.psy, '#fbe9b0', 330)}${texte(188, 284, 'Festival des intervalles', 15, P.psy, '#f7c548')}`,
    },
    accords: {
      nom: 'Accords Majeurs', idee: 'Jazz et Bauhaus : rond, triangle et carré comme les trois notes d’un accord, aplats francs et grille rigoureuse.',
      police: P.bau, sur: 'Trois notes, une couleur', fond: '#efe4cc', papier: '#fbf5e6', encre: '#15130f', doux: '#4d473a', accent: '#c73a27', surAccent: '#ffffff', bord: '#15130f', rayon: '0px',
      scenes: ['Salle Cercle', 'Salle Carré', 'Salle Triangle', 'Grand atelier'],
      titre: () => `<rect y="210" width="375" height="90" fill="#15130f"/>${texte(188, 259, 'ACCORDS MAJEURS', 38, P.bau, '#efe4cc', 335, 'font-weight="700"')}${texte(188, 284, 'FESTIVAL DES ACCORDS', 13, P.bau, '#f2b51d', 250, 'font-weight="700"')}`,
    },
    rythme: {
      nom: 'Contretemps Fest', idee: 'Sérigraphie punk : rose fluo, jaune et noir, trame grossière, ruban adhésif et métronome qui explose.',
      police: P.punk, sur: 'Ça cogne, mais en place', fond: '#141014', papier: '#211b21', encre: '#fff8e8', doux: '#d9ccd5', accent: '#f5e63b', surAccent: '#141014', bord: '#ff3d8b', rayon: '2px',
      scenes: ['La cave', 'Le garage', 'Le hangar', 'Le toit'],
      titre: () => `<rect y="210" width="375" height="90" fill="#141014"/><path d="M14 220l349-5-3 52-343 6z" fill="#f5e63b"/>${texte(188, 261, 'CONTRETEMPS FEST', 44, P.punk, '#141014', 315)}${texte(188, 290, 'LE FESTIVAL DU RYTHME', 14, P.punk, '#ff5c9d', 220)}`,
    },
    manche: {
      nom: 'Frette Sauvage', idee: 'Désert au coucher du soleil : la piste devient un manche de guitare qui file entre les mesas et les cactus.',
      police: P.desert, sur: 'Suis la piste jusqu’au bout', fond: '#33162f', papier: '#48203a', encre: '#fff0c2', doux: '#f0c3a0', accent: '#f6a04d', surAccent: '#2a1030', bord: '#a8432f', rayon: '40px 40px 8px 8px',
      scenes: ['L’oasis', 'La grande dune', 'Le canyon'],
      titre: () => `<rect y="210" width="375" height="90" fill="#33162f"/><path d="M24 221h327M24 292h327" stroke="#f6a04d" stroke-width="1.5"/>${texte(188, 253, 'Frette Sauvage', 29, P.desert, '#fff0c2', 327, 'font-weight="700"')}${texte(188, 278, 'Festival du manche', 15, P.desert, '#f6a04d')}`,
    },
    theorie: {
      nom: 'La Clé des Champs', idee: 'Folk en forêt, façon gravure sur bois : encre vert sapin, lune ocre et une chouette qui connaît ses gammes.',
      police: P.bois, sur: 'Veillée au pied des sapins', fond: '#ece3c8', papier: '#f6f0dc', encre: '#1f3b2c', doux: '#4a5c48', accent: '#1f3b2c', surAccent: '#f6f0dc', bord: '#1f3b2c', rayon: '6px',
      scenes: ['La souche', 'Le vieux chêne', 'La cabane'],
      titre: () => `<rect y="210" width="375" height="90" fill="#1f3b2c"/><rect x="10" y="218" width="355" height="74" fill="none" stroke="#e0a93f" stroke-width="1.5"/>${texte(188, 253, 'La Clé des Champs', 33, P.bois, '#f6f0dc', 320, 'font-style="italic" font-weight="700"')}${texte(188, 279, 'Festival de théorie', 15, P.bois, '#e8bd66')}`,
    },
    degres: {
      nom: 'Cinquième Degré', idee: 'Synthwave : nuit électrique, soleil tranché posé sur l’horizon.',
      police: P.neon, sur: 'Monte d’un degré', fond: '#0d0724', papier: '#1b0f40', encre: '#f4eeff', doux: '#bfb2e6', accent: '#2ff3e0', surAccent: '#0d0724', bord: '#8d4bff', rayon: '10px',
      scenes: ['Niveau rose', 'Niveau violet', 'Niveau cyan', 'Le sommet'],
      titre: () => `<rect y="210" width="375" height="90" fill="#0d0724"/>${texte(188, 255, 'CINQUIÈME DEGRÉ', 38, P.neon, 'none', 320, 'stroke="#ff2e88" stroke-width="7" stroke-linejoin="round" opacity=".55" font-weight="800" font-style="italic"')}${texte(188, 255, 'CINQUIÈME DEGRÉ', 38, P.neon, '#fff', 320, 'font-weight="800" font-style="italic"')}${texte(188, 283, 'FESTIVAL DES DEGRÉS', 13, P.neon, '#2ff3e0', 240, 'font-weight="700"')}`,
    },
  };

  const art = (id, s, classe) => `<svg class="${classe}" viewBox="0 0 375 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[id](s)}</svg>`;
  const total = (f) => f.salles.reduce((a, [, e]) => a + e, 0);
  const etoiles = (k, plein, vide, t = 18) =>
    `<span role="img" aria-label="${k} étoiles sur 3" style="display:inline-flex;gap:2px;flex:none">${suite(3, (i) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="${i < k ? plein : 'none'}" stroke="${i < k ? plein : vide}" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="${astre(12, 12.5, 10.5, 4.8)}"/></svg>`)}</span>`;

  // --- La page Défis ---
  ECRAN('defis', [{
    id: 'defis', nom: 'Les affiches', idee: 'Six festivals, six affiches : ceux de la tournée sont ouverts, les autres attendent leur concert.',
    css: `.v-defis{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-defis .grille-aff{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:0 16px 18px}
.v-defis .aff{display:flex;flex-direction:column;min-width:0;border-radius:var(--rayon);overflow:hidden;border:2px solid var(--ligne)}
.v-defis .vue{position:relative;height:118px;flex:none}
.v-defis .vue>svg{display:block;width:100%;height:100%}
.v-defis .ferme .vue>svg{filter:grayscale(1) brightness(.6) blur(2px)}
.v-defis .ferme{cursor:default}
.v-defis .ferme .bas{filter:grayscale(1);opacity:.6}
.v-defis .cad{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;display:grid;place-items:center;background:#15130f;color:#fff;border:2px solid #fff}
.v-defis .bas{flex:1;display:flex;flex-direction:column;gap:4px;padding:8px 10px 10px}
.v-defis .nomf{font-size:15px;line-height:1.15;font-weight:800;min-height:35px}
.v-defis .defi{font-size:12px;font-weight:700}
.v-defis .score{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px;font-size:12px;font-weight:700;margin-top:auto;min-height:32px}`,
    html: (D) => {
      return `${UI.tete('Défis', { profil: D.prenom[0] })}
      <div class="u-corps">
      <div class="grille-aff">${D.festivals.map((f) => {
        const x = F[f.id];
        return `<button class="aff ${libre(f) ? '' : 'ferme'}" ${libre(f) ? `data-go="festival:${f.id}"` : 'disabled'} style="background:${x.papier};color:${x.encre}">
          <span class="vue">${art(f.id, 'v', '')}${libre(f) ? '' : `<span class="cad">${UI.icone('cadenas', 22)}</span>`}</span>
          <span class="bas"><span class="nomf" style='font-family:${x.police}'>${x.nom}</span><span class="defi" style="color:${x.doux}">Défi ${f.defi}</span>
          <span class="score">${libre(f) ? `${etoiles(Math.floor(total(f) / f.salles.length), x.accent, x.doux, 16)}<span>${total(f)}/${f.salles.length * 3}</span>` : f.debloque}</span></span></button>`;
      }).join('')}</div></div>${UI.nav('defis')}`;
    },
  }]);

  // Un festival pas encore débloqué est fermé, sauf en mode « Tout débloquer » (test).
  const libre = (f) => f.ouvert || (typeof window !== 'undefined' && !!window.TOUT);

  // --- Les six pages de festival ---
  const page = (id) => {
    const x = F[id], v = `.v-${id}`;
    return {
      id, nom: x.nom, idee: x.idee,
      css: `${v}{display:flex;flex-direction:column;overflow:hidden;position:relative}
${v} .haut{flex:none;display:flex;align-items:center;gap:10px;padding:10px 16px}
${v} .retour{flex:none;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;border:2px solid ${x.bord}}
${v} .qui{flex:1;min-width:0;font-size:15px;font-weight:800}
${v} .qui small{display:block;font-size:12px;font-weight:600;color:${x.doux}}
${v} .cumul{flex:none;font-size:14px;font-weight:800;color:${id === 'accords' || id === 'theorie' ? x.encre : x.accent}}
${v} .hero{display:block;width:100%;height:auto}
${v} .prog{padding:14px 16px 16px}
${v} .titre-prog{font-size:18px;font-weight:700;margin-bottom:2px}
${v} .regle{font-size:12px;color:${x.doux};margin-bottom:10px}
${v} .salle{display:flex;align-items:center;gap:10px;width:100%;min-height:62px;padding:8px 12px;margin-bottom:8px;background:${x.papier};border:2px solid ${x.bord};border-radius:${id === 'manche' ? '8px' : x.rayon}}
${v} .lib{flex:1;min-width:0;display:block}
${v} .lib small{display:block;font-size:12px;color:${x.doux}}
${v} .lib b{display:block;font-size:16px;line-height:1.2}
${v} .deblo{display:flex;align-items:center;gap:8px;margin-top:6px;font-size:13px;color:${x.doux}}
${v} .pied{flex:none;padding:10px 16px 16px;border-top:2px solid ${x.bord}}
${v} .jouer{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:52px;padding:6px 14px;text-align:center;font-size:16px;font-weight:800;background:${x.accent};color:${x.surAccent};border-radius:${id === 'manche' ? '26px' : x.rayon}}
${v} .hero.clos{filter:grayscale(1) blur(3px) brightness(.7)}
${v} .salle:disabled{filter:grayscale(1);opacity:.55;cursor:default}
${v} .jouer.clos{cursor:default;background:${x.papier};color:${x.encre};border:2px dashed ${x.doux}}`,
      html: (D) => {
        const f = D.festivals.find((q) => q.id === id);
        const suivante = (f.salles.find(([, e]) => e < 3) || f.salles[0])[0];
        const plein = id === 'accords' ? '#c73a27' : id === 'theorie' ? '#a8701a' : x.accent;
        const fonte = `font-family:${x.police}`;
        return `<div style="display:contents;color:${x.encre}">
        <div class="haut" style="background:${x.fond}"><button class="retour" data-go="defis" aria-label="Retour aux défis">${UI.icone('retour', 20)}</button>
          <div class="qui" style='${fonte}'>Défi ${f.defi}<small>${x.sur}</small></div><span class="cumul">${total(f)}/${f.salles.length * 3} étoiles</span></div>
        <div class="u-corps" style="background:${x.fond}">
          <svg class="hero ${libre(f) ? '' : 'clos'}" viewBox="0 0 375 300" role="img" aria-label="Affiche du festival ${x.nom}">${ART[id]('h')}${x.titre()}</svg>
          <div class="prog"><h3 class="titre-prog" style='${fonte}'>La programmation</h3><p class="regle">Jusqu’à 3 étoiles par scène : temps et précision.</p>
          ${f.salles.map(([nom, e], i) => `<button class="salle" ${libre(f) ? 'data-go="exercice"' : 'disabled'}><span class="lib"><small>${x.scenes[i]}</small><b style='${fonte}'>${nom}</b></span>${libre(f) ? etoiles(e, plein, x.doux) : UI.icone('cadenas', 20)}</button>`).join('')}
          <p class="deblo">${UI.icone(f.ouvert ? 'coche' : 'cadenas', 18)}<span>${f.ouvert ? 'Débloqué' : libre(f) ? 'Ouvert pour le test, se débloque' : 'Se débloque'} ${f.debloque.charAt(0).toLowerCase() + f.debloque.slice(1)}</span></p></div>
        </div>
        <div class="pied" style="background:${x.fond}">${libre(f)
          ? `<button class="jouer" data-go="exercice" style='${fonte}'>${UI.icone('lecture', 18)}<span>Jouer : ${suivante}</span></button>`
          : `<button class="jouer clos" disabled style='${fonte}'>${UI.icone('cadenas', 18)}<span>Verrouillé</span></button>`}</div></div>`;
      },
    };
  };
  ECRAN('festival', Object.keys(F).map(page));
})();
