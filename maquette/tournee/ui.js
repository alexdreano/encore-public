// Aides partagées par les écrans.
const ECRANS = {};
const ECRAN = (nom, variantes) => { ECRANS[nom] = (ECRANS[nom] || []).concat(variantes); };
const UI = {
  icone: (n, t) => AIDE.icone(n, t),
  // Logo retenu : E122 « Tête médiator », deux bras levés et un médiator.
  logo: (t = 32) => `<svg width="${t}" height="${t}" viewBox="0 0 100 100" role="img" aria-label="Encore" style="flex:none;border-radius:${Math.round(t * 0.23)}px"><rect width="100" height="100" fill="#2e4a3f"/><path d="M19 24L31 72M81 24L69 72" fill="none" stroke="#f4efe4" stroke-width="11" stroke-linecap="round"/><g transform="translate(50 45) scale(.62) translate(-50 -55)"><path d="M50 82C43 77 28 59 28 45C28 35 38 32 50 32S72 35 72 45C72 59 57 77 50 82Z" fill="#ffb84d"/></g></svg>`,
  nav: (actif) => `<nav class="u-nav">${[['jour', 'Aujourd’hui'], ['cours', 'Tournées'], ['repete', 'Répète'], ['defis', 'Défis'], ['outils', 'Outils']].map(([k, n]) => `<button data-go="${k}" class="${k === actif ? 'on' : ''}">${AIDE.icone({ jour: 'daily', cours: 'camion' }[k] || k)}<span>${n}</span></button>`).join('')}</nav>`,
  // tete(titre, {sur, retour:'cours', profil:'C'})
  tete: (titre, { sur = '', retour = '', profil = '' } = {}) => `<header class="u-tete">${retour ? `<button class="u-rond" data-go="${retour}" aria-label="Retour">${AIDE.icone('retour', 20)}</button>` : ''}<div class="u-titres">${sur ? `<small>${sur}</small>` : ''}<h2>${titre}</h2></div>${profil ? `<button class="u-rond" data-go="profil" aria-label="Mon profil">${profil}</button>` : ''}</header>`,
  // n étoiles pleines sur 3
  etoiles: (n, t = 18) => `<span role="img" aria-label="${n} étoiles sur 3" style="display:inline-flex;gap:2px">${[0, 1, 2].map((i) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="${i < n ? 'var(--or)' : 'none'}" stroke="${i < n ? 'var(--or)' : 'var(--doux)'}" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6-5.9-3.3-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>`).join('')}</span>`,
  // Le ciel selon l'heure (window.HEURE force une heure pour la démonstration, sinon l'heure réelle).
  // moment : aube | jour | soir | nuit. haut / bas : dégradé du ciel. sol, loin : premier plan et lointain.
  // astre : soleil | lune, placé en x, y (fractions du ciel). texte : couleur lisible sur le haut du ciel.
  ciel: (heure) => {
    const h = heure ?? window.HEURE ?? new Date().getHours();
    const moment = h >= 6 && h < 9 ? 'aube' : h >= 9 && h < 18 ? 'jour' : h >= 18 && h < 21 ? 'soir' : 'nuit';
    const t = {
      aube: { haut: '#8fa6d6', bas: '#ffd2ae', sol: '#4f6b52', loin: '#8a93ad', texte: '#1d2140', salut: 'Bonjour' },
      jour: { haut: '#7cc0ee', bas: '#dff1fb', sol: '#5d8a4c', loin: '#9dbfae', texte: '#10263c', salut: 'Bonjour' },
      soir: { haut: '#4b3f7a', bas: '#f79a6a', sol: '#33402f', loin: '#6b4f72', texte: '#fff6ee', salut: 'Bonsoir' },
      nuit: { haut: '#0b1030', bas: '#2a3464', sol: '#111a22', loin: '#1c2547', texte: '#eef0ff', salut: 'Bonsoir' },
    }[moment];
    const nuit = moment === 'nuit';
    const p = nuit ? (((h - 21) + 24) % 24) / 9 : (h - 6) / 15;
    return { ...t, moment, h, astre: nuit ? 'lune' : 'soleil', x: 0.12 + 0.76 * p, y: 0.75 - 0.6 * Math.sin(Math.PI * Math.min(1, Math.max(0, p))) };
  },
};

// Les récompenses : des disques illustrés, chacun avec ses couleurs, son motif et son emblème. Seul « ENCORE » y est écrit.
UI.disque = (cle, d, taille = 150) => {
  const p = `dq-${cle}-${d.id}`;
  const c = (x, y, r, f, plus = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${plus}/>`;
  const chemin = (d2, f, plus = '') => `<path d="${d2}" fill="${f}" ${plus}/>`;
  const anneau = (r, s, l, plus = '') => `<circle cx="75" cy="75" r="${r}" fill="none" stroke="${s}" stroke-width="${l}" ${plus}/>`;
  const rond = (k, f) => Array.from({ length: k }, (_, i) => f(i, (i * Math.PI * 2) / k)).join('');
  const pt = (a, r) => `${(75 + Math.cos(a) * r).toFixed(1)} ${(75 + Math.sin(a) * r).toFixed(1)}`;
  const etoile = (x, y, r, f) => chemin('M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? r * 0.45 : r; return `${(x + Math.cos(a) * k).toFixed(1)} ${(y + Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'z', f);
  const svg = (s, defs = '') => `<svg width="${taille}" height="${taille}" viewBox="0 0 150 150" aria-hidden="true"><defs>${defs}</defs>${s}</svg>`;
  if (!d.obtenu) {
    return svg(c(75, 75, 72, 'var(--fond2)') + anneau(71, 'var(--ligne)', 2, 'stroke-dasharray="5 5"') + anneau(52, 'var(--ligne)', 1) + c(75, 75, 24, 'var(--carte)')
      + `<g transform="translate(64 62)" fill="none" stroke="var(--doux)" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="11" width="16" height="12" rx="2"/><path d="M6.5 11V7.5a4.5 4.5 0 0 1 9 0V11"/></g>`);
  }
  const radial = (stops) => `<radialGradient id="${p}-f">${stops.map(([o, k]) => `<stop offset="${o}" stop-color="${k}"/>`).join('')}</radialGradient>`;
  const STYLES = {
    // Feu de camp : soleil de flammes.
    feu: { fond: [[0.2, '#ffd36b'], [0.6, '#f0742b'], [1, '#8c1f2e']], encre: '#fff2cf', label: '#3a1420',
      motif: () => rond(16, (i, a) => chemin(`M${pt(a - 0.11, 26)}Q${pt(a + 0.02, 46)} ${pt(a, i % 2 ? 55 : 48)}Q${pt(a + 0.09, 38)} ${pt(a + 0.14, 26)}z`, i % 2 ? '#ffd36b' : '#fff0b8', 'opacity=".8"')),
      embleme: () => chemin('M75 60c9 8 13 14 13 21a13 12 0 0 1-26 0c0-5 2-9 6-12 0 5 2 7 4 7-2-6 0-11 3-16z', '#ff9f3f') + chemin('M75 76c4 4 6 7 6 10a6 6 0 0 1-12 0c0-3 3-6 6-10z', '#ffe08a') },
    // Premier festival : ondes psychédéliques.
    festival: { fond: [[0, '#3b1a5a'], [1, '#3b1a5a']], encre: '#ffe9b0', label: '#fbe9b0',
      motif: () => ['#ff8fb1', '#f7c548', '#f07a2b', '#d9483f', '#63d6bd', '#a52d6b'].map((k, i) => chemin('M' + Array.from({ length: 73 }, (_, j) => { const a = (j * Math.PI) / 36; return pt(a, 54 - i * 5.5 + Math.sin(a * 8 + i) * 2.6); }).join('L') + 'z', 'none', `stroke="${k}" stroke-width="3.6"`)).join(''),
      embleme: () => rond(8, (i, a) => chemin(`M75 75L${pt(a - 0.16, 9)}L${pt(a, 18)}L${pt(a + 0.16, 9)}z`, i % 2 ? '#d9483f' : '#3b1a5a')) + c(75, 75, 5, '#f07a2b') },
    // Sans-faute : une nuit de constellation, trois étoiles d'or.
    sansfaute: { fond: [[0, '#2c3f8f'], [0.7, '#141d52'], [1, '#080c28']], encre: '#ffe29a', label: '#f2b51d',
      motif: () => chemin('M30 58L46 40 66 46 84 30 108 42 120 66M36 104L54 116 80 108 98 124 116 100', 'none', 'stroke="#8fa6e8" stroke-width=".9" opacity=".7"')
        + [[30, 58], [46, 40], [66, 46], [84, 30], [108, 42], [120, 66], [36, 104], [54, 116], [80, 108], [98, 124], [116, 100], [24, 84], [126, 86], [62, 130]].map(([x, y], i) => c(x, y, i % 3 ? 1.6 : 2.8, '#fff')).join(''),
      embleme: () => etoile(75, 68, 9, '#7a4a00') + etoile(64, 83, 7, '#7a4a00') + etoile(86, 83, 7, '#7a4a00') },
    // Premier accord : rond, triangle et carré.
    accord: { fond: [[0, '#f6eeda'], [1, '#e6d8b6']], encre: '#1c1a16', label: '#1c1a16',
      motif: () => c(48, 80, 27, '#c73a27') + chemin('M96 40L130 100H62z', '#1f4f9a', 'opacity=".92"') + `<rect x="62" y="94" width="34" height="34" fill="#f2b51d" transform="rotate(14 79 111)"/>`,
      embleme: () => c(68, 80, 4.5, '#c73a27') + c(75, 69, 4.5, '#5b8fe0') + c(82, 80, 4.5, '#f2b51d') },
    // Nuit bleue : vagues et croissant.
    nuit: { fond: [[0, '#4d8dff'], [0.6, '#173a9a'], [1, '#08123c']], encre: '#dbe8ff', label: '#0b1440',
      motif: () => [96, 108, 120].map((y, i) => chemin(`M3 ${y}q18-12 36 0t36 0t36 0t36 0V150H3z`, ['#2b59c8', '#1c3f9e', '#10296e'][i])).join(''),
      embleme: () => chemin('M80 61a15 15 0 1 0 8 26a12 12 0 0 1-8-26z', '#dbe8ff') + etoile(87, 67, 4, '#63d6bd') },
    // Grande tournée : la route à travers champs.
    tournee: { fond: [[0, '#8fc27a'], [1, '#2f6b4f']], encre: '#fff8e8', label: '#fff8e8',
      motif: () => chemin('M40 140C130 122 8 92 62 66S132 40 100 12', 'none', 'stroke="#1c3b30" stroke-width="17" stroke-linecap="round"') + chemin('M40 140C130 122 8 92 62 66S132 40 100 12', 'none', 'stroke="#f0d79a" stroke-width="12" stroke-linecap="round"') + chemin('M40 140C130 122 8 92 62 66S132 40 100 12', 'none', 'stroke="#fff" stroke-width="1.5" stroke-dasharray="5 6"')
        + [[28, 56], [38, 92], [112, 76], [122, 108], [104, 40]].map(([x, y]) => c(x, y, 7, '#1f5a3c') + c(x - 2, y - 2, 3.5, '#4f8a4a')).join(''),
      embleme: () => chemin('M75 61a11 11 0 0 1 11 11c0 8-11 18-11 18s-11-10-11-18a11 11 0 0 1 11-11z', '#d9553f') + c(75, 72, 4, '#fff8e8') },
    // Le sommet : reflets irisés.
    sommet: { fond: [[0, '#ffffff'], [1, '#c9d8ff']], encre: '#2a2560', label: '#2a2560',
      motif: () => rond(12, (i, a) => chemin(`M75 75L${pt(a, 72)}A72 72 0 0 1 ${pt(a + Math.PI / 6, 72)}z`, ['#ffd1e8', '#d9c8ff', '#c3e4ff', '#c6fbe4', '#fff3bf', '#ffd9c2'][i % 6], 'opacity=".85"')),
      embleme: () => chemin('M62 86L71 68l5 8 4-6 9 16z', '#fff') + etoile(75, 62, 4.5, '#f2b51d') },
  };
  const s = STYLES[d.id];
  return svg(c(75, 77, 72, '#000', 'opacity=".2"') + c(75, 75, 72, `url(#${p}-f)`)
    + `<g clip-path="url(#${p}-c)">${s.motif()}</g>` + [66, 60, 45, 36, 30].map((r) => anneau(r, '#fff', 0.6, 'opacity=".22"')).join('') + anneau(71, '#000', 1.5, 'opacity=".25"')
    + chemin('M75 75L24 24A72 72 0 0 1 58 5zM75 75l51 51a72 72 0 0 1-34 19z', '#fff', 'opacity=".16"')
    + c(75, 75, 23, s.label) + anneau(23, '#fff', 1.2, 'opacity=".55"') + s.embleme() + c(75, 75, 2.6, '#0d0b10')
    + `<text font-size="11" font-weight="800" letter-spacing="5" fill="${s.encre}"><textPath href="#${p}-a" startOffset="50%" text-anchor="middle">ENCORE</textPath></text>`,
    radial(s.fond) + `<clipPath id="${p}-c"><circle cx="75" cy="75" r="71"/></clipPath><path id="${p}-a" d="M17 75a58 58 0 0 1 116 0"/>`);
};

// Le véhicule de tournée, sur les écrans d'arrivée. Boîte 60 × 36, roues posées à y = 34, avant vers la droite.
// La livrée Encore : vert profond, filet or et le nom sur les flancs.
UI.VERT = '#2e4a3f'; UI.OR = '#ffb84d'; UI.CREME = '#f4efe4';

// Vue de profil, pour les scènes au bord de la route. Dessin au quart d'échelle : 240 × 144 ramené à 60 × 36.
UI.vehicule = () => {
  const P = (d, f, plus = '') => `<path d="${d}" fill="${f}" ${plus}/>`;
  const R = (x, y, l, h, f, rx = 0, plus = '') => `<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="${rx}" fill="${f}" ${plus}/>`;
  const C = (x, y, r, f, plus = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${plus}/>`;
  const roue = (x) => {
    const r = 17, y = 119;
    return C(x, y, r + 4, '#1c2b26') + C(x, y, r, '#23212c') + C(x, y, 9, '#c9ccd6')
      + `<g class="enc-jante" style="transform-origin:${x}px ${y}px">${[0, 120, 240].map((a) => R(x - 1.3, y - 8, 2.6, 5, '#6e7282', 1.2, `transform="rotate(${a} ${x} ${y})"`)).join('')}</g>` + C(x, y, 2.4, '#4b4e5c');
  };
  const verre = (d) => P(d, '#22303a') + P(d, '#bcd8ff', 'opacity=".25"');
  const caisse = (d) => P(d, UI.VERT) + P(d, 'url(#enc-volume)');
  const nom = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${t}" font-weight="800" letter-spacing="${t * 0.16}" fill="${UI.CREME}">ENCORE</text>`;
  const filet = (x1, x2, y) => P(`M${x1} ${y}H${x2}`, 'none', `stroke="${UI.OR}" stroke-width="2.5"`);
  const feux = (av, ar, y) => R(av, y, 6, 7, '#fff0bd', 3) + R(ar, y, 4, 9, '#d63a34', 2);
  // Un seul véhicule dans toute la tournée : le tour bus.
  const dessin = () => caisse('M6 116V46Q6 33 22 33H198Q221 35 229 62L236 101V116Q236 121 229 121H13Q6 121 6 116Z')
      + verre('M14 46H190V70H14Z') + verre('M195 44Q216 46 223 66L229 88H195Z')
      + nom(108, 96, 20) + filet(8, 234, 102) + feux(229, 6, 92) + roue(36) + roue(74) + roue(194);
  return `<defs><linearGradient id="enc-volume" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs><g transform="scale(.25)"><ellipse cx="122" cy="137" rx="114" ry="6" fill="#000" opacity=".25"/>${dessin()}</g>`;
};

/* ---------- Arbres : tronc fourchu et feuillage en touffes, éclairé par la droite ---------- */
UI.alea = (n) => { const v = Math.sin(n * 78.233 + 12.9898) * 43758.5453; return v - Math.floor(v); };
UI.arbre = (x, y, h, graine = 1, { touffes = 46, tons = ['#2d4f3a', '#3f6b45', '#5b8a50'], tronc = '#4a3428', vif = false } = {}) => {
  const f = (v) => v.toFixed(1), a = UI.alea, cy = -h * 0.64, rx = h * 0.3, ry = h * 0.34;
  const bois = `<path d="M${f(-h * 0.045)} 0Q${f(-h * 0.02)} ${f(-h * 0.2)} ${f(-h * 0.022)} ${f(-h * 0.5)}H${f(h * 0.022)}Q${f(h * 0.02)} ${f(-h * 0.2)} ${f(h * 0.05)} 0z" fill="${tronc}"/><path d="M0 ${f(-h * 0.3)}l${f(-h * 0.17)} ${f(-h * 0.22)}M0 ${f(-h * 0.37)}l${f(h * 0.18)} ${f(-h * 0.2)}M0 ${f(-h * 0.46)}l${f(-h * 0.04)} ${f(-h * 0.26)}" stroke="${tronc}" stroke-width="${f(h * 0.022)}" fill="none" stroke-linecap="round"/>`;
  const feuilles = Array.from({ length: touffes }, (_, i) => {
    const ang = a(graine + i) * Math.PI * 2, r = Math.sqrt(a(graine + i + 101)), px = Math.cos(ang) * rx * r, py = cy + Math.sin(ang) * ry * r;
    const lumiere = px / rx * 0.6 - (py - cy) / ry * 0.8 + (a(graine + i + 7) - 0.5) * 0.7;
    return { px, py, t: lumiere > 0.3 ? 2 : lumiere > -0.35 ? 1 : 0, r: h * (0.06 + a(graine + i + 55) * 0.05) };
  }).sort((p, q) => p.t - q.t).map((p) => `<circle cx="${f(p.px)}" cy="${f(p.py)}" r="${f(p.r)}" fill="${tons[p.t]}"/>`).join('');
  return `<g transform="translate(${f(x)} ${f(y)})"><ellipse cy="0" rx="${f(rx * 0.9)}" ry="${f(h * 0.03)}" fill="#000" opacity=".22"/><g ${vif ? `class="enc-vent" style="animation-delay:-${f(a(graine) * 5)}s"` : ''}>${bois}${feuilles}</g></g>`;
};
// Cyprès / peuplier : silhouette en fuseau, faite de petites touffes.
UI.peuplier = (x, y, h, graine = 1, { tons = ['#24433a', '#325846', '#46704f'], vif = false } = {}) => {
  const f = (v) => v.toFixed(1), a = UI.alea;
  const feuilles = Array.from({ length: 36 }, (_, i) => { const t = i / 35, w = Math.sin(Math.PI * (0.12 + t * 0.86)) * h * 0.11, d = a(graine + i) * 2 - 1; return `<ellipse cx="${f(d * w * 0.6)}" cy="${f(-h * 0.1 - t * h * 0.86)}" rx="${f(w * 0.62 + 1)}" ry="${f(h * 0.07)}" fill="${tons[d > 0.3 ? 2 : d > -0.4 ? 1 : 0]}"/>`; }).join('');
  return `<g transform="translate(${f(x)} ${f(y)})"><ellipse rx="${f(h * 0.13)}" ry="${f(h * 0.025)}" fill="#000" opacity=".22"/><g ${vif ? `class="enc-vent" style="animation-delay:-${f(a(graine) * 5)}s"` : ''}><path d="M0 0v${f(-h * 0.2)}" stroke="#4a3428" stroke-width="${f(h * 0.035)}"/>${feuilles}</g></g>`;
};

/* ---------- Animations des scènes ---------- */
UI.styleScene = `<style>
.enc-vent{transform-box:fill-box;transform-origin:50% 100%;animation:enc-vent 5s ease-in-out infinite alternate}
@keyframes enc-vent{from{transform:rotate(-1.2deg)}to{transform:rotate(1.4deg)}}
.enc-nuage{animation:enc-nuage linear infinite}
@keyframes enc-nuage{from{transform:translateX(-190px)}to{transform:translateX(420px)}}
.enc-oiseaux{animation:enc-oiseaux 17s linear infinite}
@keyframes enc-oiseaux{from{transform:translate(-60px,20px)}to{transform:translate(440px,-40px)}}
.enc-aile{animation:enc-aile .7s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}
@keyframes enc-aile{from{transform:scaleY(1)}to{transform:scaleY(-.35)}}
.enc-clin{animation:enc-clin 3s ease-in-out infinite}
@keyframes enc-clin{50%{opacity:.15}}
.enc-filante{opacity:0;animation:enc-filante 7s ease-in infinite}
@keyframes enc-filante{0%,86%{opacity:0;transform:translate(0,0)}88%{opacity:1}96%,100%{opacity:0;transform:translate(-120px,62px)}}
.enc-halo{animation:enc-halo 5s ease-in-out infinite alternate}
@keyframes enc-halo{to{opacity:.55}}
.enc-defile{animation:enc-defile linear infinite}
@keyframes enc-defile{to{transform:translateX(-375px)}}
.enc-tirets{animation:enc-tirets .5s linear infinite}
@keyframes enc-tirets{to{stroke-dashoffset:-44}}
.enc-cahot{animation:enc-cahot .45s ease-in-out infinite alternate}
@keyframes enc-cahot{to{transform:translateY(-1.2px)}}
.enc-roule .enc-jante{animation:enc-tour .6s linear infinite}
@keyframes enc-tour{to{transform:rotate(360deg)}}
.enc-part{animation:enc-part 5s cubic-bezier(.6,0,.9,.6) infinite}
@keyframes enc-part{0%{transform:translateX(0);opacity:0}6%,28%{transform:translateX(0);opacity:1}72%,100%{transform:translateX(340px);opacity:1}}
.enc-part .enc-jante{animation:enc-tour .4s linear infinite}
.enc-fumee{opacity:0;animation:enc-fumee 1s ease-out infinite}
@keyframes enc-fumee{0%{opacity:.7;transform:translate(0,0)}100%{opacity:0;transform:translate(-18px,-7px)}}
.enc-balance{transform-box:fill-box;transform-origin:50% 0;animation:enc-balance 4.5s ease-in-out infinite alternate}
@keyframes enc-balance{from{transform:rotate(-1.8deg)}to{transform:rotate(1.8deg)}}
@media (prefers-reduced-motion:reduce){.enc-vent,.enc-nuage,.enc-oiseaux,.enc-aile,.enc-clin,.enc-filante,.enc-halo,.enc-defile,.enc-tirets,.enc-cahot,.enc-roule .enc-jante,.enc-part,.enc-part .enc-jante,.enc-fumee,.enc-balance{animation:none}}
</style>`;

UI.nuage = (x, y, k, duree, delai, couleur = '#fff', o = 0.2) => `<g class="enc-nuage" style="animation-duration:${duree}s;animation-delay:-${delai}s"><g transform="translate(${x} ${y}) scale(${k})" fill="${couleur}" opacity="${o}"><ellipse cx="50" cy="20" rx="50" ry="9"/><ellipse cx="34" cy="14" rx="22" ry="12"/><ellipse cx="62" cy="11" rx="25" ry="15"/><ellipse cx="88" cy="20" rx="34" ry="7"/></g></g>`;

/* ---------- La route vue de côté : le véhicule roule, le paysage défile ---------- */
UI.routeProfil = ({ h = 260, panneau = '', depart = false } = {}) => {
  const sol = h - 58;
  const bande = (dessin, duree) => `<g class="${depart ? '' : 'enc-defile'}" style="animation-duration:${duree}s">${dessin}<g transform="translate(375 0)">${dessin}</g></g>`;
  const loin = `<path d="M0 ${sol - 52}q48-40 98-12t92-6q52-30 98 2t87 16V${sol}H0z" fill="#8c86b8"/>`;
  const colline = `<path d="M0 ${sol - 26}q70-30 150-6t120-8q56-14 105 14V${sol + 6}H0z" fill="#6f8a63"/>`;
  const arbres = [[26, 62, 3], [52, 44, 8], [150, 54, 15], [246, 70, 4], [268, 48, 11]].map(([x, t, g]) => UI.arbre(x, sol - 4, t, g, { vif: true })).join('') + UI.peuplier(320, sol - 8, 66, 5, { vif: true }) + UI.peuplier(336, sol - 6, 52, 9, { vif: true });
  const signe = panneau ? `<g transform="translate(285 ${sol - 78})"><path d="M12 40v44M66 40v44" stroke="#5a5d68" stroke-width="4"/><rect width="80" height="42" rx="6" fill="#fff" stroke="#c0392f" stroke-width="4"/><text x="40" y="27" text-anchor="middle" font-size="13" font-weight="800" fill="#17151f">${panneau}</text></g>` : '';
  const larg = 164;
  return `<svg viewBox="0 0 375 ${h}" width="100%" aria-hidden="true" style="display:block">${UI.styleScene}
    <defs><linearGradient id="enc-jour" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d77c4"/><stop offset=".6" stop-color="#b9a6d6"/><stop offset="1" stop-color="#ffc9a0"/></linearGradient></defs>
    <rect width="375" height="${h}" fill="url(#enc-jour)"/><circle class="enc-halo" cx="66" cy="${sol - 74}" r="38" fill="#ffe2a8" opacity=".35"/><circle cx="66" cy="${sol - 74}" r="17" fill="#ffe9bd"/>
    ${UI.nuage(0, 22, 0.8, 38, 12, '#fff', 0.55)}${UI.nuage(0, 62, 0.5, 52, 40, '#fff', 0.4)}
    ${bande(loin, 40)}${bande(colline, 22)}${bande(arbres, 11)}
    <rect y="${sol}" width="375" height="58" fill="#5f7a4a"/><rect y="${sol + 6}" width="375" height="38" fill="#47464f"/><path d="M0 ${sol + 8.500}H375M0 ${sol + 41}H375" stroke="#d9d6cc" stroke-width="2"/>
    <path class="${depart ? '' : 'enc-tirets'}" d="M0 ${sol + 24}H420" stroke="#f4efe2" stroke-width="3" stroke-dasharray="24 20"/>
    ${signe}
    <g class="${depart ? 'enc-part' : 'enc-roule'}"><g transform="translate(${panneau ? 98 - larg / 4 : depart ? 70 : 188 - larg / 2} ${sol + 32 - larg * 0.567}) scale(${larg / 60})">${depart ? [0, 1, 2].map((i) => `<circle class="enc-fumee" style="animation-delay:${i * 0.25}s" cx="10" cy="29" r="3" fill="#e9e6f2"/>`).join('') : ''}<g class="enc-cahot">${UI.vehicule()}</g></g></g>
  </svg>`;
};

/* ---------- Le pass backstage : tour de cou, pince et carte sous plastique ---------- */
UI.pass = ({ nom = '', l = 210 } = {}) => `<svg class="enc-pass" viewBox="0 0 210 254" width="${l}" height="${Math.round(l * 254 / 210)}" role="img" aria-label="Pass backstage">${UI.styleScene}
  <g class="enc-balance">
    <path d="M52-6L40-400h18L70-6zM158-6L170-400h-18L140-6z" fill="#2e4a3f"/><path d="M52-6L97 46h9L70-6zM158-6L113 46h-9L140-6z" fill="#2e4a3f"/><path d="M61-6l43 50M149-6l-43 50" stroke="#ffb84d" stroke-width="1.5" opacity=".8"/>
    <rect x="94" y="42" width="22" height="14" rx="3" fill="#b9bdc8" stroke="#6e7282"/><path d="M105 56v12" stroke="#8b8f9c" stroke-width="5" stroke-linecap="round"/>
    <rect x="12" y="62" width="186" height="186" rx="14" fill="#000" opacity=".18" transform="translate(3 4)"/>
    <rect x="12" y="62" width="186" height="186" rx="14" fill="#2e4a3f" stroke="#cfd2dc" stroke-width="3"/>
    <rect x="88" y="69" width="34" height="8" rx="4" fill="#f4efe4"/>
    <text x="105" y="101" text-anchor="middle" font-size="16" font-weight="800" letter-spacing="5" fill="#f4efe4">ENCORE</text>
    <rect x="14" y="111" width="182" height="46" fill="#ffb84d"/><text x="105" y="145" text-anchor="middle" font-family="Impact,'Arial Narrow',sans-serif" font-size="30" letter-spacing="3" fill="#17151f">BACKSTAGE</text>
    <text x="105" y="177" text-anchor="middle" font-size="11" font-weight="800" letter-spacing="4" fill="#f4efe4">ALL ACCESS</text>
    <rect x="20" y="191" width="170" height="42" rx="6" fill="#f4efe4"/><text class="pass-nom" x="105" y="217" text-anchor="middle" font-size="14" font-weight="800" fill="#17151f">${nom}</text>
    <path d="M22 72L80 72L26 200L14 200L14 82z" fill="#fff" opacity=".06"/>
  </g></svg>`;
