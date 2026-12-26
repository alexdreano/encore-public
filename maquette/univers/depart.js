// Du résultat de l'évaluation au point de départ. Rien n'est gardé sur les cours eux-mêmes : seulement le niveau confirmé par
// talent à l'arrivée (ETAT.base). Le reste se recalcule, même si les cours changent.
// « Déjà connu » n'est pas « acquis » : ni XP, ni disque, ni trophée.

// Les seuils (ATTENDU) et le palier de chaque exercice (PALIER) viennent de savoirs.js.
const maitrisee = (t) => Object.entries(ATTENDU[t]).every(([c, n]) => (ETAT.base[c] || 0) >= n);
const CATEGORIE = {}, BRIQUE = {}, FRERES = {};
TOURNEES.forEach((t) => t.niveaux.forEach((_, i) => exosDe(t.id, i + 1).forEach((e) => { CATEGORIE[e.cle] = e.cat; BRIQUE[e.cle] = e.brique; })));
Object.values(JUMEAUX).forEach((l) => l.forEach((c) => { FRERES[c] = l; }));
const connuIci = (cle) => {
  const [t] = cle.split('-'), cat = CATEGORIE[cle], b = ETAT.base;
  // Les gestes de base (tenir, s'accorder) sont connus de qui joue déjà des accords ou des gammes.
  return maitrisee(t) || (CATS[cat] ? (b[cat] || 0) >= PALIER[cat][BRIQUE[cle]] : (b.accords || 0) >= 2 || (b.gammes || 0) >= 2);
};
const connu = (cle) => FRERES[cle].some(connuIci);
const niveauConnu = (t, n) => exosDe(t, n).every((e) => connu(e.cle));
// Un concert est passé si tout ce qu'il demande était déjà connu. On peut toujours aller le jouer.
const concertConnu = (id) => { const t = TOURNEES.find((x) => x.concerts.some((c) => c.id === id)), c = t.concerts.find((x) => x.id === id); return Array.from({ length: c.apres }, (_, i) => i + 1).every((n) => niveauConnu(t.id, n)); };

// Ce que donnerait une évaluation, sans rien changer : tournées terminées, départ conseillé, autres tournées ouvertes.
const essayer = (base, f) => { const a = ETAT.base; ETAT.base = base; try { return f(); } finally { ETAT.base = a; } };
const plusHaut = () => Object.fromEntries(Object.keys(CATS).map((c) => [c, Math.max(ETAT.base[c] || 0, niveauDe(c))]));
const bilanDepart = () => {
  const finies = TOURNEES.filter((t) => avancement(t.id).fini), suite = TOURNEES.filter((t) => ouverte(t) && !avancement(t.id).fini).map((t) => { const av = avancement(t.id); return { t, n: av.courant, concert: av.attend }; });
  return { finies, conseil: suite[0], autres: suite.slice(1) };
};
// Le parcours se décide une seule fois, à l'arrivée. Refaire une évaluation plus tard ne termine, n'ouvre et ne déplace rien.
const enArrivee = () => !ETAT.parti && !Object.keys(ETAT.base).length && !ETAT.faits.size;
const proposition = () => essayer(plusHaut(), bilanDepart);

charger('route');

(() => {
  if (typeof ECRAN === 'undefined') return;
  const ico = (n, t) => UI.icone(n, t), vue = (id) => `<span class="vue">${DECORS.profil(id, { h: 210 })}</span>`;
  const s = (n) => (n > 1 ? 's' : '');
  ECRAN('depart', [{
    id: 'depart', nom: 'Par où commencer', idee: 'À l’arrivée seulement : les tournées déjà terminées, et le point de départ. Un seul bouton : on ne propose pas de partir de plus tôt.',
    html: () => {
      const P = proposition(), c = P.conseil, f = P.finies, autres = P.autres.filter((x) => x.concert || x.n > 1);
      const avant = c && !c.concert ? c.n - 1 : 0;
      return `<div class="u-corps"><h2>${!c ? 'Tu connais déjà tout ça' : 'On commence ici'}</h2>
        ${c ? `<div class="conseil">${vue(c.t.id)}<div><small>${c.t.nom} · ${c.concert ? 'concert' : `niveau ${c.n} sur ${c.t.niveaux.length}`}</small><b>${c.concert ? c.concert.nom : c.t.niveaux[c.n - 1].nom}</b><p>${avant ? `Tu connais déjà ${avant > 1 ? `les ${avant} premiers niveaux` : 'le premier niveau'}. Ici, il y a du nouveau pour toi.` : c.t.sujet + ', depuis le début.'}</p></div></div>` : '<p class="doux">Toutes les tournées comptent comme terminées. Les concerts, eux, t’attendent toujours.</p>'}
        ${autres.length ? `<h3>Ouverte${s(autres.length)} aussi</h3>${autres.map((x) => `<div class="l">${vue(x.t.id)}<span><b>${x.t.nom}</b><small>${x.concert ? x.concert.nom : `À partir du niveau ${x.n}`}</small></span></div>`).join('')}` : ''}
        ${f.length ? `<h3>Déjà terminée${s(f.length)} pour toi</h3>${f.map((t) => `<div class="l">${vue(t.id)}<span><b>${t.nom}</b><small>${t.sujet}</small></span><i>${ico('coche', 18)}</i></div>`).join('')}` : ''}</div>
        <div class="pied"><button class="u-cta" data-fait="depart:conseil">${!c ? 'Continuer' : 'Commencer ici'}</button></div>`;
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
.v-depart .pied{flex:none;padding:10px 16px 14px}`,
  }]);
})();
