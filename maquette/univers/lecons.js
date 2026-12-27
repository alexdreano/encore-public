// Les premiers cours et exercices vraiment écrits : « Ta guitare », « Premier accord », « Do et Sol ». Le reste dit « pas encore écrit ».
// Une carte = une idée, deux ou trois phrases courtes. À faire relire par un professeur.
// Quiz : [question, bonne réponse, [autres], explication, dessin]. Geste : consigne, dessin, « réussi quand », et une aide par problème.
const LECONS = (() => {
  // Un accord vu de face. cases et doigts : de la corde la plus grosse à la plus fine ; null = corde à ne pas jouer.
  const accord = (nom, cases, doigts, l = 150) => `<svg data-main data-touche="${JSON.stringify(cases)}" ${nom ? `data-cases="${JSON.stringify(cases)}"` : ''} viewBox="0 0 150 188" width="${l}" role="img" aria-label="Diagramme de ${nom}">${nom ? `<text x="75" y="17" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">${nom}</text>` : ''}${[0, 1, 2, 3].map((k) => `<path d="M20 ${50 + k * 36}H130" stroke="currentColor" stroke-width="${k ? 1.5 : 5}" opacity="${k ? 0.45 : 1}"/>`).join('')}${cases.map((c, i) => { const x = 20 + i * 22; return `<path data-corde="${i}" d="M${x} 50V166" stroke="currentColor" stroke-width="${2.8 - i * 0.32}" opacity=".6"/>${c ? `<circle cx="${x}" cy="${32 + c * 36}" r="12" fill="var(--accent)"/><text x="${x}" y="${37 + c * 36}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--sur-accent)">${doigts[i]}</text>` : `<text x="${x}" y="40" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">${c === 0 ? '○' : '×'}</text>`}`; }).join('')}<text class="son" y="184" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor"></text></svg>`;
  const MIM = ['Mi m', [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0]], SOL1 = ['Sol', [null, null, 0, 0, 0, 3], [0, 0, 0, 0, 0, 3]], DO = ['Do', [null, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0]];
  const un = (a) => accord(...a), deux = (a, b) => accord(...a, 130) + accord(...b, 130);
  // La guitare en quatre formes simples ; on = la partie montrée.
  const guitare = (on, noms = !on) => { const f = (k) => (on === k ? 'var(--accent)' : 'var(--fond2)'), t = (x, y, s) => (noms ? `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor">${s}</text>` : ''), tr = 'stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"'; return `<svg viewBox="0 0 320 150" width="100%" role="img" aria-label="Une guitare couchée${on ? ', une partie en couleur' : ''}"><path d="M28 78C28 46 58 40 78 50S112 52 130 58V98C112 104 98 96 78 106S28 110 28 78z" fill="${f('caisse')}" ${tr}/><circle cx="96" cy="78" r="12" fill="var(--carte)" ${tr}/><path d="M112 70H262V86H112z" fill="${f('manche')}" ${tr}/>${[150, 172, 192, 210, 226, 240].map((x) => `<path d="M${x} 70v16" stroke="${on === 'frettes' ? 'var(--accent)' : 'currentColor'}" stroke-width="${on === 'frettes' ? 5 : 1.8}"/>`).join('')}<path d="M262 66l40-4v32l-40-4z" fill="${f('tete')}" ${tr}/>${[270, 281, 292].map((x) => `<path d="M${x} 63v-9M${x} 93v9" ${tr}/>`).join('')}${t(70, 136, 'La caisse')}${t(180, 118, 'Le manche')}${t(196, 54, 'Les frettes')}${t(282, 124, 'La tête')}</svg>`; };
  return {
    guitares: {
      cartes: [
        ['Folk, classique ou électrique ?', 'La <b>folk</b> a des cordes en métal. La <b>classique</b> a des cordes en nylon, plus douces aux doigts. L’<b>électrique</b> se branche sur un ampli.'],
        ['La tienne convient', 'Tu peux tout apprendre avec les trois. Si un geste est plus dur sur l’une d’elles, on te le dira.'],
        ['Quatre mots à retenir', 'La <b>caisse</b> fait sonner les cordes. Le <b>manche</b> est coupé en cases par les <b>frettes</b>, les petites barres en métal. La <b>tête</b> sert à accorder.', guitare()],
      ],
      exos: [
        { quiz: [['Laquelle a des cordes en nylon ?', 'La classique', ['La folk', 'L’électrique'], 'Le nylon est plus doux sous les doigts.'], ['Laquelle a besoin d’un ampli ?', 'L’électrique', ['La folk', 'La classique'], 'Sans ampli, on l’entend à peine.'], ['Laquelle a des cordes en métal et sonne fort sans ampli ?', 'La folk', ['La classique', 'L’électrique'], 'Sa grande caisse fait tout le travail.']] },
        { quiz: [['Quelle partie est en couleur ?', 'Le manche', ['La tête', 'La caisse'], 'C’est là que tes doigts appuient.', guitare('manche', false)], ['Et ici ?', 'La tête', ['La caisse', 'Les frettes'], 'On y tourne les mécaniques pour accorder.', guitare('tete', false)], ['Et ces petites barres ?', 'Les frettes', ['Les cordes', 'Les cases'], 'Entre deux frettes, il y a une case.', guitare('frettes', false)]] },
      ],
    },
    tenir: {
      cartes: [
        ['Assieds-toi au bord', 'Prends une chaise sans accoudoirs. Garde les deux pieds au sol et le dos droit.'],
        ['Ton bras tient la guitare', 'Pose-la sur ta cuisse, contre ton ventre. L’avant-bras qui gratte repose sur la caisse : c’est lui qui la tient.'],
        ['L’autre main est libre', 'La main sur le manche ne porte rien. Garde le pouce derrière, les épaules basses, sans serrer.'],
      ],
      exos: [
        { consigne: 'Installe-toi, puis enlève la main du manche pendant dix secondes.', quand: 'La guitare ne bouge pas.', aide: [['Le manche tombe', 'Appuie un peu plus l’avant-bras sur la caisse.'], ['La guitare glisse', 'Rapproche-la de ton ventre, bien droite.']] },
        { quiz: [['Qu’est-ce qui tient la guitare ?', 'L’avant-bras posé sur la caisse', ['La main sur le manche', 'Les genoux serrés'], 'La main sur le manche doit rester libre.'], ['Tes épaules remontent. Que fais-tu ?', 'Je souffle et je les baisse', ['Je serre plus fort', 'Je penche la guitare vers moi'], 'Des épaules hautes fatiguent tout le bras.'], ['Pour voir tes doigts, tu couches la guitare vers toi.', 'Mauvaise idée', ['Bonne idée'], 'Ton poignet se plie. Penche plutôt un peu la tête.']] },
      ],
    },
    diag: {
      cartes: [
        ['Le manche, vu de face', 'Les traits verticaux sont les six cordes, la plus grosse <b>à gauche</b>. Les traits horizontaux sont les frettes.', accord('', [0, 0, 0, 0, 0, 0], [])],
        ['Un point, un doigt', 'Le point montre où appuyer. Le numéro dit avec quel doigt : <b>1</b> index, <b>2</b> majeur, <b>3</b> annulaire, <b>4</b> petit doigt.', un(MIM)],
        ['○ ou × ?', '<b>○</b> : joue la corde sans appuyer. <b>×</b> : ne la joue pas.', un(DO)],
      ],
      exos: [
        { quiz: [['Quel doigt porte le numéro 2 ?', 'Le majeur', ['L’index', 'L’annulaire'], '1 index, 2 majeur, 3 annulaire, 4 petit doigt.', un(MIM)], ['Dans quelle case sont les deux doigts ?', 'La case 2', ['La case 1', 'La case 3'], 'La case 1 est tout en haut, sous le trait épais.', un(MIM)], ['Que fais-tu de la corde marquée × ?', 'Je ne la joue pas', ['Je la joue sans appuyer', 'J’appuie dessus'], 'Le × veut dire « pas celle-là ».', un(DO)]] },
        { quiz: [['Quel accord se joue avec deux doigts, case 2 ?', 'Mi m', ['Do', 'Aucun des deux'], 'Mi m : majeur et annulaire, côte à côte.', deux(MIM, DO)], ['Dans quel accord y a-t-il une corde à ne pas jouer ?', 'Do', ['Mi m', 'Les deux'], 'En Do, la plus grosse corde est marquée ×.', deux(MIM, DO)]] },
      ],
    },
    mim: {
      cartes: [
        ['Commence sans les doigts', 'Gratte les trois cordes les plus fines, sans rien appuyer. C’est déjà un petit Mi m.'],
        ['Ajoute deux doigts', 'Pose le majeur puis l’annulaire en case 2, côte à côte. Maintenant, gratte les six cordes.', un(MIM)],
        ['Écoute chaque corde', 'Joue-les une par une. Si l’une grésille, rapproche ton doigt de la frette. Si l’une est muette, arrondis tes doigts.'],
      ],
      exos: [
        { consigne: 'Pose Mi m et joue les six cordes, une par une.', v: un(MIM), quand: 'Tu entends les six notes.', aide: [['Une corde grésille', 'Rapproche ton doigt de la frette, sans passer dessus.'], ['Une corde est muette', 'Un doigt la touche. Arrondis-le et appuie avec le bout.'], ['J’ai mal au bout des doigts', 'C’est normal au début. Fais une pause de deux minutes.']] },
        { consigne: 'Pose Mi m, gratte, puis enlève toute la main. Recommence cinq fois.', v: un(MIM), quand: 'L’accord sonne bien trois fois de suite.', aide: [['Je cherche mes doigts', 'Pose toujours le majeur en premier, puis l’annulaire.'], ['Je vais trop vite', 'Prends cinq secondes entre deux essais.']] },
      ],
    },
    sol1: {
      cartes: [
        ['Un seul doigt suffit', 'Pose l’annulaire sur la corde la plus fine, en case 3. Tu tiens un Sol.', un(SOL1)],
        ['Quatre cordes, pas six', 'Gratte seulement les quatre cordes les plus fines. Les deux grosses, marquées ×, ne se jouent pas.', un(SOL1)],
        ['Si ça grésille', 'Rapproche ton doigt de la frette, sans passer dessus. Appuie avec le bout du doigt.'],
      ],
      exos: [
        { consigne: 'Pose Sol et joue les quatre cordes fines, une par une.', v: un(SOL1), quand: 'Tu entends quatre notes claires.', aide: [['La dernière corde grésille', 'Rapproche l’annulaire de la frette.'], ['Une corde du milieu est muette', 'Ton doigt est trop couché. Arrondis-le.'], ['Je touche les grosses cordes', 'Pars de la quatrième corde, avec un geste plus court.']] },
        { quiz: [['Combien de cordes joues-tu en Sol à un doigt ?', 'Quatre', ['Six', 'Trois'], 'Les quatre plus fines.', un(SOL1)], ['Quel doigt appuie ?', 'L’annulaire', ['L’index', 'Le petit doigt'], 'Le numéro 3. Il servira aussi pour Do.', un(SOL1)], ['Sur quelle corde appuies-tu ?', 'La plus fine', ['La plus grosse', 'Celle du milieu'], 'Tout à droite du diagramme.', un(SOL1)]] },
      ],
    },
    soldo: {
      cartes: [
        ['L’annulaire fait le trajet', 'En Sol, il est en case 3 sur la corde la plus fine. En Do, il est encore <b>en case 3</b>, mais sur la corde 5.', deux(SOL1, DO)],
        ['Pose-le en premier', 'L’annulaire d’abord, puis le majeur, puis l’index. Fais le trajet lentement, sans gratter.', un(DO)],
        ['Pars un peu avant', 'Lève la main juste avant le temps. Un petit silence s’entend moins qu’un accord en retard.'],
      ],
      exos: [
        { consigne: 'Gratte Sol une fois, laisse sonner, puis passe à Do. Fais dix changements, sans te presser.', v: deux(SOL1, DO), quand: 'Do sonne bien du premier coup, au moins sept fois sur dix.', aide: [['Je cherche mes doigts', 'Répète le trajet de l’annulaire seul, dix fois.'], ['Do sonne mal', 'Pose Do tranquillement et joue ses cordes une par une.']] },
        { consigne: 'Compte à voix haute. Quatre coups sur Sol, quatre coups sur Do, et tu recommences.', v: deux(SOL1, DO), rythme: { bpm: 60, tours: 4 }, quand: 'Tu tiens quatre tours sans arrêter ton bras.', aide: [['Je m’arrête pour changer', 'Ne gratte pas le quatrième coup : il sert à changer.'], ['Je perds le compte', 'Ralentis. Compte à voix haute, même quand tu changes.']] },
      ],
    },
  };
})();
if (typeof module !== 'undefined') module.exports = { LECONS };
