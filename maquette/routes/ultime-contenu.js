// Le parcours caché de fin (proposition, pas encore validée). Identifiant sans rapport avec le nom ou le décor, pour pouvoir changer
// les deux. Il est à part de contenu.js tant qu'il n'est pas validé. Explications : docs/produit/parcours-final.md.
Object.assign(BRIQUES, {
  xhongroise: ['La mineure hongroise', 'M La placer', 'G Une phrase, lentement'], xdouble: ['La double harmonique', 'T Trouver ses deux grands écarts', 'O Laquelle entends-tu ?'],
  xhira: ['Hirajoshi', 'M La placer', 'G Improviser sur une basse tenue'], xinsen: ['In-sen', 'G Une phrase de quatre notes', 'O Laquelle des deux ?'],
  xmodes: ['Lydien augmenté et locrien ♮2', 'T D’où viennent-ils ?', 'G Une phrase sur chacun'], xmajharm: ['La majeure harmonique', 'O La note qui change tout', 'G L’improviser'],
  xtreize: ['13♭9 et 13♯11', 'A Les poser', 'O Laquelle entends-tu ?'], xgammes: ['Une gamme pour chacune', 'T Diminuée ou lydien ♭7 ?', 'G Une phrase, puis l’accord'],
  xsur: ['Un accord simple sur une dominante', 'T Ré sur Do7 : quelles couleurs ?', 'A Les jouer en deux morceaux'], xtension: ['Choisir la tension', 'A Ré, La ou La♭ sur Do7', 'O De la plus douce à la plus dure'],
  xchaine: ['De dominante en dominante', 'T Remonter la chaîne', 'A Bouger le moins possible'], xdetour: ['La dominante détournée', 'O L’entendre arriver', 'A Une couleur différente à chaque fois'],
  xcycle: ['Trois tonalités à égale distance', 'T Do, Mi, La♭ : dessiner le cycle', 'A L’enchaîner lentement'], xdedans: ['Improviser dedans', 'M Une note commune, puis deux', 'G Une phrase par tonalité'],
  xtrois: ['Deux pulsations à la fois', 'R Le pied en deux, la main en trois', 'R Quatre contre trois'], xpulse: ['Changer de pulsation', 'O Où est le nouveau temps ?', 'R Un motif, deux pulsations'],
  xlire: ['Lire une grille en trente secondes', 'T Repérer les dominantes', 'G Choisir ses gammes'], xlancer: ['Se lancer', 'A Accompagner une grille tirée au sort', 'G Improviser dessus'],
});
// vrai : il faut avoir vraiment joué le concert, l'évaluation ne suffit pas.
TOURNEES.push({ id: 'ultime', nom: 'L’Enfer', sujet: 'Gammes rares et dominantes extrêmes', cachee: true, secrete: true, depart: 'La trappe',
  ouvre: TOURNEES.map((t) => ({ t: t.id, c: t.concerts.at(-1).id, vrai: true })),
  phrase: 'Sous la neige du Sommet, il y a une trappe. Personne n’en parle. Les marches descendent, il fait de plus en plus chaud, et tout en bas quelque chose a la gueule ouverte.',
  bout: ['Improviser avec des gammes que presque personne ne joue', 'Choisir la tension de n’importe quelle dominante', 'Te lancer sur une grille jamais vue'],
  avant: 'Avoir joué le dernier concert de toutes les tournées. Rien à apprendre par cœur, et pas de course à la vitesse.',
  niveaux: [NV('Gammes d’ailleurs', 'xhongroise xdouble'), NV('Cinq notes rares', 'xhira xinsen'), NV('Modes oubliés', 'xmodes xmajharm'), NV('Treizièmes altérées', 'xtreize xgammes'), NV('Accords superposés', 'xsur xtension'), NV('Dominantes en chaîne', 'xchaine xdetour'), NV('Cycle de tierces', 'xcycle xdedans'), NV('Trois contre deux', 'xtrois xpulse'), NV('Grille inconnue', 'xlire xlancer')],
  concerts: [{ id: 'forge', nom: 'La Forge', apres: 4, cats: ['gammes', 'accords'], morceaux: ['Une improvisation, gamme tirée au sort', 'Une deuxième, encore une autre gamme'] }, { id: 'gueule', nom: 'La Gueule', apres: 9, cats: ['gammes', 'accords', 'theorie'], morceaux: ['Une gamme rare', 'Une chaîne de dominantes', 'Une grille inconnue'] }] });
AUDITIONS.ultime = { cats: ['gammes', 'accords', 'theorie'],
  fin: { titre: 'Le bon étage', qui: 'Le portier d’en bas', mot: 'D’habitude, les gens arrivent ici par accident. Toi, tu as pris l’escalier exprès, avec une guitare. Je suis obligé de demander : tout va bien ?', apres: 'Très bien, même. Descends l’échelle, et ne marche pas sur la langue, c’est la scène.' } };
