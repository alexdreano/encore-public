// Gratte-ciel, en pixel art 8 bits : la ville vue de dessus, la nuit. Chaque niveau est un immeuble qui porte son nom ; réussi, il
// s'allume. Quatre quartiers, chacun avec très peu de couleurs : la vieille ville, les théâtres, les bureaux, puis le centre et le stade.
ROUTE_DE('gratte', (etat) => {
  const Z = 3, L = 125, p = PLAN('gratte', etat, { bas: 112, yd: 40, xd: 24, debut: 1, pas: 58, avant: 58, salle: 96, apres: 40, haut: 176, fin: 80, x: [14, 111], xs: (c) => (c ? 74 : 51), xf: 62 }), { H, items, actes, salles } = p;
  const k = new Pixels(L, H), h = hasard(90), c2 = k.c, N = '#0b0a1e', OR = '#ffd34a';
  const al = (x, y, w, hh, f, a) => { c2.globalAlpha = a; k.r(x, y, w, hh, f); c2.globalAlpha = 1; };
  const boite = (x, y, w, hh, f, b = N) => k.r(x, y, w, hh, b).r(x + 1, y + 1, w - 2, hh - 2, f);
  const mot = (s, x, y, f, z = 1) => k.texte(nu(s), Math.round(x - (s.length * 4 * z - z) / 2), Math.round(y), f, z);
  POLICE[','] = '00012';
  // sol, trottoir, rue, murs (3), toits (2), détail
  const Q = [{ s: '#3b2350', t: '#7a5470', r: '#2c2048', m: ['#b8543e', '#9c4048', '#c97a4a'], o: ['#5c2c4c', '#4a2444'], d: '#e8a070', v: '#8a3a4a' }, { s: '#33184a', t: '#8a4468', r: '#241640', m: ['#c22f4c', '#8f2a6a', '#d8503c'], o: ['#54174a', '#6a1f3c'], d: '#ffc24a', v: '#7a1f50' }, { s: '#12304e', t: '#3f7a94', r: '#10203f', m: ['#2f7fa8', '#2a5fa8', '#3fa49c'], o: ['#1c3f6c', '#1f5a5c'], d: '#a8f0e8', v: '#1c4a7c' }, { s: '#17123c', t: '#4a3f8c', r: '#0d0b26', m: ['#4a2f9c', '#2f2a80', '#7a2f94'], o: ['#241a5c', '#1c1650'], d: '#ff6ad0', v: '#241d62' }];
  const acteY = (y) => { const i = actes.findIndex((a) => y > a.haut); return i < 0 ? 3 : i; };
  for (let y = 0; y < H; y++) { const q = Q[acteY(y)]; k.r(0, y, L, 1, q.s); }
  for (let i = 0; i < H; i++) k.p(h() * L, h() * H, 'rgba(255,255,255,.07)');

  /* ---------- Les rues ---------- */
  const rues = [], rue = (x0, y0, x1, y1, i) => rues.push([x0, y0, x1, y1, i]);
  let cx = 23, cy = H + 4; const chemins = [];
  items.forEach((it, i) => { const c = []; const va = (x, y) => { rue(cx, cy, x, y, i); c.push([cx, cy, x, y]); cx = x; cy = y; };
    if (!i) va(23, it.y); else { const pr = items[i - 1];
      if (it.t === 'concert') { va(cx, it.y + 12); va(it.x, cy); } else if (it.t === 'fin') { va(cx, it.y + 36); va(62, cy); } else { if (pr.t === 'concert') { const s = pr.cote ? 14 : 111; va(s, cy); va(s, pr.y - 104); } else va(cx, pr.t === 'depart' ? H - 131 : Math.round((pr.y + it.y) / 2)); va(it.x, cy); va(it.x, it.y); } }
    chemins[i] = c; });
  const traits = (g, f, y0) => rues.forEach(([a, b, c, d]) => k.r(Math.min(a, c) - g, Math.min(b, d) - g, Math.abs(c - a) + 2 * g + 1, Math.abs(d - b) + 2 * g + 1, typeof f === 'function' ? f(Math.min(b, d) + y0) : f));
  // Une avenue prolonge la rue jusqu'aux bords, pour que la ville continue hors de l'écran.
  void ((a) => a)(0); [].forEach(([a, b, c, d]) => { if (b === d && Math.abs(a - c) > 40) { const q = Q[acteY(b)]; k.r(0, b - 8, L, 17, q.t).r(0, b - 6, L, 13, q.r); } });
  // La route avant tout : large, claire, bordée de noir. Parcourue, elle est dorée ; à venir, elle est lilas pâle.
  const voie = (l, g, f) => l.forEach(([a, b, c, d]) => k.r(Math.min(a, c) - g, Math.min(b, d) - g, Math.abs(c - a) + 2 * g + 1, Math.abs(d - b) + 2 * g + 1, f));
  const ligne = ([a, b, c, d], f) => { if (a === c) { for (let y = Math.ceil((Math.min(b, d) + 4) / 7) * 7; y < Math.max(b, d) - 6; y += 7) k.r(a, y, 1, 4, f); } else for (let x = Math.ceil((Math.min(a, c) + 4) / 7) * 7; x < Math.max(a, c) - 6; x += 7) k.r(x, b, 4, 1, f); };
  const dessinerRoute = () => { const fait = chemins.filter((_, i) => i <= p.ici).flat(), reste = chemins.filter((_, i) => i > p.ici).flat(); voie([...fait, ...reste], 9, N); voie(reste, 7, '#8f8abf'); voie(reste, 6, '#c2bde6'); reste.forEach((q) => ligne(q, '#fff')); voie(fait, 7, '#c9801c'); voie(fait, 6, '#ffc93c'); fait.forEach((q) => ligne(q, '#fff8d8'));
    // La route s'arrête sur une petite place, un peu avant le stade.
    const y = salles.at(-1).y + 36, ok = etat === 'fin'; k.rond(62, y, 13, N).rond(62, y, 11, ok ? '#c9801c' : '#8f8abf').rond(62, y, 10, ok ? '#ffc93c' : '#c2bde6').rond(62, y, 4, ok ? '#fff8d8' : '#fff').rond(62, y, 2, ok ? '#ffc93c' : '#c2bde6'); };

  /* ---------- Les immeubles ---------- */
  const PORTE = (x, y, lit) => { boite(x, y - 9, 8, 9, lit ? '#ffe9a0' : '#1c1838'); k.r(x + 4, y - 8, 1, 8, N); };
  const immeuble = (x, y, w, hh, a, v, lit, l = []) => { const q = Q[a], m = q.m[v % 3], t = q.o[v % 2], hs = l.length ? l.length * 7 + 3 : 0; al(x + 2, y + 2, w, hh, '#000', 0.35);
    boite(x, y, w, hh, m); k.r(x + 1, y + 1, w - 2, 6, t).r(x + 1, y + 1, w - 2, 1, q.d).r(x, y + 7, w, 1, N).r(x + w - 3, y + 8, 2, hh - 9, q.v);
    const y0 = y + 10 + hs, bas = y + hh - 2; for (let j = y0; j + 4 <= bas; j += 6) for (let i = x + 4; i + 4 < x + w - 3; i += 7) { const on = lit && h() < (lit === 2 ? 0.95 : 0.8); k.r(i - 1, j - 1, 5, 6, N).r(i, j, 3, 4, on ? (h() < 0.2 ? '#fff8d0' : h() < 0.15 ? '#8af0e8' : '#ffd85a') : a === 3 ? '#2a2468' : '#2a2448'); if (!on) k.p(i, j, '#6a64a0'); }
    if (l.length) { const lw = w - 4; boite(x + 2, y + 9, lw, hs, '#0b0a1e', lit ? '#fff2b0' : '#a9a3d8'); l.forEach((s, j) => mot(s, x + 2 + lw / 2, y + 11 + j * 7, '#ffffff')); }
    if (0) { const lw = w - 6; boite(x + 3, y + 9, lw, hs, lit ? '#14102e' : '#1c1838', lit ? q.d : '#5a548a'); l.forEach((s, j) => mot(s, x + 3 + lw / 2, y + 11 + j * 7, lit ? '#fff' : '#c9c4e8')); PORTE(x + 5, y + hh - 1, lit); const b = x + 16, bw = w - 22; boite(b, y + hh - 9, bw, 8, lit ? '#ffb84a' : '#241e48'); for (let i = 0; i < bw - 2; i++) if (((i / 3) | 0) % 2) k.r(b + 1 + i, y + hh - 10, 1, 2, '#fff'); else k.r(b + 1 + i, y + hh - 10, 1, 2, q.m[(v + 1) % 3]); if (lit) k.r(b + 3, y + hh - 6, 3, 4, '#fff2b0').r(b + bw - 8, y + hh - 6, 4, 4, '#fff2b0'); }
    };
  // Tout le reste de la ville : des toits sombres, à peine visibles, et quelques squares.
  const calme = (x, y, w, hh, a, v) => { if (w < 6 || hh < 8) return; const q = Q[a]; if (v % 5 === 2 && w > 14) { k.r(x, y, w, hh, melange(q.s, '#1f6a44', 0.45)); arbre(x + w / 2 - 5, y + hh / 2 + 2); arbre(x + w / 2 + 6, y + hh / 2 + 7); return; } const m = melange(q.s, q.m[v % 3], 0.17), t = melange(q.s, q.m[v % 3], 0.3); k.r(x, y + 4, w, hh - 4, m).r(x, y + 4, w, 5, t); if (w > 12) k.r(x + 3, y + 2, 4, 3, t); };
  const arbre = (x, y) => { k.r(x, y - 2, 1, 3, '#7a4228').rond(x, y - 5, 3, N).rond(x, y - 5, 2, '#2f8a4a').p(x - 1, y - 7, '#8ae06a').p(x, y - 6, '#5fc05a'); };
  const lampe = (x, y, f = '#fff0a0') => { al(x - 4, y - 14, 9, 9, f, 0.22); al(x - 5, y - 1, 11, 4, f, 0.16); k.r(x, y - 10, 1, 11, '#c9c4e0').r(x - 1, y - 11, 3, 2, f); };
  const fontaine = (x, y) => { k.rond(x, y, 7, '#c9c4e0').rond(x, y, 5, '#2f8fd0').rond(x, y, 1, '#fff').p(x - 3, y - 1, '#d8f8ff').p(x + 3, y + 1, '#d8f8ff').r(x, y - 5, 1, 4, '#d8f8ff'); };
  // Un petit coin de ville au bout du pâté : immeuble étroit, square, ou fontaine.
  const coin = (x, y, w, hh, a, v, lit) => { if (w < 7) return; if (v % 4 === 1) { k.r(x, y, w, hh, '#1f5a3c').r(x, y, w, 1, '#4f9a5a'); for (let i = 0; i < 9; i++) k.p(x + h() * w, y + h() * hh, '#3f8a4c'); if (w > 15) fontaine(x + w / 2, y + hh / 2 + 5); arbre(x + 4, y + 10); arbre(x + w - 5, y + 12); if (hh > 28) { arbre(x + 4, y + hh - 2); arbre(x + w - 5, y + hh - 3); } } else immeuble(x, y, w, hh, a, v + 1, lit ? 1 : 0); };

  /* ---------- Un pâté de maisons par niveau ---------- */
  const enseigne = []; p.niveaux.forEach((it, i) => { const pr = items[items.indexOf(it) - 1], sv = items[items.indexOf(it) + 1], hautR = sv.t === 'concert' ? sv.y + 21 : sv.t === 'fin' ? sv.y + 45 : Math.round((it.y + sv.y) / 2) + 9, basR = pr.t === 'concert' ? pr.y - 113 : pr.t === 'depart' ? H - 121 : Math.round((it.y + pr.y) / 2) - 9; enseigne.push([it, i, hautR, basR]); });
  enseigne.forEach(([it, i, y0, y1]) => { const a = it.acte, lit = it.etat === 'fait' ? 1 : it.etat === 'ici' ? 2 : 0, l = couper(it.nom, 14), w = Math.max(...l.map((s) => s.length)) * 4 + 9, W = Math.max(48, w), g = it.cote, hh = y1 - y0 - 1, he = Math.min(l.length > 1 ? 37 : 30, hh), x = g ? 98 - W : 28;
    const top = y0 + ((hh - he) >> 1), x2 = g ? 0 : 28 + W + 3, w2 = g ? 98 - W - 3 : L - x2; void lit;
    calme(x2, y0 + 3, w2, hh - 6, a, i * 2 + 1); 
    immeuble(x, top, W, he, a, i, lit, l); });
  // L'entrée de la ville : un premier quartier entre les remparts et le premier niveau.
  { const y = H - 86; k.r(38, y - 24, 87, 24, Q[0].s); [[46, 22, 26, 0], [72, 18, 20, 1], [94, 26, 30, 3]].forEach(([x, w, hh, v]) => calme(x, y - hh + 20, w, hh, 0, v)); }

  /* ---------- Les salles ---------- */
  const ampli = (x, y) => { boite(x, y - 12, 8, 12, '#2a2450'); k.r(x + 2, y - 7, 4, 4, '#8a86b8').r(x + 3, y - 6, 2, 2, N).r(x + 2, y - 10, 4, 1, '#8a86b8'); };
  const spot = (x, y, w, hh, f, a = 0.3) => { for (let j = 0; j < hh; j++) { const q = 1 + ((w * j) / hh | 0); al(x - (q >> 1), y + j, q, 1, f, a); } };
  const rang = (x0, x1, y, fs) => { for (let x = x0, i = 0; x <= x1; x += 4, i++) k.r(x, y, 2, 2, fs[i % fs.length]); };
  const SALLE = {
    // Un immeuble de briques, et sous la rue, la cave voûtée qui brille en bleu.
    club: (x, y) => { boite(x - 48, y - 92, 96, 92, '#8f3b40'); for (let j = 0; j < 90; j += 4) for (let i = (j / 4) % 2 ? -46 : -42; i < 46; i += 8) k.r(x + i, y - 90 + j, 6, 1, '#b8543e'); k.r(x - 50, y - 94, 100, 5, N).r(x - 49, y - 93, 98, 3, '#5c2c4c'); [-38, -20, 12, 30].forEach((d) => { boite(x + d, y - 84, 9, 13, '#ffd85a'); k.r(x + d + 4, y - 83, 1, 11, N).r(x + d + 1, y - 78, 7, 1, N); }); k.r(x - 42, y - 69, 84, 1, N); for (let i = 0; i < 9; i++) k.r(x + 13 + i * 3, y - 70 + i * 2, 4, 1, '#c9c4e0');
      for (let j = 0; j < 48; j++) { const w = j < 22 ? Math.sqrt(22 * 22 - (22 - j) ** 2) * 1.75 : 38.5; k.r(x - w - 3, y - 52 + j, 2 * w + 6, 1, '#c9a07a').r(x - w - 1, y - 52 + j, 2 * w + 2, 1, N).r(x - w, y - 52 + j, 2 * w, 1, j < 16 ? '#12205c' : j < 32 ? '#1c3a94' : '#2f5fd0'); } spot(x - 14, y - 48, 24, 40, '#8ad0ff'); spot(x + 14, y - 48, 24, 40, '#5fffe0', 0.22); k.r(x - 30, y - 9, 60, 5, '#0f1a4a').r(x - 30, y - 9, 60, 1, '#8ad0ff'); ampli(x - 27, y - 9); ampli(x + 19, y - 9); for (let j = 0; j < 4; j++) k.r(x - 34 - j, y - 4 + j, 68 + j * 2, 1, j % 2 ? '#1c3a94' : '#6fa0ff'); boite(x - 27, y - 68, 54, 12, '#0f1a4a', '#6fd0ff'); mot('LA CAVE BLEUE', x, y - 64, '#d8f4ff'); },
    theatre: (x, y) => { for (let j = 0; j < 22; j++) k.r(x - j * 2.2 - 2, y - 94 + j, j * 4.4 + 4, 1, N).r(x - j * 2.2, y - 94 + j, j * 4.4, 1, j < 3 || j > 19 ? OR : '#c22f4c'); k.rond(x, y - 80, 5, N).rond(x, y - 80, 4, OR).rond(x, y - 80, 2, '#fff2b0'); boite(x - 50, y - 73, 100, 7, '#f0a83c'); rang(x - 47, x + 46, y - 71, ['#fff8d0', '#c22f4c']); boite(x - 46, y - 66, 92, 66, '#7a1f44'); boite(x - 42, y - 64, 84, 13, '#1c0f30', OR); mot('THEATRE', x, y - 62, OR); rang(x - 40, x + 38, y - 54, [OR, '#fff', '#ff6a5a']);
      boite(x - 28, y - 47, 56, 47, '#2a0f34'); spot(x - 10, y - 46, 22, 40, '#ffe08a'); spot(x + 10, y - 46, 22, 40, '#ff8ab0', 0.24); for (let j = 0; j < 46; j++) { const w = 13 - Math.round(Math.sin((j / 46) * 3.1) * 7); for (let i = 0; i < w; i++) k.p(x - 27 + i, y - 47 + j, i % 3 ? '#d8304c' : '#8f1a3c').p(x + 26 - i, y - 47 + j, i % 3 ? '#d8304c' : '#8f1a3c'); } k.r(x - 27, y - 6, 54, 6, '#b06a3c').r(x - 27, y - 6, 54, 1, OR); ampli(x - 14, y - 6); ampli(x + 7, y - 6); [-44, -36, 30, 38].forEach((d) => k.r(x + d, y - 48, 6, 48, N).r(x + d + 1, y - 47, 4, 46, '#f4e4c0').r(x + d + 3, y - 47, 2, 46, '#c9a878').r(x + d - 1, y - 49, 8, 3, OR).r(x + d - 1, y - 3, 8, 3, OR));
      [-46, -33, 33, 46].forEach((d, i) => { const q = y - 40 + (i % 3 ? 5 : 0); al(x + d - 6, q - 5, 13, 14, '#ff8a4a', 0.35); k.r(x + d, q - 6, 1, 4, N).rond(x + d, q + 2, 4, N).rond(x + d, q + 2, 3, '#ff5a3c').r(x + d - 1, q, 1, 5, OR).r(x + d + 1, q, 1, 5, OR); }); },
    toit: (x, y) => { boite(x - 44, y - 46, 88, 46, '#2a5fa8'); for (let j = 0; j < 5; j++) for (let i = 0; i < 12; i++) k.r(x - 41 + i * 7, y - 43 + j * 8, 5, 6, h() < 0.55 ? ['#ffd85a', '#fff2b0', '#8af0e8'][(h() * 3) | 0] : '#12305c').p(x - 41 + i * 7, y - 43 + j * 8, '#d8f8ff'); boite(x - 9, y - 12, 18, 12, '#ffe9a0'); k.r(x, y - 11, 1, 11, N); boite(x - 38, y - 24, 76, 11, '#0d1c3c', '#8af0e8'); mot('LE TOIT-TERRASSE', x, y - 21, '#fff');
      boite(x - 49, y - 52, 98, 7, '#3fa49c'); k.r(x - 48, y - 51, 96, 1, '#a8f0e8'); for (let i = 0; i < 16; i++) k.r(x - 47 + i * 6.2, y - 58, 1, 6, '#d8f8ff'); k.r(x - 48, y - 59, 96, 1, '#d8f8ff'); boite(x - 26, y - 60, 52, 9, '#7a4228'); k.r(x - 25, y - 59, 50, 1, '#ffb86a'); k.r(x - 26, y - 88, 2, 28, '#c9c4e0').r(x + 24, y - 88, 2, 28, '#c9c4e0'); boite(x - 28, y - 92, 56, 5, '#ff6a8a'); spot(x - 12, y - 87, 20, 27, '#ff8ad8'); spot(x + 12, y - 87, 20, 27, '#8af0e8'); spot(x, y - 87, 16, 27, '#ffe08a', 0.24); ampli(x - 23, y - 60); ampli(x + 15, y - 60);
      for (let i = 0; i <= 20; i++) { const q = y - 84 + Math.round(Math.sin((i / 20) * 3.14) * 6); k.p(x - 48 + i, q, N).p(x + 28 + i, q, N); if (i % 4 === 2) k.r(x - 48 + i, q + 1, 2, 2, [OR, '#ff8ad8', '#8af0e8'][i % 3]).r(x + 28 + i, q + 1, 2, 2, ['#8af0e8', OR, '#ff8ad8'][i % 3]); } [-43, -34, 34, 43].forEach((d, i) => { k.r(x + d - 2, y - 56, 5, 4, '#c9704a').rond(x + d, y - 60, 4, N).rond(x + d, y - 60, 3, i % 2 ? '#2f8a4a' : '#3fae5a').p(x + d - 1, y - 62, '#a8f07a'); }); },
  };
  salles.slice(0, -1).forEach((s) => { const a = s.acte, sx = s.cote ? 11 : 114; k.r(s.cote ? 21 : 0, s.y - 104, 104, 106, Q[a].s); al(s.x - 52, s.y - 98, 104, 100, '#fff', 0.05); SALLE[s.id](s.x, s.y); if (s.etat === 'loin') al(s.x - 50, s.y - 97, 100, 97, Q[a].s, 0.4); void sx; [-49, 49].forEach((d) => { if (s.x + d > 21 - (s.cote ? 0 : 21) && s.x + d < 104 + (s.cote ? 21 : 0)) arbre(s.x + d, s.y + 3); }); });

  /* ---------- Le stade, sous le ciel de la ville ---------- */
  const f = salles.at(-1), fy = f.y, ciel = 78; for (let y = 0; y < ciel; y++) k.r(0, y, L, 1, y < 26 ? '#120b3a' : y < 50 ? '#241259' : y < 66 ? '#4a1f7c' : '#8a2f94'); for (let i = 0; i < 50; i++) k.p(h() * L, h() * 60, h() > 0.7 ? '#ffc9f0' : '#fff'); k.rond(104, 18, 8, '#fff2c0').rond(108, 15, 7, '#120b3a');
  [[0, 15, 40], [14, 12, 56], [25, 17, 34], [41, 10, 50], [50, 15, 28], [64, 13, 46], [76, 10, 62], [85, 17, 38], [101, 11, 52], [111, 14, 32]].forEach(([x, w, hh], i) => { k.r(x, ciel - hh + 14, w, hh, i % 2 ? '#1c1450' : '#251a66'); if (i % 3 === 1) k.r(x + w / 2, ciel - hh + 4, 1, 10, '#251a66').p(x + w / 2, ciel - hh + 3, '#ff5a5a'); for (let q = 0; q < hh / 4 - 2; q++) for (let j = 2; j < w - 2; j += 3) if (h() < 0.5) k.r(x + j, ciel - hh + 17 + q * 4, 1, 2, h() < 0.75 ? OR : '#8af0e8'); });
  k.r(0, 90, L, fy - 86, Q[3].s); const S = fy - 47, ov = (a, b, c, y = 0) => { for (let j = -b; j <= b; j++) { const w = Math.sqrt(1 - (j / (b + 0.5)) ** 2) * a; k.r(62 - w, S + j + y, 2 * w + 1, 1, c); } };
  ov(61, 41, N, 4); ov(61, 41, '#7a6ad0', 3); ov(61, 41, N); ov(60, 40, '#4a3f8c'); ov(57, 37, '#2a2160'); for (let i = 0; i < 950; i++) { const a = h() * 6.283, r = 0.66 + h() * 0.31, x = 62 + Math.cos(a) * 57 * r, y = S + Math.sin(a) * 37 * r; k.p(x, y, ['#ff8ad8', '#8af0e8', OR, '#fff', '#7a6ad0', '#5a4ab0'][(h() * 6) | 0]); } for (let i = 0; i < 20; i++) { const a = i * 0.314; for (let r = 0.64; r < 0.98; r += 0.02) k.p(62 + Math.cos(a) * 58 * r, S + Math.sin(a) * 38 * r, '#1c1650'); }
  ov(38, 23, N); ov(37, 22, '#1f8a4c'); for (let x = 27; x < 98; x += 10) for (let j = -20; j < 21; j++) { const w = Math.sqrt(1 - (j / 22.5) ** 2) * 37; for (let q = 0; q < 5; q++) if (Math.abs(x + q - 62) < w) k.p(x + q, S + j, '#2fa45c'); }
  boite(40, S - 20, 45, 18, '#0f0a2c'); boite(43, S - 18, 13, 12, '#3f6ad0'); boite(69, S - 18, 13, 12, '#d03f94'); k.r(45, S - 12, 9, 2, '#8af0e8').r(71, S - 13, 9, 3, OR); boite(38, S - 5, 49, 8, '#b06a3c'); k.r(39, S - 4, 47, 1, '#ffd8a0'); boite(58, S + 2, 9, 11, '#b06a3c'); spot(52, S - 20, 20, 24, '#ff8ad8'); spot(73, S - 20, 20, 24, '#8af0e8'); ampli(40, S - 4); ampli(77, S - 4); for (let i = 0; i < 90; i++) { const x = 30 + h() * 64, y = S + 5 + h() * 14; if (Math.abs(x - 62) > 6 && ((x - 62) / 36) ** 2 + ((y - S) / 21) ** 2 < 1) k.p(x, y, [OR, '#fff', '#ff8ad8', '#8af0e8'][i % 4]); }
  [[4, S - 34], [120, S - 34], [4, S + 26], [120, S + 26]].forEach(([x, y]) => { al(x - 6, y - 12, 13, 13, '#fff8d0', 0.3); k.r(x, y - 4, 1, 17, '#c9c4e0'); boite(x - 4, y - 9, 9, 6, '#fff8d0'); }); [[4, 1], [120, -1]].forEach(([x, s]) => { for (let i = 0; i < 46; i++) al(x + s * i, S - 38 + i * 0.5, 1, 3 + i * 0.3, '#fff8d0', 0.2 - i * 0.004); });
  if (f.etat === 'loin') { al(0, S - 42, L, 90, Q[3].s, 0.28); } boite(23, fy - 5, 79, 16, '#1c0f3c', OR); mot('LE STADE', 62, fy - 2, '#fff2b0', 2);

  // La route passe après toute la ville : rien ne peut la couper.
  dessinerRoute();

  /* ---------- La porte de la ville ---------- */
  const D = H - 78; k.r(0, D + 16, L, 80, '#1f3a7c'); for (let i = 0; i < 40; i++) k.r(h() * L, D + 20 + h() * 60, 3 + h() * 5, 1, h() > 0.5 ? '#3f6ad0' : '#6fa0ff'); for (let i = 0; i < 14; i++) k.r(38 + h() * 80, D + 20 + h() * 40, 2 + h() * 4, 1, '#ffb86a'); k.r(0, D + 10, L, 7, N).r(0, D + 10, L, 5, '#7a5470').r(0, D + 10, L, 1, '#c99ab0');
  k.r(12, D + 8, 23, 80, N).r(13, D + 8, 21, 80, '#9a7a8c').r(17, D + 8, 13, 80, Q[0].r); for (let i = 0; i < 12; i++) k.r(13, D + 12 + i * 7, 3, 4, '#c9a8b8').r(31, D + 12 + i * 7, 3, 4, '#c9a8b8'); k.r(17, D + 8, 13, 80, '#c9801c').r(18, D + 8, 11, 80, '#ffc93c'); for (let i = 0; i < 12; i++) k.r(23, D + 10 + i * 7, 1, 4, '#fff8d8');
  k.r(4, D - 18, 9, 32, N).r(5, D - 17, 7, 30, '#c97a4a').r(34, D - 18, 9, 32, N).r(35, D - 17, 7, 30, '#c97a4a'); for (let i = 0; i < 6; i++) k.r(5, D - 14 + i * 5, 7, 1, '#9c4048').r(35, D - 14 + i * 5, 7, 1, '#9c4048'); boite(2, D - 26, 43, 10, '#b8543e'); [3, 11, 19, 27, 35].forEach((d) => boite(d, D - 31, 7, 6, '#c97a4a')); k.r(7, D - 8, 3, 6, '#ffd85a').r(37, D - 8, 3, 6, '#ffd85a'); boite(48, D - 6, 73, 14, '#14102e', OR); mot('PORTE DE LA VILLE', 85, D - 2, '#fff'); 

  /* ---------- Les niveaux, sur la rue ---------- */
  const T8 = { fait: ['#0f5a5c', '#2fc0a4', '#a8ffe0'], ici: ['#8a3a08', '#ffb52e', '#fff2a0'], loin: ['#3a3468', '#6f68a8', '#a9a3d8'] };
  p.niveaux.forEach((it) => { const g = it.etat === 'ici', r = g ? 11 : 9, [b, m, c] = T8[it.etat], x = it.x - r, y = it.y - r; if (g) { al(x - 6, y - 6, 2 * r + 13, 2 * r + 13, OR, 0.22); al(x - 3, y - 3, 2 * r + 7, 2 * r + 7, OR, 0.35); }
    k.r(x - 1, y - 1, 2 * r + 3, 2 * r + 3, N).r(x, y, 2 * r + 1, 2 * r + 1, b).r(x, y, 2 * r, 2 * r, m).r(x, y, 2 * r, 1, c).r(x, y, 1, 2 * r, c); [[2, 2], [2 * r - 3, 2], [2, 2 * r - 3], [2 * r - 3, 2 * r - 3]].forEach(([q, w]) => k.p(x + q, y + w, b));
    if (it.etat === 'fait') [[-4, 0], [-3, 1], [-2, 2], [-1, 1], [0, 0], [1, -1], [2, -2], [3, -3]].forEach(([q, w]) => k.r(it.x + q, it.y - 1 + w, 2, 2, '#fff')); else if (it.t === 'audition') k.r(it.x - 1, it.y - 6, 3, 7, '#fff').r(it.x - 3, it.y - 2, 1, 3, '#fff').r(it.x + 3, it.y - 2, 1, 3, '#fff').r(it.x - 2, it.y + 2, 5, 1, '#fff').r(it.x, it.y + 3, 1, 3, '#fff'); else k.texte(String(it.k), it.x - (it.k > 9 ? 7 : 3), it.y - 5, g ? '#4a1c08' : '#fff', 2);
    if (g) { const X = it.x, Y = y - 8; k.r(X - 1, Y - 4, 3, 3, '#fff').r(X - 3, Y - 1, 7, 1, '#fff').r(X - 2, Y, 5, 1, '#fff').r(X - 1, Y + 1, 3, 1, '#fff').p(X, Y + 2, '#fff'); } });
  // Par-dessus la toile : projecteurs, flashs du public, lumières de scène et feux d'artifice.
  const z = (v) => v * Z, vie = [[4, S - 40, -4, 34, '#fff8d0', 7], [120, S - 40, -34, 4, '#fff8d0', 6], [40, S - 20, -30, 6, '#ff8ad8', 8], [85, S - 20, -6, 30, '#8af0e8', 6.5]].map(([x, y, a, b, c, d], i) => ANIM.balai(z(x), z(y), 330, 26, c, a, b, d, i * 2, 0.17)).join('')
    + suite(46, () => { const a = h() * 6.283, r = 0.68 + h() * 0.27; return ANIM.clin(R(z(Math.round(62 + Math.cos(a) * 57 * r)), z(Math.round(S + Math.sin(a) * 37 * r)), Z, Z, '#fff'), h() * 3, 0.7 + h() * 1.8); })
    + ANIM.clin(R(z(43), z(S - 18), z(13), z(12), '#ff6ad0', 0, 'opacity=".55"'), 0, 1.4) + ANIM.clin(R(z(69), z(S - 18), z(13), z(12), OR, 0, 'opacity=".5"'), 0.7, 1.4)
    + (etat === 'fin' ? [[26, 24, 42, '#ff6ad0', '#fff', 0], [64, 16, 46, OR, '#ff8a6a', 1.3], [98, 30, 38, '#8af0e8', '#fff', 2.6]].map(([x, y, r, c, d, t]) => ANIM.feu(z(x), z(y), r, c, d, t, Z)).join('') : '');
  return { H: H * Z, y: items[p.ici].y * Z, c: `<image href="${k.k.toDataURL()}" width="375" height="${H * Z}" preserveAspectRatio="none" style="image-rendering:pixelated"/>${vie}` };
});
