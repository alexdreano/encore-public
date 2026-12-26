// Feu de camp, en ombres chinoises. Des collines de papier noir devant une lumière qui change à chaque concert :
// soleil couchant, lac orangé, crépuscule violet, nuit bleue et brume, lampions verts, puis le grand feu.
ROUTE_DE('feu', (etat) => {
  const p = PLAN('feu', etat, { bas: 300, yd: 130, xd: 120, pas: 112, avant: 142, salle: 214, apres: 84, haut: 430, fin: 176, x: [96, 279], xs: (c) => (c ? 222 : 153) }), { H, items, actes, salles } = p;
  const h = hasard(77), OR = '#ffd98a', F = 'font-family="Baskerville,Georgia" font-weight="700"';
  // La lumière et l'encre de chaque acte.
  const L = [['#ffd884', '#ffb84f', '#5e2410'], ['#f79a55', '#ea6f4c', '#551a1c'], ['#cf6a7e', '#8a4a8c', '#33143a'], ['#5873b4', '#35508c', '#0e1838'], ['#2f8a8c', '#1f6470', '#07232c'], ['#40283e', '#d4562a', '#24080e']];
  const ciel = nuancier(actes.flatMap((a, i) => [[a.bas - (i ? 90 : 0), L[i][0]], [a.haut + 130, L[i][1]]]).concat([[250, '#ff9a3c'], [120, '#ffce62'], [0, '#ffb04a']]));
  const encre = nuancier(actes.map((a, i) => [(a.bas + a.haut) / 2, L[i][2]])), acteDe = (y) => { const i = actes.findIndex((a) => y > a.haut); return i < 0 ? 5 : i; };

  /* ---------- Les collines et la route ---------- */
  // Une colline par niveau, pleine : elle cache le pied de la suivante. La route monte la face visible, passe la crête, disparaît
  // derrière, puis ressort plus loin sur la colline d'après. Elle est large au pied et étroite à la crête : c'est la perspective.
  // m(x) retourne le dessin quand la colline est à droite. sommet : où est le haut du dôme. trait : les points de la route.
  const buttes = [], dome = (X, y, chute, large = 236) => { const g = h() * 9; return (x) => y + (chute * (1 - Math.cos(Math.min(Math.PI, (Math.abs(x - X) / large) * Math.PI)))) / 2 + Math.sin(x / 31 + g) * 1.8; };
  const butte = (o) => buttes.push({ w0: 21, w1: 7.5, ...o }), CRETE = 31;
  items.forEach((it, i) => {
    const pr = items[i - 1], m = (x) => (it.x > 187 ? x : 375 - x), y = it.y;
    if (it.t === 'depart') return;
    if (pr.t === 'depart') { const Y = pr.y - 122; butte({ i, y: Y, f: dome(268, Y, 46), trait: [[150, pr.y + 70], [176, pr.y + 8], [214, pr.y - 44], [250, Y - 8]] }); }
    if (pr.t === 'concert') { const c = pr.cote ? (x) => x : (x) => 375 - x, Y = pr.y - 116; butte({ i, y: Y, f: dome(c(20), Y, 40), w0: 19, trait: [[c(74), pr.y + 90], [c(62), pr.y + 26], [c(26), pr.y - 46], [c(40), Y - 8]] }); }
    if (it.t === 'concert') butte({ i, y: y - 3, salle: it, f: ((g) => (x) => y - 3 + 46 * Math.max(0, (Math.abs(x - it.x) - 118) / 140) ** 1.4 + Math.sin(x / 40 + g) * 1.2)(h() * 9), w1: 13, fin: true, trait: [[m(196), y + 236], [m(244), y + 182], [m(322), y + 128], [m(286), y + 92], [it.x, y + 72]] });
    else if (it.t === 'fin') butte({ i, y: y - 6, f: (x) => y - 6 + ((x - 187) / 187) ** 2 * 10, w1: 13, fin: true, trait: [[pr.x > 187 ? 176 : 199, y + 262], [pr.x > 187 ? 126 : 249, y + 212], [pr.x > 187 ? 56 : 319, y + 156], [pr.x > 187 ? 100 : 275, y + 110], [187, y + 86]] });
    else { const Y = y + CRETE, X = it.x > 187 ? 290 : 85, b = pr.t === 'concert' ? [[pr.cote ? 34 : 341, pr.y - 66], [pr.cote ? 60 : 315, pr.y - 118], [pr.cote ? 40 : 335, pr.y - 172]] : [[m(190), y + 200], [m(238), y + 150], [m(320), y + 98], [m(300), y + 62]]; butte({ i, y: Y, f: dome(X, Y, 50 + h() * 12), trait: [...b, [m(253), Y - 8]] }); }
  });
  buttes.forEach((b) => { b.axe = echant(b.trait.map((q) => [...q]), 4.5, 16); });
  const axe = buttes.flatMap((b) => b.axe);
  /* ---------- Ce qui est déjà pris ---------- */
  const pris = [];
  const mots = p.niveaux.map((it) => { const l = couper(it.nom, 15), w = Math.max(...l.map((s) => s.length)) * 7.6 + 24, hh = l.length * 17 + 13, x = it.x + (it.cote ? -40 - w : 40); pris.push([it.x - 34, it.y - 48, 68, 92], [x - 4, it.y - hh / 2 - 4, w + 8, hh + 8]); return { it, l, w, hh, x }; });
  salles.forEach((s) => pris.push(s.t === 'fin' ? [0, 0, 375, s.y + 60] : [s.x - 128, s.y - 214, 256, 330]));
  pris.push([20, H - 250, 330, 250]);
  const surRoute = ([x, y, w, hh], m) => axe.some(([a, b]) => a > x - m && a < x + w + m && b > y - m && b < y + hh + m);

  /* ---------- Les silhouettes, posées sur leurs pieds en (0, 0) ---------- */
  const pin = (hh) => R(-hh * 0.025, -hh * 0.12, hh * 0.05, hh * 0.13, 'E') + [[0.08, 0.25, 0.34], [0.28, 0.21, 0.32], [0.48, 0.16, 0.29], [0.67, 0.11, 0.33]].map(([b, l, k]) => P(`M${f1(-hh * l)} ${f1(-hh * b)}Q${f1(-hh * l * 0.3)} ${f1(-hh * (b + k * 0.45))} 0 ${f1(-hh * (b + k))}Q${f1(hh * l * 0.3)} ${f1(-hh * (b + k * 0.45))} ${f1(hh * l)} ${f1(-hh * b)}${Array.from({ length: 5 }, (_, i) => { const x0 = hh * l * (1 - i * 0.4), x1 = hh * l * (1 - (i + 1) * 0.4); return `Q${f1((x0 + x1) / 2)} ${f1(-hh * b + hh * 0.05)} ${f1(x1)} ${f1(-hh * b)}`; }).join('')}z`, 'E')).join('');
  const touffu = (s, g = 5) => { const q = hasard(g); return P(`M${-5 * s} 0Q${-2 * s} ${-22 * s} ${-4 * s} ${-44 * s}H${4 * s}Q${2 * s} ${-22 * s} ${6 * s} 0z`, 'E') + suite(30, (i) => { const a = i * 2.4, r = Math.sqrt(i / 30) * 32 * s; return E(Math.cos(a) * r * 1.05, -62 * s + Math.sin(a) * r * 0.85, 7.5 * s, 4.6 * s, 'E', `transform="rotate(${(q() * 180) | 0} ${f1(Math.cos(a) * r * 1.05)} ${f1(-62 * s + Math.sin(a) * r * 0.85)})"`); }); };
  const branchu = (hh, g) => { const q = hasard(g), o = []; const b = (x, y, a, l, w, n) => { const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; o.push(T(`M${f1(x)} ${f1(y)}Q${f1((x + X) / 2 + (q() - 0.5) * l * 0.3)} ${f1((y + Y) / 2)} ${f1(X)} ${f1(Y)}`, 'E', f1(w))); if (n) for (let i = 0; i < 2 + (q() > 0.6 ? 1 : 0); i++) b(X, Y, a + (i - 0.5) * 0.85 + (q() - 0.5) * 0.5, l * (0.62 + q() * 0.2), w * 0.62, n - 1); }; b(0, 2, -1.57 + (q() - 0.5) * 0.2, hh * 0.34, hh * 0.06, 4); return o.join(''); };
  const tente = P('M-34 0L-4 -38L4 -38L34 0z', 'E') + P('M-10 0L0 -30L10 0z', 'V') + T('M-4 -38L-9 -45M4 -38L9 -45M-34 0L-44 4M34 0L44 4', 'E', 2);
  const roseaux = suite(7, (i) => T(`M${i * 5 - 15} 2Q${i * 5 - 16 + (i % 3)} -20 ${i * 5 - 17 + (i % 3) * 5} ${-34 - (i % 3) * 8}`, 'E', 1.8) + E(i * 5 - 17 + (i % 3) * 5, -38 - (i % 3) * 8, 2.4, 7, 'E'));
  const barque = P('M-34 -9Q0 3 34 -11Q28 6 18 6H-20Q-30 6 -34 -9z', 'E') + T('M-6 -2L22 -26', 'E', 2.4);
  const heron = T('M-3 0V-20M4 0V-20', 'E', 1.8) + P('M-16 -18Q-4 -36 12 -28Q8 -14 -16 -18z', 'E') + T('M9 -26Q20 -38 10 -48Q8 -54 14 -56', 'E', 3.4) + P('M12 -58L32 -52L13 -52z', 'E');
  const cerf = P('M-24 -26Q-22 -36 -6 -34Q10 -34 18 -40L22 -54Q26 -60 34 -56L42 -50Q42 -46 34 -46L28 -30Q24 -20 10 -20Q-10 -18 -20 -20z', 'E') + T('M-20 -22L-22 0M-14 -20L-12 0M10 -22L9 0M17 -24L20 0', 'E', 3) + T('M27 -56Q18 -66 22 -80M22 -70Q14 -72 12 -80M30 -57Q34 -68 30 -82M33 -69Q40 -72 42 -80', 'E', 2.2) + P('M-24 -27l-5 6l5 2z', 'E');
  const hibou = T('M-24 0Q0 -4 26 2', 'E', 4) + P('M-10 -2Q-15 -26 -9 -34L-8 -40L-2 -36H2L8 -40L9 -34Q15 -26 10 -2z', 'E') + C(-4.2, -29, 3.6, OR) + C(4.2, -29, 3.6, OR) + C(-4.2, -29, 1.5, 'E') + C(4.2, -29, 1.5, 'E');
  const renard = P('M-16 0Q-20 -20 -6 -28Q-4 -34 -8 -44L0 -38H6L13 -44Q16 -32 8 -26Q14 -12 12 0z', 'E') + P('M-14 -2Q-36 2 -38 -18Q-30 -26 -26 -14Q-22 -6 -12 -8z', 'E') + P('M-38 -18Q-34 -24 -30 -20L-34 -14z', 'V');
  const lapin = E(0, -8, 11, 8, 'E') + C(10, -16, 6, 'E') + E(7, -27, 2.4, 8, 'E', 'transform="rotate(-14 7 -27)"') + E(12, -27, 2.4, 8, 'E', 'transform="rotate(8 12 -27)"') + C(-11, -9, 3.4, 'E');
  const herisson = P('M-18 0Q-20 -20 0 -20Q14 -20 18 -7L26 -3Q24 0 18 0z', 'E') + suite(9, (i) => T(`M${-15 + i * 3.6} ${-12 - Math.sin((i / 8) * 3) * 7}l-3 -7`, 'E', 2));
  const barriere = [-30, -10, 10, 30].map((x) => P(`M${x - 3} 2V-22L${x} -26L${x + 3} -22V2z`, 'E')).join('') + T('M-38 -16L38 -18M-38 -8L38 -9', 'E', 2.6);
  const meule = P('M-22 0Q-24 -28 0 -36Q24 -28 22 0z', 'E') + T('M-14 -8Q-6 -14 2 -28M-2 -4Q6 -14 8 -24M10 -4Q14 -12 14 -18', 'V', 1.2) + T('M0 -36V-44', 'E', 2);
  const rondins = [[-14, -6], [0, -6], [14, -6], [-7, -17], [7, -17], [0, -28]].map(([x, y]) => C(x, y, 6.6, 'E') + C(x, y, 3.6, 'none', 'stroke="V" stroke-width="1.100"')).join('');
  const souche = P('M-14 2Q-10 -4 -10 -16H10Q10 -4 15 2z', 'E') + E(0, -16, 10, 3, 'V') + T('M4 -18L16 -40', 'E', 2.6) + P('M12 -36L20 -46L27 -38Q22 -32 15 -33z', 'E');
  const lampadaire = T('M0 0V-54', 'E', 3) + P('M-7 0H7L3 -6H-3z', 'E') + P('M-7 -56H7L5 -70H-5z', 'V') + T('M-7 -56H7M-5 -70H5M0 -70V-75', 'E', 2.4);
  const banc = T('M-20 0V-10M20 0V-10M-24 -11H24M-22 -20H22', 'E', 3.2);
  const champis = [[-9, 1], [3, 1.5], [14, 0.8]].map(([x, s]) => T(`M${x} 1V${-7 * s}`, 'E', 3 * s) + P(`M${x - 7 * s} ${-6 * s}Q${x} ${-18 * s} ${x + 7 * s} ${-6 * s}z`, 'E')).join('');
  const bouleaux = [[-12, 74, -2], [4, 92, 1], [17, 62, 3]].map(([x, l, a]) => G(R(-2.4, -l, 4.8, l + 2, 'E') + suite(4, (i) => R(-2.4, -l * 0.2 * (i + 1), 3, 1.6, 'V')) + suite(9, (i) => E((i % 2 ? 1 : -1) * (5 + (i % 3) * 3), -l + i * 5 - 6, 5, 3, 'E')), `transform="translate(${x} 0) rotate(${a})"`)).join('');
  const PLACE = [
    [['pin', 0, 88], ['tente', 0, 46], ['touffu', 0, 96], ['lapin', 0, 36], ['pin', 0, 116], ['champis', 0, 26], ['herisson', 0, 26]],
    [['pin', 0, 104], ['roseaux', 0, 52], ['barque', 0, 30], ['heron', 0, 60], ['bouleaux', 0, 100], ['roseaux', 0, 52]],
    [['branchu', 0, 100], ['barriere', 0, 28], ['meule', 0, 46], ['cerf', 0, 84], ['touffu', 0, 96], ['meule', 0, 46]],
    [['pin', 0, 130], ['rondins', 0, 36], ['souche', 0, 48], ['hibou', 0, 42], ['pin', 0, 104], ['branchu', 0, 90]],
    [['lampadaire', 0, 78], ['touffu', 0, 96], ['banc', 0, 24], ['bouleaux', 0, 100], ['renard', 0, 46], ['lampadaire', 0, 78]],
    [['pin', 0, 150], ['branchu', 0, 96], ['pin', 0, 118], ['champis', 0, 26], ['cerf', 0, 84], ['pin', 0, 96]]];
  const DEMI = { pin: 0.27, touffu: 0.44, branchu: 0.42, tente: 1, roseaux: 0.5, barque: 1.2, heron: 0.5, cerf: 0.5, hibou: 0.65, renard: 0.8, lapin: 0.45, herisson: 1, barriere: 1.4, meule: 0.52, rondins: 0.6, souche: 0.55, lampadaire: 0.13, banc: 1, champis: 0.8, bouleaux: 0.27 };
  const FIXE = { tente, roseaux, barque, heron, cerf, hibou, renard, lapin, herisson, barriere, meule, rondins, souche, lampadaire, banc, champis, bouleaux };
  let ng = 0; const objet = (nom, hh) => (FIXE[nom] || { pin: () => pin(hh), touffu: () => touffu(hh / 96, ++ng), branchu: () => branchu(hh, ++ng + 3) }[nom]());
  const teindre = (s, y, v = OR) => s.replace(/"E"/g, `"${encre(y)}"`).replace(/"V"/g, `"${v}"`);

  /* ---------- Les salles : largeur 230, pieds en (0, 0), lumière à l'intérieur ---------- */
  const ampli = R(-11, -26, 22, 26, 'E', 2) + C(0, -11, 7, 'V') + C(0, -11, 3, 'E') + T('M-7 -22H7', 'V', 1.4);
  const guirlande = (x0, y0, x1, y1, f, n) => T(`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 2 * f} ${x1} ${y1}`, 'E', 1.5) + suite(n, (i) => { const t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + 4 * f * t * (1 - t) + 4; return C(x, y, 7, 'url(#fh)') + C(x, y, 2.7, '#fff3c0'); });
  const etoiles = (l) => l.map(([x, y, r]) => P(etoile(x, y, r, 5, 0.42), 'V')).join('');
  const SALLE = {
    camping: () => at(-104, 0, 1, pin(196)) + at(104, 0, 1, pin(180)) + at(-70, 0, 0.72, tente) + P('M-92 -118Q0 -82 92 -122L78 -92Q0 -66 -78 -88z', 'E') + etoiles([[-40, -92, 5], [0, -86, 6], [40, -94, 5]]) + P('M-58 -14L-44 -76Q0 -62 46 -78L58 -14z', 'V', 'opacity=".55"') + R(-66, -15, 132, 16, 'E', 2) + T('M-44 -14V1M-22 -14V1M0 -14V1M22 -14V1M44 -14V1', 'V', 0.8) + at(-42, -15, 1, ampli) + at(42, -15, 1, ampli) + guirlande(-88, -112, 88, -116, 14, 13),
    refuge: () => R(-92, -84, 184, 86, 'E') + P('M-116 -78L0 -172L116 -78L104 -72H-104z', 'E') + R(44, -170, 20, 56, 'E') + T('M54 -172q-12 -12 0 -22t-2 -20', 'E', 5, 'opacity=".45"') + suite(8, (i) => T(`M-90 ${-76 + i * 10}H90`, 'V', 0.7, 'opacity=".45"')) + C(0, -112, 15, 'V') + T('M0 -127V-97M-15 -112H15', 'E', 2.4) + [-74, -44, 26, 56].map((x) => R(x, -64, 20, 26, 'V', 2) + T(`M${x + 10} -64V-38M${x} -51H${x + 20}`, 'E', 2)).join('') + P('M-17 2V-50Q0 -66 17 -50V2z', 'V') + suite(9, (i) => P(`M${-108 + i * 27} -76l-7 9h14z`, 'V', 'opacity=".7"')) + R(-114, 0, 228, 7, 'E', 2) + suite(8, (i) => R(-108 + i * 30, 6, 5, 20, 'E')),
    moulin: () => R(-30, -118, 122, 120, 'E') + P('M-46 -112L31 -190L108 -112z', 'E') + etoiles([[31, -146, 11]]) + suite(5, (i) => suite(4, (j) => R(-18 + j * 28 + (i % 2) * 8, -104 + i * 22, 14, 6, 'V', 1, 'opacity=".16"'))) + [[-10, -96], [52, -96]].map(([x, y]) => P(`M${x} ${y + 30}V${y + 8}Q${x + 11} ${y - 6} ${x + 22} ${y + 8}V${y + 30}z`, 'V') + T(`M${x + 11} ${y}V${y + 30}M${x} ${y + 16}H${x + 22}`, 'E', 2)).join('') + P('M14 2V-40Q31 -58 48 -40V2z', 'V') + C(-58, -46, 50, 'none', 'stroke="E" stroke-width="8"') + C(-58, -46, 35, 'none', 'stroke="E" stroke-width="3.500"') + C(-58, -46, 7, 'E') + suite(12, (i) => { const a = i * 0.5236; return T(`M-58 -46L${f1(-58 + Math.cos(a) * 50)} ${f1(-46 + Math.sin(a) * 50)}`, 'E', 3) + T(`M${f1(-58 + Math.cos(a) * 46 - Math.sin(a) * 9)} ${f1(-46 + Math.sin(a) * 46 + Math.cos(a) * 9)}L${f1(-58 + Math.cos(a) * 46 + Math.sin(a) * 9)} ${f1(-46 + Math.sin(a) * 46 - Math.cos(a) * 9)}`, 'E', 4.5); }) + P('M-118 2Q-60 12 -4 2V14H-118z', 'E') + T('M-112 9q12 -5 24 0t24 0t24 0t24 0', 'V', 1.4) + T('M31 -190V-204', 'E', 2.5) + P('M31 -206L50 -200L31 -194z', 'E'),
    scierie: () => P('M-108 2V-104L0 -170L108 -104V2z', 'E') + P('M-122 -98L0 -178L122 -98L114 -90L0 -164L-114 -90z', 'E') + P('M-74 2V-78H74V2z', 'V', 'opacity=".9"') + P('M-74 -78H74L30 2H-30z', '#fff6d0', 'opacity=".55"') + T('M-74 -78V2M74 -78V2M-37 -78V2M37 -78V2', 'E', 4) + T('M-74 -78L-37 -50M74 -78L37 -50', 'E', 3.4) + R(-52, -14, 104, 16, 'E', 1) + at(-28, -14, 0.92, ampli) + at(28, -14, 0.92, ampli) + P('M' + Array.from({ length: 36 }, (_, i) => { const a = (i * Math.PI) / 18, r = i % 2 ? 25 : 20; return `${f1(Math.cos(a) * r)} ${f1(-118 + Math.sin(a) * r)}`; }).join('L') + 'z', 'V') + C(0, -118, 5, 'E') + C(0, -118, 13, 'none', 'stroke="E" stroke-width="1.300"') + at(-108, 2, 1, rondins) + at(110, 2, 1, rondins) + T('M-108 -104V2M-91 -96V2M91 -96V2', 'V', 0.8, 'opacity=".4"'),
    kiosque: () => R(-96, -20, 192, 22, 'E', 2) + P('M-26 2L-20 -20H20L26 2z', 'V', 'opacity=".75"') + T('M-24 -5H24M-22 -12H22', 'E', 2) + R(-82, -106, 164, 86, 'V', 0, 'opacity=".55"') + [-82, -48, 42, 76].map((x) => R(x, -108, 6, 90, 'E') + P(`M${x - 5} -108h16l-5 9h-6z`, 'E')).join('') + suite(5, (i) => P(`M${-79 + i * 0} -44`, 'E')) + [[-82, 34], [48, 34]].map(([x, w]) => T(`M${x} -46H${x + w}`, 'E', 3) + suite(6, (i) => T(`M${x + 3 + i * 6} -46V-20`, 'E', 1.6))).join('') + P('M-112 -104Q-70 -112 -36 -148H36Q70 -112 112 -104Q96 -92 84 -104Q72 -90 60 -104Q48 -90 36 -104Q24 -90 12 -104Q0 -90 -12 -104Q-24 -90 -36 -104Q-48 -90 -60 -104Q-72 -90 -84 -104Q-96 -92 -112 -104z', 'E') + P('M-28 -146Q-24 -172 0 -178Q24 -172 28 -146z', 'E') + T('M0 -178V-196', 'E', 3) + etoiles([[0, -198, 7], [0, -126, 8], [-34, -120, 5], [34, -120, 5]]) + T('M-20 -152Q0 -160 20 -152', 'V', 1.4) + at(-28, -20, 0.8, ampli) + at(28, -20, 0.8, ampli) + [-62, -22, 22, 62].map((x, i) => T(`M${x} -96V-86`, 'E', 1.3) + C(x, -80, 15, 'url(#fh)') + E(x, -80, 6.5, 7.5, ['#ff8a5c', '#ffe08a', '#8fe0b8', '#ff9ab0'][i]) + T(`M${x - 6} -80H${x + 6}`, 'E', 0.8)).join(''),
  };
  const lumiere = (s) => (s.etat === 'loin' ? 0.55 : 1);
  const salle = (s) => { const e = encre(s.y), v = s.etat === 'loin' ? melange(ciel(s.y - 100), '#ffd98a', 0.55) : '#ffe08c'; return C(s.x, s.y - 86, 172, 'url(#fh)', `opacity="${lumiere(s)}"`) + `<g transform="translate(${s.x} ${s.y})">${teindre(SALLE[s.id](), s.y, v)}</g>` + P(`M${s.x - 126} ${s.y + 1}Q${s.x} ${s.y - 6} ${s.x + 126} ${s.y + 1}Q${s.x + 96} ${s.y + 13} ${s.x} ${s.y + 11}Q${s.x - 96} ${s.y + 13} ${s.x - 126} ${s.y + 1}z`, e); };
  const etang = (r) => { const g = r.cote ? 52 : 323, y = r.y + 74; return E(g, y, 74, 17, '#ffd9a8', 'opacity=".9"') + E(g, y - 2, 68, 13, '#fff0cf') + suite(7, (i) => T(`M${g - 48 + (i * 29) % 70} ${y - 9 + i * 2.6}h${14 + (i % 3) * 9}`, '#d98a5a', 1.4, 'opacity=".7"')) + at(g + 8, y - 1, 0.7, teindre(barque, r.y)); };

  /* ---------- Chaque colline : ses arbres sur la crête, sa pente, son bout de route ---------- */
  const ruban = (l, w0, w1, dy = 0, k0 = 0, k1 = l.length - 1) => { const g = [], d = [], n = l.length - 1; for (let i = k0; i <= k1; i++) { const a = l[Math.max(0, i - 1)], b = l[Math.min(n, i + 1)], tx = b[0] - a[0], ty = (b[1] - a[1]) * 2, L2 = Math.hypot(tx, ty) || 1, t = i / n, w = w0 + (w1 - w0) * t ** 0.8, ox = (-ty / L2) * w, oy = ((tx / L2) * w) / 2; g.push(`${f1(l[i][0] + ox)} ${f1(l[i][1] + oy + dy)}`); d.unshift(`${f1(l[i][0] - ox)} ${f1(l[i][1] - oy + dy)}`); } return `M${g.concat(d).join('L')}z`; };
  const chemin = (b) => { const l = b.axe, fait = b.i <= p.ici, e = encre(b.y), n = l.length - 1, bout = l.at(-1), rond = (r, c, dy = 0) => (b.fin ? E(bout[0], bout[1] + dy, r * 1.9, r * 0.8, c) : '');
    let o = (fait ? P(ruban(l, b.w0 * 1.75, b.w1 * 1.9), '#ffb84a', 'opacity=".26"') : '') + P(ruban(l, b.w0 + 3.4, b.w1 + 2.2, 3), melange(e, '#12050a', 0.5), 'opacity=".9"') + rond(b.w1 + 3, melange(e, '#12050a', 0.5), 3) + P(ruban(l, b.w0, b.w1), fait ? '#ffd77e' : '#e9cfae') + rond(b.w1 + 1.5, fait ? '#ffd77e' : '#e9cfae');
    if (fait) o += P(ruban(l, b.w0 * 0.5, b.w1 * 0.5), '#fff3c6'); else for (let i = 0; i < n - 1; i += 5) o += P(ruban(l, 2.4, 1.1, 0, i, Math.min(n, i + 3)), melange(e, '#a86a4a', 0.35), 'opacity=".8"');
    return o; };
  const collines = []; let tour = 0;
  for (const b of buttes.sort((x, y) => x.y - y.y)) {
    const { f: crete, y } = b, a = acteDe(y), e = encre(y), i = collines.length, haut = melange(ciel(y), e, 0.8), bas = melange(ciel(y + 60), e, 0.34);
    let d = `M-5 ${f1(crete(-5))}`; for (let x = 5; x <= 385; x += 10) d += `L${x} ${f1(crete(x))}`;
    const plein = `${d}V${f1(y + 330)}H-5z`;
    let s = `<linearGradient id="fc${i}" gradientUnits="userSpaceOnUse" x1="0" y1="${f1(y)}" x2="0" y2="${f1(y + 190)}"><stop stop-color="${haut}"/><stop offset=".22" stop-color="${melange(haut, bas, 0.4)}"/><stop offset="1" stop-color="${bas}"/></linearGradient><clipPath id="fh${i}"><path d="${plein}"/></clipPath>`;
    const poses = [];
    for (let k = 0; k < 9 && b.y > 330; k++) {
      const [nom, , hh] = PLACE[a][tour % PLACE[a].length], dl = hh * DEMI[nom], x = k < 4 ? [18, 357, 44, 331][k] + (h() - 0.5) * 22 : 24 + h() * 327, py = crete(x) + 4, z = [x - dl, py - hh, dl * 2, hh + 4];
      if (pris.some((r) => touche(z, r, 1)) || axe.some(([u, v]) => u > z[0] - 17 && u < z[0] + z[2] + 17 && v > z[1] - 6 && v < z[1] + z[3])) { if (k > 5) tour++; continue; }
      pris.push(z); tour++; poses.push(at(x, py, 1, teindre(objet(nom, hh), y), 0, h() > 0.5 ? 1 : -1)); if (poses.length > 2) break;
    }
    s += poses.join('') + P(plein, `url(#fc${i})`);
    // Deux plis dans la pente et un liseré clair sur la crête : le dôme se lit tout de suite.
    s += G([52, 96].map((k, j) => { let r = ''; for (let x = -5; x <= 385; x += 15) r += `${r ? 'L' : 'M'}${x} ${f1(crete(x) * 0.55 + (y + 14) * 0.45 + k + Math.sin(x / 46 + i * 2 + j) * 5)}`; return T(r, haut, 2, `opacity="${j ? 0.16 : 0.26}"`); }).join('') + chemin(b), `clip-path="url(#fh${i})"`);
    s += T(d, melange(ciel(y - 40), '#fff1c8', 0.5), 1.6, 'opacity=".55"') + T(suite(30, (k) => { const x = k * 13 + h() * 9; return axe.some(([u, v]) => Math.abs(u - x) < 13 && Math.abs(v - crete(x)) < 9) ? '' : `M${f1(x)} ${f1(crete(x) + 2)}l${f1((h() - 0.5) * 5)} ${f1(-5 - h() * 6)}`; }), haut, 1.3);
    if (b.salle) { if (b.salle.id === 'refuge') s += etang(b.salle); s += salle(b.salle); }
    collines.push(s);
  }

  const panneau = (x, y, w, hh, k = '') => P(`M${x + 9} ${y}H${x + w - 9}Q${x + w - 8} ${y + 8} ${x + w} ${y + 9}V${y + hh - 9}Q${x + w - 8} ${y + hh - 8} ${x + w - 9} ${y + hh}H${x + 9}Q${x + 8} ${y + hh - 8} ${x} ${y + hh - 9}V${y + 9}Q${x + 8} ${y + 8} ${x + 9} ${y}z`, '#1b0a10', k);
  const nomSalle = (s) => { const w = s.nom.length * 9.6 + 40, y = s.y + 18; return panneau(s.x - w / 2, y, w, 34, `stroke="${s.etat === 'loin' ? '#a5764a' : '#ffd98a'}" stroke-width="1.500"`) + M(s.x, y + 23, 18, s.nom, '#ffe3a8', F); };

  /* ---------- Le dernier concert : le grand feu ---------- */
  const f = salles.at(-1), fx = f.x, fy = f.y, vif = f.etat === 'fait';
  const flamme = (s, c, dx = 0) => `<g class="a-flamme" style="animation-duration:${f1(0.9 + s * 0.7)}s;animation-delay:-${f1(s * 2)}s">` + P(`M${fx + dx} ${fy - 218 * s}C${fx + 26 * s + dx} ${fy - 168 * s} ${fx + 74 * s + dx} ${fy - 128 * s} ${fx + 66 * s + dx} ${fy - 62 * s}C${fx + 60 * s + dx} ${fy - 20 * s} ${fx + 30 * s + dx} ${fy - 6} ${fx + dx} ${fy - 6}C${fx - 32 * s + dx} ${fy - 6} ${fx - 62 * s + dx} ${fy - 22 * s} ${fx - 66 * s + dx} ${fy - 66 * s}C${fx - 70 * s + dx} ${fy - 104 * s} ${fx - 44 * s + dx} ${fy - 122 * s} ${fx - 38 * s + dx} ${fy - 160 * s}C${fx - 26 * s + dx} ${fy - 146 * s} ${fx - 24 * s + dx} ${fy - 130 * s} ${fx - 20 * s + dx} ${fy - 118 * s}C${fx - 12 * s + dx} ${fy - 150 * s} ${fx - 20 * s + dx} ${fy - 180 * s} ${fx + dx} ${fy - 218 * s}z`, c) + '</g>';
  const N = '#24080e', fete = etat === 'fin' ? ANIM.feu(76, 120, 40, '#fff0b0', '#ff8a5c', 0) + ANIM.feu(300, 100, 44, '#ffe08a', '#fff', 1.4) + ANIM.feu(188, 74, 34, '#ffb0a0', '#fff0b0', 2.6) : '', final = fete + suite(20, (i) => { const a = i * 0.314; return P(`M${fx} ${fy - 80}L${f1(fx + Math.cos(a) * 560)} ${f1(fy - 80 + Math.sin(a) * 560)}L${f1(fx + Math.cos(a + 0.13) * 560)} ${f1(fy - 80 + Math.sin(a + 0.13) * 560)}z`, '#fff2b8', 'opacity=".13" clip-path="url(#fk)"'); })
    + ANIM.clin(C(fx, fy - 90, 230, 'url(#fh)'), 0, 3.4) + C(fx, fy - 90, 180, 'url(#fh)') + C(fx, fy - 100, 104, '#fff3c4', 'opacity=".5"') + [[-150, 250], [150, 262], [-112, 190], [116, 196]].map(([x, hh]) => at(fx + x, fy - 6, 1, pin(hh).replace(/"E"/g, `"${melange(N, '#8a2a14', Math.abs(x) < 130 ? 0.55 : 0.18)}"`))).join('')
    + flamme(1, '#e2481c') + flamme(0.8, '#ff8a24', 3) + flamme(0.58, '#ffc23c', -2) + flamme(0.36, '#fff0a8', 2) + [[-78, -120, 9], [70, -150, 8], [-40, -214, 7], [44, -226, 6]].map(([x, y, r]) => P(`M${fx + x} ${fy + y - r * 2}q${r} ${r * 1.4} 0 ${r * 2.4}q${-r} ${-r} 0 ${-r * 2.4}z`, '#ff8a24')).join('')
    + suite(46, () => { const x = fx + (h() - 0.5) * 300 * h(), y = fy - 120 - h() * 290; return `<g class="a-monte" style="animation-delay:-${f1(h() * 6)}s;animation-duration:${f1(3.5 + h() * 3)}s">${C(x, y, 0.9 + h() * 1.8, '#fff0b0')}</g>`; })
    + teindre(G([[-54, 8], [54, -8]].map(([x, a]) => `<rect x="-74" y="-9" width="148" height="17" rx="8" fill="E" transform="translate(${x * 0.2} -8) rotate(${a * 2.2})"/>`).join(''), `transform="translate(${fx} ${fy})"`), 9e9).replace(/#5e2410/g, N)
    + [[-122, 0.95], [122, 0.95]].map(([x, s]) => at(fx + x, fy + 14, s, `<rect x="-46" y="-20" width="92" height="20" rx="10" fill="${N}"/>` + C(x < 0 ? 38 : -38, -10, 8, '#d4702a') + C(x < 0 ? 38 : -38, -10, 4, 'none', `stroke="${N}" stroke-width="1.300"`))).join('')
    + guirlande(-6, 78, 187, 52, 24, 9).replace(/"E"/g, `"${N}"`) + guirlande(187, 52, 381, 78, 24, 9).replace(/"E"/g, `"${N}"`);
  const feuillage = (x, y, a, n, s) => { let o = ''; for (let i = 0; i < n; i++) o += [-1, 1].map((k) => P('M0 0Q8 -9 0 -26Q-8 -9 0 0z', '#1b070c', `transform="translate(${i * 15} ${Math.sin(i * 0.6) * 4}) rotate(${90 + k * 48})"`)).join(''); return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${T(`M-10 0H${n * 15}`, '#1b070c', 3)}${o}</g>`; };

  /* ---------- Astres, brume, eau, lucioles ---------- */
  const S = (id) => salles.find((s) => s.id === id), a1 = S('camping'), a2 = S('refuge'), a3 = S('moulin'), a4 = S('scierie');
  const lucioles = suite(70, () => { const y = actes[5].haut + 330 + h() * (actes[4].bas - actes[5].haut - 330), x = h() * 375; return C(x, y, 7, 'url(#fh)', 'opacity=".8"') + C(x, y, 1.3, '#fff6c0'); });
  const lampions = actes[4]; let cordes = ''; for (let y = lampions.bas - 130; y > lampions.haut + 250; y -= 212) { const g = h() > 0.5; cordes += T(`M${g ? -4 : 379} ${f1(y)}Q${g ? 40 : 335} ${f1(y + 34)} ${g ? 62 : 313} ${f1(y - 14)}`, encre(y), 1.6) + [0.25, 0.5, 0.75].map((t, i) => { const w = 1 - t, x = (g ? 1 : 0) * (w * w * -4 + 2 * w * t * 40 + t * t * 62) + (g ? 0 : 1) * (w * w * 379 + 2 * w * t * 335 + t * t * 313), q = w * w * y + 2 * w * t * (y + 34) + t * t * (y - 14) + 9; return C(x, q, 18, 'url(#fh)') + E(x, q, 6.5, 7.5, ['#ff8a5c', '#ffe08a', '#8fe0b8'][i]); }).join(''); }

  /* ---------- Les lanternes des niveaux ---------- */
  const lanterne = (it) => { const g = it.etat === 'ici', on = it.etat !== 'loin', s = g ? 1.28 : 0.95, e = encre(it.y), n = on ? '#1b0a10' : '#ffd9a0', x = it.x, y = it.y;
    return (on ? C(x, y, g ? 88 : 52, 'url(#fh)') : '') + T(`M${x} ${y + 20}V${y + CRETE + 7}`, '#1b0a10', 4) + at(x, y, s, T('M0 -36V-24', '#1b0a10', 2.6) + P('M-10 -25H10L12 -20H-12zM-11 20H11L9 26H-9z', '#1b0a10') + P('M-12 -20C-28 -13 -28 13 -12 20H12C28 13 28 -13 12 -20z', on ? 'url(#fl)' : melange(e, '#1b0a10', 0.4), `stroke="#1b0a10" stroke-width="2.200"`) + (on ? T('M-5.500 -20C-14 -9 -14 9 -5.500 20M5.500 -20C14 -9 14 9 5.500 20', '#b2541c', 1, 'opacity=".55"') : '') + T('M-6 26V31M6 26V31', on ? '#1b0a10' : '#7a4a3a', 1.8) + (it.t === 'audition' ? (it.etat === 'fait' ? T('M-8 0L-2 7L9 -8', n, 4.4) : R(-3.5, -12, 7, 14, n, 3.5) + T('M-7 -3a7 7 0 0 0 14 0M0 5V10', n, 2)) : it.etat === 'fait' ? T('M-8 0L-2 7L9 -8', n, 4.4) : M(0, 8.5, it.k > 9 ? 22 : 25, it.k, n, F))); };
  const noms = mots.map(({ it, l, w, hh, x }) => { const g = it.etat === 'ici', y = it.y - hh / 2; return panneau(x, y, w, hh, g ? 'stroke="#ffd98a" stroke-width="2"' : it.etat === 'loin' ? 'opacity=".82"' : '') + l.map((s, i) => M(x + w / 2, y + 20 + i * 17, 15.5, s, g ? '#fff3c8' : it.etat === 'loin' ? '#e8c29a' : '#ffdc9a', F)).join(''); }).join('');

  /* ---------- Le bivouac, le bus ---------- */
  const D = p.depart, bivouac = C(D.x + 6, D.y - 14, 110, 'url(#fh)') + at(52, H - 86, 1, pin(168)).replace(/"E"/g, '"#4a1a0e"') + at(330, H - 84, 1, pin(150)).replace(/"E"/g, '"#4a1a0e"') + at(D.x, H - 108, 1.35, tente.replace(/"E"/g, '"#3a120a"').replace(/"V"/g, '"#ffe08c"')) + at(292, H - 104, 0.55, T('M-22 0L22 -14M22 0L-22 -14', '#3a120a', 9) + P('M0 -84C14 -62 30 -48 26 -26C24 -8 12 -4 0 -4C-14 -4 -26 -10 -26 -28C-26 -44 -12 -50 -10 -66C-4 -58 -4 -52 -2 -46C2 -58 -4 -70 0 -84z', '#ff7a24') + P('M0 -52C8 -40 16 -32 13 -18C10 -6 -10 -6 -13 -18C-14 -30 -2 -36 0 -52z', '#ffe08c')) + P(`M-5 ${H - 104}Q90 ${H - 122} 190 ${H - 102}T380 ${H - 108}V${H + 5}H-5z`, '#3a120a');
  const nomDepart = panneau(D.x - 76, H - 72, 152, 34, 'stroke="#ffd98a" stroke-width="1.500"') + M(D.x, H - 49, 18, D.nom, '#ffe3a8', F);
  const arrets = Array.from({ length: 41 }, (_, i) => `<stop offset="${f1(i * 2.5)}%" stop-color="${ciel((H * i) / 40)}"/>`).join('');
  const c = `<defs><linearGradient id="fs" x1="0" y1="0" x2="0" y2="1">${arrets}</linearGradient>${rad('fh', [[0, '#ffe9a8', 0.9], [0.35, '#ffb648', 0.42], [1, '#ff8a2a', 0]])}${rad('fl', [[0, '#fffbe0'], [0.6, '#ffd666'], [1, '#ff9a38']])}<clipPath id="fk"><rect width="375" height="${fy + 60}"/></clipPath></defs>
    ${R(0, 0, 375, H, 'url(#fs)')}${collines[0]}${final}${collines.slice(1).join('')}${cordes}${lucioles}${bivouac}${nomDepart}
    ${p.niveaux.map(lanterne).join('')}${noms}${salles.map((s) => (s.t === 'fin' ? '' : nomSalle(s))).join('')}${panneau(fx - 118, fy + 24, 236, 40, 'stroke="#ffd98a" stroke-width="2"')}${M(fx, fy + 51, 21, f.nom, '#fff3c8', F)}
    ${feuillage(-8, 26, 14, 8, 1)}${feuillage(383, 22, 166, 8, 1)}${feuillage(-6, 130, 62, 5, 0.85)}${feuillage(381, 128, 118, 5, 0.85)}${feuillage(-6, H - 14, -34, 5, 0.9)}${feuillage(381, H - 10, -148, 5, 0.9)}`;
  void vif; return { H, c, y: items[p.ici].y };
});
