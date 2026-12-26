// Outils communs. Chaque style dessine le même bout de route : un départ, quatre niveaux (deux faits, un en cours, un à venir),
// le tour bus et une salle de concert. Toile : 300 × 600.
const STYLES = [], STYLE = (n, nom, mot, dessin) => STYLES.push({ n, nom, mot, dessin });
const NIV = [[95, 492], [212, 420], [90, 332], [208, 246]], SALLE = [150, 150], BUS = [160, 380];
const hasard = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const f1 = (x) => +x.toFixed(1), suite = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`, T = (d, s, w = 2, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const C = (x, y, r, f, z = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${z}/>`, E = (x, y, a, b, f, z = '') => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(a)}" ry="${f1(b)}" fill="${f}" ${z}/>`;
const R = (x, y, w, h, f, r = 0, z = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${f}" ${z}/>`, G = (c, x = '') => `<g ${x}>${c}</g>`;
const M = (x, y, s, t, f, z = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" ${z}>${t}</text>`;
const fond = (f, z = '') => `<rect width="300" height="600" fill="${f}" ${z}/>`;
const lin = (id, l, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${l.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" ${a !== undefined ? `stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
const rad = (id, l, z = '') => `<radialGradient id="${id}" ${z}>${l.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" ${a !== undefined ? `stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
// Une courbe douce qui passe par tous les points.
const courbe = (p, k = 6) => p.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const a = p[i - 2] || p[i - 1], b = p[i - 1], c = p[i], d = p[i + 1] || c; return `C${f1(b[0] + (c[0] - a[0]) / k)} ${f1(b[1] + (c[1] - a[1]) / k)} ${f1(c[0] - (d[0] - b[0]) / k)} ${f1(c[1] - (d[1] - b[1]) / k)} ${c[0]} ${c[1]}`; }).join('');
const ROUTE = [[40, 620], [58, 560], ...NIV, [168, 196], [150, 168]];
const chemin = courbe(ROUTE, 4.5);
const etoile = (x, y, r, n = 5, k = 0.45, a0 = -Math.PI / 2) => 'M' + Array.from({ length: n * 2 }, (_, i) => { const a = a0 + (i * Math.PI) / n, q = i % 2 ? r * k : r; return `${f1(x + Math.cos(a) * q)} ${f1(y + Math.sin(a) * q)}`; }).join('L') + 'z';
// Le tour bus de profil, centré, 60 de large. o : couleurs { c caisse, b bas, v vitres, r roues, t trait }.
const bus = (x, y, o, s = 1, a = 0, z = '') => { const t = o.t ? `stroke="${o.t}" stroke-width="${o.e || 1.6}" stroke-linejoin="round"` : ''; return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})" ${z}>${P('M-30 8V-10Q-30 -17 -23 -17H20Q28 -17 29 -8L30 2V8z', o.c, t)}${P('M-30 0H30V8H-30z', o.b, t)}${[-24, -12, 0].map((k) => R(k, -12, 9.5, 8, o.v, 1.5, t)).join('')}${P('M13 -12H20Q24 -12 25 -4H13z', o.v, t)}${[-17, 17].map((k) => C(k, 8, 6, o.r, t) + C(k, 8, 2.3, o.v)).join('')}${o.p || ''}</g>`; };
/* ---------- Le pixel : une petite toile, agrandie sans lissage ---------- */
const POLICE = { A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227', J: '11152', K: '55655', L: '44447', M: '57755', N: '65555', O: '25552', P: '65644', Q: '25563', R: '65655', S: '34216', T: '72222', U: '55557', V: '55552', W: '55775', X: '55255', Y: '55222', Z: '71247', 0: '75557', 1: '26227', 2: '71747', 3: '71717', 4: '55711', 5: '74717', 6: '74757', 7: '71222', 8: '75757', 9: '75717', '-': '00700', ':': '02020', x: '05250', '!': '22202', "'": '22000', '?': '71302', '>': '42124' };
class Pixels {
  constructor(w, h) { this.w = w; this.h = h; this.k = document.createElement('canvas'); this.k.width = w; this.k.height = h; this.c = this.k.getContext('2d'); }
  r(x, y, w, h, f) { this.c.fillStyle = f; this.c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); return this; }
  p(x, y, f) { return this.r(x, y, 1, 1, f); }
  rond(x, y, r, f) { for (let j = -r; j <= r; j++) { const l = Math.floor(Math.sqrt(r * r + r * 0.8 - j * j)); this.r(x - l, y + j, l * 2 + 1, 1, f); } return this; }
  lutin(l, x, y, c, miroir) { l.forEach((t, j) => [...t].forEach((k, i) => { if (c[k]) this.p(x + (miroir ? t.length - 1 - i : i), y + j, c[k]); })); return this; }
  texte(s, x, y, f, k = 1) { [...s].forEach((q, i) => { const g = POLICE[q]; if (g) [...g].forEach((o, j) => { for (let b = 0; b < 3; b++) if (+o & (4 >> b)) this.r(x + (i * 4 + b) * k, y + j * k, k, k, f); }); }); return this; }
  // Un dégradé tramé, comme sur les consoles : mélange de deux couleurs voisines par points.
  trame(y0, y1, cols) { const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; for (let y = y0; y < y1; y++) { const t = ((y - y0) / (y1 - y0)) * (cols.length - 1), i = Math.min(cols.length - 2, Math.floor(t)); for (let x = 0; x < this.w; x++) this.p(x, y, t - i > (B[(y % 4) * 4 + (x % 4)] + 0.5) / 16 ? cols[i + 1] : cols[i]); } return this; }
  image() { return `<image href="${this.k.toDataURL()}" width="300" height="600" preserveAspectRatio="none" style="image-rendering:pixelated"/>`; }
}
