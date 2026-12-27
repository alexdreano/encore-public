// Banc d'essai des directions : mêmes écrans, même contenu, seule la conception change.
const ECRANS_COMMUNS = [['jour', 'Aujourd’hui'], ['cours', 'Cours'], ['niveau', 'Un niveau'], ['exercice', 'Un exercice'], ['defis', 'Défis'], ['outils', 'Outils'], ['profil', 'Profil']];
const DIRECTIONS = [];
function DIRECTION(d) { DIRECTIONS.push(d); }

const AIDE = {
  // Tablature en SVG (couleur du texte courant). « corde.case/indication » ; corde 1 = Mi aigu.
  tab(texte, { largeur = 320, interligne = 14, actif = -1, accent = 'currentColor' } = {}) {
    const cols = texte.split(' ').map((c) => { const [n, sous = ''] = c.split('/'); return { notes: n.split('+').map((x) => x.split('.')), sous }; });
    const pas = (largeur - 16) / cols.length, h = interligne * 5 + 34, y = (c) => 10 + (c - 1) * interligne;
    let s = `<svg viewBox="0 0 ${largeur} ${h}" width="100%" role="img" aria-label="Tablature" style="display:block">`;
    for (let c = 1; c <= 6; c++) s += `<line x1="4" x2="${largeur - 4}" y1="${y(c)}" y2="${y(c)}" stroke="currentColor" stroke-width="1" opacity=".22"/>`;
    cols.forEach((col, k) => {
      const x = 8 + k * pas + pas / 2;
      col.notes.forEach(([c, f]) => { s += `<text x="${x}" y="${y(+c) + 4}" font-size="13" font-weight="700" text-anchor="middle" fill="${k === actif ? accent : 'currentColor'}">${f}</text>`; });
      if (col.sous) s += `<text x="${x}" y="${h - 6}" font-size="11" text-anchor="middle" fill="${accent}">${col.sous}</text>`;
    });
    return s + '</svg>';
  },
  icone(nom, taille = 22) {
    const I = {
      // Le menu : une case cochée pour Daily, le camion de tournée pour Tournées. « jour » et « cours » servent ailleurs.
      daily: '<path d="M20 12v8H4V4h11M8 11l4 4 9-10"/>', camion: '<path d="M4.8 17H2V6h12v11H9.2M14 9.5h4l4 4V17h-2.3M14 17h1.3"/><circle cx="7" cy="17.5" r="2.2"/><circle cx="17.5" cy="17.5" r="2.2"/>',
      jour: '<path d="M4 11l8-7 8 7v9H4z"/>', cours: '<path d="M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3zM12 7v13"/>', defis: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM12 14v5M8 20h8M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>', outils: '<path d="M12 3l6 17H6zM12 14l5-8"/>',
      profil: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5.5 15-5.5 16 0"/>', oreille: '<path d="M6 9a6 6 0 1 1 12 0c0 3-3 4-3.5 6.5C14 19 12.5 21 10 21a3.5 3.5 0 0 1-3.5-3M9 9a3 3 0 0 1 6 0c0 2-2.5 2-2.5 4"/>',
      rythme: '<path d="M8 21l3-18h2l3 18zM9 15h6M12 15l6-9"/>', manche: '<path d="M7 3v18M17 3v18M7 8h10M7 13h10M7 18h10"/>', pratique: '<path d="M12 3c5 0 8 1.5 8 4 0 4-5 14-8 14S4 11 4 7c0-2.5 3-4 8-4z"/>',
      accordeur: '<path d="M9 3v7a3 3 0 0 0 6 0V3M12 13v8"/>', metronome: '<path d="M8 21l3-18h2l3 18zM9 15h6M12 15l6-9"/>', improviser: '<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
      accords: '<path d="M6 4h12v16H6zM6 9h12M6 14h12M10 4v16M14 4v16"/>', gammes: '<path d="M4 20h4v-4h4v-4h4V8h4V4"/>', theorie: '<path d="M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3zM12 7v13"/>',
      calendrier: '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',
      reglages: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.5"/><circle cx="8" cy="17" r="2.5"/>',
      repete: '<path d="M4 12a8 8 0 0 1 13.5-5.8L20 8M20 3v5h-5M20 12a8 8 0 0 1-13.5 5.8L4 16M4 21v-5h5"/>',
      retour: '<path d="M15 5l-7 7 7 7"/>', suite: '<path d="M9 5l7 7-7 7"/>', fermer: '<path d="M6 6l12 12M18 6L6 18"/>', lecture: '<path d="M7 4l13 8-13 8z"/>', coche: '<path d="M4 13l5 5L20 6"/>', cadenas: '<path d="M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3"/>', plus: '<path d="M12 5v14M5 12h14"/>', moins: '<path d="M5 12h14"/>', chercher: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    };
    return `<svg width="${taille}" height="${taille}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[nom] || I.plus}</svg>`;
  },
};
