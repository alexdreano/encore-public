/* Les fiches hors parcours (un cours sans exercice vit dans les Ressources). Inspirées des cours du premier prototype. À relire par un professeur. */
const F = (titre, duree, idee, parties, retenir, piege) => ({ titre, duree, idee, parties: parties.map(([t, texte, visuel]) => ({ titre: t, texte, visuel })), retenir, piege });
const FICHES_PLUS = {
  E: [
    F('Choisir sa guitare', 4, 'Folk, classique ou électrique : la bonne guitare est celle qui te donne envie de la prendre.', [
      ['La folk', 'Cordes en acier, son brillant. Idéale pour accompagner des chansons.'],
      ['La classique', 'Cordes en nylon, plus douces sous les doigts, manche plus large. Pour le classique, le flamenco et le jeu aux doigts.'],
      ['L’électrique', 'Cordes fines, faciles à presser. Il lui faut un ampli ou un casque. Pour le rock, le blues, le métal.'],
    ], 'Choisis selon la musique que tu aimes.', 'Une guitare aux cordes trop hautes : elle fait mal et décourage. Fais-la régler.'),
    F('Les parties de la guitare', 2, 'Quelques mots suffisent pour suivre tous les cours.', [
      ['En haut', 'La <b>tête</b> porte les <b>mécaniques</b>, qui tendent les cordes. Le <b>sillet</b> marque le début du manche.'],
      ['Le manche', 'La <b>touche</b> est découpée en cases par les <b>frettes</b>, ces barrettes de métal.'],
      ['La caisse', 'La <b>rosace</b> laisse sortir le son. Le <b>chevalet</b> retient les cordes.'],
    ], 'La case 1 est la plus proche de la tête.', 'Confondre la frette (le métal) et la case (l’espace).'),
    F('S’installer', 3, 'Une bonne position fatigue moins et fait mieux sonner.', [
      ['Assis', 'Au bord de la chaise, dos droit, la caisse sur la cuisse droite (si tu es droitier). Le manche monte un peu.'],
      ['Debout', 'Règle la sangle pour que la guitare reste à la même hauteur qu’assis. Lâche les mains : la tête ne doit pas plonger.'],
      ['La main gauche', 'Pouce derrière le manche, doigts arrondis, juste derrière la frette.'],
      ['La main droite', 'L’avant-bras posé sur le bord de la caisse, le poignet souple.'],
    ], 'Dos droit, épaules basses, poignets souples.', 'Coucher la guitare pour voir le manche : le poignet se tord.'),
    F('Tenir son médiator', 3, 'Il se tient entre le pouce et le côté de l’index, sans crispation.', [
      ['La prise', 'La pointe vers les cordes, quelques millimètres seulement dépassent.'],
      ['L’épaisseur', 'Fin : souple, pratique pour gratter. Moyen : le bon point de départ. Épais : précis pour les notes seules.'],
      ['Le geste', 'Il part du poignet. Incline à peine le médiator pour qu’il glisse sur la corde.'],
    ], 'Serre juste assez pour qu’il ne tombe pas.', 'Bouger tout le bras depuis le coude.'),
    F('Accorder sa guitare', 4, 'On s’accorde avant chaque séance : même un accord bien posé sonne faux sinon.', [
      ['Les six notes', 'De la grosse corde à la fine : Mi, La, Ré, Sol, Si, Mi.'],
      ['Avec l’accordeur', 'Joue une corde, puis tourne doucement la mécanique. Monte vers la note par en dessous. L’accordeur est dans Outils.'],
      ['À l’oreille', 'La 5e case d’une corde donne la note de la suivante. Exception : sur la corde de Sol, c’est la 4e case.'],
    ], 'Petits mouvements, et on écoute.', 'Tourner la mauvaise mécanique : la corde peut casser. Suis-la du doigt avant.'),
    F('Lire un diagramme et une tablature', 4, 'Deux dessins suffisent pour lire presque tout.', [
      ['Le diagramme', 'Le manche vu de face, corde grave à gauche. Un point : un doigt. ○ corde à vide, × corde à ne pas jouer.', { accords: ['Mi m', 'La m'] }],
      ['La tablature', 'Six lignes pour six cordes, la plus aiguë en haut. Le chiffre est la case. On lit de gauche à droite.', { tab: '6.0 5.2 4.2 3.0 2.0 1.0' }],
    ], 'Diagramme : un accord. Tablature : des notes dans l’ordre.', 'Lire la tablature à l’envers : la ligne du haut est la corde fine.'),
    F('Changer une corde', 8, 'Une corde terne ou cassée se remplace en quelques minutes.', [
      ['Choisir', 'Folk : bronze, tirant léger pour débuter. Classique : nylon. Électrique : acier nickelé.'],
      ['Retirer', 'Une corde à la fois. Détends-la complètement avant de la couper ou de la dérouler.'],
      ['Au chevalet', 'Sur une folk, enfonce la boule puis la cheville, et tire la corde pour caler la boule.'],
      ['À la mécanique', 'Laisse environ deux cases de mou, passe la corde dans le trou et enroule vers le bas. Puis accorde et étire un peu.'],
    ], 'Détendre avant de couper.', 'Mettre des cordes en acier sur une guitare classique : elle peut s’abîmer.'),
    F('Entretenir sa guitare', 3, 'Peu de gestes, et elle dure des années.', [
      ['Après avoir joué', 'Essuie les cordes avec un chiffon sec : elles durent plus longtemps.'],
      ['La ranger', 'Dans sa housse, loin d’un radiateur, du soleil et d’une voiture en été.'],
      ['Demander un luthier', 'Cordes trop hautes, frise partout, manche courbé : fais-la régler.'],
    ], 'Ni trop chaud, ni trop sec.', 'Tourner la tige du manche sans savoir.'),
  ],
  G: [
    F('La gamme majeure', 5, 'La gamme de référence, au son clair : toutes les autres se comparent à elle.', [
      ['La recette', 'Ton, ton, demi-ton, ton, ton, ton, demi-ton. Une case : un demi-ton. Deux cases : un ton.'],
      ['Do majeur', 'Do, Ré, Mi, Fa, Sol, La, Si, puis Do.', { tab: '5.3 4.0 4.2 4.3 3.0 3.2 2.0 2.1' }],
    ], 'Les demi-tons sont entre la 3e et la 4e note, puis la 7e et la 8e.', 'Apprendre la forme sans écouter la note de départ.'),
    F('La gamme mineure', 5, 'La couleur plus sombre.', [
      ['La recette', 'Ton, demi-ton, ton, ton, demi-ton, ton, ton.'],
      ['La mineur', 'La, Si, Do, Ré, Mi, Fa, Sol, puis La. Les mêmes notes que Do majeur, en partant de La.', { tab: '5.0 5.2 5.3 4.0 4.2 4.3 3.0 3.2' }],
    ], 'La mineur est la relative de Do majeur.', 'Finir ses phrases sur Do : on entend alors du majeur.'),
    F('La pentatonique majeure', 4, 'Cinq notes, lumineuses, qui sonnent presque toujours bien.', [
      ['Cinq notes', 'La gamme majeure sans la 4e ni la 7e note.'],
      ['En Do', 'Do, Ré, Mi, Sol, La.', { tab: '5.3 4.0 4.2 3.0 3.2 2.1' }],
    ], 'Majeure sans les deux demi-tons.', 'La confondre avec la mineure : écoute la note de repos.'),
    F('La gamme blues', 4, 'La pentatonique mineure, plus une note qui grince.', [
      ['La note bleue', 'Entre la 4e et la 5e note. On la traverse, on ne s’y arrête pas.'],
      ['En La', 'La, Do, Ré, Mi♭, Mi, Sol.', { tab: '5.0 5.3 4.0 4.1 4.2 3.0 3.2' }],
    ], 'La note bleue est un passage.', 'En mettre partout : elle perd son effet.'),
    F('La mineure harmonique', 4, 'La mineure avec une 7e note montée : un parfum d’ailleurs.', [
      ['La différence', 'Le Sol devient Sol♯, tout près du La.'],
      ['En La', 'La, Si, Do, Ré, Mi, Fa, Sol♯, La.', { tab: '5.0 5.2 5.3 4.0 4.2 4.3 3.1 3.2' }],
    ], 'Une seule note change.', 'Aller trop vite sur le grand écart entre Fa et Sol♯.'),
    F('Ajouter la septième', 6, 'Une quatrième note sur un accord de trois : la couleur s’enrichit.', [
      ['Trois sortes', 'Do maj7 : rêveur. Sol 7 : tendu, il appelle la suite. La m7 : doux.', { formes: [{ nom: 'Do maj7', cases: [null, 3, 2, 0, 0, 0] }, { nom: 'Sol 7', cases: [3, 2, 0, 0, 0, 1] }, { nom: 'La m7', cases: [null, 0, 2, 0, 1, 0] }] }],
      ['Do maj7, note à note', 'Do, Mi, Sol, Si.', { tab: '5.3 4.2 3.0 2.0' }],
      ['Sol 7, note à note', 'Sol, Si, Ré, Fa.', { tab: '6.3 5.2 4.0 4.3' }],
      ['La m7, note à note', 'La, Do, Mi, Sol.', { tab: '5.0 5.3 4.2 3.0' }],
    ], 'Septième : la note sept de la gamme, comptée depuis la fondamentale.', 'Jouer maj7 à la place de 7 : un demi-ton change tout.'),
  ],
};
