// Le squelette commun aux cinq routes : vrais niveaux, vrais concerts, dernière vérification. Chaque univers décide de ses distances,
// puis dessine tout. On part du bas. L'état est un mot (« debut », « milieu », « fin »), ou un vrai avancement venu de l'application :
// { n : niveaux finis, attend : concert à jouer, passes : concerts passés, due : vérification à faire, verif : faite }.
const DESSINS = {}, ROUTE_DE = (id, f) => { DESSINS[id] = f; };
const LARGEUR = 375;
const couper = (s, max) => {
  if (s.length <= max) return [s];
  const m = s.split(' '); let mieux = [s, ''], score = 1e9;
  for (let i = 1; i < m.length; i++) { const a = m.slice(0, i).join(' '), b = m.slice(i).join(' '), k = Math.max(a.length, b.length); if (k < score) { score = k; mieux = [a, b]; } }
  return mieux;
};
const nu = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toUpperCase();
const fini = (t, etat) => ({ debut: 2, milieu: t.concerts[Math.floor((t.concerts.length - 1) / 2)].apres + 2, fin: t.niveaux.length })[etat];
// o : bas, pas, avant (niveau → salle), salle (hauteur), apres (salle → niveau), haut (dernière salle), x: [gauche, droite], xs(cote) : la salle.
const PLAN = (id, etat, o) => {
  const t = TOURNEES.find((x) => x.id === id), vrai = typeof etat === 'object', n = vrai ? etat.n : fini(t, etat), tout = etat === 'fin' || !!etat.vitrine, items = [], der = t.concerts.at(-1);
  let Y = o.bas, cote = o.debut || 0, acte = 0, suit = o.premier || 0, dx = 0;
  const pousser = (it, d) => { if (o.dy) { const p = items.at(-1); d = p ? o.dy(p, it, d) : d; } Y += d; it.Y = Y; it.acte = acte; items.push(it); };
  items.push({ t: 'depart', nom: t.depart, x: o.xd ?? 187, Y: o.yd ?? 60, acte: 0, etat: 'fait' });
  t.niveaux.forEach((nv, i) => {
    pousser({ t: 'niveau', nom: nv.nom, k: i + 1, cote, x: o.x[cote], etat: i < n ? 'fait' : i === n && !etat.attend ? 'ici' : 'loin' }, suit || o.pas); suit = 0; cote = 1 - cote;
    const c = t.concerts.find((q) => q.apres === i + 1 && q !== der);
    if (c) { pousser({ t: 'concert', nom: c.nom, id: c.id, cote, x: (o.xs || ((q) => o.x[q]))(cote), etat: vrai ? (etat.attend === c.id ? 'ici' : etat.passes.includes(c.id) ? 'fait' : 'loin') : n > c.apres ? 'fait' : n === c.apres ? 'ici' : 'loin' }, o.avant); if (!o.dy) Y += o.salle; suit = o.apres; cote = 1 - cote; acte++; }
  });
  pousser({ t: 'audition', nom: 'Dernière vérification', cote, x: o.x[cote], etat: tout || etat.verif ? 'fait' : etat.due ? 'ici' : 'loin' }, o.pas); cote = 1 - cote;
  pousser({ t: 'fin', nom: der.nom, id: der.id, cote, x: o.xf ?? 187, etat: tout ? 'fait' : etat.attend === der.id && !etat.due ? 'ici' : 'loin' }, o.fin || o.avant);
  const H = Math.round(Y + o.haut); void dx;
  items.forEach((it) => { it.y = H - it.Y; });
  const actes = Array.from({ length: acte + 1 }, (_, a) => { const l = items.filter((it) => it.acte === a); return { bas: a ? items.filter((it) => it.acte === a - 1).at(-1).y - (o.dy ? 60 : o.salle) : H, haut: a === acte ? 0 : l.at(-1).y - (o.dy ? 60 : o.salle) }; });
  const ici = items.findIndex((it) => it.etat === 'ici');
  return PLAN.dernier = { t, H, items, actes, ici: ici < 0 ? items.length - 1 : ici, niveaux: items.filter((it) => it.k || it.t === 'audition'), salles: items.filter((it) => it.t === 'concert' || it.t === 'fin'), depart: items[0] };
};
// Échantillons d'une courbe passant par les points (même formule que `courbe`).
const echant = (p, k = 4.5, n = 24) => { const o = []; for (let i = 1; i < p.length; i++) { const a = p[i - 2] || p[i - 1], b = p[i - 1], c = p[i], d = p[i + 1] || c, q1 = [b[0] + (c[0] - a[0]) / k, b[1] + (c[1] - a[1]) / k], q2 = [c[0] - (d[0] - b[0]) / k, c[1] - (d[1] - b[1]) / k]; for (let j = 0; j < n; j++) { const t = j / n, w = 1 - t; o.push([w ** 3 * b[0] + 3 * w * w * t * q1[0] + 3 * w * t * t * q2[0] + t ** 3 * c[0], w ** 3 * b[1] + 3 * w * w * t * q1[1] + 3 * w * t * t * q2[1] + t ** 3 * c[1], i - 1 + t]); } } o.push([...p.at(-1), p.length - 1]); return o; };
const melange = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
// Une couleur qui change avec la hauteur : liste de [y, couleur] du bas vers le haut.
const nuancier = (l) => (y) => { if (y >= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (y >= l[i][0]) return melange(l[i - 1][1], l[i][1], (l[i - 1][0] - y) / (l[i - 1][0] - l[i][0])); return l.at(-1)[1]; };
const touche = ([a, b, c, d], [e, f, g, h], m = 0) => a < e + g + m && e < a + c + m && b < f + h + m && f < b + d + m;
const at = (x, y, s, c, r = 0, m = 1) => `<g transform="translate(${f1(x)} ${f1(y)})${r ? ` rotate(${f1(r)})` : ''} scale(${s * m} ${s})">${c}</g>`;

/* ---------- Ce qui bouge dans la dernière salle (même esprit que le stade de « La tournée ») ---------- */
// carre : version pixel, qui avance par à-coups. Tout s'arrête si la personne a demandé moins d'animations.
const ANIM = {
  // Un projecteur qui balaie, posé en (x, y) ; l longueur, w largeur au bout, de l'angle a à l'angle b.
  balai: (x, y, l, w, c, a, b, d = 7, r = 0, o = 0.24) => `<g class="a-balai" style="transform-origin:${f1(x)}px ${f1(y)}px;--a:${a}deg;--b:${b}deg;animation-duration:${d}s;animation-delay:-${r}s">${P(`M${f1(x - 2)} ${f1(y)}L${f1(x - w)} ${f1(y - l)}H${f1(x + w)}L${f1(x + 2)} ${f1(y)}z`, c, `opacity="${o}"`)}${P(`M${f1(x - 1)} ${f1(y)}L${f1(x - w * 0.35)} ${f1(y - l)}H${f1(x + w * 0.35)}L${f1(x + 1)} ${f1(y)}z`, c, `opacity="${o}"`)}</g>`,
  clin: (c, r = 0, d = 2.4) => `<g class="a-clin" style="animation-delay:-${f1(r)}s;animation-duration:${d}s">${c}</g>`,
  // Un feu d'artifice : la fusée monte, le bouquet s'ouvre, retombe.
  feu: (x, y, r, c, c2, d, carre) => { const t = `animation-delay:-${d}s`, k = carre ? ' px' : '', pt = (q, w, s, f) => (carre ? R(Math.round(q / carre) * carre, Math.round(w / carre) * carre, carre, carre, f) : C(q, w, s, f)), gerbe = (n, l, f, a0) => suite(n, (i) => { const a = a0 + (i * 2 * Math.PI) / n, q = Math.cos(a), w = Math.sin(a); return (carre ? pt(x + q * l * 0.55, y + w * l * 0.55, 1, f) + pt(x + q * l * 0.78, y + w * l * 0.78, 1, f) : T(`M${f1(x + q * l * 0.4)} ${f1(y + w * l * 0.4)}L${f1(x + q * l)} ${f1(y + w * l + 3)}`, f, 1.4, 'opacity=".75"')) + pt(x + q * l, y + w * l + 3, 1.8, f); }); return `<g class="a-fusee${k}" style="${t}">${R(x - 1.2, y, 2.4, 14, '#fff3c9')}</g><g class="a-feu${k}" style="transform-origin:${x}px ${y}px;${t}">${gerbe(16, r, c, 0)}${gerbe(9, r * 0.5, c2, 0.2)}</g>`; },
};
