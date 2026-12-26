// Niveau 9 : tout le contenu, séparé des écrans. Musique, textes, critères. Non relu par un professeur.
// Accords : cases et doigts de la corde 6 à la corde 1. null = corde à ne pas jouer.
const ACCORDS = {
  La: { cases: [null, 0, 2, 2, 2, 0], doigts: [0, 0, 2, 1, 3, 0] },
  'Ré': { cases: [null, null, 0, 2, 3, 2], doigts: [0, 0, 0, 1, 3, 2] },
  Mi: { cases: [0, 2, 2, 1, 0, 0], doigts: [0, 2, 3, 1, 0, 0] },
  'La m': { cases: [null, 0, 2, 2, 1, 0], doigts: [0, 0, 2, 3, 1, 0] },
  'Ré m': { cases: [null, null, 0, 2, 3, 1], doigts: [0, 0, 0, 2, 3, 1] },
  'Mi m': { cases: [0, 2, 2, 0, 0, 0], doigts: [0, 2, 3, 0, 0, 0] },
};
const g = (t) => t.replace(/\|/g, ' ').trim().split(/\s+/);
const GRILLES = {
  lecture: g('La La Ré Mi | La Ré Mi La'),
  douce: g('La La Ré Ré | Mi Mi La La'),
  moitie: g('La La Ré Ré | La Mi La La'), // la seconde moitié de When the Saints
  saints: g('La La La La | La La Mi Mi | La La Ré Ré | La Mi La La'),
};
// When the Saints Go Marching In, traditionnel, en La. [mesure, temps, durée en temps, note MIDI]. Mesure 0 : la levée.
const L = 69, S = 71, D = 73, R = 74, M = 76; // la, si, do dièse, ré, mi
const LEVEE = [[2, 1, L], [3, 1, D], [4, 1, R]];
const SAINTS = [
  ...LEVEE.map(([t, d, n]) => [0, t, d, n]), [1, 1, 4, M],
  ...LEVEE.map(([t, d, n]) => [2, t, d, n]), [3, 1, 4, M],
  ...LEVEE.map(([t, d, n]) => [4, t, d, n]), [5, 1, 2, M], [5, 3, 2, D], [6, 1, 2, L], [6, 3, 2, D], [7, 1, 4, S],
  [8, 3, 1, D], [8, 4, 1, S], [9, 1, 3, L], [9, 4, 1, L], [10, 1, 2, D], [10, 3, 1, M], [10, 4, 1, M], [11, 1, 1, M], [11, 2, 3, R],
  [12, 3, 1, D], [12, 4, 1, R], [13, 1, 2, M], [13, 3, 2, D], [14, 1, 2, L], [14, 3, 2, S], [15, 1, 4, L],
];

const NIVEAU = {
  numero: 9, nom: 'Trois accords, un morceau', etape: 'Premiers accords', duree: 30,
  promesse: 'Dans une demi-heure, tu accompagnes un vrai morceau, du début à la fin.',
  avant: ['Ta guitare, accordée', 'Un médiator', 'Un endroit où tu peux jouer un peu fort'],
  objectifs: [
    { id: 'grille-la-re-mi', nom: 'Suivre une grille avec La, Ré et Mi', etapes: ['c1', 'e1', 'e2'] },
    { id: 'continuer-apres-erreur', nom: 'Continuer après une erreur', etapes: ['c2', 'e3', 'e4'] },
    { id: 'majeur-mineur', nom: 'Reconnaître un accord majeur ou mineur', etapes: ['c3', 'e5', 'e6'] },
  ],
  etapes: {
    c1: {
      type: 'cours', titre: 'La, Ré et Mi ensemble', duree: 3,
      cartes: [
        { titre: 'Trois accords, et ça tourne', texte: 'Tu connais déjà La, Ré et Mi. Mis bout à bout, ils suffisent pour accompagner énormément de chansons. Écoute : c’est ce que tu joueras dans quelques minutes.', visuel: 'ecoute' },
        { titre: 'La grille, c’est le plan', texte: 'Une case = une <b>mesure</b>, donc quatre temps. On lit de gauche à droite, ligne après ligne, comme un texte. L’accord ne change pas ? Tu restes dessus. Au bout, on repart du début.', visuel: 'grille' },
        { titre: 'L’index ne quitte pas sa corde', texte: 'Regarde le doigt <b>1</b>. De La à Ré, il ne bouge pas. De Ré à Mi, il glisse d’une case. Il reste toujours sur la corde 3 : les autres doigts se placent autour de lui.', visuel: 'pivot', note: 'Pour La, on met donc l’index au milieu, entre le majeur (2) et l’annulaire (3).' },
        { titre: 'Partir et revenir', texte: '<b>La</b>, c’est la maison. <b>Ré</b>, on s’en éloigne. <b>Mi</b>, on a envie de rentrer. Écoute la musique s’arrêter sur Mi : il manque quelque chose. Puis fais-la rentrer.', visuel: 'tension' },
      ],
      retenir: 'Une case, quatre temps. Et l’index reste sur la corde 3.',
      piege: 'Regarder l’accord que tu joues. Il est déjà posé : regarde plutôt la case suivante.',
    },
    e1: {
      type: 'quiz', genre: 'Quiz', titre: 'Suivre une grille', duree: 2, seuil: 5, cours: 'c1',
      questions: [
        { q: 'Combien de temps dure chaque case ?', bon: 'Quatre temps', faux: ['Un temps', 'Huit temps'], exp: 'Une case, c’est une mesure : tu comptes 1, 2, 3, 4, puis tu passes à la suivante.' },
        { q: 'Tu joues la troisième case. Quel accord prépares-tu ?', bon: 'Mi', faux: ['Ré', 'La'], marque: 3, exp: 'La troisième case est un Ré. Juste après vient Mi : c’est lui que tu prépares.' },
        { arret: [2, 4] }, { arret: [5, 7] }, { arret: [2, 8] },
        { q: 'Tu arrives au bout de la dernière case et le morceau continue. Que fais-tu ?', bon: 'Je repars de la première case', faux: ['Je rejoue la dernière case', 'Je m’arrête'], exp: 'La grille tourne en boucle. On appelle ça « faire un tour ».' },
      ],
    },
    e2: {
      type: 'jouer', genre: 'À la guitare', titre: 'Un coup par mesure', duree: 4, cours: 'c1',
      consigne: 'Gratte une seule fois au début de chaque case, puis laisse sonner. Tu as trois temps pour préparer la suite.',
      conseil: 'Avant de lancer : enchaîne La, Ré, Mi, La cinq fois sans gratter, l’index collé à la corde 3.',
      grille: 'douce', tours: 2, style: 'un', bpm: 60, but: 60, guide: true,
      aide: { 0: 'Ne laisse pas sonner jusqu’au bout : relâche l’accord dès le 3. Tu as alors deux temps entiers pour poser le suivant.' },
      criteres: ['Tes accords tombent sur le 1', 'Tu comptes jusqu’à 4 sans t’arrêter', 'Tu tiens deux tours de suite'],
    },
    c2: {
      type: 'cours', titre: 'Continuer après une erreur', duree: 2,
      cartes: [
        { titre: 'Qu’est-ce qui s’entend le plus ?', texte: 'Deux fois le même passage, avec la même faute. La première fois, on s’arrête pour corriger. La seconde, on continue. Écoute les deux.', visuel: 'versions', note: 'La faute dure une seconde. L’arrêt, lui, casse la chanson.' },
        { titre: 'Ton bras est le batteur', texte: 'La main gauche peut se perdre : ça arrive à tout le monde. Tant que le bras droit garde le rythme, la musique avance, même sur des cordes étouffées.', visuel: 'bras' },
        { titre: 'Le plan de secours', texte: 'Dès que tu te perds, trois gestes, dans l’ordre.', liste: ['<b>Relâche</b> un peu les doigts : les cordes s’étouffent.', '<b>Continue</b> de gratter et de compter.', '<b>Vise</b> le prochain 1, avec l’accord de la case suivante.'], visuel: 'secours' },
        { titre: 'Pars un peu en avance', texte: 'Sur le quatrième temps, ta main gauche a le droit de partir. Un dernier coup un peu vide ne gêne personne. Un accord en retard sur le 1, si.', visuel: 'avance' },
      ],
      retenir: 'On ne répare pas une mesure ratée. On réussit la suivante.',
      piege: 'Revenir en arrière pour rejouer l’accord manqué : tout le monde a déjà tourné la page.',
    },
    e3: {
      type: 'jouer', genre: 'À la guitare', titre: 'Un coup par temps', duree: 4, cours: 'c2',
      consigne: 'Quatre coups vers le bas par case. Sur le quatrième, ta main gauche peut déjà partir vers l’accord suivant.',
      conseil: 'Attention à la deuxième ligne : La une seule case, Mi une seule case, puis retour à La. C’est le passage le plus rapide du niveau.',
      grille: 'moitie', tours: 2, style: 'quatre', bpm: 66, but: 80, guide: true,
      criteres: ['Ton bras ne s’arrête jamais', 'Le nouvel accord est là sur le 1, au moins trois fois sur quatre', 'Tu tiens deux tours de suite'],
    },
    e4: {
      type: 'oups', genre: 'À la guitare', titre: 'Se tromper exprès', duree: 3, cours: 'c2', seuil: 3,
      consigne: 'Joue un coup par temps. Quand « Oups ! » s’affiche, relâche les doigts et continue de gratter. Au prochain 1, tu es de retour avec le bon accord.',
      conseil: 'Compte à voix haute : c’est ta voix qui te ramène au 1.',
      grille: 'saints', tours: 1, style: 'quatre', bpm: 66, but: 66, guide: false,
      criteres: ['Au moins trois retours sur quatre, pile sur le 1', 'Ton bras n’a jamais arrêté'],
    },
    c3: {
      type: 'cours', titre: 'Majeur ou mineur', duree: 3,
      cartes: [
        { titre: 'Une seule note change', texte: 'De La à La m, une seule note bouge, sur la corde 2, et d’une seule case. C’est minuscule sur le manche. À l’oreille, c’est un autre monde.', visuel: 'bascule' },
        { titre: 'Deux couleurs', texte: 'Le <b>majeur</b> sonne plutôt clair, ouvert. Le <b>mineur</b> (le petit m) sonne plutôt sombre, doux. On dit souvent gai et triste, mais ce n’est pas une règle.', visuel: 'couleurs' },
        { titre: 'La note à écouter', texte: 'Un accord, c’est trois notes différentes. Joue-les l’une après l’autre : celle <b>du milieu</b> donne la couleur. Plus haute, c’est majeur. Un tout petit peu plus basse, c’est mineur.', visuel: 'tierce', note: 'Chante-la doucement avec l’app. Dans les exercices, le bouton « Un indice » te la rejoue.' },
      ],
      retenir: 'Majeur ou mineur, c’est la note du milieu qui décide.',
      piege: 'Se fier au grave ou à l’aigu. Un accord plus grave n’est pas plus mineur.',
    },
    e5: { type: 'couleur', genre: 'À l’oreille', titre: 'Majeur ou mineur ?', duree: 2, tours: 10, seuil: 8, cours: 'c3', consigne: 'Écoute l’accord. Quelle est sa couleur ?' },
    e6: { type: 'intrus', genre: 'À l’oreille', titre: 'Trouver l’intrus', duree: 2, tours: 5, seuil: 4, cours: 'c3', consigne: 'Trois accords ont la même couleur, un seul est différent. Lequel ?' },
    concert: {
      type: 'concert', genre: 'Concert', titre: 'When the Saints Go Marching In', duree: 5, grille: 'saints', tours: 2, bpm: 84,
      intro: 'Tu as joué cette mélodie au niveau 3. Ce soir, elle est jouée par une trompette, et c’est toi qui l’accompagnes.',
      declic: 'Tu connais déjà cette grille : tu viens de la jouer en entier dans « Se tromper exprès ».',
      styles: [['un', 'Un coup par mesure'], ['quatre', 'Un coup par temps'], ['bashaut', 'Bas et haut']],
      criteres: ['Je suis allé jusqu’au bout', 'Mes accords tombaient presque toujours sur le 1', 'Quand je me suis perdu, je suis revenu au 1 suivant'],
      suggestions: [['Three Little Birds', 'Bob Marley'], ['Wild Thing', 'The Troggs'], ['La poupée qui fait non', 'Michel Polnareff'], ['Et moi, et moi, et moi', 'Jacques Dutronc']],
      suite: { etape: 'Jouer pour de vrai', niveau: 'Do et Sol' },
    },
  },
  // « Pas encore » : on demande ce qui coince et on donne une seule chose à faire.
  aide: [
    ['Je change trop tard', 'Joue seulement les trois premiers coups de chaque case. Le quatrième temps ne sert qu’à changer. Remets le dernier coup quand c’est facile.', -10],
    ['Mon accord sonne mal', 'Pose l’accord et joue ses cordes une par une. Celle qui frise : rapproche le doigt de la frette. Celle qui est muette : redresse le doigt qui la touche.', 0],
    ['Je me perds dans la grille', 'Lance la musique sans jouer et montre chaque case du doigt en comptant. Un tour complet, puis reprends la guitare.', 0],
    ['J’ai mal à la main', 'Pose la guitare et secoue la main deux minutes. Le bout des doigts sensible, c’est normal. Une douleur dans la main ou le poignet, non : arrête pour aujourd’hui.', 0],
  ],
};
const ORDRE = [...NIVEAU.objectifs.flatMap((o) => o.etapes), 'concert'];
