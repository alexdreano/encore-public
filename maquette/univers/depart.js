// Du résultat de l'évaluation au point de départ. Rien n'est gardé sur les cours eux-mêmes : seulement le niveau confirmé par
// talent (ETAT.base) et les départs choisis plus tôt (ETAT.choix). Le reste se recalcule, même si les cours changent.
// « Déjà connu » n'est pas « acquis » : ni XP, ni disque, ni trophée.

// Les seuils (ATTENDU) et le palier de chaque exercice (PALIER) viennent de savoirs.js.
const maitrisee = (t) => !ETAT.choix[t] && Object.entries(ATTENDU[t]).every(([c, n]) => (ETAT.base[c] || 0) >= n);
const CATEGORIE = {}, BRIQUE = {}, FRERES = {};
TOURNEES.forEach((t) => t.niveaux.forEach((_, i) => exosDe(t.id, i + 1).forEach((e) => { CATEGORIE[e.cle] = e.cat; BRIQUE[e.cle] = e.brique; })));
Object.values(JUMEAUX).forEach((l) => l.forEach((c) => { FRERES[c] = l; }));
const connuIci = (cle) => {
  const [t, n] = cle.split('-'), cat = CATEGORIE[cle], b = ETAT.base;
  if (ETAT.choix[t] && +n >= ETAT.choix[t]) return false;
  // Les gestes de base (tenir, s'accorder) sont connus de qui joue déjà des accords ou des gammes.
  return maitrisee(t) || (CATS[cat] ? (b[cat] || 0) >= PALIER[cat][BRIQUE[cle]] : (b.accords || 0) >= 2 || (b.gammes || 0) >= 2);
};
const connu = (cle) => { const [t, n] = cle.split('-'); return ETAT.choix[t] && +n >= ETAT.choix[t] ? false : FRERES[cle].some(connuIci); };
const niveauConnu = (t, n) => exosDe(t, n).every((e) => connu(e.cle));
// Un concert est passé si tout ce qu'il demande était déjà connu. On peut toujours aller le jouer.
const concertConnu = (id) => { const t = TOURNEES.find((x) => x.concerts.some((c) => c.id === id)), c = t.concerts.find((x) => x.id === id); return Array.from({ length: c.apres }, (_, i) => i + 1).every((n) => niveauConnu(t.id, n)); };

// Ce que donnerait une évaluation, sans rien changer : tournées terminées, départ conseillé, autres tournées ouvertes.
const essayer = (base, choix, f) => { const a = [ETAT.base, ETAT.choix]; ETAT.base = base; ETAT.choix = choix; try { return f(); } finally { [ETAT.base, ETAT.choix] = a; } };
const plusHaut = () => Object.fromEntries(Object.keys(CATS).map((c) => [c, Math.max(ETAT.base[c] || 0, niveauDe(c))]));
const bilanDepart = () => {
  const finies = TOURNEES.filter((t) => avancement(t.id).fini), suite = TOURNEES.filter((t) => ouverte(t) && !avancement(t.id).fini).map((t) => { const av = avancement(t.id); return { t, n: av.courant, concert: av.attend }; });
  return { finies, conseil: suite[0], autres: suite.slice(1) };
};
const proposition = () => {
  const avant = bilanDepart(), apres = essayer(plusHaut(), ETAT.choix, bilanDepart), des = (b) => [...b.finies.map((t) => 'f' + t.id), ...[b.conseil, ...b.autres].filter(Boolean).map((x) => x.t.id)];
  const la = des(avant), premiere = !Object.keys(ETAT.base).length && !ETAT.faits.size;
  // Plus tard, on ne propose de bouger que si une tournée se termine ou s'ouvre : refaire le point ne déplace personne par surprise.
  return { ...apres, premiere, utile: premiere || des(apres).some((x) => !la.includes(x)), nouvelles: apres.finies.filter((t) => !avant.finies.includes(t)) };
};
// Partir plus tôt que conseillé : le début d'une tournée, ou juste après un de ses concerts.
const departsPossibles = (P) => [...P.finies.filter((t) => !t.concerts.every((c) => ETAT.faits.has('c-' + c.id))).map((t) => ({ t, max: 1 })), ...(P.conseil && !P.conseil.concert ? [{ t: P.conseil.t, max: P.conseil.n }] : [])]
  .map(({ t, max }) => ({ t, l: [{ n: 1, nom: 'Depuis le début' }, ...t.concerts.filter((c) => c.apres + 1 < max).map((c) => ({ n: c.apres + 1, nom: `Après ${c.nom}` }))].filter((x) => x.n < max || max === 1) })).filter((g) => g.l.length && !(P.conseil && g.t === P.conseil.t && P.conseil.n === 1));

charger('route');

(() => {
  if (typeof ECRAN === 'undefined') return;
  const ico = (n, t) => UI.icone(n, t), vue = (id) => `<span class="vue">${DECORS.profil(id, { h: 210 })}</span>`;
  const s = (n) => (n > 1 ? 's' : '');
  ECRAN('depart', [{
    id: 'depart', nom: 'Par où commencer', idee: 'Après l’évaluation : les tournées déjà terminées, et un départ conseillé. La personne confirme, ou part de plus tôt.',
    html: () => {
      const P = proposition(), c = P.conseil, f = P.premiere ? P.finies : P.nouvelles, autres = P.autres.filter((x) => x.concert || x.n > 1 || !P.premiere);
      const avant = c && !c.concert ? c.n - 1 : 0;
      return `<div class="u-corps"><h2>${!c ? 'Tu connais déjà tout ça' : P.premiere ? 'On commence ici ?' : 'Tu peux aller plus loin'}</h2>
        ${c ? `<div class="conseil">${vue(c.t.id)}<div><small>${c.t.nom} · ${c.concert ? 'concert' : `niveau ${c.n} sur ${c.t.niveaux.length}`}</small><b>${c.concert ? c.concert.nom : c.t.niveaux[c.n - 1].nom}</b><p>${avant ? `Tu connais déjà ${avant > 1 ? `les ${avant} premiers niveaux` : 'le premier niveau'}. Ici, il y a du nouveau pour toi.` : c.t.sujet + ', depuis le début.'}</p></div></div>` : '<p class="doux">Toutes les tournées comptent comme terminées. Les concerts, eux, t’attendent toujours.</p>'}
        ${autres.length ? `<h3>Ouverte${s(autres.length)} aussi</h3>${autres.map((x) => `<div class="l">${vue(x.t.id)}<span><b>${x.t.nom}</b><small>${x.concert ? x.concert.nom : `À partir du niveau ${x.n}`}</small></span></div>`).join('')}` : ''}
        ${f.length ? `<h3>Déjà terminée${s(f.length)} pour toi</h3>${f.map((t) => `<div class="l">${vue(t.id)}<span><b>${t.nom}</b><small>${t.sujet}</small></span><i>${ico('coche', 18)}</i></div>`).join('')}<p class="doux">Tu peux y retourner quand tu veux, pour jouer les concerts et gagner les disques.</p>` : ''}</div>
        <div class="pied"><button class="u-cta" data-fait="depart:conseil">${!c ? 'Continuer' : P.premiere ? 'Commencer ici' : 'D’accord'}</button>${P.premiere ? (departsPossibles(P).length ? '<button class="autre" data-go="departs">Commencer plus tôt</button>' : '') : '<button class="autre" data-go="profil">Non, je garde ma route</button>'}</div>`;
    },
    css: `.v-depart{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-depart .u-corps{padding:40px 18px 16px}
.v-depart h2{font-size:30px;font-weight:800;line-height:1.1}
.v-depart h3{margin:24px 0 4px;font-size:17px;font-weight:800}
.v-depart .doux{margin-top:10px;color:var(--doux);font-size:15px;line-height:1.4}
.v-depart .vue{display:flex;align-items:flex-end;overflow:hidden}
.v-depart .vue svg{flex:none;width:100%}
.v-depart .conseil{margin-top:18px;border-radius:var(--rayon);overflow:hidden;background:var(--carte);box-shadow:0 0 0 2px var(--accent)}
.v-depart .conseil .vue{height:150px}
.v-depart .conseil>div{padding:14px 16px 16px}
.v-depart .conseil small{font-size:14px;font-weight:700;color:var(--doux)}
.v-depart .conseil b{display:block;font:800 24px/1.15 var(--titre)}
.v-depart .conseil p{margin-top:6px;font-size:15px;line-height:1.4}
.v-depart .l{display:flex;align-items:center;gap:12px;padding:9px 0;border-top:1px solid var(--ligne)}
.v-depart h3+.l{border-top:0}
.v-depart .l .vue{flex:none;width:84px;height:50px;border-radius:10px;justify-content:center}
.v-depart .l .vue svg{width:130px}
.v-depart .l>span:not(.vue){flex:1;min-width:0}
.v-depart .l b,.v-depart .l small{display:block}
.v-depart .l b{font:800 17px var(--titre)}
.v-depart .l small{font-size:14px;color:var(--doux)}
.v-depart .l i{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--accent2);color:#fff}
.v-depart .pied{flex:none;padding:10px 16px 14px}
.v-depart .autre{display:block;width:100%;min-height:46px;text-align:center;font-size:15px;font-weight:700;color:var(--doux)}`,
  }]);
  ECRAN('departs', [{
    id: 'departs', nom: 'Commencer plus tôt', idee: 'Le début d’une tournée, ou juste après un concert. Jamais plus loin que le niveau confirmé : pour ça, on ajuste son niveau.',
    html: () => `${UI.tete('Commencer plus tôt', { retour: 'depart' })}<div class="u-corps">${departsPossibles(proposition()).map((g) => `<h3>${g.t.nom}</h3>${g.l.map((x) => `<button data-fait="depart:${g.t.id}-${x.n}"><span><b>${x.nom}</b><small>Niveau ${x.n} : ${g.t.niveaux[x.n - 1].nom}</small></span>${ico('suite', 18)}</button>`).join('')}`).join('')}</div>`,
    css: `.v-departs{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-departs .u-corps{padding:4px 16px 20px}
.v-departs h3{margin:18px 0 8px;font-size:18px;font-weight:800}
.v-departs .u-corps button{display:flex;align-items:center;gap:12px;width:100%;min-height:62px;margin-bottom:8px;padding:9px 14px;text-align:left;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-departs .u-corps span{flex:1;min-width:0}
.v-departs b{display:block;font:800 16px var(--titre)}
.v-departs small{font-size:14px;color:var(--doux)}
.v-departs svg{flex:none;color:var(--doux)}`,
  }]);
})();
