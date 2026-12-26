// Répète : en haut, Exercices ou Cours. Les anciennes « Ressources » vivent ici, avec les mêmes six talents, plus Les essentiels.
(() => {
  const ico = (n, t) => UI.icone(n, t), LETTRE = { accords: 'A', gammes: 'G', manche: 'M', rythme: 'R', oreille: 'O', theorie: 'T' };
  const catDe = (l) => Object.keys(LETTRE).find((c) => LETTRE[c] === l);
  // Un cours est rangé une seule fois, dans un rayon (RAYONS, objectifs.js).
  const ranger = (b) => Object.keys(RAYONS).find((l) => RAYONS[l].some(([, x]) => x.split(' ').includes(b))) || 'E';
  // Cinq cours ont déjà leur texte dans les fiches ; les cours des bases ont le leur dans « Les essentiels ».
  const TEXTE = { majeure: 'G-0', mineure: 'G-1', blues: 'G-3', pentamaj: 'G-2', minharm: 'G-4' };
  // Les rayons d'un talent, avec les cours des tournées visibles, même fermées : on peut toujours lire en avance.
  const OU = {}; TOURNEES.forEach((t) => t.niveaux.forEach((n, k) => n.briques.forEach((b) => { if (!OU[b] || OU[b].t.id === 'garage') OU[b] = { t, n: k + 1 }; })));
  const fait = (b) => NIVEAU.coursFait(b) || ETAT.lus.has('F-' + TEXTE[b]);
  const rayons = (l) => (RAYONS[l] || []).map(([nom, x], k) => ({ nom, k, l: x.split(' ').filter((b) => visible(OU[b].t)).map((b) => ({ go: `lecon:${b}|${l}.${k}`, nom: BRIQUES[b][0], ok: fait(b) })) })).filter((r) => r.l.length);
  const fiches = (l) => (FICHES_PLUS[l] || []).map((c, k) => ({ c, id: `${l}-${k}` })).filter((x) => !Object.values(TEXTE).includes(x.id));
  const ESSENTIELS = [['Bien démarrer', [0, 1, 2, 3]], ['Accorder et lire', [4, 5]], ['Prendre soin de sa guitare', [6, 7]]];
  const deFiche = (x) => ({ go: `fiche:${x.id}`, nom: x.c.titre, ok: ETAT.lus.has('F-' + x.id) });
  const tous = (l) => { const f = fiches(l).map(deFiche); if (l === 'E') return ESSENTIELS.map(([nom, k], i) => ({ nom, k: i, l: k.map((q) => f[q]) })); return [...rayons(l), ...(f.length ? [{ nom: 'Pour aller plus loin', k: 'f', l: f }] : [])]; };
  const nombre = (l) => tous(l).reduce((s, g) => s + g.l.length, 0), faits = (l) => tous(l).reduce((s, g) => s + g.l.filter((x) => x.ok).length, 0);
  const compte = (l) => (faits(l) ? `${faits(l)} sur ${nombre(l)} faits` : `${nombre(l)} cours`);

  const choix = (actif, exos, cours) => `<div class="choisir" role="group" aria-label="Que veux-tu ouvrir ?">${[['exos', 'Exercices', 'repete', exos], ['cours', 'Cours', 'cours', cours]].map(([k, n, i, go]) => `<button data-go="${go}" class="${k === actif ? 'on' : ''}" aria-pressed="${k === actif}">${ico(i, 20)}${n}</button>`).join('')}</div>`;
  const CHOIX = (v) => `.v-${v} .choisir{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:999px;background:var(--fond2)}
.v-${v} .choisir button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;border-radius:999px;font:800 16px var(--titre);color:var(--doux)}
.v-${v} .choisir .on{background:var(--accent);color:var(--sur-accent)}
`;

  /* ---------- Répète ---------- */
  const rep = ECRANS.repete[0], at = ECRANS.atelier[0];
  ECRANS.repete = []; ECRANS.atelier = []; ECRANS.theme = []; ECRANS.ressource = [];
  ECRAN('repete', [{ ...rep, idee: 'En haut, on choisit : Exercices (par défaut) ou Cours. Mêmes talents ; les cours ont en plus « Les essentiels ».',
    html: (D, p) => {
      const cours = p === 'cours';
      let h = rep.html(D).replace(/<button class="reprise"[\s\S]*?<\/button>/, choix(cours ? 'cours' : 'exos', 'repete', 'repete:cours'));
      if (cours) h = h.replace(/<div class="themes">[\s\S]*?<\/div>/, `<div class="themes"><button class="large" data-go="theme:E"><i style="background:var(--encre)">${ico('outils', 24)}</i><b>Les essentiels</b><small>${compte('E')}</small></button>${Object.keys(CATS).map((c) => `<button data-go="theme:${LETTRE[c]}"><i style="background:${CATS[c].teinte}">${ico(CATS[c].icone, 24)}</i><b>${CATS[c].nom}</b><small>${compte(LETTRE[c])}</small></button>`).join('')}</div>`);
      return h;
    },
    css: rep.css + CHOIX('repete') + '.v-repete .choisir{margin-top:12px}\n.v-repete .themes .large{grid-column:1/-1}' }]);
  ECRAN('atelier', [{ ...at, html: (D, e = 'accords') => at.html(D, e).replace('<div class="u-corps">', `<div class="u-corps">${LETTRE[e] ? choix('exos', `atelier:${e}`, `theme:${LETTRE[e]}`) : ''}`), css: at.css + CHOIX('atelier') + '.v-atelier .choisir{margin-bottom:14px}' }]);

  /* ---------- Les cours d'un talent, par rayon ---------- */
  ECRAN('theme', [{
    id: 'theme', nom: 'Les cours d’un talent', idee: 'Des rayons à déplier, pour retrouver un cours. Ils n’existent qu’ici. Une coche : cours fait.',
    html: (D, p = 'E') => {
      const [l, ouvert] = p.split('.'), c = catDe(l);
      return `${UI.tete(c ? CATS[c].nom : 'Les essentiels', { sur: 'Répète', retour: 'repete:cours' })}<div class="u-corps">${c ? choix('cours', `atelier:${c}`, `theme:${l}`) : ''}
        <div class="rayons">${tous(l).map((r) => { const n = r.l.filter((x) => x.ok).length, plein = n === r.l.length; return `<details ${String(r.k) === ouvert ? 'open' : ''}><summary><b>${r.nom}</b><small class="${plein ? 'plein' : ''}">${plein ? ico('coche', 15) : ''}${n}/${r.l.length}</small>${ico('suite', 18)}</summary>${r.l.map((x) => `<button class="lire ${x.ok ? 'ok' : ''}" data-go="${x.go}"><i>${x.ok ? ico('coche', 16) : ico('cours', 16)}</i><b>${x.nom}</b>${x.ok ? '<small>Fait</small>' : ''}</button>`).join('')}</details>`; }).join('')}</div></div>${UI.nav('repete')}`;
    },
    css: `.v-theme{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-theme .u-corps{padding:8px 16px 18px}
${CHOIX('theme')}.v-theme .rayons{margin-top:14px}
.v-theme details{margin-bottom:8px;border:1px solid var(--ligne);border-radius:var(--rayon);background:var(--carte);overflow:hidden}
.v-theme summary{display:flex;align-items:center;gap:10px;min-height:58px;padding:8px 14px;list-style:none;cursor:pointer}
.v-theme summary::-webkit-details-marker{display:none}
.v-theme summary b{flex:1;font:800 17px/1.2 var(--titre)}
.v-theme summary small{display:flex;align-items:center;gap:4px;font-size:14px;font-weight:700;color:var(--doux);font-variant-numeric:tabular-nums}
.v-theme .plein{color:var(--accent2)}
.v-theme summary>svg{flex:none;color:var(--doux);transition:transform .2s}
.v-theme details[open] summary>svg{transform:rotate(90deg)}
.v-theme .lire{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:7px 14px;border-top:1px solid var(--ligne)}
.v-theme .lire i{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--fond2);color:var(--doux)}
.v-theme .lire.ok i{background:var(--accent2);color:#fff}
.v-theme .lire b{flex:1;font-size:15px;font-weight:700;line-height:1.25}
.v-theme .lire small{font-size:13px;font-weight:700;color:var(--accent2)}
@media (prefers-reduced-motion:reduce){.v-theme summary>svg{transition:none}}`,
  }]);
  // Une fiche lue jusqu'au bout est faite, elle aussi.
  const fi = ECRANS.fiche[0], rayonDe = (id) => { const [l, k] = id.split('-'); return l === 'E' ? `E.${ESSENTIELS.findIndex(([, x]) => x.includes(+k))}` : `${l}.f`; };
  ECRANS.fiche = []; ECRAN('fiche', [{ ...fi, html: (D, p = 'E-0') => fi.html(D, p).replace(/data-go="theme:\w"(?= aria)/, `data-go="theme:${rayonDe(p)}"`).replace(/data-go="theme:\w">[\s\S]*?J’ai compris/, `data-fait="fiche:${p}">Terminer`) }]);
  window.RESSOURCES = { ranger, nombre, rayonDe, LETTRE };
})();
