// Cap Solo, en jeu de plateforme 16 bits. On passe d'une île à l'autre par des rampes, et par une corde dès que ça monte tout droit. Quatre mondes empilés, la mer de
// chacun tombant dans celui d'en dessous : la plage en plein jour, le lagon, la crique dorée, puis les îles du soir jusqu'au phare.
// Tout est dessiné dans une petite toile (150 points de large), agrandie sans lissage.
ROUTE_DE('cap', (etat) => {
  const Z = 2.5, L = 150, p = PLAN('cap', etat, { bas: 34, yd: 34, xd: 50, premier: 66, pas: 44, avant: 58, salle: 92, apres: 46, haut: 158, fin: 66, x: [28, 122], xs: (c) => (c ? 98 : 52), xf: 75 }), { H, items, actes, salles } = p;
  // Après chaque concert, on repart du même côté que la salle : la montée passe par le bord libre.
  { let n = 0; items.forEach((it) => { if (it.t === 'depart') return; it.cote = n % 2 ? 1 - it.cote : it.cote; it.x = it.t === 'concert' ? (it.cote ? 98 : 52) : it.t === 'fin' ? 75 : it.cote ? 122 : 28; if (it.t === 'concert') n++; }); }
  const mots = (s, max) => s.split(' ').flatMap((m) => (m.length > max ? m.split(/(?<=-)/) : [m])).reduce((l, m) => { const d = l.at(-1); if (d && (d + ' ' + m).length <= max) l[l.length - 1] = d + ' ' + m; else l.push(m); return l; }, []);
  const k = new Pixels(L, H), h = hasard(21), N = '#1c1533', c2 = k.c;
  const al = (x, y, w, hh, f, a) => { c2.globalAlpha = a; k.r(x, y, w, hh, f); c2.globalAlpha = 1; };
  const cadre = (x, y, w, hh, f, b = N) => k.r(x, y, w, hh, b).r(x + 1, y + 1, w - 2, hh - 2, f);
  const mot = (s, x, y, f, z = 1) => k.texte(nu(s), Math.round(x - (s.length * 4 * z - z) / 2), y, f, z);
  POLICE[','] = '00012'; POLICE['?'] = '71302';

  /* ---------- Les ciels ---------- */
  const CIEL = [['#d6f5f4', '#8fdcf4', '#5cc0ee', '#3f9fe4'], ['#c8fbe6', '#86ecdc', '#4fcfd8', '#2f9fd0'], ['#fff0b0', '#ffd27a', '#ffa862', '#f27a5e'], ['#f0708a', '#b04a92', '#6a3590', '#33246e', '#171540']];
  actes.forEach((a, i) => k.trame(Math.round(a.haut), Math.round(a.bas), [...CIEL[i]].reverse()));
  const nuage = (x, y, w, a = '#ffffff', b = '#cfeaf8') => { k.rond(x, y, w * 0.24 | 0, a).rond(x + w * 0.3, y - w * 0.12, w * 0.3 | 0, a).rond(x + w * 0.62, y, w * 0.22 | 0, a); k.r(x - w * 0.24, y, w * 1.1, w * 0.24, a).r(x - w * 0.2, y + w * 0.2, w, 2, b); for (let q = 0; q < w; q += 3) k.p(x - w * 0.2 + q, y + w * 0.2 - 1, b); };
  const mouette = (x, y, f = N) => k.r(x, y, 2, 1, f).r(x + 2, y + 1, 2, 1, f).r(x + 4, y, 2, 1, f);
  const voilier = (x, y, f = '#ffffff') => { for (let j = 0; j < 9; j++) k.r(x + 5 - j * 0.1, y - 11 + j, 1 + j * 0.7, 1, f).r(x + 4 - j * 0.45, y - 9 + j, j * 0.45, 1, '#ff8a6a'); k.r(x - 1, y - 1, 13, 1, N).r(x, y, 11, 2, '#a8553a'); };

  /* ---------- Monde 1 : la plage ---------- */
  const a0 = actes[0], sol = H - 34;
  for (let y = sol - 34; y < sol; y++) { const t = (y - sol + 34) / 34; k.r(0, y, L, 1, t < 0.3 ? '#2f8fd6' : t < 0.62 ? '#3fa9e2' : '#6accec'); } k.r(0, sol - 35, L, 1, '#d8f6ff');
  for (let i = 0; i < 26; i++) k.r(h() * L, sol - 31 + h() * 28, 3 + h() * 7, 1, h() > 0.5 ? '#bff0fa' : '#8adcf2');
  [[-6, 30, 26], [24, 20, 20], [104, 24, 40], [138, 16, 30]].forEach(([x, hh, w]) => { for (let j = 0; j < hh; j++) k.r(x + (j < hh / 2 ? 0 : 0) - Math.sqrt(hh * hh - (hh - j) ** 2) * w / hh + w / 2, sol - 36 - hh + j, 2 * Math.sqrt(hh * hh - (hh - j) ** 2) * w / hh, 1, j < 4 ? '#7fd0a8' : '#5bb89a'); });
  voilier(84, sol - 22); voilier(16, sol - 28, '#ffe9a8');
  k.r(0, sol, L, H - sol, '#f4d68c'); for (let x = 0; x < L; x++) k.r(x, sol - 1 - Math.round(Math.sin(x / 9) * 1.4), 1, 3, '#fff3cc'); for (let i = 0; i < 90; i++) k.p(h() * L, sol + 4 + h() * 28, h() > 0.4 ? '#e2b967' : '#fff0c0');
  for (let i = 0; i < 9; i++) { const y = a0.bas - 150 - i * ((a0.bas - a0.haut - 250) / 9); nuage(i % 2 ? 98 + h() * 30 : 4 + h() * 26, y, 18 + h() * 16); if (i % 2) mouette(20 + h() * 100, y - 18, '#3f6f9c'); }

  /* ---------- Entre deux mondes : la mer déborde ---------- */
  const EAU = [null, ['#e8fffb', '#4fd8d8', '#2aa8c4', '#c49a62', '#94683e'], ['#fff6d8', '#ff9a6a', '#d9605c', '#8a5a4c', '#5e3a3e'], ['#ffd6e6', '#8a52b4', '#5a3690', '#4a3a78', '#2e2454']];
  const bords = [];
  salles.slice(0, -1).forEach((s, i) => { const y = Math.round(s.y - 104), [m, e1, e2, r1, r2] = EAU[i + 1], tr = 76; bords.push(y);
    for (let x = 0; x < L; x++) { if (Math.abs(x - tr) < 13) continue; const v = Math.round(Math.sin(x / 6 + i) * 1.3), b = 9 + Math.round(3 * Math.sin(x / 5) + 3 * Math.sin(x / 11 + 2)); k.r(x, y - 9 + v, 1, 2, m).r(x, y - 7 + v, 1, 5, e1).r(x, y - 2, 1, 4, e2).r(x, y + 2, 1, b, x % 7 < 2 ? r2 : r1).r(x, y + 2 + b, 1, 2, r2); if (x % 5 === 0) k.p(x, y - 4, m); }
    [[tr - 16, 6, 40], [tr + 12, 5, 34], [i % 2 ? 132 : 8, 9, 118]].forEach(([x, w, l]) => { for (let j = 0; j < l; j++) { const q = j > l - 14 ? (l - j) / 14 : 1; c2.globalAlpha = 0.9 * q; for (let z = 0; z < w; z++) k.p(x + z, y - 6 + j, (z * 3 + j) % 7 < 2 || !z || z === w - 1 ? m : (z + j) % 3 ? e1 : e2); c2.globalAlpha = 1; } for (let q = 0; q < 9; q++) k.rond(x + h() * w, y - 6 + l + h() * 4, 1 + (h() * 2 | 0), m); });
  });

  /* ---------- Monde 2 : le lagon ---------- */
  const a1 = actes[1], a2 = actes[2], a3 = actes[3];
  for (let i = 0; i < 6; i++) { const y = a1.bas - 74 - i * ((a1.bas - a1.haut - 130) / 6), g = i % 2, x = g ? 110 : 6; if (i % 3 === 1) { k.r(x, y, 34, 1, '#e8fffb').r(x - 4, y + 1, 42, 3, '#4fc4cc').r(x + 8, y - 9, 18, 7, '#4f8f94').r(x + 5, y - 12, 24, 3, '#3a7480').r(x + 9, y - 15, 16, 3, '#3a7480'); [10, 16, 22].forEach((q) => k.r(x + q, y - 2, 1, 3, '#3a7480').r(x + q, y - 7, 3, 3, '#ffe9a0')); } else { nuage(x, y, 22, '#f4fffb', '#a8ecdf'); mouette(g ? 20 : 118, y + 14, '#2f7f8c'); } }
  /* ---------- Monde 3 : la crique ---------- */
  for (let y = Math.round(a2.haut); y < bords[1] - 10; y++) [0, 1].forEach((g) => { const w = Math.round(9 + Math.sin(y / 13 + g * 2) * 4 + Math.sin(y / 5) * 2), x = g ? L - w : 0, b = (y / 9 | 0) % 2; k.r(x, y, w, 1, b ? '#b4604c' : '#a4523f').r(g ? x : w - 2, y, 2, 1, '#e08a5e').r(g ? L - 4 : 0, y, 4, 1, '#7a3a3c'); if (y % 9 === 0) k.r(x, y, w, 1, '#7a3a3c'); if (y % 37 < 5) k.r(g ? x - 2 : w - 2, y, 5, 2, '#5f9a5a'); });
  [[30, 200, 26], [92, 262, 30], [40, 330, 24]].forEach(([x, d, w]) => { if (a2.bas - d > a2.haut + 110) nuage(x, a2.bas - d, w, '#ffe9c0', '#ffb984'); });
  /* ---------- Monde 4 : le soir ---------- */
  for (let i = 0; i < 150; i++) { const y = h() ** 1.6 * (a3.bas - 60), x = h() * L; k.p(x, y, h() > 0.4 ? '#fff' : '#ffc9e8'); if (h() > 0.93) k.r(x - 1, y, 3, 1, '#fff').r(x, y - 1, 1, 3, '#fff'); }
  k.rond(120, a3.bas - 172, 17, '#ffd9ec').rond(120, a3.bas - 172, 15, '#fff2fa').rond(114, a3.bas - 176, 3, '#f0c4dc').rond(125, a3.bas - 167, 4, '#f0c4dc').rond(121, a3.bas - 180, 2, '#f0c4dc');
  for (let i = 0; i < 8; i++) { const y = a3.bas - 86 - i * ((a3.bas - 290) / 8); nuage(i % 2 ? 84 + h() * 40 : h() * 34, y, 20 + h() * 18, ['#ff9ab4', '#c76ab0', '#8a4fa8', '#5a3f98'][i >> 1], ['#e0608c', '#9a4a9a', '#653c90', '#40307c'][i >> 1]); if (i % 3 === 0) { const x = i % 2 ? 8 : 116; for (let j = 0; j < 8; j++) k.r(x + j, y + 20 + j, 20 - j * 2, 1, j < 2 ? '#8a6ac8' : '#3a2c68'); } }

  /* ---------- Objets posés sur les îles, pieds en (x, y) ---------- */
  const palmier = (x, y, m = 1, f = ['#1f7a4a', '#3fb05a', '#8adf6a']) => { for (let j = 0; j < 19; j++) k.r(x + m * Math.round((j / 19) ** 2 * 5) - 1, y - j - 1, 3, 1, j % 3 ? '#a86a3c' : '#7a4828'); const X = x + m * 5, Y = y - 20; [[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(([d, b]) => { for (let i = 0; i < 11; i++) { const q = Math.round((i * i) / (b ? 11 : 17) - (b ? 0 : 3)); k.r(X + d * i, Y + q, 2, 3 - (i > 7), f[0]).r(X + d * i, Y + q, 2, 1, i % 3 ? f[1] : f[2]); } }); k.r(X - 1, Y + 1, 2, 2, '#7a4828').r(X + 1, Y + 2, 2, 2, '#5a3420'); };
  const parasol = (x, y) => { k.r(x, y - 15, 1, 15, '#fff'); for (let j = 0; j < 6; j++) for (let i = -j * 1.8 - 2 | 0; i <= j * 1.8 + 2; i++) k.p(x + i, y - 20 + j, Math.floor((i + 20) / 4) % 2 ? '#fff' : '#f0573f'); k.r(x + 4, y - 3, 9, 1, '#3f9fe4').r(x + 12, y - 6, 1, 4, '#3f9fe4').r(x + 4, y - 2, 1, 2, N).r(x + 11, y - 2, 1, 2, N); };
  const cabine = (x, y, f = '#3f9fe4') => { cadre(x - 6, y - 14, 13, 14, '#fff'); for (let i = 0; i < 3; i++) k.r(x - 4 + i * 4, y - 13, 2, 12, f); for (let j = 0; j < 5; j++) k.r(x - j * 1.6, y - 19 + j, j * 3.2 + 1, 1, j === 4 ? N : '#f0573f'); k.r(x - 1, y - 9, 4, 9, N); };
  const crabe = (x, y) => k.r(x - 4, y - 4, 9, 3, '#f0573f').r(x - 3, y - 5, 7, 1, '#ff8a6a').r(x - 6, y - 7, 2, 3, '#f0573f').r(x + 5, y - 7, 2, 3, '#f0573f').r(x - 2, y - 7, 1, 2, N).r(x + 2, y - 7, 1, 2, N).r(x - 4, y - 1, 1, 1, N).r(x - 1, y - 1, 1, 1, N).r(x + 2, y - 1, 1, 1, N).r(x + 4, y - 1, 1, 1, N);
  const tonneau = (x, y) => { cadre(x - 5, y - 12, 10, 12, '#b8733f'); k.r(x - 4, y - 10, 8, 1, '#5a3420').r(x - 4, y - 4, 8, 1, '#5a3420').r(x - 3, y - 11, 1, 10, '#e0a066'); };
  const bouee = (x, y) => { k.rond(x, y - 6, 6, N).rond(x, y - 6, 5, '#fff').rond(x, y - 6, 2, N); k.r(x - 1, y - 11, 3, 3, '#f0573f').r(x - 1, y - 4, 3, 3, '#f0573f').r(x - 5, y - 7, 3, 3, '#f0573f').r(x + 3, y - 7, 3, 3, '#f0573f'); };
  const lanterne = (x, y) => { al(x - 5, y - 19, 11, 11, '#ffe9a0', 0.3); k.r(x, y - 16, 1, 16, '#5a3420').r(x - 2, y - 17, 5, 1, N).r(x - 2, y - 16, 5, 6, '#ffd34a').r(x - 1, y - 15, 2, 3, '#fff8d0').r(x - 2, y - 10, 5, 1, N); };
  const coffre = (x, y) => { cadre(x - 7, y - 10, 15, 10, '#b8733f'); k.r(x - 6, y - 6, 13, 1, N).r(x - 6, y - 9, 13, 1, '#e8a860').r(x - 1, y - 8, 3, 5, '#ffd34a').r(x - 5, y - 9, 1, 8, '#ffd34a').r(x + 5, y - 9, 1, 8, '#ffd34a'); };
  const cristal = (x, y, a = '#c79aff', b = '#7a4fd0') => [[0, 15, 3], [-5, 9, 2], [5, 10, 2]].forEach(([d, l, w]) => { for (let j = 0; j < l; j++) { const q = Math.min(w, Math.ceil(j / 2)); k.r(x + d - q, y - l + j, q * 2 + 1, 1, b).r(x + d - q, y - l + j, q, 1, a); } k.p(x + d - 1, y - l + 4, '#fff'); });
  const fanion = (x, y, f = '#ffd34a') => { k.r(x, y - 19, 1, 19, '#fff'); for (let j = 0; j < 7; j++) k.r(x + 1, y - 19 + j, 8 - Math.abs(3 - j) * 2, 1, f); };
  const fleur = (x, y, f) => k.r(x, y - 6, 1, 6, '#2f8a4a').r(x - 1, y - 9, 3, 3, f).p(x, y - 10, f).p(x, y - 6, f).p(x - 2, y - 8, f).p(x + 2, y - 8, f).p(x, y - 8, '#fff');
  const planche = (x, y) => { for (let j = 0; j < 20; j++) { const q = Math.round(Math.sin((j / 19) * Math.PI) * 2.4); k.r(x - q, y - 20 + j, q * 2 + 1, 1, j % 6 < 3 ? '#ffd34a' : '#ff8a3a'); } k.r(x, y - 19, 1, 18, '#fff'); };
  const VERT = ['#1f7a4a', '#3fb05a', '#8adf6a'], ROSE = ['#6a2f8c', '#b04fb8', '#ff9ae0'];
  const POSE = [
    [(x, y, m) => palmier(x, y, m), (x, y) => parasol(x - 4, y), (x, y) => cabine(x, y), (x, y) => (crabe(x, y), 0)],
    [(x, y) => bouee(x, y), (x, y) => (tonneau(x - 3, y), lanterne(x + 7, y)), (x, y, m) => palmier(x, y, m), (x, y) => (planche(x, y), planche(x + 8, y))],
    [(x, y) => coffre(x, y), (x, y) => lanterne(x, y), (x, y, m) => (palmier(x, y, m), fleur(x + 9, y, '#ff6f9a')), (x, y) => (crabe(x, y), tonneau(x - 9, y))],
    [(x, y) => cristal(x, y), (x, y) => (lanterne(x - 4, y), fleur(x + 6, y, '#ff9ae0')), (x, y) => fanion(x, y, '#ff7ab8'), (x, y, m) => palmier(x, y, m, ROSE), (x, y) => cristal(x, y, '#8af0ff', '#3f8ad8')]];
  void VERT;
  // Une île : dessus, corps où le nom du niveau est gravé, dessous.
  const MAT = [{ t: ['#fff3cc', '#f4d68c', '#dcae5e'], c: '#b9793f', o: '#8a5428', e: '#5f3418', f: '#fff3cc' }, { t: ['#ffe2ac', '#d99a58', '#a86a38'], c: '#7a4a34', o: '#573024', e: '#3a1e1c', f: '#ffeec8' }, { t: ['#a6dc6a', '#5fae52', '#39804a'], c: '#8f4a40', o: '#6b3236', e: '#46202c', f: '#ffe7c0' }, { t: ['#f7a6ea', '#b75fd0', '#7a3fa8'], c: '#4b3a80', o: '#352a62', e: '#211a46', f: '#f6e4ff' }];
  const ile = (x, y, w, a, corps = 17) => { const m = MAT[a]; k.r(x, y, w, corps + 3, N).r(x + 1, y + 1, w - 2, corps + 1, m.c); k.r(x - 1, y, w + 2, 4, N).r(x, y, w, 1, m.t[0]).r(x, y + 1, w, 2, m.t[1]); for (let i = 0; i < w; i += 3) k.r(x + i, y + 3, 2, 1 + ((i * 7) % 3), m.t[2]);
    for (let j = 0; j < 8; j++) { const q = w - 6 - j * (w / 9); if (q < 4) break; const o = 3 + j * (w / 18) + (j % 2); k.r(x + o - 1, y + corps + 3 + j, q + 2, 1, N).r(x + o, y + corps + 2 + j, q, 1, j % 3 ? m.o : m.e); }
    for (let i = 0; i < w / 5; i++) k.r(x + 2 + h() * (w - 6), y + 5 + h() * (corps - 4), 2, 1, m.o);
    if (a === 1) { k.r(x + 4, y + corps + 3, 3, 9, m.e).r(x + w - 7, y + corps + 3, 3, 9, m.e); for (let i = 6; i < w; i += 9) k.r(x + i, y + 1, 1, 2, m.t[2]); } };

  /* ---------- Le chemin : des rampes de planches, de bord à bord, et un monte-charge au pied des salles ---------- */
  // Fait : doré. À venir : bois clair. Une rampe est toujours une ligne droite entre deux bords ; un monte-charge est toujours vertical.
  const BOIS = [['#fff3cf', '#e9d3a8', '#a98a66'], ['#fff6c0', '#ffc93c', '#c97f1c']];
  const rampe = (x0, y0, x1, y1, ok) => { const [a, b, c] = BOIS[+ok], n = Math.abs(x1 - x0), s = Math.sign(x1 - x0), yy = (j) => Math.round(y0 + ((y1 - y0) * j) / n); for (let j = -1; j <= n + 1; j++) k.r(x0 + s * j, yy(Math.max(0, Math.min(n, j))) - 2, 1, 9, N); for (let j = 0; j <= n; j++) k.r(x0 + s * j, yy(j) - 1, 1, 2, a).r(x0 + s * j, yy(j) + 1, 1, 3, j % 5 === 4 ? c : b).r(x0 + s * j, yy(j) + 4, 1, 2, c); };
  // Une corde à nœuds, toujours à la verticale : elle pend d'une potence fixée au bord de l'île du dessus. s : de quel côté est cette île.
  const potence = (x, y, s) => { const w = 9; k.r(s < 0 ? x - w : x - 2, y - 1, w + 3, 5, N).r(s < 0 ? x - w : x - 1, y, w + 1, 2, '#c98a4c').r(s < 0 ? x - w : x - 1, y + 2, w + 1, 1, '#7a4828').r(x - 3, y - 2, 7, 7, N).r(x - 2, y - 1, 5, 5, '#e8b06a').r(x - 1, y, 3, 3, '#7a4828'); };
  const corde = (x, y0, y1, ok) => { const [a, b, c] = BOIS[+ok]; k.r(x - 2, y1, 5, y0 - y1 - 1, N); for (let y = y1; y < y0 - 2; y++) k.r(x - 1, y, 3, 1, b).r(x - 1 + ((y - y1) % 3), y, 1, 1, c).r(x - 1 + ((y - y1 + 1) % 3), y, 1, 1, a); for (let y = y1 + 17; y < y0 - 12; y += 17) k.r(x - 3, y, 7, 5, N).r(x - 2, y - 1, 5, 7, N).r(x - 2, y, 5, 5, b).r(x - 2, y + 1, 2, 2, a).r(x - 1, y + 4, 4, 1, c); k.r(x - 4, y0 - 6, 9, 5, N).r(x - 3, y0 - 5, 7, 3, b).r(x - 3, y0 - 5, 7, 1, a); };
  const passerelle = (x0, x1, y, ok) => { const [a, b, c] = BOIS[+ok]; k.r(x0, y - 1, x1 - x0, 6, N).r(x0, y, x1 - x0, 1, a).r(x0, y + 1, x1 - x0, 2, b).r(x0, y + 3, x1 - x0, 1, c); };
  const liens = []; for (let i = 1; i < items.length; i++) { const a = items[i - 1], b = items[i], X = (it) => (it.cote ? 96 : 54);
    if (a.t === 'depart') liens[i] = [['c', b.cote ? 91 : 59, H - 19, b.y + 1, b.cote ? 1 : -1]];
    else if (b.t === 'concert') liens[i] = [['c', b.cote ? 41 : 109, a.y, b.y + 1, b.cote ? 1 : -1]];
    else if (b.t === 'fin') liens[i] = [['c', a.cote ? 143 : 7, a.y, b.y + 1, a.cote ? -1 : 1]];
    else if (a.t === 'concert') { const y = a.y - 76, g = a.cote; liens[i] = [['i', g ? 0 : 114, y], ['c', g ? 41 : 109, a.y, y + 1, g ? -1 : 1], ['r', g ? 36 : 114, y, X(b), b.y]]; }
    else liens[i] = [['r', X(a), a.y, X(b), b.y]]; }
  const lier = (i) => { const ok = i <= p.ici; liens[i].forEach(([t, ...q]) => { if (t === 'r') rampe(...q, ok); else if (t === 'i') ile(q[0], q[1], 36, items[i].acte, 5); else { corde(q[0], q[1], q[2], ok); potence(q[0], q[2], q[3]); } }); };

  /* ---------- Les salles ---------- */
  const spots = (x, y, w, hh, f, a = 0.28) => { for (let j = 0; j < hh; j++) al(x - (w * j) / hh / 2, y + j, 2 + (w * j) / hh, 1, f, a); };
  const ampli = (x, y) => { cadre(x, y - 14, 10, 14, '#3a3454'); k.rond(x + 5, y - 5, 3, N).rond(x + 5, y - 5, 1, '#8a84ac').r(x + 3, y - 12, 4, 2, '#8a84ac'); };
  const ampoules = (x0, x1, y, f) => { for (let x = x0; x <= x1; x++) { const q = y + Math.round(Math.sin(((x - x0) / (x1 - x0)) * Math.PI) * f); k.p(x, q, N); if ((x - x0) % 7 === 3) { al(x - 2, q, 5, 5, '#fff0a0', 0.35); k.r(x - 0, q + 1, 2, 2, ['#ffe066', '#ff8a6a', '#8af0d0'][((x - x0) / 7 | 0) % 3]); } } };
  const SALLE = {
    guinguette: (x, y) => { [-46, -20, 12, 40].forEach((d) => k.r(x + d, y - 8, 3, 8, '#5a3420')); k.r(x - 50, y - 12, 100, 5, N).r(x - 49, y - 11, 98, 3, '#d99a58'); for (let i = 0; i < 12; i++) k.r(x - 46 + i * 8, y - 11, 1, 3, '#a86a38');
      cadre(x - 40, y - 46, 80, 35, '#fff3d8'); for (let i = 0; i < 6; i++) k.r(x - 39, y - 40 + i * 5, 78, 1, '#e6cfa0'); cadre(x - 24, y - 39, 48, 28, '#1f4f78'); spots(x - 14, y - 38, 18, 27, '#ffe9a0'); spots(x + 12, y - 38, 18, 27, '#ff9ac0'); ampli(x - 22, y - 11); ampli(x + 12, y - 11);
      for (let j = 0; j < 9; j++) for (let i = -44 - (j >> 1); i < 44 + (j >> 1); i++) k.p(x + i, y - 54 + j, j === 8 ? ((i + 60) % 8 < 6 ? N : '#1f4f78') : Math.floor((i + 64) / 8) % 2 ? '#fff' : '#f0573f'); k.r(x - 44, y - 55, 88, 1, N);
      cadre(x - 30, y - 68, 60, 13, '#1f7a8c'); mot('GUINGUETTE', x, y - 64, '#fff3cc'); [[-34, '#3fb05a'], [30, '#ffd34a']].forEach(([d, f]) => k.r(x + d, y - 28, 4, 8, f).r(x + d + 1, y - 31, 2, 3, f)); palmier(x - 46, y - 12, -1); palmier(x + 44, y - 12, 1); ampoules(x - 48, x + 48, y - 76, 7); },
    ponton: (x, y) => { k.r(x - 54, y - 3, 108, 6, '#4fd8d8').r(x - 54, y - 3, 108, 1, '#e8fffb'); for (let i = 0; i < 7; i++) { cadre(x - 48 + i * 14, y - 9, 13, 8, '#f0573f'); k.r(x - 44 + i * 14, y - 8, 5, 6, '#fff'); } k.r(x - 52, y - 14, 104, 6, N).r(x - 51, y - 13, 102, 4, '#e8b06a'); for (let i = 0; i < 17; i++) k.r(x - 48 + i * 6, y - 13, 1, 4, '#b57a40');
      k.r(x - 38, y - 84, 3, 70, '#7a4828').r(x + 40, y - 66, 3, 52, '#7a4828'); for (let i = 0; i < 80; i++) { const t = i / 80, h0 = y - 84 + t * 20 + Math.sin(t * 3.1) * 9, e = 17 + Math.sin(t * 3.1) * 6; k.r(x - 37 + i, h0, 1, e, i % 26 < 13 ? '#ffffff' : '#ff8f70').r(x - 37 + i, h0, 1, 1, N).r(x - 37 + i, h0 + e, 1, 1, N).r(x - 37 + i, h0 + e - 3, 1, 2, i % 26 < 13 ? '#cfe6f0' : '#e0664c'); }
      spots(x - 16, y - 58, 20, 44, '#fff6c0', 0.3); spots(x + 16, y - 56, 20, 42, '#8af0ff', 0.3); ampli(x - 33, y - 14); ampli(x + 24, y - 14); k.r(x + 13, y - 29, 1, 15, N).r(x + 12, y - 31, 3, 3, '#8a94ac'); ampoules(x - 36, x + 41, y - 52, 6); fanion(x - 37, y - 84, '#ffd34a'); bouee(x + 48, y - 13); tonneau(x - 46, y - 13); },
    crique: (x, y) => { for (let j = 0; j < 80; j++) { const w = 52 - ((79 - j) ** 2.2) / 420 + Math.sin(j / 4) * 1.6; k.r(x - w - 1, y - 80 + j, w * 2 + 2, 1, N).r(x - w, y - 80 + j, w * 2, 1, (j / 8 | 0) % 2 ? '#c0705a' : '#ae5f4e').r(x + w * 0.5, y - 80 + j, w * 0.5, 1, '#8a4644'); if (j % 8 === 0) k.r(x - w, y - 80 + j, w * 2, 1, '#8a4644').r(x - w + 6, y - 79 + j, w, 1, '#dc8f70'); }
      for (let i = -38; i < 40; i++) k.r(x + i, y - 82 + Math.round((i * i) / 150), 1, 5 + (i * i) % 4, '#5fae52').p(x + i, y - 82 + Math.round((i * i) / 150), '#a6dc6a');
      for (let j = 0; j < 54; j++) { const w = j < 26 ? Math.sqrt(26 * 26 - (26 - j) ** 2) * 1.25 : 32; k.r(x - w - 1, y - 58 + j, w * 2 + 2, 1, N).r(x - w, y - 58 + j, w * 2, 1, '#3a1f44'); } spots(x - 13, y - 52, 22, 42, '#ffd27a', 0.34); spots(x + 13, y - 52, 22, 42, '#ff8ab0', 0.3);
      k.r(x - 32, y - 8, 64, 8, '#5f3a2a').r(x - 32, y - 8, 64, 2, '#c98a4c'); ampli(x - 28, y - 8); ampli(x + 18, y - 8); [-43, 41].forEach((d) => { al(x + d - 5, y - 34, 12, 12, '#ffb040', 0.35); k.r(x + d, y - 25, 2, 12, '#5a3420').r(x + d - 1, y - 30, 4, 5, '#ff8a2a').r(x + d, y - 32, 2, 5, '#ffe066'); }); coffre(x - 42, y); k.r(x + 34, y - 6, 20, 1, N).r(x + 35, y - 5, 18, 3, '#3f9fe4').r(x + 37, y - 2, 14, 2, '#fff'); [-22, -8, 9, 23].forEach((d, i) => k.r(x + d, y - 57 + (d * d) / 90, 2, 4 + (i % 2) * 3, '#ae5f4e')); },
  };
  salles.slice(0, -1).forEach((s, i) => { ile(s.cote ? 46 : 0, s.y, 104, i, 15); SALLE[s.id](s.x, s.y); k.r(s.x - 40, s.y + 5, 80, 10, N); mot(s.nom, s.x, s.y + 8, '#ffe066', 1); });
  /* ---------- Le phare ---------- */
  const f = salles.at(-1), fy = f.y, lx = 100;
  for (let j = 0; j < 22; j++) { const w = 26 + j * 1.6; k.r(lx - w - 1 + (j % 3), fy - 22 + j, w * 2 + 2, 1, N).r(lx - w + (j % 3), fy - 22 + j, w * 2, 1, j < 3 ? '#8a7ac0' : (j / 5 | 0) % 2 ? '#5a4a94' : '#4b3a80'); }
  for (let j = 0; j < 84; j++) { const w = 8 + j * 0.075; k.r(lx - w - 1, fy - 104 + j, w * 2 + 2, 1, N).r(lx - w, fy - 104 + j, w * 2, 1, (j / 12 | 0) % 2 ? '#f0573f' : '#fff6ea').r(lx + w * 0.35, fy - 104 + j, w * 0.65, 1, (j / 12 | 0) % 2 ? '#b83a3c' : '#d8c6dc').r(lx - w + 1, fy - 104 + j, 2, 1, (j / 12 | 0) % 2 ? '#ff8f70' : '#fff'); }
  [-84, -60, -40].forEach((d) => k.r(lx - 3, fy + d, 5, 7, N).r(lx - 2, fy + d + 1, 3, 5, '#ffe066')); k.r(lx - 4, fy - 33, 8, 12, N).r(lx - 3, fy - 32, 6, 11, '#7a4828');
  k.r(lx - 12, fy - 108, 24, 4, N).r(lx - 11, fy - 107, 22, 2, '#8a94ac').r(lx - 7, fy - 121, 14, 13, N).r(lx - 6, fy - 120, 12, 12, '#fff0a0').r(lx - 3, fy - 118, 6, 8, '#fff'); for (let j = 0; j < 8; j++) k.r(lx - j - 1, fy - 129 + j, j * 2 + 2, 1, j === 7 ? N : '#f0573f'); k.r(lx, fy - 134, 1, 5, N); al(lx - 16, fy - 130, 32, 30, '#fff0a0', 0.22);
  { const g = items.at(-2).cote; ile(g ? 1 : 13, fy, 136, 3, 17); } { const x = 40, y = fy; k.r(x - 32, y - 8, 64, 8, N).r(x - 31, y - 7, 62, 6, '#b8733f').r(x - 31, y - 7, 62, 1, '#ffc98a'); k.r(x - 31, y - 46, 2, 38, '#8a94ac').r(x + 29, y - 46, 2, 38, '#8a94ac').r(x - 32, y - 48, 64, 3, N).r(x - 31, y - 47, 62, 1, '#8a94ac'); [-22, -8, 8, 20].forEach((d, i) => { k.r(x + d, y - 45, 3, 3, N); spots(x + d + 1, y - 42, 18, 34, ['#ff7ab8', '#ffe066', '#8af0ff', '#c79aff'][i], 0.32); }); ampli(x - 27, y - 8); ampli(x - 27, y - 21); ampli(x + 17, y - 8); ampli(x + 17, y - 21); } ampoules(10, 88, fy - 58, 8);
  mot('Le Phare', 75, fy + 6, '#fff0c0', 2);

  /* ---------- Les niveaux ---------- */
  for (let i = 1; i < items.length; i++) lier(i);
  const TEINTE = { fait: ['#0f5f5c', '#1fa394', '#8af0d0', '#fff'], ici: ['#7a3a08', '#ffb52e', '#fff0a0', '#5a2408'], loin: ['#3a3454', '#5f5984', '#a9a3cc', '#ffffff'] };
  p.niveaux.forEach((it, i) => { const a = it.acte, g = it.cote, x = g ? 96 : 2, y = it.y, sv = items[items.indexOf(it) + 1], monte = sv.t === 'concert' || sv.t === 'fin', mx = monte ? (sv.t === 'fin' ? (g ? 116 : 34) : g ? 134 : 16) : g ? 119 : 31, l = mots(it.nom, 12), [b, m, c, n] = TEINTE[it.etat], pose = POSE[a][i % POSE[a].length], r = it.etat === 'ici' ? 11 : 9; ile(x, y, 52, a, l.length * 7 + 3); if (!monte) pose(g ? 139 : 11, y, g ? -1 : 1);
    k.r(x + 1, y + 4, 50, l.length * 7 + 2, N); l.forEach((s, j) => mot(s, x + 26, y + 6 + j * 7, it.etat === 'ici' ? '#ffe066' : '#ffffff')); if (it.etat === 'ici') { al(mx - 16, y - 28, 33, 33, '#fff6b0', 0.28); al(mx - 13, y - 25, 27, 27, '#fff6b0', 0.3); }
    k.rond(mx, y - r - 1, r + 1, N).rond(mx, y - r - 1, r, b).rond(mx, y - r - 2, r - 1, m).rond(mx, y - r - 1, r - 3, b).rond(mx, y - r - 2, r - 3, m); k.r(mx - r * 0.6, y - r * 1.75 - 1, 3, 1, c).r(mx - r * 0.75, y - r * 1.6, 1, 3, c);
    if (it.etat === 'fait') [[-4, 0], [-3, 1], [-2, 2], [-1, 1], [0, 0], [1, -1], [2, -2], [3, -3]].forEach(([q, w]) => k.r(mx + q, y - r - 2 + w, 2, 2, n)); else if (it.t === 'audition') k.r(mx - 1, y - 15, 3, 6, n).r(mx - 3, y - 11, 1, 2, n).r(mx + 3, y - 11, 1, 2, n).r(mx - 2, y - 9, 5, 1, n).r(mx, y - 8, 1, 3, n); else k.texte(String(it.k), mx - (it.k > 9 ? 7 : 3) + 0, y - r - 7, n, 2);
  });
  /* ---------- Le parking ---------- */
  k.r(0, H - 16, L, 9, '#6d6a80').r(0, H - 17, L, 1, '#c9c4d6'); for (let i = 0; i < 8; i++) k.r(4 + i * 20, H - 12, 10, 1, '#ffe9a0'); cabine(12, H - 34, '#ffb52e'); cabine(27, H - 34); palmier(134, H - 32, -1);  k.r(82, H - 26, 2, 9, '#7a4828').r(112, H - 26, 2, 9, '#7a4828'); cadre(74, H - 32, 48, 11, '#1f7a8c'); mot('Parking de la plage'.replace('Parking de la', 'La').replace('La plage', 'La plage'), 98, H - 29, '#fff3cc');
  // Par-dessus la toile : le phare tourne, la scène clignote, les étoiles brillent, et la fête si tout est fini.
  const z = (v) => v * Z, py = fy - 114, vie = `<g class="a-phare" style="transform-origin:${z(lx)}px ${z(py)}px">${P(`M${z(lx + 6)} ${z(py - 3)}L${z(lx + 150)} ${z(py - 46)}V${z(py + 22)}L${z(lx + 6)} ${z(py + 3)}z`, '#fff0a0', 'opacity=".34"')}${P(`M${z(lx - 6)} ${z(py - 3)}L${z(lx - 150)} ${z(py - 34)}V${z(py + 30)}L${z(lx - 6)} ${z(py + 3)}z`, '#fff0a0', 'opacity=".2"')}</g>`
    + ANIM.clin(R(z(lx - 6), z(fy - 120), z(12), z(12), '#fff', 0, 'opacity=".8"'), 0, 1.75) + [['#ff7ab8', 18], ['#ffe066', 32], ['#8af0ff', 48], ['#c79aff', 60]].map(([c, x], i) => ANIM.clin(P(`M${z(x)} ${z(fy - 42)}L${z(x - 9)} ${z(fy - 8)}H${z(x + 9)}z`, c, 'opacity=".42"'), i * 0.5, 2)).join('')
    + suite(18, () => ANIM.clin(R(z(Math.round(h() * L)), z(Math.round(h() * (fy - 130))), Z, Z, '#fff'), h() * 3, 1.6 + h() * 2)) + (etat === 'fin' ? [[30, 34, 46, '#ff7ab8', '#fff', 0], [76, 20, 50, '#ffe066', '#ff8a6a', 1.3], [122, 40, 42, '#8af0ff', '#fff', 2.6]].map(([x, y, r, c, d, t]) => ANIM.feu(z(x), z(y), r, c, d, t, Z)).join('') : '');
  return { H: H * Z, y: items[p.ici].y * Z, c: `<image href="${k.k.toDataURL()}" width="375" height="${H * Z}" preserveAspectRatio="none" style="image-rendering:pixelated"/>${vie}` };
});
