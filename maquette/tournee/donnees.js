// Contenu commun aux dix directions, tiré de la maquette actuelle.
var DONNEES = {
 "prenom": "Alex",
 "email": "alex@exemple.fr",
 "date": "Vendredi 25 décembre",
 "xp": 640,
 "parcours": "Les bases",
 "seances": [
  {
   "id": "oreille",
   "nom": "Oreille",
   "duree": "4 min",
   "detail": ""
  },
  {
   "id": "rythme",
   "nom": "Rythme",
   "duree": "4 min",
   "detail": ""
  },
  {
   "id": "manche",
   "nom": "Manche et théorie",
   "duree": "4 min",
   "detail": ""
  },
  {
   "id": "pratique",
   "nom": "Pratique",
   "duree": "8 min",
   "detail": "guitare en main"
  }
 ],
 "phraseJour": "Une seule séance suffit pour valider ta journée.",
 "evaluation": {
  "age": 38,
  "score": "9,2",
  "date": "17 nov.",
  "domaines": [
   [
    "Accords",
    10
   ],
   [
    "Gammes",
    8
   ],
   [
    "Manche",
    9
   ],
   [
    "Rythme",
    11
   ],
   [
    "Oreille",
    8
   ],
   [
    "Théorie",
    9
   ]
  ]
 },
 "niveauCourant": 9,
 "niveaux": [
  {
   "numero": 1,
   "nom": "Premiers sons",
   "palier": "Premiers pas",
   "etat": "fait"
  },
  {
   "numero": 2,
   "nom": "Premiers accords",
   "palier": "Premiers pas",
   "etat": "fait"
  },
  {
   "numero": 3,
   "nom": "Premiers enchaînements",
   "palier": "Premiers pas",
   "etat": "fait"
  },
  {
   "numero": 4,
   "nom": "Autour du feu",
   "palier": "Premiers pas",
   "etat": "fait"
  },
  {
   "numero": 5,
   "nom": "La main droite",
   "palier": "Premiers pas",
   "etat": "fait"
  },
  {
   "numero": 6,
   "nom": "Le répertoire ouvert",
   "palier": "Premiers pas",
   "etat": "fait"
  },
  {
   "numero": 7,
   "nom": "Le power chord",
   "palier": "S’accompagner",
   "etat": "fait"
  },
  {
   "numero": 8,
   "nom": "La pentatonique",
   "palier": "S’accompagner",
   "etat": "fait"
  },
  {
   "numero": 9,
   "nom": "Premiers arpèges",
   "palier": "S’accompagner",
   "etat": "courant"
  },
  {
   "numero": 10,
   "nom": "Le premier barré",
   "palier": "S’accompagner",
   "etat": "avenir"
  },
  {
   "numero": 11,
   "nom": "Les barrés mobiles",
   "palier": "S’accompagner",
   "etat": "avenir"
  },
  {
   "numero": 12,
   "nom": "Le blues",
   "palier": "S’accompagner",
   "etat": "avenir"
  },
  {
   "numero": 13,
   "nom": "La corde de La",
   "palier": "S’ouvrir le manche",
   "etat": "avenir"
  },
  {
   "numero": 14,
   "nom": "Les tonalités",
   "palier": "S’ouvrir le manche",
   "etat": "avenir"
  },
  {
   "numero": 15,
   "nom": "Le picking",
   "palier": "S’ouvrir le manche",
   "etat": "avenir"
  },
  {
   "numero": 16,
   "nom": "Les couleurs d’accords",
   "palier": "S’ouvrir le manche",
   "etat": "avenir"
  },
  {
   "numero": 17,
   "nom": "Tout le manche",
   "palier": "S’ouvrir le manche",
   "etat": "avenir"
  },
  {
   "numero": 18,
   "nom": "Le musicien complet",
   "palier": "S’ouvrir le manche",
   "etat": "avenir"
  }
 ],
 "niveau": {
  "numero": 9,
  "nom": "Premiers arpèges",
  "palier": "S’accompagner",
  "but": "Tu arpèges aux doigts, tu joues en 3 temps, tu trouves les octaves et tu reconnais quinte et tierce majeure.",
  "objectifs": [
   {
    "texte": "arpéger un accord aux doigts",
    "fait": true,
    "exercices": [
     "Arpéger La m et Mi m",
     "Arpéger Do et Sol en aller-retour"
    ],
    "domaine": "accords"
   },
   {
    "texte": "jouer une rythmique en 3 temps",
    "fait": true,
    "exercices": [
     "Battre une valse",
     "Accompagner en basse et accord"
    ],
    "domaine": "rythme"
   },
   {
    "texte": "trouver une octave partout dans le bas du manche",
    "fait": true,
    "exercices": [
     "Enchaîner les paires d’octaves",
     "Retrouver l’octave"
    ],
    "domaine": "manche"
   },
   {
    "texte": "reconnaître la quinte et la tierce majeure",
    "fait": false,
    "exercices": [
     "Distinguer tierce et quinte",
     "Jouer et chanter les intervalles"
    ],
    "domaine": "oreille"
   }
  ]
 },
 "cours": {
  "titre": "L’arpège aux doigts",
  "duree": 4,
  "idee": "Arpéger, c’est jouer les notes d’un accord une à une. Aux doigts, le son devient doux et détaillé."
 },
 "exercice": {
  "titre": "Arpéger La m et Mi m",
  "consigne": "Motif p i m a, deux fois par accord.",
  "tab": "5.0/p 3.2/i 2.1/m 1.0/a 5.0/p 3.2/i 2.1/m 1.0/a 6.0/p 3.0/i 2.0/m 1.0/a 6.0/p 3.0/i 2.0/m 1.0/a",
  "bpm": 78,
  "cible": 96,
  "criteres": [
   "Les quatre notes ont le même volume",
   "Les cordes sonnent ensemble sans être coupées",
   "La main droite reste stable"
  ],
  "etape": 2,
  "etapes": 3
 },
 "ressources": [
  "Accords",
  "Gammes",
  "Manche",
  "Rythme",
  "Oreille",
  "Théorie"
 ],
 "outils": [
  {
   "id": "accordeur",
   "nom": "Accordeur"
  },
  {
   "id": "metronome",
   "nom": "Métronome"
  },
  {
   "id": "improviser",
   "nom": "Improviser",
   "detail": "Une grille qui tourne, pour jouer dessus."
  },
  {
   "id": "accords",
   "nom": "Accords",
   "groupe": "Dictionnaires"
  },
  {
   "id": "gammes",
   "nom": "Gammes",
   "groupe": "Dictionnaires"
  }
 ],
 "trophees": [
  [
   "Première journée",
   true
  ],
  [
   "Premier niveau validé",
   true
  ],
  [
   "Première affiche",
   true
  ],
  [
   "Niveau 12",
   false
  ],
  [
   "Cinq affiches",
   false
  ],
  [
   "Trois étoiles",
   false
  ]
 ],
 "reglages": [
  [
   "Son de la guitare",
   "Folk"
  ],
  [
   "Mon Daily",
   "Ce qu’on te propose chaque jour"
  ],
  [
   "Thème",
   "Clair"
  ],
  [
   "Notes",
   "Do Ré Mi"
  ],
  [
   "Main qui gratte",
   "La droite"
  ],
  [
   "Tout débloquer",
   "Désactivé"
  ]
 ],
 "application": [
  "Revoir la visite guidée",
  "Installer l’application",
  "Partager avec un ami"
 ],
 "aPropos": [
  "Un mot du développeur",
  "Donner mon avis",
  "Crédits"
 ],
 "onglets": [
  [
   "jour",
   "Aujourd’hui"
  ],
  [
   "cours",
   "Cours"
  ],
  [
   "defis",
   "Défis"
  ],
  [
   "outils",
   "Outils"
  ]
 ],
 "defis": [
  {
   "nom": "Intervalles",
   "salles": 4,
   "etoiles": 1
  },
  {
   "nom": "Accords",
   "salles": 4,
   "etoiles": 0
  },
  {
   "nom": "Degrés",
   "salles": 4,
   "ouvre": 14
  },
  {
   "nom": "Rythme",
   "salles": 4,
   "etoiles": 0
  },
  {
   "nom": "Manche",
   "salles": 3,
   "etoiles": 0
  },
  {
   "nom": "Théorie",
   "salles": 3,
   "etoiles": 0
  }
 ]
};

// --- La tournée : concerts (niveaux « boss »), festivals (défis) et disques (trophées). ---
// Un concert suit certains niveaux (apres). etat : joue | prochain | avenir. Tous restent ouvrables.
// Chaque morceau : etoiles 0 à 3 (temps d'exécution et précision).
// decor : le paysage autour de l'étape (campagne, village, ville, grandeville, metropole). lieu : type de salle.
DONNEES.concerts = [
  { id: 'fete', nom: 'Fête de Saint-Aubin', lieu: 'Place du village', decor: 'campagne', apres: 2, etat: 'joue', morceaux: [ { nom: 'Trois accords sans s’arrêter', domaine: 'Accords', etoiles: 3 }, { nom: 'Rythmique à la noire', domaine: 'Rythme', etoiles: 3 }, { nom: 'Retrouver les six cordes', domaine: 'Manche', etoiles: 2 } ] },
  { id: 'grange', nom: 'La Grange aux Tilleuls', lieu: 'Bal dans une grange', decor: 'campagne', apres: 4, etat: 'joue', morceaux: [ { nom: 'Enchaîner cinq accords', domaine: 'Accords', etoiles: 2 }, { nom: 'La rythmique du feu de camp', domaine: 'Rythme', etoiles: 2 }, { nom: 'Reconnaître majeur et mineur', domaine: 'Oreille', etoiles: 1 } ] },
  { id: 'cafe', nom: 'Café de la Gare', lieu: 'Café-concert', decor: 'village', apres: 6, etat: 'joue', morceaux: [ { nom: 'Power chords au tempo', domaine: 'Accords', etoiles: 3 }, { nom: 'Descendre la pentatonique', domaine: 'Gammes', etoiles: 2 }, { nom: 'Trouver la fondamentale', domaine: 'Manche', etoiles: 2 } ] },
  { id: 'chat', nom: 'Le Chat Perché', lieu: 'Bar à concerts', decor: 'village', apres: 8, etat: 'joue', morceaux: [ { nom: 'Valse en arpèges', domaine: 'Rythme', etoiles: 2 }, { nom: 'Octaves du bas du manche', domaine: 'Manche', etoiles: 2 }, { nom: 'Majeur, mineur, septième', domaine: 'Oreille', etoiles: 1 } ] },
  { id: 'club', nom: 'La Cave Bleue', lieu: 'Club', decor: 'ville', apres: 10, etat: 'prochain', morceaux: [ { nom: 'Arpéger une grille entière', domaine: 'Accords', etoiles: 0 }, { nom: 'Valse sans décrocher', domaine: 'Rythme', etoiles: 0 }, { nom: 'Octaves contre la montre', domaine: 'Manche', etoiles: 0 }, { nom: 'Quinte ou tierce ?', domaine: 'Oreille', etoiles: 0 } ] },
  { id: 'salle', nom: 'La Fabrique à Sons', lieu: 'Salle de musiques actuelles', decor: 'ville', apres: 12, etat: 'avenir', morceaux: [ { nom: 'Le blues en douze mesures', domaine: 'Rythme', etoiles: 0 }, { nom: 'Barrés en série', domaine: 'Accords', etoiles: 0 }, { nom: 'Pentatonique au tempo', domaine: 'Gammes', etoiles: 0 }, { nom: 'La grille à l’oreille', domaine: 'Oreille', etoiles: 0 } ] },
  { id: 'theatre', nom: 'Théâtre des Lanternes', lieu: 'Théâtre', decor: 'grandeville', apres: 14, etat: 'avenir', morceaux: [ { nom: 'Picking continu', domaine: 'Rythme', etoiles: 0 }, { nom: 'Transposer à vue', domaine: 'Théorie', etoiles: 0 }, { nom: 'Notes sur la corde de La', domaine: 'Manche', etoiles: 0 }, { nom: 'Quatre accords à l’oreille', domaine: 'Oreille', etoiles: 0 } ] },
  { id: 'docks', nom: 'La Halle des Docks', lieu: 'Grande salle', decor: 'grandeville', apres: 16, etat: 'avenir', morceaux: [ { nom: 'Improviser sur une grille', domaine: 'Gammes', etoiles: 0 }, { nom: 'Accords enrichis', domaine: 'Accords', etoiles: 0 }, { nom: 'Syncopes sans filet', domaine: 'Rythme', etoiles: 0 }, { nom: 'Degrés à l’oreille', domaine: 'Oreille', etoiles: 0 } ] },
  { id: 'zenith', nom: 'Le Zénith', lieu: 'Zénith', decor: 'metropole', apres: 18, etat: 'avenir', morceaux: [ { nom: 'Morceau complet sans filet', domaine: 'Pratique', etoiles: 0 }, { nom: 'Solo pentatonique', domaine: 'Gammes', etoiles: 0 }, { nom: 'Le manche les yeux fermés', domaine: 'Manche', etoiles: 0 }, { nom: 'Relevé d’oreille', domaine: 'Oreille', etoiles: 0 } ] },
];
// Point de départ de la tournée : un petit garage, à la campagne.
DONNEES.depart = { nom: 'Le garage', phrase: 'C’est ici que tout commence' };
// Le but lointain, à l'horizon de la route (pas encore jouable ; ne pas dire combien d'étapes restent).
DONNEES.horizon = { nom: 'Stade', phrase: 'Tout au bout de la route' };
// Les défis deviennent des festivals, débloqués le long de la tournée. salles : sous-défis, etoiles 0 à 3.
DONNEES.festivals = [
  { id: 'intervalles', defi: 'Intervalles', ouvert: true, debloque: 'Après la fête de Saint-Aubin', salles: [['Unisson et octave', 3], ['Quinte et quarte', 1], ['Les tierces', 0], ['Tout mélangé', 0]] },
  { id: 'accords', defi: 'Accords', ouvert: true, debloque: 'Après la fête de Saint-Aubin', salles: [['Majeur ou mineur', 2], ['Accords de septième', 0], ['Sus et add', 0], ['Tout mélangé', 0]] },
  { id: 'rythme', defi: 'Rythme', ouvert: true, debloque: 'Après la Grange aux Tilleuls', salles: [['Noires et croches', 2], ['Contretemps', 0], ['Ternaire', 0], ['Syncopes', 0]] },
  { id: 'manche', defi: 'Manche', ouvert: true, debloque: 'Après la Grange aux Tilleuls', salles: [['Cordes de Mi et La', 1], ['Octaves', 0], ['Tout le manche', 0]] },
  { id: 'theorie', defi: 'Théorie', ouvert: false, debloque: 'Après La Cave Bleue', salles: [['Les notes', 0], ['Les gammes', 0], ['Les accords', 0]] },
  { id: 'degres', defi: 'Degrés', ouvert: false, debloque: 'Après La Fabrique à Sons', salles: [['I, IV, V', 0], ['Les mineurs', 0], ['Grilles entières', 0], ['Tout mélangé', 0]] },
];
// Récompenses, des plus récentes aux dernières à décrocher. id : le dessin du disque (ui.js).
DONNEES.disques = [
  { id: 'feu', nom: 'Feu de camp', date: '2 déc.', obtenu: true, concert: 'grange' },
  { id: 'festival', nom: 'Premier rappel', date: '24 nov.', obtenu: true },
  { id: 'sansfaute', nom: 'Sans fausse note', date: '10 nov.', obtenu: true, concert: 'fete' },
  { id: 'accord', nom: 'Premier accord', date: '3 oct.', obtenu: true },
  { id: 'nuit', nom: 'Nuit bleue', date: '', obtenu: false, concert: 'club' },
  { id: 'tournee', nom: 'Grande tournée', date: '', obtenu: false },
  { id: 'sommet', nom: 'Le sommet', date: '', obtenu: false, concert: 'zenith' },
];
