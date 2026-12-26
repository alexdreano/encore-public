// L'avancement fictif : seulement des faits (exercices acquis, concerts joués). Tout le reste se calcule.
const tourneeDe = (id) => TOURNEES.find((t) => t.id === id) || TOURNEES[0];
const exosDe = (t, n) => tourneeDe(t).niveaux[n - 1].briques.flatMap((b, i) => BRIQUES[b].slice(1).map((e, j) => ({ cle: `${t}-${n}-${i}-${j}`, cat: LETTRES[e[0]], nom: e.slice(2), brique: b, i })));
// Un même exercice peut servir dans deux tournées (lire un diagramme, une tablature) : acquis une fois, il l'est partout.
const JUMEAUX = {};
TOURNEES.forEach((t) => t.niveaux.forEach((_, i) => exosDe(t.id, i + 1).forEach((e) => { const k = e.brique + e.cle.slice(-1); (JUMEAUX[k] = JUMEAUX[k] || []).push(e.cle); })));
const acquerir = (cle) => ETAT.faits.add(cle) && Object.values(JUMEAUX).find((l) => l.includes(cle)).forEach((c) => ETAT.faits.add(c));
const PROFILS = {
  debut: { nom: 'Débute', finis: {}, concerts: [], bonus: {} },
  concert: { nom: 'Devant un concert', finis: { garage: 4, feu: 11 }, concerts: ['fete', 'camping'], bonus: { accords: 200, rythme: 150, oreille: 60, manche: 60, theorie: 40 } },
  route: { nom: 'En route', finis: { garage: 4, feu: 12, cap: 1 }, concerts: ['fete', 'camping', 'refuge'], bonus: { accords: 240, rythme: 170, oreille: 90, manche: 80, theorie: 60, gammes: 20 } },
  loin: { nom: 'Loin', finis: { garage: 4, feu: 33, cap: 18, ondes: 3 }, concerts: ['fete', 'camping', 'refuge', 'moulin', 'scierie', 'kiosque', 'clairiere', 'guinguette', 'ponton', 'crique', 'phare', 'station'], bonus: { accords: 700, rythme: 600, oreille: 400, manche: 380, theorie: 250, gammes: 420 } },
  tresloin: { nom: 'Très loin', finis: { garage: 4, feu: 33, cap: 18, ondes: 13, gratte: 2 }, concerts: ['fete', 'camping', 'refuge', 'moulin', 'scierie', 'kiosque', 'clairiere', 'guinguette', 'ponton', 'crique', 'phare', 'station', 'observatoire', 'telescope'], bonus: { accords: 1800, rythme: 1000, oreille: 900, manche: 700, theorie: 600, gammes: 1100 } },
};
const SIX = TOURNEES.filter((t) => !t.secrete);
PROFILS.tout = { nom: 'A tout terminé', finis: Object.fromEntries(SIX.map((t) => [t.id, t.niveaux.length])), concerts: SIX.flatMap((t) => t.concerts.map((c) => c.id)), bonus: Object.fromEntries(Object.keys(CATS).map((c) => [c, 2400])) };
// Le parcours caché s'est ouvert, la personne y descend.
PROFILS.enfer = { nom: 'En Enfer', finis: { ...PROFILS.tout.finis, ultime: 6 }, concerts: [...PROFILS.tout.concerts, 'forge'], bonus: PROFILS.tout.bonus };
// Les évaluations passées : on ne garde qu'une date et des notes, pour survivre aux changements de contenu. [date, repère fictif, niveaux] ; « x-debut » : la tournée x a commencé juste après, « x-fin » : son audition. DEPUIS : XP gagnées après la dernière mesure.
const NOTES = (...n) => Object.fromEntries(Object.keys(CATS).map((c, i) => [c, n[i]]).filter(([, v]) => v));
const ARRIVEE = ['3 oct.', 'Évaluation d’arrivée', NOTES(1, 1, 1, 1, 1, 1), 'garage-debut'], GARAGE = ['10 oct.', 'garage-fin', NOTES(2, 0, 2)], FEU = ['12 oct.', 'feu-debut', NOTES(2, 0, 0, 1, 1)];
const LOIN = [ARRIVEE, GARAGE, FEU, ['20 fév.', 'cap-debut', NOTES(0, 1, 3, 0, 3)], ['4 mai', 'feu-fin', NOTES(5, 0, 0, 5, 4)], ['2 sept.', 'cap-fin', NOTES(0, 5, 5, 0, 5)], ['5 sept.', 'ondes-debut', NOTES(0, 0, 5, 0, 5, 3)]];
const BILANS = {
  debut: [], concert: [ARRIVEE, GARAGE, FEU],
  route: [ARRIVEE, GARAGE, FEU, ['17 nov.', 'cap-debut', NOTES(0, 1, 3, 0, 2)]],
  loin: LOIN,
  tresloin: [...LOIN, ['2 mars', 'ondes-fin', NOTES(0, 0, 7, 0, 7, 6)], ['4 mars', 'gratte-debut', NOTES(5, 0, 0, 0, 7, 6)]],
};
BILANS.tout = [...BILANS.tresloin, ['8 juin', 'gratte-fin', NOTES(9, 0, 0, 0, 9, 8)], ['14 déc.', 'piste-fin', NOTES(10, 10, 10, 10, 10, 10), 'piste-debut']];
BILANS.enfer = BILANS.tout;
const DEPUIS = [120, 20, 40, 90, 50, 30];
const ETAT = { profil: 'route', faits: new Set(), bonus: {}, jour: 0, faites: new Set(), awards: new Set(), jours: 0, gain: null, bilans: [], auditions: {}, depart: {}, xpBilan: {}, base: {}, sans: [], lus: new Set(), passes: new Set(), vuRoute: {} };
const charger = (p) => {
  const x = PROFILS[p];
  Object.assign(ETAT, { profil: p, faits: new Set(), bonus: { ...x.bonus }, faites: new Set(), gain: null, base: {}, sans: [], lus: new Set(), passes: new Set(), vuRoute: {}, exo: null, parti: false, note: '', brouillon: null });
  for (const [t, n] of Object.entries(x.finis)) for (let i = 1; i <= n; i++) exosDe(t, i).forEach((e) => { acquerir(e.cle); ETAT.lus.add(e.brique); });
  x.concerts.forEach((c) => ETAT.faits.add('c-' + c)); Object.keys(x.finis).forEach((i) => ETAT.faits.add('i-' + i));
  const cs = Object.keys(CATS); ETAT.bilans = []; ETAT.auditions = {}; ETAT.depart = {}; ETAT.awards = new Set(); ETAT.jours = { debut: 0, concert: 34, route: 48, loin: 210, tresloin: 371, tout: 1240, enfer: 1320 }[p]; ETAT.festivals = p === 'tout' || p === 'enfer';
  BILANS[p].forEach(([date, quoi, n, aussi]) => { ETAT.bilans.push({ date, n }); [quoi, aussi].forEach((q) => { const [t, x] = (q || '').split('-'); if (x === 'debut') ETAT.depart[t] = Object.fromEntries(Object.keys(CATS).map((c) => [c, niveauDe(c)])); if (x === 'fin') ETAT.auditions[q] = { n }; }); });
  ETAT.xpBilan = Object.fromEntries(cs.map((c, i) => [c, Math.max(0, xpDe(c) - DEPUIS[i])]));
};
// Acquis : réussi dans l'application. Su : acquis, ou déjà connu d'après l'évaluation (depart.js). Seul l'acquis donne XP et disques.
const acquisIci = (t, n) => exosDe(t, n).every((e) => ETAT.faits.has(e.cle));
const su = (cle) => ETAT.faits.has(cle) || connu(cle), concertPasse = (id) => ETAT.faits.has('c-' + id) || concertConnu(id);
const niveauFini = (t, n) => exosDe(t, n).every((e) => su(e.cle));
// Un exercice passé pour l'instant n'arrête pas la route : seul le concert demande que tout soit réussi.
const franchi = (t, n) => exosDe(t, n).every((e) => su(e.cle) || ETAT.passes.has(e.cle));
const manquants = (id, n) => Array.from({ length: n }, (_, i) => i + 1).filter((k) => !niveauFini(id, k));
// Les XP des exercices arrivent d'un coup, quand leur niveau est terminé.
const rendu = (t, n) => acquisIci(t, n) || (niveauFini(t, n) && !niveauConnu(t, n));
const avancement = (id) => {
  const t = tourneeDe(id), total = t.niveaux.length;
  let n = 0;
  while (n < total && franchi(id, n + 1)) n++;
  const attend = t.concerts.find((c) => c.apres <= n && !concertPasse(c.id)); // un concert à jouer bloque la suite
  return { n, total, attend, fini: n === total && !attend, courant: attend || n === total ? 0 : n + 1, commence: ETAT.faits.has('i-' + id) || acquisIci(id, 1) };
};
// Une tournée s'ouvre par la route, ou parce que tout est déjà connu jusqu'à son premier concert.
const ouverte = (t) => (t.ouvre || []).every((o) => (o.vrai ? ETAT.faits.has('c-' + o.c) : o.c ? concertPasse(o.c) : avancement(o.t).fini)) || concertConnu(t.concerts[0].id);
const visible = (t) => !t.cachee || ouverte(t);
// Ce qu'il reste à faire pour ouvrir une tournée.
const cle = (t) => { const o = t.ouvre.filter((x) => (x.c ? !concertPasse(x.c) : !avancement(x.t).fini)); return o[0].c ? `S’ouvre après le concert « ${tourneeDe(o[0].t).concerts.find((c) => c.id === o[0].c).nom} »` : `S’ouvre à la fin de ${o.map((x) => `« ${tourneeDe(x.t).nom} »`).join(' et ')}`; };
const xpDe = (cat) => {
  let xp = ETAT.bonus[cat] || 0; const vus = new Set();
  TOURNEES.forEach((t) => { t.niveaux.forEach((_, i) => exosDe(t.id, i + 1).forEach((e) => { const k = e.brique + e.cle.slice(-1); if (e.cat === cat && ETAT.faits.has(e.cle) && !vus.has(k) && rendu(t.id, i + 1)) { vus.add(k); xp += BAREME.cours; } })); t.concerts.forEach((c) => { if (c.cats.includes(cat) && ETAT.faits.has('c-' + c.id)) xp += BAREME.concert / c.cats.length; }); });
  return xp;
};
const mesures = (cat) => ETAT.bilans.filter((b) => b.n[cat]);
const niveauDe = (cat) => (mesures(cat).at(-1) || { n: {} }).n[cat] || 0;
// « hausse » : les talents que la personne a montés au-dessus de ses réponses. Ils comptent partout, sauf pour les trophées.
const mesurer = (n, q = n) => { ETAT.bilans.push({ date: 'Aujourd’hui', n, hausse: Object.keys(n).filter((c) => n[c] > q[c]) }); Object.keys(n).forEach((c) => { ETAT.xpBilan[c] = xpDe(c); }); };
const corriger = (c, n, q) => { const b = mesures(c).at(-1); b.n[c] = n; b.hausse = [...(b.hausse || []).filter((x) => x !== c), ...(n > q ? [c] : [])]; };
const hausse = (cat) => ((mesures(cat).at(-1) || {}).hausse || []).includes(cat);
// L'audition qui attend : seulement avant le dernier concert.
const auditionDue = (id) => { const av = avancement(id); return av.n === av.total && av.attend && !manquants(id, av.n).length && !ETAT.auditions[id + '-fin'] ? 'fin' : ''; };
// Au départ d'une tournée, on ne demande rien : on retient le niveau déjà connu, pour montrer le progrès à la fin.
const partir = (id) => { ETAT.faits.add('i-' + id); if (!ETAT.depart[id]) ETAT.depart[id] = Object.fromEntries(Object.keys(CATS).map((c) => [c, niveauDe(c)])); };
const tropheesDe = (cat) => [
  ...TROPHEES[cat].filter(([, t]) => visible(tourneeDe(t))).map(([nom, t, n, quoi], i) => ({ cat, i, nom, quoi, t, obtenu: typeof n === 'string' ? ETAT.faits.has('c-' + tourneeDe(t).concerts.find((c) => 'c' + c.apres === n).id) : acquisIci(t, n) })),
  { cat, i: 'or', or: true, nom: 'Disque d’or', quoi: `Cumuler ${String(XP_OR).replace('000', ' 000')} XP en ${CATS[cat].nom}`, obtenu: xpDe(cat) >= XP_OR },
];
const ouvertes = () => [...TOUJOURS, ...(niveauFini('feu', 1) ? ['accords'] : []), ...(niveauFini('cap', 1) ? ['gammes'] : [])];
// Fait quelque chose, puis dit ce que ça a rapporté : XP par talent, disques, trophées.
const gagner = (titre, retour, action) => {
  const cles = Object.keys(CATS), avant = Object.fromEntries(cles.map((c) => [c, xpDe(c)])), tr = new Set(cles.flatMap(tropheesDe).filter((t) => t.obtenu).map((t) => t.cat + t.i));
  const fermees = TOURNEES.filter((t) => !ouverte(t));
  action();
  ETAT.gain = { titre, retour, lignes: cles.map((c) => ({ cat: c, avant: avant[c], apres: xpDe(c) })).filter((l) => l.apres > l.avant), trophees: cles.flatMap(tropheesDe).filter((t) => t.obtenu && !tr.has(t.cat + t.i)), tournees: fermees.filter(ouverte), awards: TROPHEE.verifier() };
};

