// Les premiers cours vraiment rédigés de la maquette : les barrés, là où beaucoup abandonnent, et tirer la corde.
// Doigts, cordes et causes à faire relire par un professeur.
const AIDES = (() => {
  // La majeur en barré, case 5 : l'index couché, trois autres doigts devant.
  const grille = () => {
    const X = (c) => 40 + (6 - c) * 24, Y = (k) => 28 + (k - 5) * 38, pt = (c, k, d) => `<circle cx="${X(c)}" cy="${Y(k) + 19}" r="11" fill="var(--accent)"/><text x="${X(c)}" y="${Y(k) + 24}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${d}</text>`;
    return `<svg data-main viewBox="0 0 200 158" width="200" height="158" role="img" aria-label="La majeur en barré, case 5 : index sur les six cordes, majeur corde 3 case 6, annulaire corde 5 case 7, petit doigt corde 4 case 7">${[5, 6, 7, 8].map((k) => `<path d="M40 ${Y(k)}H160" stroke="var(--encre)" stroke-width="2.5"/>`).join('')}${[1, 2, 3, 4, 5, 6].map((c) => `<path d="M${X(c)} 28V142" stroke="var(--encre)" stroke-width="${1 + c * 0.25}"/>`).join('')}<rect x="30" y="${Y(5) + 9}" width="140" height="20" rx="10" fill="var(--accent)"/><text x="100" y="${Y(5) + 24}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">1</text>${pt(3, 6, 2)}${pt(5, 7, 3)}${pt(4, 7, 4)}<text x="24" y="${Y(5) + 24}" text-anchor="end" font-size="13" font-weight="800" fill="var(--doux)">5</text></svg>`;
  };
  const mot = (t) => `<p class="mot">${t}</p>`, titre = (t) => `<h3>${t}</h3>`;
  const cas = (l) => l.map(([q, r]) => `<details><summary>${q}</summary><p>${r}</p></details>`).join('');
  const etapes = (l) => `<ol class="et">${l.map((x) => `<li>${x}</li>`).join('')}</ol>`;
  return {
    barre: () => mot('Presque personne ne réussit un barré le premier jour. Ça se compte en semaines, et c’est normal.')
      + `<div class="gr">${grille()}<p>La majeur, case 5</p></div>`
      + titre('Le but') + '<p>Un barré est réussi quand <b>toutes les notes sonnent</b>. Pas seulement l’accord en gros : chaque corde, une par une.</p>'
      + titre('Comment t’y prendre') + etapes(['Commence à la <b>case 5</b> : c’est plus souple qu’à la case 1.', 'Pose l’index <b>tout près de la barrette</b>, un peu sur le côté du doigt.', 'Ajoute les autres doigts. Ils tiennent les cordes 3, 4 et 5 : l’index ne s’occupe que des trois autres.', 'Joue les cordes une par une, et écoute.'])
      + titre('Aujourd’hui') + '<p><b>Quatre cordes claires sur six</b>, c’est gagné. Les deux autres viendront au prochain cours sur les barrés.</p>',
    barresonne: () => mot('Une corde muette n’est pas un échec. Elle te dit quoi corriger.') + titre('Qu’est-ce que tu entends ?')
      + cas([['Une corde fait « toc »', 'Elle tombe sûrement dans un pli de ton index. Monte ou descends le doigt de quelques millimètres, puis rejoue-la.'],
        ['Une note grésille', 'Ton doigt est trop loin de la barrette. Rapproche-le, sans passer dessus.'],
        ['Les cordes aiguës sont étouffées', 'Tourne un peu l’index vers le côté du pouce : le doigt y est plus dur, et plus droit.'],
        ['Une corde du milieu ne sonne pas', 'Un autre doigt la touche peut-être. Arrondis tes doigts et appuie avec le bout.'],
        ['Rien ne sonne', 'Garde seulement l’index et les deux cordes aiguës. Quand elles sont claires, ajoute les autres doigts un par un.']])
      + titre('La règle') + '<p>Une corde à la fois, une seule correction à la fois. À la fin, <b>les six doivent sonner</b>.</p>',
    barredur: () => mot('Si tu serres de toutes tes forces, c’est que quelque chose est mal placé. La position fait plus que la force.')
      + titre('Pour moins forcer') + etapes(['Le pouce derrière le manche, à peu près en face du majeur.', 'Le coude près du corps, le poignet presque droit.', 'Laisse le poids du bras tirer en arrière, au lieu de pincer.', 'Relâche entre deux accords, même une seconde.'])
      + titre('Fatigue ou douleur ?') + cas([['La main fatigue', 'C’est normal. Fais une minute, repose-toi une minute, et reviens demain. Peu et souvent marche mieux qu’une longue séance.'],
        ['Le bout des doigts est sensible', 'Normal aussi au début. Ça passe en jouant régulièrement.'],
        ['Ça fait mal au poignet, ou ça fourmille', '<b>Arrête tout de suite.</b> Ne joue pas par-dessus la douleur. Si elle revient, demande un avis médical.'],
        ['C’est dur même bien placé', 'Tes cordes sont peut-être trop hautes ou trop grosses. Un réglage chez un luthier peut tout changer.']]),
    bend: () => mot('Tirer une corde, c’est la pousser sur le côté pour que la note monte.')
      + titre('Comment t’y prendre') + etapes(['Pose l’annulaire, avec le majeur et l’index derrière pour l’aider.', 'Pousse avec les trois doigts, en tournant le poignet.', 'Écoute la note à atteindre, puis monte jusqu’à elle.'])
      + titre('Tu as une guitare folk ou classique ?') + '<p>C’est <b>nettement plus dur</b> que sur une électrique, surtout avec de grosses cordes. Essaie quand même, doucement : un demi-ton suffit pour ce cours. Ne force jamais pour atteindre un ton entier.</p>',
    css: `.v-lecon .mot{margin-bottom:14px;padding:14px 16px;border-radius:var(--rayon);background:var(--fond2);font-size:17px;font-weight:700;line-height:1.4}
.v-lecon .gr{text-align:center}.v-lecon .gr p{font-size:14px;color:var(--doux)}
.v-lecon p{line-height:1.5}
.v-lecon .et{margin:0;padding-left:22px}.v-lecon .et li{padding:5px 0;line-height:1.45}
.v-lecon details{border-top:1px solid var(--ligne)}
.v-lecon summary{display:flex;align-items:center;justify-content:space-between;min-height:50px;font-weight:800;cursor:pointer;list-style:none}
.v-lecon summary::-webkit-details-marker{display:none}
.v-lecon summary:after{content:"+";font:800 22px var(--titre);color:var(--accent)}
.v-lecon details[open] summary:after{content:"−"}
.v-lecon details p{padding:0 0 14px}
`,
  };
})();
