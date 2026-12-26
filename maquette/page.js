// La maquette intégrale : à gauche, tous les écrans et toutes leurs variantes ; au centre, le téléphone.
(() => {
  const $ = (s) => document.querySelector(s);
  const AMBIANCES = [['jour', 'Plein jour'], ['nuit', 'Soir de concert'], ['affiche', 'Affiche']];
  const style = document.createElement('style');
  style.textContent = Object.values(ECRANS).flat().map((v) => v.css || '').join('\n');
  document.head.append(style);

  /* ---------- Le catalogue ---------- */
  const F = ['intervalles', 'accords', 'rythme', 'manche', 'theorie', 'degres'];
  const nomFest = (id) => (ECRANS.festival.find((v) => v.id === id) || {}).nom || id;
  const e = (n, ecran, plus = {}) => ({ n, ecran, ...plus });
  const unique = (ecran, n, f) => [e(n || ECRANS[ecran][0].nom, ecran, { f })];
  const etats = (ecran, f) => (ECRANS[ecran][0].etats || []).map(([p, n]) => e(n, ecran, { p, f }));
  const rang = (titre, items) => ({ titre, items });
  const lieux = DONNEES.concerts.map((c) => e(c.nom, 'concert', { p: c.id }));

  const CATALOGUE = [
    ['1 · L’arrivée', [
      rang('Bienvenue', unique('bienvenue', 'Premier écran')),
      rang('Ton plan de route', unique('deroule', 'Voilà ton plan de route')),
      rang('Compte', etats('compte')),
      rang('Nom de scène', etats('prenom')),
      rang('Ton avis d’abord', unique('estimer', 'Tu en es où ?')),
      rang('L’audition', etats('balance')),
      rang('Les épreuves', etats('question')),
      rang('Point de départ', etats('point')),
      rang('Visite guidée', etats('visite')),
      rang('Fin de l’arrivée', unique('pret', 'En route')),
    ]],
    ['2 · Aujourd’hui', [
      rang('La setlist', [e('Rien de fait', 'jour', { v: 4, f: { faites: 'aucune' } }), e('En cours', 'jour', { v: 4 }), e('Journée complète', 'jour', { v: 4, f: { faites: 'toutes' } })]),
      rang('La régularité', unique('regularite', 'Le calendrier')),
      rang('Les décors, du garage au stade', ECRANS.jour.map((v, i) => e(v.nom, 'jour', { v: i, f: { niveau: i === 9 ? 18 : 2 * i + 1 } }))),
      rang('Les quatre séances', etats('seance')),
      rang('Bilan', etats('bilan')),
    ]],
    ['3 · Répète', [
      rang('Le local', unique('repete', 'Les thèmes')),
      rang('Un thème', etats('atelier')),
      rang('En répétition', etats('libre')),
    ]],
    ['4 · La route', [
      rang('La route des bases', [e('Tout début', 'cours', { f: { niveau: 1 } }), e('En cours (niveau 9)', 'cours'), e('Devant le concert', 'cours', { f: { devant: true } }), e('Tout débloqué', 'cours', { f: { tout: true } })]),
      rang('Le stade', [e('Verrouillé', 'cours', { f: { haut: true } }), e('Illuminé', 'cours', { f: { haut: true, tout: true } })]),
      rang('Les ressources', [e('Les thèmes', 'ressource'), e('Les essentiels', 'theme', { p: 'E' }), e('Gammes', 'theme', { p: 'G' }), e('Une fiche', 'fiche', { p: 'E-3' }), e('Les septièmes', 'fiche', { p: 'G-5' })]),
      rang('Le niveau', [e('En cours (niveau 9)', 'niveau'), e('Réussi', 'niveau', { p: '8' }), e('Tout à faire', 'niveau', { p: '10' })]),
      rang('Les objectifs du niveau 9', [e('Arpéger aux doigts', 'objectif', { p: '9-0' }), e('Jouer en 3 temps', 'objectif', { p: '9-1' }), e('Les octaves', 'objectif', { p: '9-2' }), e('Quinte et tierce', 'objectif', { p: '9-3' })]),
      rang('Les étapes', [e('Le cours', 'etape', { p: '9-0-0' }), e('Quiz', 'etape', { p: '9-0-1' }), e('À la guitare', 'etape', { p: '9-0-2' }), e('À l’oreille', 'etape', { p: '9-1-1' }), e('Rythme', 'etape', { p: '9-1-2' }), e('Sur le manche', 'etape', { p: '9-2-1' }), e('Chrono', 'etape', { p: '5-1-1' })]),
      rang('Après l’exercice', [e('C’est acquis', 'fini', { p: '9-0-2.1' }), e('Pas encore', 'fini', { p: '9-0-2.0' })]),
    ]],
    ['5 · Les concerts', [
      rang('Les salles', lieux),
      rang('Sur scène', [e('Pendant le concert', 'morceau', { p: 'club' })]),
      rang('Le score', [e('Fin du concert', 'resultat', { p: 'club' })]),
      rang('Un disque de plus', etats('recompense')),
    ]],
    ['6 · Les défis', [
      rang('Les affiches', [e('En cours de tournée', 'defis'), e('Tous ouverts', 'defis', { f: { tout: true } })]),
      rang('Les festivals', F.map((id) => e(nomFest(id), 'festival', { p: id, f: { tout: true } }))),
      ...F.map((id) => rang(`Épreuve : ${nomFest(id)}`, [['question', 'Question'], ['juste', 'Juste'], ['faux', 'Faux']].map(([p, n]) => e(n, 'epreuve', { p, fest: id })))),
      rang('Le record', etats('record')),
    ]],
    ['7 · Les outils', [
      rang('L’étagère', unique('outils', 'Le mur')),
      rang('Accordeur', etats('accordeur')),
      rang('Métronome', etats('metronome')),
      rang('La radio (improviser)', etats('improviser')),
      rang('Accords', etats('accords')),
      rang('Gammes', etats('gammes')),
      rang('Le manche', etats('touche')),
      rang('Changer ses cordes', etats('cordes')),
    ]],
    ['8 · Profil et système', [
      rang('Profil', unique('profil', 'Mon profil')),
      rang('Bilans', unique('evaluations', 'Historique')),
      rang('Réglages', etats('reglage')),
      rang('L’application', etats('application')),
      rang('Les messages', etats('systeme')),
    ]],
  ];
  const TOUS = CATALOGUE.flatMap(([section, rangs]) => rangs.flatMap((r) => r.items.map((it) => Object.assign(it, { section, rang: r }))));
  TOUS.forEach((it, i) => { it.i = i; });

  /* ---------- Les données selon le niveau montré ---------- */
  const donnees = (niveau) => {
    if (!niveau || niveau === DONNEES.niveauCourant) return DONNEES;
    const D = JSON.parse(JSON.stringify(DONNEES));
    D.niveauCourant = niveau;
    D.xp = (niveau - 1) * 80;
    D.niveaux.forEach((n) => { n.etat = n.numero < niveau ? 'fait' : n.numero === niveau ? 'courant' : 'avenir'; });
    let suivant = false;
    D.concerts.forEach((c) => {
      c.etat = c.apres < niveau ? 'joue' : !suivant ? 'prochain' : 'avenir';
      if (c.etat === 'prochain') suivant = true;
      c.morceaux.forEach((m) => { m.etoiles = c.etat === 'joue' ? m.etoiles || 2 : 0; });
    });
    return D;
  };

  /* ---------- L'état affiché ---------- */
  let etat = { ...TOUS[0], f: TOUS[0].f || {} }, amb = 'jour', grille = null, festival = 'intervalles';

  const variante = (s) => {
    const l = ECRANS[s.ecran] || [];
    if (s.ecran === 'festival') return l.find((v) => v.id === s.p) || l[0];
    if (s.ecran === 'epreuve') return l.find((v) => v.id === `epreuve-${s.fest || festival}`) || l[0];
    if (s.ecran === 'jour') return l[s.v ?? Math.min(9, Math.floor(((s.f.niveau || DONNEES.niveauCourant) - 1) / 2))] || l[0];
    return l[0];
  };
  const telephone = (s) => {
    const f = s.f || {}, v = variante(s), D = donnees(f.niveau);
    window.TOUT = !!f.tout; window.DEVANT = !!f.devant; 
    window.FAITES = new Set(f.faites === 'toutes' ? D.seances.map((x) => x.id) : f.faites === 'aucune' ? [] : [D.seances[0].id]);
    let h;
    try { h = v.html(D, s.p); } catch (err) { h = `<p style="padding:20px">Écran en erreur : ${err.message}</p>`; }
    return `<div class="cadre" data-haut="${f.haut ? 1 : ''}"><div class="ecran v-${v.id}">${h}</div></div>`;
  };
  const cadrer = () => document.querySelectorAll('.cadre').forEach((cadre) => {
    const ecran = cadre.firstElementChild, ici = ecran.querySelector(':scope [data-ici]'), z = ecran.querySelector('.u-corps');
    if (!z) return;
    if (cadre.dataset.haut) { z.scrollTop = 0; return; }
    if (!ici || ici.closest('[inert]')) return;
    const r = z.getBoundingClientRect(), i = ici.getBoundingClientRect(), k = r.height / z.clientHeight;
    z.scrollTop += (i.top + i.height / 2 - r.top - r.height / 2) / k;
  });

  const courant = () => TOUS.find((it) => it.ecran === etat.ecran && it.p === etat.p && it.v === etat.v && it.fest === etat.fest && JSON.stringify(it.f || {}) === JSON.stringify(etat.f))
    || TOUS.find((it) => it.ecran === etat.ecran && it.p === etat.p && (etat.ecran !== 'epreuve' || it.fest === festival))
    || TOUS.find((it) => it.ecran === etat.ecran);

  function menu(actif) {
    $('#menu').innerHTML = CATALOGUE.map(([section, rangs], s) => `<section><h2><button data-grille="s${s}" class="${grille === 's' + s ? 'choisi' : ''}">${section}</button></h2>
      ${rangs.map((r, k) => `<div class="rang"><button class="titre ${grille === `r${s}-${k}` ? 'choisi' : ''}" data-grille="r${s}-${k}" title="Voir côte à côte">${r.titre}</button><div>${r.items.map((it) => `<button data-item="${it.i}" class="${!grille && actif === it ? 'choisi' : ''}">${it.n}</button>`).join('')}</div></div>`).join('')}</section>`).join('');
  }
  function dessiner(defiler) {
    const actif = courant();
    document.body.classList.remove('amb-jour', 'amb-nuit', 'amb-affiche');
    document.body.classList.add('amb-' + amb);
    $('#ambiances').innerHTML = AMBIANCES.map(([k, n]) => `<button data-amb="${k}" class="${k === amb ? 'choisi' : ''}">${n}</button>`).join('');
    const haut = $('#menu').scrollTop;
    menu(actif);
    $('#menu').scrollTop = haut;
    if (defiler) $('#menu .choisi')?.scrollIntoView({ block: 'nearest' });
    if (grille) {
      const [s, k] = grille.slice(1).split('-').map(Number), rangs = CATALOGUE[s][1];
      const items = grille[0] === 's' ? rangs.flatMap((r) => r.items) : rangs[k].items;
      const titre = grille[0] === 's' ? CATALOGUE[s][0] : rangs[k].titre;
      $('#scene').innerHTML = `<h2 class="titre-grille">${titre} <small>${items.length} écrans</small></h2><div class="grille">${items.map((it) => `<figure data-item="${it.i}">${telephone({ ...it, f: it.f || {} })}<figcaption>${it.rang.titre} · ${it.n}</figcaption></figure>`).join('')}</div>`;
    } else {
      const v = variante(etat), i = actif ? actif.i : 0;
      $('#scene').innerHTML = `<div class="pas"><button data-item="${Math.max(0, i - 1)}" aria-label="Écran précédent">‹ Précédent</button><span>${i + 1} / ${TOUS.length}</span><button data-item="${Math.min(TOUS.length - 1, i + 1)}" aria-label="Écran suivant">Suivant ›</button></div>
        <main>${telephone(etat)}<div class="fiche"><p class="ou">${actif ? `${actif.section} · ${actif.rang.titre}` : ''}</p><h2>${actif ? actif.n : v.nom}</h2><p>${v.idee || ''}</p></div></main>`;
    }
    cadrer();
  }

  const aller = (it) => { grille = null; if (it.fest) festival = it.fest; etat = { ecran: it.ecran, p: it.p, v: it.v, fest: it.fest, f: { ...(it.f || {}) } }; };

  document.addEventListener('click', (ev) => {
    const t = ev.target.closest('[data-menu],[data-amb],[data-grille],[data-go],[data-tout],[data-item]');
    if (!t) return;
    if (t.dataset.menu !== undefined) { document.body.classList.toggle('menu-ouvert'); return; }
    if (t.dataset.amb) amb = t.dataset.amb;
    else if (t.dataset.grille) { grille = t.dataset.grille; document.body.classList.remove('menu-ouvert'); $('#scene').scrollTop = 0; }
    else if (t.closest('.grille') || !t.dataset.go) {
      const item = t.closest('[data-item]');
      if (t.dataset.tout !== undefined && !t.closest('.grille')) etat.f.tout = !etat.f.tout;
      else if (item) { aller(TOUS[+item.dataset.item]); document.body.classList.remove('menu-ouvert'); }
      else return;
    } else {
      let [ecran, p] = t.dataset.go.split(':');
      if (!ECRANS[ecran]) return;
      if (etat.ecran === 'festival') festival = etat.p;
      if (ecran === 'exercice' && etat.ecran === 'festival') { ecran = 'epreuve'; p = 'question'; }
      if (!p && ECRANS[ecran][0].etats) p = ECRANS[ecran][0].etats[0][0];
      if (!p && ['concert', 'morceau', 'resultat'].includes(ecran)) p = 'club';
      if (!p && ecran === 'festival') p = festival;
      const { tout, niveau, devant, faites } = etat.f;
      const f = {};
      if (tout) f.tout = true; if (niveau) f.niveau = niveau; if (devant) f.devant = true; if (faites) f.faites = faites;
      etat = { ecran, p, fest: ecran === 'epreuve' ? festival : undefined, f };
    }
    dessiner(true);
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.target.closest('input,textarea') || !['ArrowLeft', 'ArrowRight'].includes(ev.key)) return;
    const i = (courant() || TOUS[0]).i + (ev.key === 'ArrowRight' ? 1 : -1);
    if (TOUS[i]) { ev.preventDefault(); aller(TOUS[i]); dessiner(true); }
  });
  const echelle = () => document.documentElement.style.setProperty('--zoom', Math.max(0.6, Math.min(1, (innerHeight - 140) / 812, (innerWidth - 24) / 375)).toFixed(3));
  addEventListener('resize', () => { echelle(); cadrer(); });
  echelle();
  dessiner();
})();
