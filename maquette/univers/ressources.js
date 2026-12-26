// Répète : en haut, Exercices ou Cours. Les anciennes « Ressources » vivent ici, avec les mêmes six talents, plus Les essentiels.
(() => {
  const ico = (n, t) => UI.icone(n, t), LETTRE = { accords: 'A', gammes: 'G', manche: 'M', rythme: 'R', oreille: 'O', theorie: 'T' };
  const catDe = (l) => Object.keys(LETTRE).find((c) => LETTRE[c] === l);
  // Un cours est rangé une seule fois : dans le talent de son premier exercice, sauf ces exceptions.
  const RANGER = { A: 'barresonne pincer arpchange melpouce picking quatre powerdep formemi formela cinqf triton chordmel dropd composer enrichir emprunt moduler secondaires pima', G: 'penta pentas pentamaj blues mineure mineures majeures minharm minmel dorien mixo phrygien phrydom lydom dimgamme tons cibles arrivee arpeges arp7 superpose pentasup harmo respire bend bends phrase bascule bascule2 repeter construit releve3 copier dialogue histoire styleblues stylejazz', R: 'valse sixhuit shuffle syncope impaires structure suivre', O: 'quinte tierces quartes sixtes', T: 'tonalite cadences lirenotes' };
  const ranger = (b) => Object.keys(RANGER).find((l) => RANGER[l].split(' ').includes(b)) || BRIQUES[b][1][0];
  // Cinq cours ont déjà leur texte dans les fiches ; les cours des bases ont le leur dans « Les essentiels ».
  const TEXTE = { majeure: 'G-0', mineure: 'G-1', blues: 'G-3', pentamaj: 'G-2', minharm: 'G-4' };
  const lu = (t, n, i) => exosDe(t.id, n).filter((e) => e.i === i).every((e) => su(e.cle));
  // Tous les cours des tournées visibles, même fermées : on peut toujours lire en avance.
  const lecons = (l) => TOURNEES.filter((t) => t.id !== 'garage' && visible(t)).map((t) => ({ t, l: t.niveaux.flatMap((n, k) => n.briques.map((b, i) => ({ b, n: k + 1, ok: lu(t, k + 1, i) }))).filter((x) => !['tab', 'diag'].includes(x.b) && ranger(x.b) === l) })).filter((g) => g.l.length);
  const fiches = (l) => (FICHES_PLUS[l] || []).map((c, k) => ({ c, id: `${l}-${k}` })).filter((x) => !Object.values(TEXTE).includes(x.id));
  const nombre = (l) => lecons(l).reduce((s, g) => s + g.l.length, 0) + fiches(l).length;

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
      if (cours) h = h.replace(/<div class="themes">[\s\S]*?<\/div>/, `<div class="themes"><button class="large" data-go="theme:E"><i style="background:var(--encre)">${ico('outils', 24)}</i><b>Les essentiels</b><small>${nombre('E')} cours, pour bien démarrer</small></button>${Object.keys(CATS).map((c) => `<button data-go="theme:${LETTRE[c]}"><i style="background:${CATS[c].teinte}">${ico(CATS[c].icone, 24)}</i><b>${CATS[c].nom}</b><small>${nombre(LETTRE[c])} cours</small></button>`).join('')}</div>`);
      return h;
    },
    css: rep.css + CHOIX('repete') + '.v-repete .choisir{margin-top:12px}\n.v-repete .themes .large{grid-column:1/-1}' }]);
  ECRAN('atelier', [{ ...at, html: (D, e = 'accords') => at.html(D, e).replace('<div class="u-corps">', `<div class="u-corps">${LETTRE[e] ? choix('exos', `atelier:${e}`, `theme:${LETTRE[e]}`) : ''}`), css: at.css + CHOIX('atelier') + '.v-atelier .choisir{margin-bottom:14px}' }]);

  /* ---------- Les cours d'un talent ---------- */
  ECRAN('theme', [{
    id: 'theme', nom: 'Les cours d’un talent', idee: 'Tous les cours des tournées, rangés par talent. Une coche : déjà acquis. On peut lire en avance ; lire ne valide rien.',
    html: (D, l = 'E') => {
      const c = catDe(l), f = fiches(l), g = lecons(l);
      const ligne = (go, titre, mot, ok) => `<button class="lire" data-go="${go}"><span><b>${titre}</b><small>${mot}</small></span>${ok ? `<i role="img" aria-label="Acquis">${ico('coche', 18)}</i>` : ico('suite', 18)}</button>`;
      return `${UI.tete(c ? CATS[c].nom : 'Les essentiels', { sur: 'Répète', retour: 'repete:cours' })}<div class="u-corps">${c ? choix('cours', `atelier:${c}`, `theme:${l}`) : ''}
        ${g.map((x) => `<h3>${x.t.nom}</h3>${x.l.map((y) => ligne(TEXTE[y.b] ? `fiche:${TEXTE[y.b]}` : `lecon:${y.b}`, BRIQUES[y.b][0], `Niveau ${y.n}`, y.ok)).join('')}`).join('')}
        ${f.length ? `${c ? '<h3>Hors tournée</h3>' : ''}${f.map((x) => ligne(`fiche:${x.id}`, x.c.titre, `${x.c.duree} min`)).join('')}` : ''}</div>${UI.nav('repete')}`;
    },
    css: `.v-theme{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-theme .u-corps{padding:8px 16px 18px}
${CHOIX('theme')}.v-theme h3{margin:20px 0 8px;font-size:17px;font-weight:800}
.v-theme .lire{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;margin-bottom:8px;padding:9px 14px;text-align:left;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-theme .lire span{flex:1;min-width:0}
.v-theme .lire b{display:block;font:800 16px/1.25 var(--titre)}
.v-theme .lire small{font-size:13px;color:var(--doux)}
.v-theme .lire>svg{flex:none;color:var(--doux)}
.v-theme .lire i{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--accent2);color:#fff}`,
  }]);

  /* ---------- Relire un cours ---------- */
  ECRAN('lecon', [{
    id: 'lecon', nom: 'Relire un cours', idee: 'Le cours seul, sans ses exercices. Le texte viendra avec le contenu.',
    html: (D, p) => {
      const [b, niv] = p.split('|');
      const t = TOURNEES.find((x) => x.id !== 'garage' && x.niveaux.some((n) => n.briques.includes(b))), n = t.niveaux.findIndex((x) => x.briques.includes(b)) + 1, l = ranger(b);
      return `${UI.tete(BRIQUES[b][0], { sur: `${t.nom} · niveau ${n}`, retour: niv ? `niv:${niv}` : `theme:${l}` })}<div class="u-corps">${AIDES[b] ? AIDES[b]() : `<p class="vide">${ico('cours', 32)}<span>Maquette : le texte de ce cours n’est pas encore écrit.</span></p>`}
        <h3>Ce qu’il fait travailler</h3><ul>${BRIQUES[b].slice(1).map((e) => `<li>${e.slice(2)}</li>`).join('')}</ul></div>
        <div class="pied"><button class="u-cta" data-go="${niv ? `niv:${niv}` : `atelier:${catDe(l)}`}">${niv ? 'Aux exercices' : `${ico('repete', 18)}M’entraîner`}</button></div>`;
    },
    css: AIDES.css + `.v-lecon{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-lecon .u-corps{padding:8px 16px 16px}
.v-lecon .u-tete h2{font-size:22px}
.v-lecon .vide{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:220px;padding:20px;text-align:center;color:var(--doux);border:2px dashed var(--ligne);border-radius:var(--rayon)}
.v-lecon h3{margin:22px 0 6px;font-size:18px;font-weight:800}
.v-lecon ul{margin:0;padding-left:20px}
.v-lecon li{padding:5px 0}
.v-lecon .pied{flex:none;padding:10px 16px 18px}`,
  }]);
  window.RESSOURCES = { ranger, nombre, LETTRE };
})();
