// Après les questions sur un talent : voilà ton niveau, voilà ce qu'il veut dire. La première fois qu'un talent est évalué, la personne
// monte ou descend autant qu'elle veut, et c'est son choix qu'on garde. Ensuite, le niveau vient seulement des réponses.
// ETAT.brouillon : { q: niveaux d'après les réponses, n: niveaux choisis, mode, quoi }. Rien n'est enregistré avant « Je suis bien niveau N ».
// mode : complet (les six, questions comprises), suite (les six d'affilée, raccourci de la maquette), seul, recap.
// premier : les talents évalués pour la première fois dans ce brouillon, encore ajustables tant que la route n'est pas choisie.
const CONFIRME = (() => {
  const cles = Object.keys(CATS);
  // Résultat fictif des questions, dans la maquette.
  const reponses = (c) => Math.min(NIVEAU_MAX, niveauDe(c) + (!niveauDe(c) || ['accords', 'rythme', 'oreille'].includes(c) ? 1 : 0));
  const reglable = (c) => !mesures(c).length || (mesures(c).length === 1 && !!((ETAT.brouillon || {}).premier || {})[c]);
  const ouvrir = (c, mode, q) => {
    const b = ETAT.brouillon && !(ETAT.brouillon.fini && ['complet', 'seul', 'suite'].includes(mode)) ? ETAT.brouillon : { q: {}, n: {}, premier: {} };
    if (!mesures(c).length) b.premier = { ...b.premier, [c]: true };
    ETAT.brouillon = { ...b, mode, fini: false };
    if (q !== undefined) { b.q[c] = q; b.n[c] = q; } else { if (!b.q[c]) b.q[c] = niveauDe(c) || 1; b.n[c] = niveauDe(c) || b.q[c]; }
    return { ecran: 'confirme', p: c };
  };
  const award = (go) => { const w = TROPHEE.verifier(); if (w.length) return { ecran: 'award', p: `${w[0]}|${go.replace(':', '~')}` }; const [ecran, p] = go.split(':'); return { ecran, p }; };
  // Enregistre tout d'un coup : les niveaux choisis, une date.
  const enregistrer = (cs) => { cs.forEach((c) => { if (!ETAT.brouillon || !ETAT.brouillon.n[c] || ETAT.brouillon.fini) ouvrir(c, 'complet', reponses(c)); }); const b = ETAT.brouillon; mesurer(Object.fromEntries(cs.map((c) => [c, b.n[c]])), b.q); b.fini = true; };
  const regler = (sens) => { const b = ETAT.brouillon; return (c) => { if (!reglable(c)) return { ecran: 'confirme', p: c }; b.n[c] = Math.max(1, Math.min(NIVEAU_MAX, b.n[c] + (sens === 'plus' ? 1 : -1))); return { ecran: 'confirme', p: c }; }; };
  const garder = (c) => {
    const b = ETAT.brouillon, i = cles.indexOf(c);
    if (b.mode === 'complet') return { ecran: 'balance', p: String(i + 1) };
    if (b.mode === 'suite' && i < 5) return { ecran: 'confirme', p: cles[i + 1] };
    if (b.mode === 'suite') { enregistrer(cles); return award('point'); }
    if (b.mode === 'seul') { enregistrer([c]); return award(`cat:${c}`); }
    // On corrige une mesure qui vient d'être faite : même date, pas une ligne de plus dans l'historique.
    corriger(c, b.n[c], b.q[c]); b.fini = true;
    return award('point');
  };

  if (typeof ECRAN !== 'undefined') ECRAN('confirme', [{
    id: 'confirme', nom: 'C’est bien ton niveau ?', idee: 'Après chaque passage : le niveau et ce qu’il veut dire. On peut l’ajuster à la première évaluation seulement.',
    html: (D, c) => {
      if (!ETAT.brouillon || !ETAT.brouillon.n[c]) ouvrir(c, 'recap');
      const ico = (x, t) => UI.icone(x, t), b = ETAT.brouillon, n = b.n[c], q = b.q[c], i = cles.indexOf(c), libre = reglable(c), six = ['complet', 'suite'].includes(b.mode);
      const [plus, , sait] = SAVOIRS[c][n - 1], liste = (l) => `<ul>${l.map((s) => `<li>${ico('coche', 18)}<span>${s}</span></li>`).join('')}</ul>`;
      const avant = SAVOIRS[c].slice(0, n - 1).map(([titre, , l], k) => ({ k: k + 1, titre, l })).filter((x) => x.l.length).reverse();
      const retour = { complet: `question:${c}`, suite: i ? `confirme:${cles[i - 1]}` : 'profil', seul: `question:${c}-seul`, recap: 'point' }[b.mode];
      return `${UI.tete(CATS[c].nom, { sur: six ? `Talent ${i + 1} sur 6` : '', retour })}<div class="u-corps">
        <div class="haut">${MESURES.pastille(c, 32)}<div aria-live="polite"><b>Niveau ${n}</b>${MESURES.crans(c, n)}</div></div>
        <p class="src">${n === q ? 'D’après tes réponses.' : `Ton choix. D’après tes réponses : ${q}.`}</p>
        <h3>${plus}</h3>${sait.length ? `<p class="doux">À ce niveau, tu sais :</p>${liste(sait)}` : '<p class="doux">C’est le point de départ. On apprend tout ensemble, depuis le début.</p>'}
        ${avant.length ? `<details><summary><b>Et tout ce qui vient avant</b>${ico('suite', 18)}</summary>${avant.map((x) => `<h4>Niveau ${x.k}</h4>${liste(x.l)}`).join('')}</details>` : ''}</div>
        <div class="pied">${!libre ? `<button class="u-cta" data-fait="garder:${c}">Continuer</button>` : `<p>${n > 1 ? 'Tu sais faire presque tout ça ?' : 'C’est bien toi ?'}</p><div class="regle"><button data-fait="regler:moins-${c}" ${n === 1 ? 'disabled' : ''}>Moins que ça</button><button data-fait="regler:plus-${c}" ${n === NIVEAU_MAX ? 'disabled' : ''}>Mieux que ça</button></div><button class="u-cta" data-fait="garder:${c}">Je suis bien niveau ${n}</button>`}</div>`;
    },
    css: `.v-confirme{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-confirme .u-corps{padding:4px 18px 18px}
${MESURES.CRANS('confirme')}.v-confirme .haut{display:flex;align-items:center;gap:16px}
.v-confirme .haut .pic{width:64px;height:64px;border-radius:18px}
.v-confirme .haut>div{flex:1}
.v-confirme .haut b{display:block;margin-bottom:8px;font:800 28px/1.1 var(--titre)}
.v-confirme .src{margin-top:10px;font-size:14px;color:var(--doux)}
.v-confirme h3{margin:20px 0 4px;font:800 22px/1.2 var(--titre)}
.v-confirme .doux{color:var(--doux);font-size:15px;line-height:1.4}
.v-confirme ul{margin:4px 0 0;padding:0;list-style:none}
.v-confirme li{display:flex;gap:10px;padding:7px 0;font-size:16px;line-height:1.35}
.v-confirme li svg{flex:none;margin-top:2px;color:var(--accent2)}
.v-confirme details{margin-top:14px;border-top:1px solid var(--ligne)}
.v-confirme summary{display:flex;align-items:center;min-height:50px;list-style:none;cursor:pointer}
.v-confirme summary::-webkit-details-marker{display:none}
.v-confirme summary b{flex:1;font-size:15px}
.v-confirme summary svg{color:var(--doux);transition:transform .2s}
.v-confirme details[open] summary svg{transform:rotate(90deg)}
.v-confirme h4{margin:10px 0 0;font:800 15px var(--titre);color:var(--doux)}
.v-confirme .pied{flex:none;padding:10px 16px 18px;border-top:1px solid var(--ligne)}
.v-confirme .pied p{text-align:center;font-weight:700}
.v-confirme .regle{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}
.v-confirme .regle button{min-height:48px;border:2px solid var(--ligne);border-radius:999px;background:var(--carte);text-align:center;font-weight:800}
.v-confirme .regle button:disabled{opacity:.4}
@media (prefers-reduced-motion:reduce){.v-confirme summary svg{transition:none}}`,
  }]);
  return { reglable, ouvrir, reponses, enregistrer, regler, garder, award };
})();
