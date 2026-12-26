// Le téléphone à droite, les réglages de la maquette à gauche. Navigation : data-go="ecran:parametre", data-fait="type:quoi".
(() => {
  const $ = (s) => document.querySelector(s), D = DONNEES;
  const style = document.createElement('style');
  style.textContent = Object.values(ECRANS).flat().map((v) => v.css || '').join('\n');
  document.head.append(style);
  D.festivals.forEach((f) => { f.cat = { intervalles: 'oreille', degres: 'theorie' }[f.id] || f.id; });
  let ici = { ecran: 'cours' }, vue = '', festival = 'intervalles';

  const variante = ({ ecran, p }) => { const l = ECRANS[ecran] || []; if (ecran === 'festival') return l.find((v) => v.id === p) || l[0]; if (ecran === 'epreuve') return l.find((v) => v.id === `epreuve-${festival}`) || l[0]; if (ecran === 'jour') return l[(ETAT.jour * 2 + 3) % 9]; return l[0]; };
  const telephone = (s) => {
    D.seances = seancesDuJour(); D.talents = talentsDuDaily(); D.date = JOURS[ETAT.jour];
    // Un festival s'ouvre après 50 XP dans son talent, ou dès le niveau 3 à l'évaluation.
    const der = ETAT.bilans[ETAT.bilans.length - 1]; D.evaluation.date = der ? der.date : '';
    D.festivals.forEach((f) => { f.ouvert = xpDe(f.cat) >= 50 || (ETAT.base[f.cat] || 0) >= 3; // le niveau d'arrivée, pas celui d'aujourd'hui
      f.debloque = `50 XP en ${CATS[f.cat].nom}`; });
    window.FAITES = ETAT.faites; window.TOUT = !!s.tout;
    const v = variante(s); let h;
    try { h = v.html(D, s.p); } catch (e) { console.error(e); h = `<p style="padding:20px">Écran en erreur : ${e.message}</p>`; }
    h = h.replace('Revenir à aujourd’hui', 'Revenir au Daily');
    if (s.ecran === 'jour' && !der) h = h.replace('Refaire le point ?', 'Faire le point ?').replace(/dernier bilan le [^<]*/, 'où en es-tu ?');
    if (!/^reglages?$/.test(s.ecran)) h = EN_LETTRES(EN_GAUCHER(h));
    const nuit = PREF.theme === 'sombre' || (PREF.theme === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches);
    return `<div class="cadre${nuit ? ' amb-nuit' : ''}${PREF.main === 'gauche' ? ' gaucher' : ''}"><div class="ecran v-${v.id}" style="${v.style ? v.style(s.p) : ''}">${h}</div></div>`;
  };
  const cadrer = () => document.querySelectorAll('.cadre').forEach((c) => { const z = c.querySelector('.u-corps'), i = c.querySelector('[data-ici]'); if (!z || !i) return; const r = z.getBoundingClientRect(), b = i.getBoundingClientRect(), k = r.height / z.clientHeight; z.scrollTop += (b.top + b.height / 2 - r.top - r.height / 2) / k; });
  // La route avance : on revoit d'abord l'endroit où l'on était, puis la lumière monte jusqu'au point suivant et la vue la suit.
  // L'ancien dessin reste dessous, le nouveau se découvre par-dessus : la même animation vaut pour toutes les routes.
  const vers = (go) => { const [ecran, p] = go.split(':'); return { ecran, p }; };
  const noter = (id) => { const av = avancement(id), cle = [av.n, av.attend ? av.attend.id : '', auditionDue(id), av.fini].join('|'); ETAT.vuRoute[id] = { cle, faits: new Set(ETAT.faits), passes: new Set(ETAT.passes), auditions: { ...ETAT.auditions } }; return cle; };
  const avancer = (id) => {
    const vu = ETAT.vuRoute[id], ici1 = noter(id);
    const z = $('#scene .u-corps'), neuf = z && z.firstElementChild, but = z && z.querySelector('[data-ici]');
    if (!vu || vu.cle === ici1 || !but || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const garde = [ETAT.faits, ETAT.passes, ETAT.auditions]; let ancien, large;
    [ETAT.faits, ETAT.passes, ETAT.auditions] = [vu.faits, vu.passes, vu.auditions];
    try { const d = document.createElement('div'); d.innerHTML = EN_LETTRES(ECRANS.route[0].html(D, id)); ancien = d.querySelector('.u-corps').firstElementChild; large = [d.querySelector('.jauge u').style.width, d.querySelector('.jauge b').innerHTML]; } finally { [ETAT.faits, ETAT.passes, ETAT.auditions] = garde; }
    const u = $('#scene .jauge u'), nb = $('#scene .jauge b'), apres = [u.style.width, nb.innerHTML]; u.style.width = large[0]; nb.innerHTML = large[1];
    const bas = !!z.querySelector('.voile.bas'), k = z.getBoundingClientRect().height / z.clientHeight, H = z.scrollHeight, boite = document.createElement('div');
    boite.style.cssText = `position:relative;overflow:hidden;height:${H}px`; const fen = document.createElement('div'), dedans = document.createElement('div');
    fen.style.cssText = 'position:absolute;inset:0;overflow:hidden;will-change:transform;z-index:1'; dedans.style.cssText = `height:${H}px;will-change:transform`; fen.append(dedans);
    neuf.replaceWith(boite); boite.append(ancien, fen); dedans.append(neuf);
    ancien.style.cssText += `;position:absolute;left:0;${bas ? 'top' : 'bottom'}:0;pointer-events:none`; ancien.inert = true;
    const dans = (el) => { const b = el.getBoundingClientRect(), o = boite.getBoundingClientRect(); return (b.top + b.height / 2 - o.top) / k; }, d0 = ancien.querySelector('[data-ici]');
    if (!d0) { ancien.remove(); return; }
    const y0 = dans(d0), y1 = dans(but), h = z.clientHeight, T = 1500, PAUSE = 550, FIN = 450, sens = bas ? 1 : -1, a = y0 - sens * 70, b = y1 + sens * 70, bout = bas ? H : 0;
    const doux = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2), poser = (y) => { const d = bas ? Math.min(0, y - H) : Math.max(0, y); fen.style.transform = `translateY(${d}px)`; dedans.style.transform = `translateY(${-d}px)`; };
    poser(a); z.scrollTop = y0 - h / 2; but.style.pointerEvents = 'none'; let t0, vus = 0, compte = false;
    const pas = (t) => { // le premier dessin est long : on attend trois images avant de partir
      if (!z.isConnected) return; if (vus++ < 3) { requestAnimationFrame(pas); return; } t0 = t0 || t; const e = t - t0 - PAUSE;
      if (e > 0) {
        if (!compte) { compte = true; u.style.transition = 'width 1.2s ease-in-out'; u.style.width = apres[0]; }
        const p = doux(Math.min(1, e / T)), q = Math.max(0, Math.min(1, (e - T) / FIN)); poser(e < T ? a + (b - a) * p : b + (bout - b) * q); if (e < T + 60) z.scrollTop = y0 + (y1 - y0) * p - h / 2;
      }
      if (e < T + FIN) { requestAnimationFrame(pas); return; }
      nb.innerHTML = apres[1]; boite.replaceWith(neuf); cadrer(); but.style.pointerEvents = '';
      const o = document.createElement('span'); o.className = 'arrive'; if (but.dataset.px) { o.style.left = but.dataset.px + 'px'; o.style.top = but.dataset.py + 'px'; } but.append(o);
    };
    requestAnimationFrame(pas);
  };
  const VUES = { univers: ['Toutes les routes en entier', () => TOURNEES.map((t) => [t.nom, { ecran: 'route', p: t.id, tout: true }]), 'grille long'], auditions: ['Les dernières vérifications', () => TOURNEES.map((t) => [t.nom, { ecran: 'audition', p: `${t.id}-fin` }]), 'grille'], intros: ['Les introductions', () => TOURNEES.map((t) => [t.nom, { ecran: 'intro', p: t.id + '-0' }]), 'grille'], semaine: ['Trois jours de suite', () => [0, 1, 2].map((j) => [JOURS[j], { ecran: 'jour', jour: j }]), 'grille'], awards: ['Les sept trophées', () => Object.keys(AWARDS).map((k) => [AWARDS[k][0], { ecran: 'award', p: k }]), 'grille'], trophees: ['Les six talents', () => Object.keys(CATS).map((c) => [CATS[c].nom, { ecran: 'cat', p: c }]), 'grille'] };
  // Des évaluations d'arrivée toutes faites, pour essayer : [nom, accords, gammes, manche, rythme, oreille, théorie].
  const ARRIVEES = [['Jamais joué', 1, 1, 1, 1, 1, 1], ['Quelques accords', 3, 1, 2, 2, 2, 1], ['Accompagne bien', 5, 2, 3, 5, 4, 2], ['Joue surtout des solos', 2, 5, 5, 4, 5, 3], ['Bon partout', 6, 6, 6, 6, 5, 4], ['Théorie solide', 7, 6, 7, 6, 7, 7], ['Expert', 10, 10, 10, 10, 10, 10]];
  // Le menu (menu.js) : à quelle page correspond l'écran affiché ? La dernière touchée d'abord, sinon la première qui convient.
  const PAGES = MENU.flatMap(([section, l]) => l.map(([nom, go, o = {}]) => ({ section, nom, go, ...o }))); let page = -1;
  const adresse = (s) => s.ecran + (s.p ? ':' + s.p : ''), trouver = () => { const g = adresse(ici), va = (x) => x.go === g || x.go === ici.ecran, libre = (x) => !x.demo && va(x); if (PAGES[page] && va(PAGES[page])) return page; const i = PAGES.findIndex(libre); return i >= 0 ? i : PAGES.findIndex((x) => x.go.split(':')[0] === ici.ecran); };
  const arriver = (i) => { charger('debut'); Object.keys(CATS).forEach((c, k) => CONFIRME.ouvrir(c, 'suite', ARRIVEES[i][k + 1])); };
  const ouvrir = (i) => { const x = PAGES[i]; page = i; if (x.section === 'Arrivée') ETAT.parti = false; if (x.qui && (x.neuf || x.qui !== ETAT.profil)) charger(x.qui); ETAT.demo = !!x.demo; if (x.qui) TROPHEE.verifier(); if (x.arrivee) { arriver(x.arrivee); if (x.go !== 'confirme:accords') fait('bilan', ''); if (x.go !== 'confirme:accords' && x.go !== 'point') fait('depart'); } if (x.avant) { ETAT.vuRoute = {}; ici = vers(x.avant); telephone(ici); noter(ici.p); } aller(x.go); if (x.joue) { x.joue.split(' ').forEach((q) => { const c = q.indexOf(':'); fait(q.slice(0, c), q.slice(c + 1)); }); if (x.go.startsWith('exo') || x.go === 'gain') return; ETAT.exo = null; } };
  const guide = () => {
    const b = (attr, on, n) => `<button ${attr} class="${on ? 'on' : ''}">${n}</button>`;
    $('#guide').innerHTML = `<h1>Encore</h1><p>Choisis une page, ou touche directement le téléphone.</p>
      <div class="choix grand">${b('data-vue="ensemble"', vue === 'ensemble', 'Vue d’ensemble')}${b('data-vue="univers"', vue === 'univers', 'Toutes les routes')}</div>
      <h2>Les pages</h2>${(() => { let i = -1; return MENU.map(([s, l]) => { const ds = i + 1, on = !vue && page > i && page <= i + l.length; void ds; return `<details ${on ? 'open' : ''}><summary>${s}<em>${l.length}</em></summary><nav>${l.map(([n]) => { i++; return `<button data-page="${i}" class="${!vue && i === page ? 'on' : ''}" ${!vue && i === page ? 'aria-current="page"' : ''}>${n}</button>`; }).join('')}</nav></details>`; }).join(''); })()}
      <h2>La personne</h2><div class="choix">${Object.entries(PROFILS).map(([k, x]) => b(`data-profil="${k}"`, k === ETAT.profil, x.nom)).join('')}</div>
      <h2>Première évaluation : la personne…</h2><div class="choix">${ARRIVEES.map(([n], i) => b(`data-arrivee="${i}"`, false, n)).join('')}</div>
      <h2>Le jour (page Daily)</h2><div class="choix">${JOURS.map((n, i) => b(`data-jour="${i}" aria-label="${n}"`, i === ETAT.jour, n.slice(0, 3))).join('')}</div>
      <h2>Côte à côte</h2><div class="choix">${Object.entries(VUES).filter(([k]) => k !== 'ensemble' && k !== 'univers').map(([k, [n]]) => b(`data-vue="${k}"`, k === vue, n)).join('')}${vue ? b('data-vue=""', false, 'Revenir au téléphone') : ''}</div>`;
  };
  // Toutes les pages en petit, avec pour chacune la personne qui convient. L'avancement en cours est remis ensuite.
  const ensemble = () => { const garde = { ...ETAT }, avant = [ici, page]; let i = -1; const h = MENU.map(([s, l]) => `<h2>${s}</h2><div class="grille mini">${l.map(([n]) => { i++; const x = PAGES[i]; if (!x.qui && !x.arrivee && ETAT.profil !== 'route') charger('route'); ouvrir(i); return `<figure><div inert>${telephone(ici)}</div><button class="lg" data-page="${i}">${n}</button></figure>`; }).join('')}</div>`).join(''); Object.keys(ETAT).forEach((k) => delete ETAT[k]); Object.assign(ETAT, garde); [ici, page] = avant; return h; };
  VUES.ensemble = ['Vue d’ensemble'];
  const legende = () => { const x = PAGES[page], v = !vue && variante(ici); $('#legende').innerHTML = vue ? `<div><b>${VUES[vue][0]}</b>${vue === 'ensemble' ? '<span>Toutes les pages de l’application. Touche une page pour l’ouvrir.</span>' : ''}</div>` : `<button data-page="${(page + PAGES.length - 1) % PAGES.length}" aria-label="Page précédente">←</button><div><b>${x ? x.nom : v.nom}</b><span>${(x && x.mot) || v.idee || ''}</span></div><button data-page="${(page + 1) % PAGES.length}" aria-label="Page suivante">→</button>`; };
  const dessiner = () => {
    if (!vue) page = trouver(); const ht = $('#guide').scrollTop; guide(); $('#guide').scrollTop = ht; legende(); const s = $('#scene');
    if (vue === 'ensemble') { s.className = 'tableau'; s.innerHTML = ensemble(); cadrer(); location.replace('#vue=ensemble'); return; }
    if (vue) { const [, f, cl] = VUES[vue], j = ETAT.jour; s.className = ''; s.innerHTML = `<div class="${cl}">${f().map(([n, x]) => { if (x.jour !== undefined) ETAT.jour = x.jour; const h = telephone(x); ETAT.jour = j; return `<figure>${h}<figcaption>${n}</figcaption></figure>`; }).join('')}</div>`; if (vue === 'intros') s.querySelectorAll('.x').forEach((x) => x.remove()); }
    else { s.className = 'une'; s.innerHTML = telephone(ici); cadrer(); if (ici.ecran === 'route') avancer(ici.p); }
    location.replace('#' + (vue ? 'vue=' + vue : ici.ecran + (ici.p ? ':' + ici.p : '')));
  };
  const fait = (type, quoi) => {
    if (type === 'pref') { const [k, v] = quoi.split('|'); PREF[k] = v; if (k === 'son') JOUER.essai(v); return ici; }
    if (NIVEAU.FAIT[type]) return NIVEAU.FAIT[type](quoi);
    if (type === 'concert') { const t = TOURNEES.find((x) => x.concerts.some((c) => c.id === quoi)), c = t.concerts.find((x) => x.id === quoi); gagner(`${c.nom} : bravo !`, `route:${t.id}`, () => ETAT.faits.add('c-' + quoi)); ETAT.gain.joues = c.morceaux; if (avancement(t.id).fini) Object.assign(ETAT.gain, { titre: `Tournée « ${t.nom} » terminée`, retour: 'cours' }); }
    if (type === 'jour') { const deja = ETAT.faites.has(quoi); gagner(`${CATS[quoi].nom} : c’est fait`, 'jour', () => { if (!deja && !ETAT.faites.size) ETAT.jours++; if (!deja) ETAT.bonus[quoi] = (ETAT.bonus[quoi] || 0) + BAREME.jour; ETAT.faites.add(quoi); }); if (deja) return { ecran: 'jour' }; }
    // Les questions donnent un niveau, la personne l'ajuste la première fois seulement (confirme.js).
    if (type === 'mesure') { const [c, mode] = quoi.split('-'); return CONFIRME.ouvrir(c, mode, CONFIRME.reponses(c)); }
    if (type === 'regler') { const [sens, c] = quoi.split('-'); return CONFIRME.regler(sens)(c); }
    if (type === 'garder') return CONFIRME.garder(quoi);
    if (type === 'rouvrir') { return CONFIRME.ouvrir(quoi, 'recap'); }
    if (type === 'bilan') { const c = CATS[quoi] && quoi; CONFIRME.enregistrer(c ? [c] : Object.keys(CATS)); return CONFIRME.award(c ? `cat:${c}` : 'point'); }
    // Résultat fictif : le niveau connu, plus ce que la tournée a apporté.
    if (type === 'audition') { const [t] = quoi.split('-'), plus = { garage: 1, feu: 3, cap: 3, ondes: 2, gratte: 3, piste: 3, ultime: 0 }[t], n = Object.fromEntries(AUDITIONS[t].cats.map((c) => [c, Math.min(NIVEAU_MAX, (niveauDe(c) || 1) + plus)])); ETAT.auditions[quoi] = { n: { ...n } }; ETAT.brouillon = { q: { ...n }, n: { ...n }, fini: true }; mesurer(n); const w = TROPHEE.verifier(); return w.length ? { ecran: 'award', p: `${w[0]}|verdict~${quoi}` } : { ecran: 'verdict', p: quoi }; }
    // Confirmer le départ : on retient le niveau par talent. La page des tournées expliquera une fois ce qui est déjà terminé.
    if (type === 'depart') { ETAT.base = plusHaut(); ETAT.parti = true; ETAT.note = 'attente'; return { ecran: 'visite', p: '0' }; }
    if (type === 'daily') { ETAT.sans = ETAT.sans.includes(quoi) ? ETAT.sans.filter((c) => c !== quoi) : [...ETAT.sans, quoi]; return { ecran: 'reglage', p: 'seances' }; }
    if (type === 'sauter') { const [t] = quoi.split('-'); ETAT.auditions[quoi] = ETAT.auditions[quoi] || {}; return { ecran: 'scene', p: tourneeDe(t).concerts.at(-1).id }; }
    return { ecran: 'gain' };
  };
  const aller = (go) => {
    let [ecran, p] = go.split(':');
    if (ecran === 'niveau' || ecran === 'etape' || ecran === 'objectif') { if (!ECRANS[ecran]) return; }
    if (!ECRANS[ecran]) return;
    if (ici.ecran === 'festival') festival = ici.p;
    if (ecran === 'exercice' && ici.ecran === 'festival') { ecran = 'epreuve'; p = 'question'; }
    if (!p && ECRANS[ecran][0].etats) p = ECRANS[ecran][0].etats[0][0];
    if (!p && ecran === 'festival') p = festival;
    if (ecran === 'exo') ETAT.exo = null; // on rouvre toujours un exercice à neuf
    if (ecran === 'visite') ETAT.parti = true; // l'arrivée est passée, avec ou sans audition
    // Le mot d'explication : seulement à la première ouverture des tournées.
    if (ecran === 'cours') { if (ETAT.note === 'attente') ETAT.note = 'ouverte'; } else if (ETAT.note === 'ouverte') ETAT.note = '';
    ici = { ecran, p };
  };
  document.addEventListener('click', (ev) => {
    const t = ev.target.closest('[data-page],[data-arrivee],[data-profil],[data-jour],[data-vue],[data-partir],[data-fait],[data-go]');
    if (!t) return;
    const d = t.dataset;
    JOUER.arreter(); // changer d'écran coupe le son
    if (d.page) { vue = ''; ouvrir(+d.page); $('#scene').scrollTop = 0; }
    else if (d.arrivee) { arriver(d.arrivee); vue = ''; ici = { ecran: 'confirme', p: Object.keys(CATS)[0] }; }
    else if (d.profil) { charger(d.profil); TROPHEE.verifier(); if (!vue && !['cours', 'jour', 'profil', 'repete', 'defis', 'outils', 'cat'].includes(ici.ecran)) ici = { ecran: 'cours' }; }
    else if (d.jour !== undefined) { ETAT.jour = +d.jour; ETAT.faites = new Set(); vue = ''; ici = { ecran: 'jour' }; }
    else if (d.vue !== undefined) vue = d.vue;
    else if (vue) { vue = ''; const go = d.go || (d.partir && 'route:' + d.partir); if (!go) return; aller(go); }
    else if (d.partir) { partir(d.partir); aller('route:' + d.partir); }
    else if (d.fait) { const [a, b] = d.fait.split(':'); ici = fait(a, b); }
    else aller(d.go);
    dessiner(); if (innerWidth <= 640) scrollTo(0, 0); // sur téléphone, le menu est sous l'application
  });
  // Tirer vers le haut laisse deviner la suite, puis la route revient à la position actuelle.
  let attente, doigt = false;
  document.addEventListener('touchstart', () => { doigt = true; }, { passive: true });
  document.addEventListener('touchend', () => { doigt = false; }, { passive: true });
  document.addEventListener('scroll', (ev) => { const z = ev.target.closest && ev.target.closest('.v-route .u-corps'); if (!z) return; clearTimeout(attente); attente = setTimeout(() => { const i = z.querySelector('[data-ici]'); if (doigt || !i || !z.isConnected || z.querySelector('.route.tout') || z.querySelector('.voile.bas')) return; const r = z.getBoundingClientRect(), b = i.getBoundingClientRect(), k = r.height / z.clientHeight, y = Math.max(0, z.scrollTop + (b.top + b.height / 2 - r.top - r.height / 2) / k); if (z.scrollTop < y - 4) z.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }, 450); }, true);
  const echelle = () => document.documentElement.style.setProperty('--zoom', Math.max(0.62, Math.min(1, (innerHeight - 104) / 812, (innerWidth - 8) / 375)).toFixed(3));
  addEventListener('resize', () => { echelle(); cadrer(); });
  const h = decodeURIComponent(location.hash.slice(1)); if (h === 'demo') ouvrir(PAGES.findIndex((x) => x.demo)); else if (h.startsWith('vue=')) vue = VUES[h.slice(4)] ? h.slice(4) : ''; else if (h) aller(h);
  echelle(); dessiner();
  window.MAQUETTE = { aller: (x) => { vue = ''; aller(x); dessiner(); }, voir: (v) => { vue = v; dessiner(); }, fait: (x) => { ici = fait(...x.split(':')); dessiner(); } };
})();
