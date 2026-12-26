// Les écrans du niveau 9. Maquette jouable, à jeter une fois le gabarit validé.
(() => {
  const app = document.getElementById('app'), E = NIVEAU.etapes, CLE = 'encore-maquette-niveau-9';
  let faits = {}; // id → 'acquis' | 'vu' | 'revoir'
  try { faits = JSON.parse(localStorage.getItem(CLE)) || {}; } catch { /* stockage indisponible : on repart de zéro */ }
  const noter = (id, etat) => {
    if (faits[id] === 'acquis') return; // un acquis reste acquis
    faits[id] = etat;
    try { localStorage.setItem(CLE, JSON.stringify(faits)); } catch { /* idem */ }
  };
  const fait = (id) => faits[id] === 'acquis' || faits[id] === 'vu';
  const objOk = (o) => o.etapes.filter((id) => E[id].type !== 'cours').every((id) => faits[id] === 'acquis');
  const hasard = (n) => Math.floor(Math.random() * n);
  const melange = (t) => { const a = [...t]; for (let i = a.length - 1; i > 0; i--) { const j = hasard(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- Petites pièces ---------- */
  const P = {
    coche: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', fermer: '<path d="M6 6l12 12M18 6L6 18"/>', suite: '<path d="M9 5l7 7-7 7"/>', retour: '<path d="M15 5l-7 7 7 7"/>',
    lecture: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor"/>', plus: '<path d="M12 5v14M5 12h14"/>', moins: '<path d="M5 12h14"/>',
    cours: '<path d="M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3zM12 7v13"/>', quiz: '<path d="M9 9a3 3 0 115 2.3c-1.2.8-2 1.4-2 2.7M12 18v.5"/>', oreille: '<path d="M6 9a6 6 0 1 1 12 0c0 3-3 4-3.5 6.5C14 19 12.5 21 10 21a3.5 3.5 0 0 1-3.5-3M9 9a3 3 0 0 1 6 0c0 2-2.5 2-2.5 4"/>',
    guitare: '<path d="M12 3c5 0 8 1.5 8 4 0 4-5 14-8 14S4 11 4 7c0-2.5 3-4 8-4z"/>', concert: '<path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>', refaire: '<path d="M5 12a7 7 0 107-7H7M10 2L7 5l3 3"/>',
  };
  const ico = (n, t = 20) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
  const ICONE = { cours: 'cours', quiz: 'quiz', jouer: 'guitare', oups: 'guitare', couleur: 'oreille', intrus: 'oreille', concert: 'concert' };
  const cta = (texte, act, i = 'suite') => `<button class="cta" data-a="${act}">${ico(i)}${texte}</button>`;
  const sec = (texte, act, i = 'lecture', attr = '') => `<button class="sec" data-a="${act}" ${attr}>${ico(i)}${texte}</button>`;
  const lien = (texte, act) => `<button class="lien" data-a="${act}">${texte}</button>`;

  // Diagramme d'accord. L'index (doigt 1) est en couleur ; note = la case à mettre en valeur [corde, case].
  const diagramme = (nom, { doigts = true, note = null } = {}) => {
    const { cases, doigts: d } = ACCORDS[nom], x = (c) => 15 + c * 13, y = (f) => 24 + (f - 0.5) * 20;
    let s = `<svg viewBox="0 0 95 122" role="img" aria-label="Accord ${nom}">`;
    for (let c = 0; c < 6; c++) s += `<path d="M${x(c)} 24V104" stroke="currentColor" opacity=".4"/>`;
    for (let f = 0; f <= 4; f++) s += `<path d="M15 ${24 + f * 20}H80" stroke="currentColor" stroke-width="${f ? 1 : 4}" opacity="${f ? 0.4 : 0.85}"/>`;
    cases.forEach((f, c) => { if (!f) s += `<text x="${x(c)}" y="17" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">${f === 0 ? '○' : '×'}</text>`; });
    // Doigts dessinés dans l'ordre 1, 2, 3 : le même élément se déplace d'un accord à l'autre.
    const pose = cases.map((f, c) => ({ f, c, n: d[c] })).filter((p) => p.f > 0).sort((a, b) => (note ? a.c - b.c : a.n - b.n));
    pose.forEach((p) => {
      const fort = note ? note[0] === p.c : doigts && p.n === 1;
      s += `<g class="doigt" style="transform:translate(${x(p.c)}px,${y(p.f)}px)"><circle r="6.3" fill="${fort ? 'var(--accent)' : 'var(--encre)'}"/>${doigts ? `<text y="3.700" font-size="10" font-weight="800" text-anchor="middle" fill="${fort ? 'var(--sur-accent)' : 'var(--fond)'}">${p.n}</text>` : ''}</g>`;
    });
    return `${s}<text class="nom" x="47" y="119" font-size="13" font-weight="800" text-anchor="middle" fill="currentColor">${nom}</text></svg>`;
  };
  // Passe d'un accord à l'autre en déplaçant les doigts, sans redessiner.
  const glisser = (boite, nom, options) => {
    const neuf = document.createElement('div'); neuf.innerHTML = diagramme(nom, options);
    const a = boite.querySelectorAll('.doigt'), b = neuf.querySelectorAll('.doigt');
    if (a.length !== b.length) { boite.innerHTML = neuf.innerHTML; return; }
    a.forEach((e, i) => { e.style.transform = b[i].style.transform; });
    boite.querySelector('.nom').textContent = nom; boite.querySelector('svg').setAttribute('aria-label', `Accord ${nom}`);
    const ta = boite.querySelectorAll('svg > text:not(.nom)'), tb = neuf.querySelectorAll('svg > text:not(.nom)');
    ta.forEach((e) => e.remove()); tb.forEach((e) => boite.querySelector('svg').append(e));
  };

  const grille = (g, { touche = false, classes = {} } = {}) => `<div class="grille ${g.length > 8 ? 'dense' : ''}">${g.map((a, i) => {
    const t = touche ? 'button' : 'div';
    return `<${t} class="case ${classes[i] || ''}" data-c="${i}" ${touche ? `data-a="case:${i}" aria-label="Case ${i + 1}, ${a}"` : ''}>${a}<span class="temps" aria-hidden="true"><i></i><i></i><i></i><i></i></span></${t}>`;
  }).join('')}</div>`;
  const compteur = () => '<div class="compte" aria-hidden="true"><div><small>Maintenant</small><span class="acc" data-m>·</span></div><div class="n" data-n>–</div><div><small>Ensuite</small><span class="acc" data-s>·</span></div></div>';
  // Fait avancer la grille et le compte à l'écran. pos est en temps ; négatif pendant le décompte.
  const suivi = (g, tours, oups = []) => {
    const cases = [...app.querySelectorAll('.case')], n = app.querySelector('[data-n]'), m = app.querySelector('[data-m]'), s = app.querySelector('[data-s]'), boite = app.querySelector('.compte');
    let dernier = null;
    return (pos) => {
      const t = Math.floor(pos); if (t === dernier) return; dernier = t;
      const total = g.length * tours, mes = Math.floor(t / 4), tps = ((t % 4) + 4) % 4, fini = mes >= total;
      const i = t < 0 || fini ? -1 : mes % g.length, apres = t < 0 ? (t >= -4 ? 0 : -1) : mes + 1 < total ? (mes + 1) % g.length : -1;
      cases.forEach((c, k) => {
        c.classList.toggle('ici', k === i); c.classList.toggle('apres', k === apres && k !== i);
        c.querySelectorAll('i').forEach((p, j) => p.classList.toggle('on', k === i && j <= tps));
      });
      if (!n) return;
      const perdu = oups.includes(mes) && tps >= 1;
      n.textContent = fini ? '✓' : tps + 1;
      m.textContent = fini ? g[0] : t < 0 ? 'Prêt ?' : perdu ? 'Oups !' : g[i];
      s.textContent = fini ? 'Fin' : apres >= 0 ? g[apres] : t < 0 ? '·' : 'Fin';
      boite.classList.toggle('oups', perdu);
    };
  };
  const eteindre = () => app.querySelectorAll('.case.ici,.case.apres').forEach((c) => c.classList.remove('ici', 'apres'));

  /* ---------- Navigation ---------- */
  let agir = {}, vue = null, touche = null;
  const montrer = (html, actions = {}, { nuit = false, focus = true } = {}) => {
    SON.stop(); agir = actions; touche = null;
    app.className = `app${nuit ? ' nuit' : ''}`; app.innerHTML = html;
    const h = app.querySelector('h1'); if (h && focus) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  };
  app.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return;
    const [nom, ...p] = b.dataset.a.split(':');
    if (nom === 'aller') return aller(p.join(':'));
    if (agir[nom]) agir[nom](p[0], b);
  });
  document.addEventListener('keydown', (ev) => { if (ev.code === 'Space' && touche && (ev.target === document.body || ev.target.tagName === 'H1')) { ev.preventDefault(); touche(); } });
  const aller = (id) => { const h = `#${id}`; if (location.hash === h) ouvrir(); else location.hash = h; };
  const ouvrir = () => {
    vue = location.hash.slice(1) || 'niveau';
    if (vue === 'concert') return concert();
    if (vue === 'fin') return objectifsRestants().length || faits.concert !== 'acquis' ? niveau() : finNiveau();
    const e = E[vue]; if (!e) return niveau();
    ({ cours, quiz, jouer, oups: jouer, couleur, intrus })[e.type](vue, e);
  };
  window.addEventListener('hashchange', ouvrir);
  // La suite : la première étape pas encore faite après celle-ci (on ne refait pas un exercice acquis).
  const suivante = (id) => ORDRE.slice(ORDRE.indexOf(id) + 1).find((x) => !fait(x)) || 'niveau';
  const haut = (id) => {
    const k = ORDRE.indexOf(id);
    return `<header class="haut"><button class="rond" data-a="aller:niveau" aria-label="Quitter l’étape">${ico('fermer')}</button><span class="barres" aria-hidden="true">${ORDRE.map((_, j) => `<i class="${j <= k ? 'ok' : ''}"></i>`).join('')}</span><small aria-label="Étape ${k + 1} sur ${ORDRE.length}">${k + 1}/${ORDRE.length}</small></header>`;
  };
  const objectifsRestants = () => NIVEAU.objectifs.filter((o) => !objOk(o));

  /* ---------- Le niveau ---------- */
  function niveau() {
    const prochaine = ORDRE.find((id) => !faits[id]) || ORDRE.find((id) => !fait(id));
    const ligne = (id) => {
      const e = E[id], etat = faits[id], c = fait(id) ? 'ok' : etat === 'revoir' ? 'revoir' : id === prochaine ? 'suite' : '';
      return `<button class="ligne" data-a="aller:${id}"><span class="puce ${c}">${ico(fait(id) ? 'coche' : etat === 'revoir' ? 'refaire' : ICONE[e.type], 18)}</span><span><small>${e.genre || 'Cours'} · ${e.duree} min${etat === 'revoir' ? ' · à revoir' : ''}</small><b>${e.titre}</b></span></button>`;
    };
    const debut = !Object.keys(faits).length;
    montrer(`<div class="corps" style="padding-top:22px"><div><p class="genre">${NIVEAU.etape} · Niveau ${NIVEAU.numero}</p><h1>${NIVEAU.nom}</h1></div>
      <p>${NIVEAU.promesse}</p>
      ${debut ? `<div class="note"><b class="t">Avant de commencer (environ ${NIVEAU.duree} minutes)</b><ul class="liste">${NIVEAU.avant.map((x) => `<li>${x}</li>`).join('')}<li>Le son du téléphone activé (pas en silencieux)</li></ul></div>` : ''}
      ${NIVEAU.objectifs.map((o) => { const ok = objOk(o), r = o.etapes.some((id) => faits[id] === 'revoir'); return `<section class="bloc obj"><h2><span>${o.nom}</span>${ok ? '<span class="pastille ok">Acquis</span>' : r ? '<span class="pastille revoir">À revoir</span>' : ''}</h2>${o.etapes.map(ligne).join('')}</section>`; }).join('')}
      <section class="bloc obj"><h2><span>Le concert</span>${faits.concert === 'acquis' ? '<span class="pastille ok">Réussi</span>' : ''}</h2>${ligne('concert')}</section>
      ${debut ? '' : lien('Effacer mes résultats (maquette)', 'zero')}</div>
      <div class="pied">${prochaine ? cta(debut ? 'Commencer' : 'Continuer', `aller:${prochaine}`, 'lecture') : cta('Revoir la fin du niveau', 'aller:fin', 'coche')}</div>`,
    { zero: () => { faits = {}; try { localStorage.removeItem(CLE); } catch { /* rien */ } niveau(); } });
  }

  /* ---------- Cours : une idée par carte ---------- */
  function cours(id, e) {
    let k = 0;
    const n = e.cartes.length + 1;
    const dessiner = () => {
      const c = e.cartes[k], v = c && c.visuel ? VISUELS[c.visuel]() : null;
      const corps = c
        ? `<div><p class="genre">Cours · ${k + 1} sur ${n}</p><h1>${c.titre}</h1></div><p>${c.texte}</p>${c.liste ? `<ol class="liste">${c.liste.map((x) => `<li>${x}</li>`).join('')}</ol>` : ''}${v ? v.html : ''}${c.note ? `<p class="note">${c.note}</p>` : ''}`
        : `<div><p class="genre">Cours · ${n} sur ${n}</p><h1>En deux phrases</h1></div><div class="note"><b class="t">À retenir</b><p>${e.retenir}</p></div><div class="note"><b class="t">L’erreur classique</b><p>${e.piege}</p></div><p class="doux">Tu pourras revenir à ce cours depuis chaque exercice.</p>`;
      montrer(`${haut(id)}<div class="corps">${corps}</div><div class="pied">${c ? cta('Continuer', 'plus') : cta('J’ai compris', 'compris', 'coche')}${k ? lien('Revenir en arrière', 'moins') : ''}</div>`, {
        plus: () => { k++; dessiner(); }, moins: () => { k--; dessiner(); },
        compris: () => { noter(id, 'vu'); aller(suivante(id)); }, ...(v ? v.actions : {}),
      });
      if (v && v.pret) v.pret();
    };
    dessiner();
  }

  // Un bouton qui joue puis redevient lui-même.
  const ecoute = (b, lancer) => {
    const deja = b.classList.contains('joue'); SON.stop(); eteindre();
    app.querySelectorAll('.sec.joue').forEach((x) => { x.classList.remove('joue'); x.querySelector('svg').outerHTML = ico('lecture'); });
    app.querySelectorAll('.bras .on').forEach((x) => x.classList.remove('on'));
    if (deja) return;
    b.classList.add('joue'); b.querySelector('svg').outerHTML = ico('stop');
    lancer(() => { if (b.isConnected) { b.classList.remove('joue'); b.querySelector('svg').outerHTML = ico('lecture'); eteindre(); app.querySelectorAll('.bras .on').forEach((x) => x.classList.remove('on')); } });
  };
  const jouerGrille = (g, o, bpm, finir) => SON.jouer(SON.partition({ grille: g, ...o }), { bpm, suivre: suivi(g, o.tours || 1, o.oups), finir });
  const VISUELS = {
    ecoute: () => ({ html: `${grille(GRILLES.douce)}${sec('Écouter', 'son')}`, actions: { son: (_, b) => ecoute(b, (f) => jouerGrille(GRILLES.douce, { style: 'quatre' }, 88, f)) } }),
    grille: () => ({ html: `${grille(GRILLES.lecture)}${compteur()}${sec('Écouter et suivre', 'son')}`, actions: { son: (_, b) => ecoute(b, (f) => jouerGrille(GRILLES.lecture, { style: 'un' }, 84, f)) } }),
    pivot: () => ({
      html: `<div class="bloc"><div class="grand">${diagramme('La')}</div></div><div class="duo">${['La', 'Ré', 'Mi'].map((a) => `<button class="sec" data-a="pose:${a}" aria-pressed="${a === 'La'}">${a}</button>`).join('')}</div><p class="doux" data-dit role="status">La : l’index est case 2, corde 3.</p>`,
      actions: { pose: (a, b) => {
        glisser(app.querySelector('.grand'), a); SON.accords([[ACCORDS[a].cases, 0]]);
        app.querySelectorAll('[data-a^=pose]').forEach((x) => { x.setAttribute('aria-pressed', x === b); x.classList.toggle('joue', x === b); });
        app.querySelector('[data-dit]').textContent = { La: 'La : l’index est case 2, corde 3.', 'Ré': 'Ré : l’index n’a pas bougé. Case 2, corde 3.', Mi: 'Mi : l’index a glissé case 1, toujours corde 3.' }[a];
      } },
      pret: () => app.querySelector('[data-a="pose:La"]').classList.add('joue'),
    }),
    tension: () => ({
      html: `${sec('La, Ré, Mi… et stop', 'stop')}${sec('La, Ré, Mi… et La', 'maison')}`,
      actions: {
        stop: (_, b) => ecoute(b, (f) => SON.jouer(SON.partition({ grille: g('La Ré Mi'), style: 'quatre', levee: 0, fin: false }), { bpm: 96, finir: f })),
        maison: (_, b) => ecoute(b, (f) => SON.jouer(SON.partition({ grille: g('La Ré Mi'), style: 'quatre', levee: 0 }), { bpm: 96, finir: f })),
      },
    }),
    versions: () => {
      // Quatre mesures : La, Ré, Mi, La. La faute est sur le Ré.
      const jeu = (arret) => {
        const ev = [], suite = ['La', 'Ré', 'Mi', 'La'], bat = (t) => ev.push([t, (b, x) => SON.baguette(b, x)]);
        const mesure = (nom, o, rate) => [0, 1, 2, 3].forEach((t) => ev.push([o + t, (b, x) => SON.gratter(b, x, ACCORDS[nom].cases, { vol: t ? 0.78 : 1, etouffe: rate && t < 3 })]));
        [-4, -3, -2, -1].forEach(bat);
        if (!arret) suite.forEach((a, i) => mesure(a, i * 4, i === 1));
        else {
          mesure('La', 0);
          ev.push([4, (b, x) => SON.gratter(b, x, ACCORDS['Ré'].cases, { etouffe: true })], [6.6, (b, x) => SON.gratter(b, x, ACCORDS['Ré'].cases, { etouffe: true, vol: 0.6 })], [8.3, (b, x) => SON.gratter(b, x, ACCORDS['Ré'].cases, { vol: 0.7 })]);
          mesure('Ré', 10.4); mesure('Mi', 14.4); mesure('La', 18.4);
        }
        const fin = arret ? 22.4 : 16; ev.push([fin, (b, x) => SON.gratter(b, x, ACCORDS.La.cases, { ecart: 0.02 })]);
        return (f) => SON.evenements(ev, fin, { bpm: 100, levee: 4, finir: f });
      };
      const a = jeu(true), c = jeu(false);
      return { html: `${sec('Je m’arrête pour corriger', 'arret')}${sec('Je continue', 'continue')}`, actions: { arret: (_, b) => ecoute(b, a), continue: (_, b) => ecoute(b, c) } };
    },
    bras: () => ({
      html: `<div class="bloc bras" aria-label="Huit coups vers le bas ; trois sont étouffés">${[1, 2, 3, 4, 1, 2, 3, 4].map((n, i) => `<span class="${i > 0 && i < 4 ? 'vide' : ''}">↓<small>${n}</small></span>`).join('')}</div><p class="doux">Les flèches pâles : cordes étouffées. Le bras, lui, n’a pas bougé.</p>${sec('Écouter', 'son')}`,
      actions: { son: (_, b) => ecoute(b, (f) => { const s = [...app.querySelectorAll('.bras span')]; SON.jouer(SON.partition({ grille: g('Ré La'), oups: [0], orchestre: 'clic', fin: false }), { bpm: 84, suivre: (p) => s.forEach((x, i) => x.classList.toggle('on', i === Math.floor(p))), finir: f }); }) },
    }),
    secours: () => ({ html: `${grille(g('La Ré Mi La'))}${compteur()}${sec('Voir et écouter', 'son')}`, actions: { son: (_, b) => ecoute(b, (f) => jouerGrille(g('La Ré Mi La'), { oups: [1], orchestre: 'clic' }, 80, f)) } }),
    avance: () => ({
      html: `<div class="bloc bande"><div>1<small>La sonne</small></div><div>2<small>La sonne</small></div><div>3<small>La sonne</small></div><div class="part">4<small>la main part</small></div><div class="un">1<small>Ré est là</small></div></div>${sec('Écouter ce changement', 'son')}`,
      actions: { son: (_, b) => ecoute(b, (f) => {
        const vide = [null, 0, 0, 0, 0, 0], ev = [-4, -3, -2, -1].map((t) => [t, (x, t0) => SON.baguette(x, t0)]);
        ['La', 'Ré', 'La', 'Ré'].forEach((a, i) => [0, 1, 2, 3].forEach((t) => ev.push([i * 4 + t, (x, t0) => SON.gratter(x, t0, t === 3 ? vide : ACCORDS[a].cases, { vol: t === 3 ? 0.5 : t ? 0.78 : 1 })])));
        ev.push([16, (x, t0) => SON.gratter(x, t0, ACCORDS.La.cases)]);
        SON.evenements(ev, 16, { bpm: 92, levee: 4, finir: f });
      }) },
    }),
    bascule: () => {
      let nom = 'La'; const op = { doigts: false, note: [4] };
      return { html: `<div class="bloc"><div class="grand">${diagramme('La', op)}</div></div>${sec('Passer de La à La m', 'change', 'refaire')}<p class="doux" data-dit role="status">Touche le bouton plusieurs fois, et écoute la corde 2.</p>`, actions: { change: () => { nom = nom === 'La' ? 'La m' : 'La'; glisser(app.querySelector('.grand'), nom, op); SON.accords([[ACCORDS[nom].cases, 0]]); app.querySelector('[data-dit]').textContent = nom === 'La' ? 'La, majeur : corde 2, case 2.' : 'La m, mineur : corde 2, case 1.'; } } };
    },
    couleurs: () => ({
      html: `<div class="choix deux">${['La', 'La m', 'Ré', 'Ré m', 'Mi', 'Mi m'].map((a) => `<button data-a="un:${a}" style="min-height:62px">${a}</button>`).join('')}</div><p class="doux">À gauche les majeurs, à droite les mineurs. Compare-les deux par deux. (Ré m, tu l’apprendras plus tard.)</p>`,
      actions: { un: (a, b) => { SON.accords([[ACCORDS[a].cases, 0]]); app.querySelectorAll('.choix button').forEach((x) => x.classList.toggle('pris', x === b)); } },
    }),
    tierce: () => ({ html: `${sec('La : 1, 2, 3, puis l’accord', 'maj')}${sec('La m : 1, 2, 3, puis l’accord', 'min')}`, actions: { maj: () => indice('La'), min: () => indice('La m') } }),
  };
  // Les trois notes l'une après l'autre (la couleur est au milieu), puis l'accord.
  const TROIS = { La: 57, 'Ré': 50, Mi: 52 };
  const indice = (nom) => {
    const r = TROIS[nom.replace(' m', '')], n = [r, r + (nom.endsWith(' m') ? 3 : 4), r + 7];
    SON.evenements([...n.map((m, i) => [i * 0.7, (b, x) => { const v = Array(6).fill(null); v[3 + i] = m - SON.VIDE[3 + i]; SON.gratter(b, x, v, { vol: 1.5 }); }]), [2.3, (b, x) => SON.gratter(b, x, ACCORDS[nom].cases)]], 4, { bpm: 60 });
  };

  /* ---------- Fin d'un exercice ---------- */
  function fini(id, ok, detail) {
    const e = E[id], o = NIVEAU.objectifs.find((x) => x.etapes.includes(id)), avant = objOk(o);
    if (ok) noter(id, 'acquis'); else noter(id, 'revoir');
    const complet = ok && !avant && objOk(o);
    montrer(`${haut(id)}<div class="corps"><div class="centre"><span class="sceau ${ok ? '' : 'revoir'}">${ico(ok ? 'coche' : 'refaire', 44)}</span><h1>${complet ? 'Objectif acquis' : ok ? 'C’est acquis' : 'Pas encore, et c’est normal'}</h1><p>${complet ? o.nom : detail}</p>${ok ? '' : '<p class="doux">Tu peux continuer : cet exercice t’attendra avant le concert.</p>'}</div></div>
      <div class="pied">${ok ? cta('Continuer', 'suite') : cta('Réessayer', 'encore', 'refaire')}${ok ? '' : `<div class="duo">${e.cours ? sec('Revoir le cours', `aller:${e.cours}`, 'cours') : ''}${sec('Passer', 'suite', 'suite')}</div>`}</div>`,
    { suite: () => aller(suivante(id)), encore: () => aller(id) });
  }
  const passer = (id) => { noter(id, 'revoir'); aller(suivante(id)); };

  /* ---------- Quiz : questions écrites, et questions fabriquées avec le son ---------- */
  function quiz(id, e) {
    const Q = e.questions, G = GRILLES.lecture, resultats = [];
    let dejaArret = 0;
    const question = (k) => {
      const q = Q[k];
      const entete = `<div><p class="genre">${e.genre} · question ${k + 1} sur ${Q.length}</p><h1 style="font-size:21px">${q.arret ? 'La musique s’arrête. Touche la case où elle s’est arrêtée.' : q.q}</h1></div>`;
      const pts = `<div class="points" aria-label="${resultats.filter(Boolean).length} bonnes réponses">${Q.map((_, i) => `<i class="${resultats[i] === undefined ? '' : resultats[i] ? 'ok' : 'non'}"></i>`).join('')}</div>`;
      const repondre = (juste, exp) => {
        resultats[k] = juste;
        const c = app.querySelector('.corps'); c.insertAdjacentHTML('beforeend', `<div class="note" role="status"><b class="t">${juste ? 'Juste' : 'Pas tout à fait'}</b><p>${exp}</p></div>`); c.scrollTop = 1e4;
        app.querySelector('.points').children[k].className = juste ? 'ok' : 'non';
        const fin = k === Q.length - 1;
        app.querySelector('.pied').innerHTML = cta(fin ? 'Voir le résultat' : 'Continuer', 'suite');
        agir.suite = () => { if (!fin) return question(k + 1); const n = resultats.filter(Boolean).length; fini(id, n >= e.seuil, `${n} bonnes réponses sur ${Q.length}. Il en faut ${e.seuil}.`); };
        app.querySelector('.pied button').focus({ preventScroll: true });
      };
      const pied = `<div class="pied">${lien('Passer pour l’instant', 'passer')}</div>`;
      if (q.arret) {
        let cible; do { cible = q.arret[0] + hasard(q.arret[1] - q.arret[0] + 1); } while (cible === dejaArret); dejaArret = cible;
        let pret = false, repondu = false;
        montrer(`${haut(id)}<div class="corps">${entete}${pts}${grille(G, { touche: true })}${sec('Lancer la musique', 'son')}<p class="doux" data-dit role="status">Quatre coups de baguette, puis la première case. Compte 1, 2, 3, 4.</p></div>${pied}`, {
          passer: () => passer(id),
          son: (_, b) => ecoute(b, (f) => SON.jouer({ ...SON.partition({ grille: G, style: 'quatre', coupe: cible, fin: false }), queue: 0 }, { bpm: 112, finir: () => { f(); SON.stop(); pret = true; const d = app.querySelector('[data-dit]'); if (d) d.textContent = 'Stop ! C’était quelle case ? Tu peux réécouter.'; } })),
          case: (i, b) => {
            if (repondu) return;
            if (!pret) { app.querySelector('[data-dit]').textContent = 'Écoute d’abord la musique jusqu’à l’arrêt.'; return; }
            repondu = true; SON.stop(); const juste = +i === cible - 1;
            if (!juste) b.classList.add('faux'); app.querySelectorAll('.case')[cible - 1].classList.add('bon');
            app.querySelector('[data-a=son]').remove(); app.querySelector('[data-dit]').remove();
            repondre(juste, `La musique s’est arrêtée à la case ${cible}, sur ${G[cible - 1]}. ${juste ? 'Tu suis bien la grille.' : 'Pose le doigt sur l’écran et avance d’une case à chaque « 1 ».'}`);
          },
        });
        return;
      }
      const choix = melange([q.bon, ...q.faux]);
      montrer(`${haut(id)}<div class="corps">${entete}${pts}${grille(G, { classes: q.marque ? { [q.marque - 1]: 'ici' } : {} })}<div class="choix">${choix.map((c, i) => `<button data-a="rep:${i}">${c}</button>`).join('')}</div></div>${pied}`, {
        passer: () => passer(id),
        rep: (i, b) => {
          const bs = [...app.querySelectorAll('.choix button')], juste = choix[i] === q.bon;
          bs.forEach((x, j) => { x.disabled = true; if (choix[j] === q.bon) x.classList.add('bon'); }); if (!juste) b.classList.add('faux');
          repondre(juste, q.exp);
        },
      });
    };
    question(0);
  }

  /* ---------- À la guitare : la grille avance, l'utilisateur joue ---------- */
  function jouer(id, e) {
    const g = GRILLES[e.grille]; let bpm = e.bpm, guide = e.guide, essais = 0, enJeu = false;
    // Quatre erreurs annoncées, jamais au début, à la fin, ni deux de suite : il faut une mesure pour revenir.
    const tirer = () => { const r = []; [[1, 3], [5, 6], [8, 10], [12, 13]].forEach(([a, b]) => r.push(a + hasard(b - a + 1))); return r; };
    const pied = () => {
      const p = app.querySelector('.pied');
      p.innerHTML = enJeu ? cta('Arrêter', 'jeu', 'stop')
        : !essais ? `${cta('Lancer la musique', 'jeu', 'lecture')}${lien('Je n’ai pas ma guitare', 'passer')}`
          : e.type === 'oups' ? `<p style="text-align:center;font-weight:800">Combien de retours pile sur le 1 ?</p><div class="duo">${[0, 1, 2, 3, 4].map((n) => `<button class="sec" data-a="retours:${n}">${n}</button>`).join('')}</div>${lien('Rejouer', 'jeu')}`
            : `<div class="duo"><button class="sec" data-a="non">Pas encore</button>${cta('C’est acquis', 'oui', 'coche')}</div>${lien('Rejouer', 'jeu')}`;
    };
    const fin = () => { enJeu = false; essais++; eteindre(); if (app.querySelector('.compte')) { app.querySelector('.compte').classList.remove('oups'); pied(); app.querySelector('.reglages').hidden = false; } };
    const jeu = () => {
      if (enJeu) { SON.stop(); return fin(); }
      enJeu = true; pied(); app.querySelector('.reglages').hidden = true;
      const oups = e.type === 'oups' ? tirer() : [];
      app.querySelector('.compte').scrollIntoView({ block: 'center' });
      SON.jouer(SON.partition({ grille: g, tours: e.tours, style: e.style, guide, oups, levee: 8 }), { bpm, suivre: suivi(g, e.tours, oups), finir: fin });
    };
    montrer(`${haut(id)}<div class="corps"><div><p class="genre">${e.genre}</p><h1>${e.titre}</h1></div><p>${e.consigne}</p>${compteur()}${grille(g)}
      <div class="reglages"><div class="bloc tempo"><button class="rond" data-a="t:-4" aria-label="Plus lent">${ico('moins')}</button><span><b data-t>${bpm}</b><small>${e.but > e.bpm ? `${e.bpm} suffit · ${e.but} si tu veux plus` : `battements par minute · ${e.bpm} suffit`}</small></span><button class="rond" data-a="t:4" aria-label="Plus vite">${ico('plus')}</button></div>
      <button class="bascule" role="switch" aria-checked="${guide}" data-a="guide"><i></i>La guitare de l’app joue avec moi</button>
      <p class="note">${e.conseil}</p>
      <div class="bloc schemas">${['La', 'Ré', 'Mi'].map((a) => diagramme(a)).join('')}</div>
      <div><h2>C’est acquis quand</h2><ul class="liste">${e.criteres.map((c) => `<li>${c}</li>`).join('')}</ul></div>
      ${lien('Revoir le cours', `aller:${e.cours}`)}</div></div><div class="pied"></div>`, {
      jeu, passer: () => passer(id),
      t: (d) => { bpm = Math.min(120, Math.max(40, bpm + +d)); app.querySelector('[data-t]').textContent = bpm; },
      guide: (_, b) => { guide = !guide; b.setAttribute('aria-checked', guide); },
      oui: () => fini(id, true, 'Un acquis reste acquis.'),
      retours: (n) => (+n >= e.seuil ? fini(id, true, `${n} retours sur 4 : tu sais te rattraper.`) : aide(id, e, n)),
      non: () => aide(id, e),
    });
    touche = jeu; pied();
  }
  // « Pas encore » : une question, une seule chose à travailler.
  function aide(id, e) {
    const liste = () => montrer(`${haut(id)}<div class="corps"><div><p class="genre">Pas encore</p><h1>Qu’est-ce qui coince ?</h1></div><div class="choix">${NIVEAU.aide.map((a, i) => `<button data-a="cas:${i}">${a[0]}</button>`).join('')}</div></div><div class="pied">${lien('Passer pour l’instant', 'passer')}</div>`,
      { passer: () => passer(id), cas });
    const cas = (i) => {
      const [t, commun, d] = NIVEAU.aide[i], conseil = (e.aide || {})[i] || commun; noter(id, 'revoir');
      montrer(`${haut(id)}<div class="corps"><div><p class="genre">Une seule chose à la fois</p><h1>${t}</h1></div><p class="note">${conseil}</p>${d ? `<p class="doux">Au prochain essai, le tempo baisse à ${Math.max(40, e.bpm + d)}.</p>` : ''}</div><div class="pied">${cta('Réessayer', 'encore', 'refaire')}${lien('Passer pour l’instant', 'passer')}</div>`,
        { passer: () => passer(id), encore: () => jouer(id, { ...e, bpm: Math.max(40, e.bpm + d) }) });
    };
    liste();
  }

  /* ---------- À l'oreille ---------- */
  const NOMS = ['La', 'Ré', 'Mi'], dit = (a) => (a.endsWith(' m') ? `${a.replace(' m', '')} mineur` : `${a} majeur`);
  function couleur(id, e) {
    // Autant de majeurs que de mineurs, jamais plus de trois fois la même couleur de suite.
    let suite; do { suite = melange(Array.from({ length: e.tours }, (_, i) => i % 2)); } while (suite.some((x, i) => i > 2 && x === suite[i - 1] && x === suite[i - 2] && x === suite[i - 3]));
    const tirage = suite.map((m, i) => (i < 4 ? 'La' : NOMS[hasard(3)]) + (m ? ' m' : '')), res = [];
    const tour = (k) => {
      const a = tirage[k], maj = !a.endsWith(' m'), autre = maj ? `${a} m` : a.replace(' m', '');
      const jouerSon = () => SON.accords([[ACCORDS[a].cases, 0]]);
      montrer(`${haut(id)}<div class="corps"><div><p class="genre">${e.genre} · accord ${k + 1} sur ${e.tours}</p><h1>${e.titre}</h1></div><p>${e.consigne}</p><div class="points">${tirage.map((_, i) => `<i class="${res[i] === undefined ? '' : res[i] ? 'ok' : 'non'}"></i>`).join('')}</div>${sec('Réécouter', 'son')}
        <div class="choix deux"><button data-a="rep:1">Majeur</button><button data-a="rep:0">Mineur</button></div>${lien('Un indice : les trois notes', 'indice')}</div><div class="pied">${lien('Passer pour l’instant', 'passer')}</div>`, {
        son: jouerSon, indice: () => indice(a), passer: () => passer(id), compare: () => SON.accords([[ACCORDS[a].cases, 0], [ACCORDS[autre].cases, 1.8]]),
        rep: (v, b) => {
          const juste = !!+v === maj; res[k] = juste;
          app.querySelectorAll('.choix button').forEach((x) => { x.disabled = true; if (!!+x.dataset.a.slice(4) === maj) x.classList.add('bon'); }); if (!juste) b.classList.add('faux');
          app.querySelector('.points').children[k].className = juste ? 'ok' : 'non';
          const c = app.querySelector('.corps'); c.insertAdjacentHTML('beforeend', `<div class="note" role="status"><b class="t">${juste ? 'Juste' : 'Pas tout à fait'}</b><p>C’était ${dit(a)}.</p></div>${sec(`Comparer ${a} et ${autre}`, 'compare')}`); c.scrollTop = 1e4;
          const fin = k === e.tours - 1; app.querySelector('.pied').innerHTML = cta(fin ? 'Voir le résultat' : 'Continuer', 'suite');
          agir.suite = () => { if (!fin) return tour(k + 1); const n = res.filter(Boolean).length; fini(id, n >= e.seuil, `${n} bonnes réponses sur ${e.tours}. Il en faut ${e.seuil}.`); };
          app.querySelector('.pied button').focus({ preventScroll: true });
        },
      });
      if (k) jouerSon(); // le premier son attend un geste : les navigateurs l'exigent
      else app.querySelector('[data-a=son]').innerHTML = `${ico('lecture')}Écouter l’accord`;
    };
    tour(0);
  }
  function intrus(id, e) {
    const res = [];
    const tour = (k) => {
      // Deux tours sur un seul accord de base, puis les accords changent aussi de hauteur.
      const maj = !!hasard(2), place = hasard(4), base = NOMS[hasard(3)];
      const sons = [0, 1, 2, 3].map((i) => (k < 2 ? base : NOMS[(i + hasard(2)) % 3]) + ((i === place) === maj ? ' m' : ''));
      let choix = -1, repondu = false; const L4 = ['A', 'B', 'C', 'D'];
      const tout = () => { const bs = [...app.querySelectorAll('.choix button')]; SON.accords(sons.map((a, i) => [ACCORDS[a].cases, i * 1.7]), { suivre: (p) => bs.forEach((b, i) => b.classList.toggle('pris', p < 6.8 ? i === Math.floor(p / 1.7) : i === choix)) }); };
      montrer(`${haut(id)}<div class="corps"><div><p class="genre">${e.genre} · tour ${k + 1} sur ${e.tours}</p><h1>${e.titre}</h1></div><p>${e.consigne}</p><div class="points">${Array.from({ length: e.tours }, (_, i) => `<i class="${res[i] === undefined ? '' : res[i] ? 'ok' : 'non'}"></i>`).join('')}</div>${sec('Écouter les quatre', 'tout')}
        <div class="choix deux">${sons.map((_, i) => `<button data-a="un:${i}" aria-label="Accord ${L4[i]}">${L4[i]}</button>`).join('')}</div><p class="doux">Touche une lettre pour la réécouter et la choisir.</p></div><div class="pied">${lien('Passer pour l’instant', 'passer')}</div>`, {
        tout, passer: () => passer(id),
        un: (i, b) => {
          SON.accords([[ACCORDS[sons[i]].cases, 0]]); if (repondu) return;
          choix = +i; app.querySelectorAll('.choix button').forEach((x) => x.classList.toggle('pris', x === b));
          app.querySelector('.pied').innerHTML = cta(`L’intrus, c’est ${L4[i]}`, 'valider', 'coche');
        },
        valider: () => {
          SON.stop(); repondu = true; const juste = choix === place; res[k] = juste;
          app.querySelectorAll('.choix button').forEach((x, i) => { x.classList.remove('pris'); x.innerHTML = `${L4[i]}<br><small style="font-size:14px">${dit(sons[i])}</small>`; if (i === place) x.classList.add('bon'); else if (i === choix) x.classList.add('faux'); });
          app.querySelector('.points').children[k].className = juste ? 'ok' : 'non';
          const c = app.querySelector('.corps'); c.insertAdjacentHTML('beforeend', `<div class="note" role="status"><b class="t">${juste ? 'Juste' : 'Pas tout à fait'}</b><p>L’intrus était ${L4[place]} : le seul ${maj ? 'mineur' : 'majeur'}. Tu peux tous les réécouter.</p></div>`); c.scrollTop = 1e4;
          const fin = k === e.tours - 1; app.querySelector('.pied').innerHTML = cta(fin ? 'Voir le résultat' : 'Continuer', 'suite');
          agir.suite = () => { if (!fin) return tour(k + 1); const n = res.filter(Boolean).length; fini(id, n >= e.seuil, `${n} bonnes réponses sur ${e.tours}. Il en faut ${e.seuil}.`); };
        },
      });
      if (k) tout();
    };
    tour(0);
  }

  /* ---------- Le concert ---------- */
  let reglage = { style: 'quatre', bpm: E.concert.bpm, guide: false };
  function concert() {
    const e = E.concert, reste = objectifsRestants(), G = GRILLES[e.grille];
    if (reste.length) {
      const aRevoir = reste.flatMap((o) => o.etapes.filter((id) => E[id].type !== 'cours' && faits[id] !== 'acquis'));
      return montrer(`${haut('concert')}<div class="corps"><div class="affiche"><small>Concert</small><h1>${e.titre}</h1></div><h2>Encore ${aRevoir.length > 1 ? `${aRevoir.length} exercices` : 'un exercice'} avant de monter sur scène</h2><section class="bloc obj" style="padding-top:0">${aRevoir.map((id) => `<button class="ligne" data-a="aller:${id}"><span class="puce revoir">${ico(ICONE[E[id].type], 18)}</span><span><small>${E[id].genre} · ${E[id].duree} min</small><b>${E[id].titre}</b></span></button>`).join('')}</section><p class="doux">Pour le concert, tout doit être acquis. Ce que tu as déjà réussi reste réussi.</p></div><div class="pied">${cta('M’entraîner', `aller:${aRevoir[0]}`, 'guitare')}${lien('Revenir au niveau', 'aller:niveau')}</div>`);
    }
    montrer(`${haut('concert')}<div class="corps"><div class="affiche"><small>Ce soir</small><h1>${e.titre}</h1><p>${e.intro}</p></div>
      ${grille(G)}<p class="doux">${e.declic} Tu la joueras deux fois.</p>${sec('Écouter le morceau', 'son')}
      <div><h2 style="margin-bottom:8px">Comment tu joues ?</h2><div class="choix" role="radiogroup" aria-label="Façon de jouer">${e.styles.map(([k, n]) => `<button role="radio" data-a="style:${k}" aria-checked="${k === reglage.style}" class="${k === reglage.style ? 'pris' : ''}">${n}</button>`).join('')}</div><p class="doux" style="margin-top:6px">Les trois comptent autant. Choisis celle que tu tiens jusqu’au bout.</p></div>
      <div class="bloc tempo"><button class="rond" data-a="t:-4" aria-label="Plus lent">${ico('moins')}</button><span><b data-t>${reglage.bpm}</b><small>battements par minute · dès 60</small></span><button class="rond" data-a="t:4" aria-label="Plus vite">${ico('plus')}</button></div>
      <button class="bascule" role="switch" aria-checked="${reglage.guide}" data-a="guide"><i></i>La guitare de l’app joue avec moi</button></div>
      <div class="pied">${cta('Monter sur scène', 'scene', 'concert')}</div>`, {
      son: (_, b) => ecoute(b, (f) => jouerGrille(G, { style: reglage.style, orchestre: 'fanfare', melodie: SAINTS }, reglage.bpm, f)),
      style: (k, b) => { SON.stop(); eteindre(); reglage.style = k; app.querySelectorAll('[role=radio]').forEach((x) => { x.classList.toggle('pris', x === b); x.setAttribute('aria-checked', x === b); }); const s = app.querySelector('.sec.joue'); if (s) { s.classList.remove('joue'); s.querySelector('svg').outerHTML = ico('lecture'); } },
      t: (d) => { reglage.bpm = Math.min(132, Math.max(60, reglage.bpm + +d)); app.querySelector('[data-t]').textContent = reglage.bpm; },
      guide: (_, b) => { reglage.guide = !reglage.guide; b.setAttribute('aria-checked', reglage.guide); },
      scene: () => scene(e, G),
    });
  }
  function scene(e, G) {
    let clavier;
    const bilan = (bout) => {
      montrer(`${haut('concert')}<div class="corps scene"><div style="text-align:center"><p class="genre">${bout ? 'Le public applaudit' : 'Concert interrompu'}</p><h1>${bout ? 'Tu es allé au bout. Alors ?' : 'On la refait ?'}</h1></div>${bout ? `<div class="bloc"><h2>Le concert est réussi si</h2><ul class="liste">${e.criteres.map((c) => `<li>${c}</li>`).join('')}</ul></div>` : '<p style="text-align:center">Baisse un peu le tempo, ou passe à un coup par mesure. L’important, c’est d’arriver à la fin.</p>'}</div>
        <div class="pied">${bout ? `${cta('Oui, réussi', 'oui', 'coche')}${lien('Pas encore, je rejoue', 'encore')}` : `${cta('Changer les réglages', 'encore', 'refaire')}${lien('Revenir au niveau', 'aller:niveau')}`}</div>`,
      { oui: () => { noter('concert', 'acquis'); aller('fin'); }, encore: () => { if (!bout) return concert(); noter('concert', 'revoir'); concert(); } }, { nuit: true });
      if (bout) { SON.reveiller(); SON.evenements([[0, (b, x) => SON.bravo(b, x)]], 3, { bpm: 60 }); }
    };
    montrer(`<header class="haut"><button class="rond" data-a="quitter" aria-label="Arrêter le concert">${ico('fermer')}</button><span style="flex:1;text-align:center;font-weight:800;padding-right:54px">${e.titre}</span></header>
      <div class="corps scene">${compteur()}${grille(G)}<p class="doux" style="text-align:center" data-tour>Huit coups de baguette, puis c’est à toi.</p></div><div class="pied"><p class="doux" style="text-align:center;min-height:44px">Une erreur ? Continue. Vise le prochain 1.</p></div>`,
    { quitter: () => bilan(false) }, { nuit: true });
    const avance = suivi(G, e.tours);
    clavier = app.querySelector('[data-tour]');
    SON.jouer(SON.partition({ grille: G, tours: e.tours, style: reglage.style, guide: reglage.guide, orchestre: 'fanfare', melodie: SAINTS, levee: 8 }), {
      bpm: reglage.bpm, finir: () => bilan(true),
      suivre: (p) => { avance(p); if (p >= 0) { const t = p >= 128 ? 'Laisse sonner…' : p >= 64 ? 'Deuxième tour, le dernier' : 'Premier tour'; if (clavier.textContent !== t) clavier.textContent = t; } },
    });
  }
  function finNiveau() {
    const e = E.concert;
    montrer(`<div class="corps" style="padding-top:26px"><div class="affiche"><span class="sceau" style="background:#ffc552;color:#241d45">${ico('concert', 48)}</span><small>Niveau ${NIVEAU.numero} réussi</small><h1>Tu accompagnes un morceau entier</h1></div>
      <section class="bloc"><h2>Maintenant, tu sais</h2><ul class="liste">${NIVEAU.objectifs.map((o) => `<li>${o.nom}</li>`).join('')}</ul></section>
      <section class="bloc"><h2>Avec ces accords, tu peux jouer…</h2><ul class="titres">${e.suggestions.map(([t, a]) => `<li>${t}<small>${a}</small></li>`).join('')}</ul></section>
      <p class="note"><b class="t">Demain, cinq minutes</b>Rejoue la grille des <i>Saints</i>, une seule fois, sans t’arrêter.</p>
      <section class="bloc"><p class="genre">Nouvelle étape ouverte : ${e.suite.etape}</p><h2>Ensuite : ${e.suite.niveau}</h2></section></div>
      <div class="pied">${cta('Revenir au niveau', 'aller:niveau', 'coche')}${lien('Rejouer le concert', 'aller:concert')}</div>`);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { const b = app.querySelector('[data-a=quitter]'); if (b) b.click(); else if (touche && SON.enCours()) touche(); else SON.stop(); } });
  ouvrir();
})();
