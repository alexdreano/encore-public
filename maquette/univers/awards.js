// Les trophées : quelques récompenses très rares, tous talents confondus. À ne pas confondre avec les disques (un grand moment
// dans un talent). Leurs conditions ne citent aucun niveau ni concert précis, pour survivre aux changements de contenu.
(() => {
  const { R, C, P, T } = DECORS, cs = Object.keys(CATS), ETOILE = (x, y, r, k = 0.42) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * k : r; return `${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }).join('L') + 'z';
  const niveaux = (min) => cs.filter((c) => mesures(c).length > 1 && niveauDe(c) >= min && !hausse(c)).length; // jamais dès l'évaluation d'arrivée, ni en montant son niveau à la main
  // [nom, ce qu'il a fallu faire, condition]
  const AWARDS = {
    annee: ['Une année de musique', 'S’entraîner 365 jours, pas forcément à la suite', () => ETAT.jours >= 365],
    virtuose: ['Virtuose', 'Atteindre le niveau 10 dans un talent', () => niveaux(10) >= 1],
    complet: ['Musicien complet', 'Atteindre le niveau 8 dans les six talents', () => niveaux(8) === 6],
    tournees: ['La grande tournée', 'Terminer toutes les tournées', () => TOURNEES.every((t) => t.secrete || t.concerts.every((c) => ETAT.faits.has('c-' + c.id)))],
    festivals: ['Tête d’affiche', 'Trois étoiles à toutes les épreuves des festivals', () => ETAT.festivals],
    or: ['Tout en or', 'Un disque d’or dans chacun des six talents', () => cs.every((c) => xpDe(c) >= XP_OR)],
    legende: ['Légende', 'Atteindre le niveau 10 dans les six talents', () => niveaux(10) === 6],
  };
  // Une statuette dorée par trophée, chacune sur son propre socle. Jamais de personnage : des objets de musicien.
  let n = 0;
  const statue = (k, t = 150) => {
    const id = 'st' + ++n, o = `url(#${id}o)`, f = '#8a5a0a', cl = '#fff4c9', trait = `stroke="${f}" stroke-width="1.600" stroke-linejoin="round"`, creux = 'opacity=".55"';
    const E = (x, y, a, b, c, plus = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" ${plus}/>`;
    // Un étage de socle rond : le côté, le reflet, le dessus.
    const rond = (r, y, h, [c, sombre, clair]) => P(`M${80 - r} ${y}V${y + h}A${r} 7 0 0 0 ${80 + r} ${y + h}V${y}z`, c) + P(`M${80 + r * 0.45} ${y}V${y + h + 6}A${r} 7 0 0 0 ${80 + r} ${y + h}V${y}z`, sombre, 'opacity=".7"') + P(`M${80 - r * 0.8} ${y}V${y + h + 4}L${80 - r * 0.62} ${y + h + 5.5}V${y}z`, clair, 'opacity=".55"') + E(80, y, r, 7, clair);
    const carre = (r, y, h, [c, sombre, clair]) => R(80 - r, y, r * 2, h, c, 2) + R(80 + r * 0.5, y, r * 0.5, h, sombre, 2, 'opacity=".6"') + R(80 - r, y, r * 2, 4, clair, 2);
    const plaque = (y, l = 34) => R(80 - l / 2, y, l, 11, o, 2, trait) + T(`M${80 - l / 2 + 6} ${y + 5.5}H${80 + l / 2 - 6}`, f, 1.6);
    const BOIS = ['#8a5230', '#5b321b', '#b87a4c'], NOIR = ['#2c2838', '#15131d', '#575168'], VERT = ['#2f6b57', '#1a4337', '#5fa086'], BLANC = ['#e2dccd', '#b5ab95', '#fffdf5'], ROUGE = ['#a83a34', '#6e2020', '#d8685a'], VIOLET = ['#54479a', '#332a66', '#8477cc'], NUIT = ['#27466f', '#152a48', '#4e78ad'], OR = [o, f, cl];
    const feuille = (x, y, a, m) => `<g transform="translate(${x} ${y}) rotate(${a})">${P(`M0 0Q${7 * m} -9 0 -19Q${-7 * m} -9 0 0z`, o, trait)}</g>`;
    const dessin = {
      // Le métronome : la régularité.
      annee: () => rond(44, 168, 24, BOIS) + rond(36, 156, 7, OR) + plaque(180)
        + P('M54 154L69 34Q80 24 91 34L106 154z', o, trait) + P('M66 138L74 46Q80 41 86 46L94 138z', '#5a3a0a', 'opacity=".85"') + Array.from({ length: 12 }, (_, i) => T(`M${i % 3 ? 77 : 74} ${56 + i * 6.2}H${i % 3 ? 83 : 86}`, cl, 1.4, creux)).join('')
        + `<g transform="rotate(17 80 136)">${T('M80 136V26', f, 4.6) + T('M80 136V26', cl, 1.8)}${P('M71 60H89L86 76H74z', o, trait)}</g>` + C(80, 136, 5, cl, trait) + R(52, 142, 56, 12, o, 3, trait) + P(ETOILE(80, 18, 9), o, trait),
      // La guitare électrique, dressée sur une colonne.
      virtuose: () => rond(38, 186, 8, VERT) + rond(29, 158, 24, VERT) + rond(34, 150, 5, OR) + plaque(168, 30)
        + `<g transform="rotate(7 80 148)">${P('M75 30L70 10Q76 1 93 5L87 14L85 30z', o, trait)}${[12, 18, 24].map((y) => C(70.5, y, 2.6, cl, trait)).join('')}${P('M80 88C72 88 71 82 63 79C51 76 48 88 54 98C59 106 53 112 49 121C43 138 58 150 80 150C102 150 117 138 111 121C107 112 101 106 106 98C112 88 109 76 97 79C89 82 88 88 80 88z', o, trait)}${P('M58 118C52 134 64 144 80 144C74 134 62 132 58 118z', cl, 'opacity=".7"')}${R(75, 28, 10, 76, '#6b430c', 1)}${[38, 47, 56, 65, 74, 83, 92].map((y) => T(`M75 ${y}H85`, cl, 1.2, creux)).join('')}${R(69, 108, 22, 6, f, 2)}${R(69, 119, 22, 6, f, 2)}${R(70, 132, 20, 5, cl, 1.5, trait)}${T('M77.500 10V133M80 10V133M82.500 10V133', cl, 0.8)}${C(99, 126, 3, cl, trait)}${C(94, 135, 3, cl, trait)}</g>`,
      // La lyre, une corde par talent.
      complet: () => carre(46, 186, 14, BLANC) + carre(36, 170, 16, BLANC) + carre(27, 158, 12, OR) + plaque(173, 32)
        + T('M72 146C30 138 34 100 46 78C57 57 46 34 32 44M88 146C130 138 126 100 114 78C103 57 114 34 128 44', f, 13) + T('M72 146C30 138 34 100 46 78C57 57 46 34 32 44M88 146C130 138 126 100 114 78C103 57 114 34 128 44', o, 10) + C(33, 46, 7, o, trait) + C(127, 46, 7, o, trait)
        + cs.map((c, i) => T(`M${60 + i * 8} 58V136`, f, 4.4) + T(`M${60 + i * 8} 58V136`, CATS[c].teinte, 3)).join('') + R(44, 50, 72, 10, o, 5, trait) + cs.map((_, i) => C(60 + i * 8, 55, 2.4, cl)).join('') + P('M50 136Q80 126 110 136Q108 158 80 158Q52 158 50 136z', o, trait) + P(ETOILE(80, 145, 8), cl, trait) + P(ETOILE(80, 40, 14), o, trait),
      // Le tour bus en haut du monde.
      tournees: () => rond(42, 176, 18, ROUGE) + rond(30, 164, 7, OR) + plaque(184)
        + P('M66 164L74 146H86L94 164z', o, trait) + C(80, 112, 38, NUIT[0]) + P('M52 92Q66 80 74 90Q72 102 60 104Q50 104 52 92zM88 104Q104 96 112 108Q110 128 98 132Q90 122 88 104zM62 122Q72 118 76 128Q72 142 64 138z', o) + C(80, 112, 38, 'none', `stroke="${o}" stroke-width="4"`) + T('M46 96Q80 112 114 96M46 128Q80 142 114 128', cl, 1.2, 'opacity=".45"')
        + R(36, 34, 88, 36, o, 9, trait) + R(43, 41, 50, 13, '#5a3a0a', 3) + T('M55.500 41V54M68 41V54M80.500 41V54', o, 2.4) + P('M98 41H113Q118 41 118 47V56H98z', '#5a3a0a') + T('M40 61H120', f, 1.8, creux) + C(56, 70, 9, '#2c2838') + C(56, 70, 4, cl) + C(104, 70, 9, '#2c2838') + C(104, 70, 4, cl) + C(121, 62, 2.6, cl) + P(ETOILE(80, 25, 13), o, trait),
      // Le micro et ses lauriers.
      festivals: () => rond(44, 182, 12, NOIR) + rond(34, 162, 14, NOIR) + rond(20, 152, 6, OR) + plaque(168, 30)
        + [-1, 1].map((m) => T(`M80 150Q${80 + 58 * m} 134 ${80 + 52 * m} 58`, f, 3) + [[22, 141, 66], [38, 129, 48], [49, 112, 28], [54, 93, 12], [54, 74, 0]].map(([x, y, a]) => feuille(80 + x * m, y, (a + 24) * m, m) + feuille(80 + x * m, y, (a - 50) * m, m)).join('')).join('')
        + P('M70 72H90L85 152H75z', o, trait) + R(74, 92, 12, 8, f, 2, creux) + R(64, 62, 32, 11, o, 4, trait) + C(80, 38, 27, o, trait) + T('M56 27Q80 38 104 27M53 40Q80 52 107 40M69 14Q60 38 70 62M91 14Q100 38 90 62M80 11V65', f, 1.6, creux) + E(70, 26, 7, 5, cl, 'opacity=".8" transform="rotate(-35 70 26)"'),
      // Le disque d'or, six pierres pour six talents.
      or: () => carre(44, 184, 16, VIOLET) + carre(34, 166, 18, VIOLET) + plaque(170, 32) + P('M56 166L64 138H96L104 166z', o, trait)
        + C(80, 82, 62, f) + C(80, 80, 61, o, trait) + [53, 46, 39].map((r) => C(80, 80, r, 'none', `stroke="${f}" stroke-width="1.500" opacity=".45"`)).join('') + P('M80 80L36 38A61 61 0 0 1 62 22zM80 80l44 42a61 61 0 0 1-26 16z', '#fff', 'opacity=".38"') + C(80, 80, 30, VIOLET[1], trait) + cs.map((c, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return C((80 + Math.cos(a) * 20).toFixed(1), (80 + Math.sin(a) * 20).toFixed(1), 6, CATS[c].teinte, `stroke="${cl}" stroke-width="1.600"`); }).join('') + C(80, 80, 6, cl, trait),
      // L'étoile ailée et sa couronne.
      legende: () => rond(50, 188, 8, NUIT) + rond(40, 174, 8, OR) + rond(31, 154, 14, NUIT) + plaque(161, 30) + P('M72 154L76 108H84L88 154z', o, trait)
        + [-1, 1].map((m) => [['M0 0Q30 -4 58 -44Q66 -14 40 4Q20 14 0 12z'], ['M0 8Q28 10 54 -14Q56 10 34 20Q16 26 0 20z'], ['M0 16Q22 24 42 10Q40 28 24 33Q10 34 0 28z']].map(([d]) => `<g transform="translate(${80 + 16 * m} 78) scale(${m} 1)">${P(d, o, trait)}</g>`).join('')).join('')
        + P(ETOILE(80, 88, 45, 0.48), o, trait) + P('M80 43V88L69.300 73.300zM122.800 74.100L80 88L93.300 69.500zM106.500 124.400L80 88L100.600 94.700zM53.500 124.400L80 88V109.600zM37.200 74.100L80 88L59.400 94.700z', cl, 'opacity=".6"')
        + P('M58 38L54 12L68 24L80 6L92 24L106 12L102 38z', o, trait) + R(57, 34, 46, 8, o, 3, trait) + [[54, 11], [80, 6], [106, 11]].map(([x, y]) => C(x, y, 4, cl, trait)).join('') + C(80, 28, 4, '#c94f43', trait) + C(67, 30, 3, '#3f7fc4', trait) + C(93, 30, 3, '#3f7fc4', trait),
    }[k]();
    return `<svg viewBox="0 0 160 210" width="${t}" height="${Math.round(t * 1.3125)}" aria-hidden="true"><defs><linearGradient id="${id}o" x1="0" y1="0" x2="1" y2=".7"><stop stop-color="#ffeeb0"/><stop offset=".4" stop-color="#f2be45"/><stop offset=".72" stop-color="#d1901f"/><stop offset="1" stop-color="#f0bd4c"/></linearGradient></defs>${E(80, 201, 58, 7, '#1a1420', 'opacity=".22"')}${dessin}</svg>`;
  };
  const verifier = () => { const l = Object.keys(AWARDS).filter((k) => !ETAT.awards.has(k) && AWARDS[k][2]()); l.forEach((k) => ETAT.awards.add(k)); return l; };
  window.AWARDS = AWARDS;
  window.TROPHEE = { statue, verifier };

  ECRAN('award', [{
    id: 'award', nom: 'La remise d’un trophée', idee: 'Une vraie cérémonie, parce que cela n’arrive presque jamais. On peut revoir le trophée depuis le profil.',
    html: (D, p) => { const [k, retour = 'profil'] = p.split('|'), a = AWARDS[k];
      return `<div class="scene"><i class="faisceau"></i><div class="statue">${statue(k, 236)}</div></div><div class="mots"><p>Le trophée</p><h2>${a[0]}</h2><p class="pour">${a[1]}</p></div><div class="pied"><button class="u-cta" data-go="${retour.replace('~', ':')}">Continuer</button></div>`; },
    css: `.v-award{--fond:#141126;display:flex;flex-direction:column;overflow:hidden;position:relative;background:#141126;color:#fbf5e6}
.v-award .scene{flex:none;position:relative;display:flex;justify-content:center;padding-top:70px}
.v-award .faisceau{position:absolute;left:50%;top:-40px;width:340px;height:440px;margin-left:-170px;background:linear-gradient(#ffe9b0aa,#ffe9b010);clip-path:polygon(42% 0,58% 0,100% 100%,0 100%)}
.v-award .statue{position:relative;animation:award-monte .9s ease-out backwards}
.v-award .mots{flex:1;padding:34px 24px 0;text-align:center}
.v-award .mots p{font-size:15px;font-weight:700;color:#ffc552}
.v-award h2{margin:4px 0 10px;font-size:34px;font-weight:800;color:#fbf5e6}
.v-award .mots .pour{font-size:17px;font-weight:500;line-height:1.45;color:#d6cfec}
.v-award .pied{flex:none;padding:10px 16px 22px}
@keyframes award-monte{from{transform:translateY(60px);opacity:0}}
@media (prefers-reduced-motion:reduce){.v-award .statue{animation:none}}`,
  }]);
})();
