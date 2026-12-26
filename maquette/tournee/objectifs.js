/* Niveau → objectif → étape : l'organisation validée dans docs/produit/parcours-niveau.md.
   Un bloc = un cours (facultatif) puis des exercices. Seuls les exercices valident. */
(() => {
  const ico = (n, t) => AIDE.icone(n, t);

  /* ---------- Progression ---------- */
  const acquis = () => (typeof window === 'undefined' ? new Set() : (window.ACQUIS = window.ACQUIS || new Set()));
  // Les étapes d'un objectif, à plat : cours puis exercices, bloc après bloc.
  const etapes = (n, i) => PROGRAMME[n - 1].objectifs[i].blocs.flatMap((b, j) => [
    ...(b.cours ? [{ bloc: j, cours: b.cours }] : []),
    ...b.exercices.map((ex) => ({ bloc: j, ex })),
  ]).map((e, k) => ({ ...e, k, cle: `${n}-${i}-${k}` }));
  // Au niveau courant : deux objectifs déjà acquis (audition), un entamé, un à faire.
  const faite = (D, n, i, k) => n < D.niveauCourant || (n === D.niveauCourant && (i === 0 || i === 2 || (i === 1 && k < 2))) || acquis().has(`${n}-${i}-${k}`);
  const bilanObjectif = (D, n, i) => {
    const ex = etapes(n, i).filter((e) => e.ex);
    const faits = ex.filter((e) => faite(D, n, i, e.k)).length;
    return { faits, total: ex.length, fait: faits === ex.length };
  };
  const prochaine = (D, n, i) => etapes(n, i).find((e) => !faite(D, n, i, e.k));
  const lire = (D, p) => {
    const [n, i, k] = String(p || '').split('.')[0].split('-').map(Number);
    return { n: n || D.niveauCourant, i: i || 0, k: k || 0 };
  };
  if (typeof document !== 'undefined') {
    // Avant que la page ne se redessine : on note ce qui vient d'être fait.
    document.addEventListener('click', (ev) => { const t = ev.target.closest('[data-valide]'); if (t && !t.closest('.grille')) acquis().add(t.dataset.valide); }, true);
  }

  const palier = (n) => (n <= 6 ? 'Premiers pas' : n <= 12 ? 'S’accompagner' : 'S’ouvrir le manche');
  const GENRE = { jouer: ['manche', 'À la guitare'], quiz: ['theorie', 'Quiz'], ecoute: ['oreille', 'À l’oreille'], rythme: ['rythme', 'Rythme'], chrono: ['metronome', 'Chrono'], manche: ['manche', 'Sur le manche'] };
  const maj = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const base = (v) => `.v-${v}{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-${v} .u-corps{padding:0 16px 16px}
.v-${v} .pied{flex:none;padding:10px 16px 16px;display:flex;flex-direction:column;gap:6px}
.v-${v} .second{display:block;width:100%;min-height:44px;text-align:center;font-weight:800;color:var(--doux)}`;

  /* ---------- 1. Le niveau : ce qu'on attend, où l'on en est ---------- */
  ECRAN('niveau', [{
    id: 'niveau', nom: 'Le niveau', idee: 'Ce qu’il faut savoir pour valider le niveau. Le réussi monte en haut, grisé et coché ; le reste dessous.',
    html: (D, p) => {
      const n = +p || D.niveauCourant, N = PROGRAMME[n - 1];
      const obj = N.objectifs.map((o, i) => ({ o, i, ...bilanObjectif(D, n, i) }));
      const faits = obj.filter((x) => x.fait), restent = obj.filter((x) => !x.fait);
      const ligne = (x, ici) => `<button class="obj${x.fait ? ' ok' : ''}${ici ? ' ici' : ''}" data-go="objectif:${n}-${x.i}">
        <span class="marque">${x.fait ? ico('coche', 20) : x.i + 1}</span>
        <span class="t"><b>${maj(x.o.texte)}</b><small>${x.faits} sur ${x.total} exercice${x.total > 1 ? 's' : ''}</small></span>${ico('suite', 18)}</button>`;
      return `${UI.tete(N.nom, { sur: `Niveau ${n} · ${palier(n)}`, retour: 'cours' })}
<div class="u-corps">
  <div class="jauge" aria-hidden="true">${obj.map((x) => `<i class="${x.fait ? 'ok' : ''}"></i>`).join('')}</div>
  <h3>Pour valider ce niveau, tu dois savoir :</h3>
  ${faits.map((x) => ligne(x)).join('')}${restent.map((x, k) => ligne(x, k === 0)).join('')}
</div>
<div class="pied">${restent.length
    ? `<button class="u-cta" data-go="objectif:${n}-${restent[0].i}">${ico('lecture', 18)}Continuer</button>`
    : `<button class="u-cta" data-go="cours">${ico('coche', 18)}Niveau réussi : reprendre la route</button>`}</div>`;
    },
    css: `${base('niveau')}
.v-niveau .jauge{display:flex;gap:4px}
.v-niveau .jauge i{flex:1;height:8px;border-radius:8px;background:var(--ligne)}
.v-niveau .jauge i.ok{background:var(--accent2)}
.v-niveau h3{font-size:17px;font-weight:800;margin:18px 0 10px}
.v-niveau .obj{display:flex;align-items:center;gap:12px;width:100%;min-height:72px;margin-bottom:8px;padding:12px;background:var(--carte);border:2px solid var(--ligne);border-radius:var(--rayon)}
.v-niveau .obj.ici{border-color:var(--accent)}
.v-niveau .obj.ok{background:transparent;color:var(--doux)}
.v-niveau .marque{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--fond2);font:800 18px var(--titre)}
.v-niveau .obj.ici .marque{background:var(--accent);color:var(--sur-accent)}
.v-niveau .obj.ok .marque{background:var(--accent2);color:#fff}
.v-niveau .t{flex:1;min-width:0}
.v-niveau .t b{display:block;font-size:15px;line-height:1.25}
.v-niveau .t small{display:block;margin-top:2px;font-size:12px;font-weight:700;color:var(--doux)}
.v-niveau .obj>svg{flex:none;color:var(--doux)}`,
  }]);

  /* ---------- 2. L'objectif : un chemin de blocs « cours puis exercices » ---------- */
  ECRAN('objectif', [{
    id: 'objectif', nom: 'L’objectif', idee: 'Un chemin de blocs : le cours, puis ses exercices. Un bloc réussi se grise en entier, sans changer de place.',
    html: (D, p) => {
      const { n, i } = lire(D, p), o = PROGRAMME[n - 1].objectifs[i], liste = etapes(n, i), suite = prochaine(D, n, i);
      const blocs = o.blocs.map((b, j) => {
        const dedans = liste.filter((e) => e.bloc === j);
        const fini = dedans.filter((e) => e.ex).every((e) => faite(D, n, i, e.k));
        return `<section class="bloc${fini ? ' ok' : ''}${suite && suite.bloc === j ? ' ici' : ''}">${dedans.map((e) => {
          const ok = fini || faite(D, n, i, e.k), [icone, genre] = e.cours ? ['cours', `Cours · ${e.cours.duree} min`] : GENRE[e.ex.type];
          return `<button class="etp${ok ? ' fait' : ''}${suite && suite.k === e.k ? ' suivant' : ''}" data-go="etape:${e.cle}">
            <span class="rond">${ico(ok ? 'coche' : icone, 18)}</span><span class="t"><small>${genre}</small><b>${e.cours ? e.cours.titre : e.ex.titre}</b></span></button>`;
        }).join('')}</section>`;
      }).join('');
      const commence = liste.some((e) => faite(D, n, i, e.k));
      return `${UI.tete(maj(o.texte), { sur: `Niveau ${n} · Objectif ${i + 1}`, retour: `niveau:${n}` })}
<div class="u-corps">${blocs}</div>
<div class="pied">${suite
    ? `<button class="u-cta" data-go="etape:${suite.cle}">${ico('lecture', 18)}${commence ? 'Reprendre' : 'Commencer'}</button>`
    : `<button class="u-cta" data-go="niveau:${n}">${ico('coche', 18)}Objectif réussi</button>`}</div>`;
    },
    css: `${base('objectif')}
.v-objectif .u-tete h2{font-size:20px}
.v-objectif .bloc{position:relative;margin-bottom:22px;padding:4px 12px;background:var(--carte);border:2px solid var(--ligne);border-radius:var(--rayon)}
.v-objectif .bloc:not(:last-child)::after{content:'';position:absolute;left:31px;top:100%;height:22px;border-left:3px dashed var(--ligne)}
.v-objectif .bloc.ici{border-color:var(--accent)}
.v-objectif .bloc.ok{background:transparent;color:var(--doux)}
.v-objectif .etp{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:8px 0}
.v-objectif .etp+.pas{border-top:1px solid var(--ligne)}
.v-objectif .rond{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--fond2)}
.v-objectif .fait .rond{background:var(--accent2);color:#fff}
.v-objectif .suivant .rond{background:var(--accent);color:var(--sur-accent)}
.v-objectif .t{flex:1;min-width:0}
.v-objectif .t small{display:block;font-size:12px;font-weight:700;color:var(--doux)}
.v-objectif .t b{display:block;font-size:15px;line-height:1.25}
.v-objectif .fait .t b{color:var(--doux)}`,
  }]);

  /* ---------- Schémas ---------- */
  const DOIGTES = { 'Mi m': [0, 2, 2, 0, 0, 0], 'La m': [null, 0, 2, 2, 1, 0], Mi: [0, 2, 2, 1, 0, 0], La: [null, 0, 2, 2, 2, 0], 'Ré': [null, null, 0, 2, 3, 2], 'Ré m': [null, null, 0, 2, 3, 1], Do: [null, 3, 2, 0, 1, 0], Sol: [3, 2, 0, 0, 0, 3], 'La 7': [null, 0, 2, 0, 2, 0], Fa: [1, 3, 3, 2, 1, 1], 'Si m': [null, 2, 4, 4, 3, 2] };
  const diagramme = (nom, cases) => {
    const jouees = cases.filter((f) => f > 0), bas = Math.max(...jouees, 0) > 4 ? Math.min(...jouees) : 1;
    let s = `<svg data-main viewBox="0 0 90 108" width="88" role="img" aria-label="Accord ${nom}">`;
    for (let c = 0; c < 6; c++) s += `<path d="M${15 + c * 12} 20V92" stroke="currentColor" opacity=".35"/>`;
    for (let f = 0; f <= 4; f++) s += `<path d="M15 ${20 + f * 18}H75" stroke="currentColor" stroke-width="${f || bas > 1 ? 1 : 4}" opacity="${f ? 0.35 : 0.8}"/>`;
    cases.forEach((f, c) => {
      const x = 15 + c * 12;
      s += f === null || f === 0 ? `<text x="${x}" y="14" font-size="11" text-anchor="middle" fill="currentColor">${f === 0 ? '○' : '×'}</text>` : `<circle cx="${x}" cy="${11 + (f - bas + 1) * 18}" r="6" fill="var(--accent)"/>`;
    });
    if (bas > 1) s += `<text x="4" y="33" font-size="10" font-weight="700" fill="currentColor">${bas}</text>`;
    return `${s}<text x="45" y="106" font-size="12" font-weight="800" text-anchor="middle" fill="currentColor">${nom}</text></svg>`;
  };
  // Manche horizontal : corde 1 (Mi aigu) en haut. points : [corde, case, étiquette, fondamentale].
  const manche = (points, frettes = 5, cible = null) => {
    const pas = 290 / frettes, x = (f) => (f ? 30 + (f - 0.5) * pas : 15), y = (c) => 12 + (c - 1) * 20;
    let s = `<svg data-main viewBox="0 0 325 140" width="100%" role="img" aria-label="Manche">`;
    for (let c = 1; c <= 6; c++) s += `<path d="M30 ${y(c)}H320" stroke="currentColor" opacity=".35" stroke-width="${0.6 + c * 0.25}"/>`;
    for (let f = 0; f <= frettes; f++) s += `<path d="M${30 + f * pas} ${y(1)}V${y(6)}" stroke="currentColor" opacity="${f ? 0.3 : 0.8}" stroke-width="${f ? 1 : 4}"/>${f ? `<text x="${x(f)}" y="134" font-size="10" text-anchor="middle" fill="currentColor" opacity=".7">${f}</text>` : ''}`;
    points.forEach(([c, f, t, r]) => { s += `<circle cx="${x(f)}" cy="${y(c)}" r="10" fill="${r ? 'var(--accent)' : 'var(--encre)'}"/><text x="${x(f)}" y="${y(c) + 3.5}" font-size="10" font-weight="800" text-anchor="middle" fill="${r ? 'var(--sur-accent)' : 'var(--fond)'}">${t}</text>`; });
    if (cible) s += `<rect x="30" y="0" width="295" height="124" fill="transparent" data-go="${cible}" style="cursor:pointer"/>`;
    return `${s}</svg>`;
  };
  const ecouter = (t = 'Écouter') => `<button class="son">${ico('lecture', 16)}${t}</button>`;
  const visuel = (v) => {
    if (!v) return '';
    let h = '';
    if (v.tab) h = AIDE.tab(v.tab, { accent: 'var(--accent)' });
    else if (v.accords) h = `<div class="accords">${v.accords.map((a) => diagramme(a, DOIGTES[a] || [])).join('')}</div>`;
    else if (v.formes) h = `<div class="accords">${v.formes.map((f) => diagramme(f.nom, f.cases)).join('')}</div>`;
    else if (v.manche) h = manche(v.manche, v.frettes);
    else if (v.son) return ecouter(v.label);
    return `<div class="visuel">${h}</div>`;
  };

  /* ---------- 3. L'étape : plein écran, sans onglets ---------- */
  const haut = (n, i, liste, k, retour = `objectif:${n}-${i}`) => `<header class="seg"><button class="u-rond" data-go="${retour}" aria-label="Quitter">${ico('fermer', 20)}</button>
    <span class="barres" aria-hidden="true">${liste.map((_, j) => `<i class="${j <= k ? 'ok' : ''}"></i>`).join('')}</span><small>${k + 1}/${liste.length}</small></header>`;
  const CSS_ETAPE = `${base('etape')}
.v-etape .seg{flex:none;display:flex;align-items:center;gap:10px;padding:14px 16px 10px}
.v-etape .seg .barres{flex:1;display:flex;gap:3px}
.v-etape .seg i{flex:1;height:6px;border-radius:6px;background:var(--ligne)}
.v-etape .seg i.ok{background:var(--accent)}
.v-etape .seg small{font-weight:800;color:var(--doux)}
.v-etape .genre{font-size:12px;font-weight:800;color:var(--accent)}
.v-etape h2{font-size:23px;font-weight:800;margin:2px 0 10px}
.v-etape h3{font-size:16px;font-weight:800;margin:18px 0 6px}
.v-etape p,.v-etape li{font-size:15px;line-height:1.45}
.v-etape .idee{font-weight:600}
.v-etape .visuel{margin-top:10px;padding:10px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-etape .visuel svg{display:block;margin:0 auto}
.v-etape .accords{display:flex;flex-wrap:wrap;justify-content:center;gap:14px}
.v-etape .son{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;margin-top:10px;border:2px solid var(--ligne);border-radius:999px;font-weight:800}
.v-etape .note{margin-top:14px;padding:12px;background:var(--fond2);border-radius:var(--rayon)}
.v-etape .note b{display:block;font-size:13px;margin-bottom:2px}
.v-etape .choix{display:flex;flex-direction:column;gap:8px;margin-top:14px}
.v-etape .choix button{min-height:52px;padding:10px 14px;background:var(--carte);border:2px solid var(--ligne);border-radius:var(--rayon);font-weight:800}
.v-etape .choix button.bon{border-color:var(--accent2);background:var(--accent2);color:#fff}
.v-etape .choix button.faux{border-color:var(--accent);border-style:dashed}
.v-etape .tempo{display:flex;align-items:center;justify-content:space-between;margin-top:10px;padding:10px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon);text-align:center}
.v-etape .tempo b{display:block;font:800 30px/1 var(--titre)}
.v-etape .tempo small{font-size:12px;font-weight:700;color:var(--doux)}
.v-etape ul{margin:0;padding-left:20px}
.v-etape .frappe{display:grid;place-items:center;width:150px;height:150px;margin:20px auto;border-radius:50%;background:var(--accent);color:var(--sur-accent);font:800 26px var(--titre);text-align:center}
.v-etape .motif{display:flex;gap:3px;margin-top:14px}
.v-etape .motif i{flex:1;height:26px;border-radius:5px;background:var(--fond2)}
.v-etape .motif i.x{background:var(--accent)}
.v-etape .duo{display:flex;gap:8px}
.v-etape .duo button{flex:1}
.v-etape .sec{min-height:52px;border:2px solid var(--ligne);border-radius:999px;font-weight:800;text-align:center}`;

  ECRAN('etape', [{
    id: 'etape', nom: 'L’étape', idee: 'Plein écran, sans onglets : un cours à lire ou un exercice, puis la suite.',
    html: (D, p) => {
      const { n, i, k } = lire(D, p), liste = etapes(n, i), e = liste[Math.min(k, liste.length - 1)];
      const [, qi = 0, choisi = -1, bons = 0] = String(p || '').split('.').map(Number);
      const suivante = liste[e.k + 1];
      // Un cours ouvert depuis les Ressources y ramène.
      const libre = String(p || '').endsWith('.r');
      const theme = `theme:${PROGRAMME[n - 1].objectifs[i].t}`;
      const apres = libre ? theme : suivante ? `etape:${suivante.cle}` : `objectif:${n}-${i}`;
      const tete = libre ? `<header class="seg"><button class="u-rond" data-go="${theme}" aria-label="Retour">${ico('retour', 20)}</button></header>` : haut(n, i, liste, e.k);
      const page = (corps, pied) => `${tete}<div class="u-corps">${corps}</div><div class="pied">${pied}</div>`;
      const cta = (texte, go, valide = false, icone = 'suite') => `<button class="u-cta" data-go="${go}"${valide ? ` data-valide="${e.cle}"` : ''}>${ico(icone, 18)}${texte}</button>`;
      if (e.cours) {
        const c = e.cours;
        return page(`<p class="genre">Cours · ${c.duree} min</p><h2>${c.titre}</h2><p class="idee">${c.idee}</p>
          ${c.parties.map((x) => `<h3>${x.titre}</h3><p>${x.texte}</p>${visuel(x.visuel)}`).join('')}
          <div class="note"><b>À retenir</b><p>${c.retenir}</p></div><div class="note"><b>L’erreur classique</b><p>${c.piege}</p></div>`,
        cta('J’ai compris', apres, !libre));
      }
      const x = e.ex, entete = `<p class="genre">${GENRE[x.type][1]}</p><h2>${x.titre}</h2>`;
      const fin = (ok) => `fini:${e.cle}.${ok ? 1 : 0}`;
      const passer = `<button class="second" data-go="${apres}">Passer pour l’instant</button>`;
      if (x.type === 'quiz' || x.type === 'ecoute') {
        const q = x.type === 'quiz' ? x.questions.map((a) => ({ q: a[0], bon: a[1], faux: [a[2], a[3]].filter(Boolean), exp: a[4] })) : x.items.map((a) => ({ q: a[0], bon: a[1], faux: a[2], exp: a[4], son: true }));
        const j = Math.min(qi, q.length - 1), a = q[j];
        const choix = [...a.faux]; choix.splice((j + e.k) % (a.faux.length + 1), 0, a.bon);
        const repondu = choisi >= 0, juste = repondu && choix[choisi] === a.bon, total = bons + (juste ? 1 : 0), seuil = Math.ceil(q.length * 0.8);
        return page(`${entete}<p class="genre">Question ${j + 1} sur ${q.length} · ${seuil} bonnes réponses pour réussir</p><h3>${a.q}</h3>${a.son ? ecouter('Réécouter') : ''}
          <div class="choix">${choix.map((c, m) => `<button class="${repondu && c === a.bon ? 'bon' : ''}${repondu && m === choisi && !juste ? ' faux' : ''}" ${repondu ? 'disabled' : `data-go="etape:${e.cle}.${j}.${m}.${bons}"`}>${c}</button>`).join('')}</div>
          ${repondu ? `<div class="note"><b>${juste ? 'Juste' : 'Pas tout à fait'}</b><p>${a.exp}</p></div>` : ''}`,
        !repondu ? passer : j < q.length - 1 ? cta('Suivant', `etape:${e.cle}.${j + 1}.-1.${total}`) : cta('Voir le résultat', fin(total >= seuil), total >= seuil));
      }
      if (x.type === 'manche') {
        const touche = choisi >= 0;
        const points = [...(x.depart ? [[x.depart[0], x.depart[1], '●', 1]] : []), ...(touche ? [[x.cible[0], x.cible[1], '✓', 0]] : [])];
        return page(`${entete}<p>${x.question}</p><div class="visuel">${manche(points, 7, touche ? null : `etape:${e.cle}.0.0`)}</div>
          ${touche ? `<div class="note"><b>Juste</b><p>${x.explication}</p></div>` : ''}`,
        touche ? cta('Voir le résultat', fin(true), true) : passer);
      }
      const guitare = (corps) => page(`${entete}<p>${x.consigne}</p>${corps}`,
        `<div class="duo"><button class="sec" data-go="${fin(false)}">Pas encore</button>${cta('C’est acquis', fin(true), true, 'coche')}</div><button class="second" data-go="${apres}">Je n’ai pas ma guitare</button>`);
      if (x.type === 'jouer') {
        return guitare(`${x.tab ? visuel({ tab: x.tab }) : ''}${x.accords ? visuel({ accords: x.accords }) : ''}${x.formes ? visuel({ formes: x.formes }) : ''}${ecouter('Écouter l’exemple')}
          <div class="tempo"><button class="u-rond" aria-label="Plus lent">${ico('moins', 18)}</button><span><b>${x.bpm}</b><small>BPM · objectif ${x.cible}</small></span><button class="u-rond" aria-label="Plus vite">${ico('plus', 18)}</button></div>
          <h3>C’est acquis quand</h3><ul>${x.criteres.map((c) => `<li>${c}</li>`).join('')}</ul>`);
      }
      if (x.type === 'chrono') {
        return guitare(`<div class="tempo"><span><b>${x.duree} s</b><small>Chrono</small></span><span><b>${x.cible}</b><small>${x.unite} à atteindre</small></span></div><button class="son">${ico('lecture', 16)}Lancer le chrono</button>`);
      }
      const tape = choisi >= 0;
      return page(`${entete}<p>${x.consigne}</p><div class="motif" aria-hidden="true">${[...x.motif].map((c) => `<i class="${c === 'x' ? 'x' : ''}"></i>`).join('')}</div>${ecouter('Écouter le motif')}
        <button class="frappe" data-go="etape:${e.cle}.0.0">Frappe</button>${tape ? `<div class="note"><b>Juste</b><p>Tu es bien dans le temps.</p></div>` : `<p class="genre">${x.bpm} BPM</p>`}`,
      tape ? cta('Voir le résultat', fin(true), true) : passer);
    },
    css: CSS_ETAPE,
  }]);

  /* ---------- Une fiche hors parcours : à lire, sans exercice ---------- */
  ECRAN('fiche', [{
    id: 'fiche', nom: 'Une fiche', idee: 'Un cours sans exercice : il vit dans les Ressources.',
    html: (D, p) => {
      const [t, k] = String(p || 'E-0').split('-'), c = FICHES_PLUS[t][+k];
      return `<header class="seg"><button class="u-rond" data-go="theme:${t}" aria-label="Retour">${ico('retour', 20)}</button></header>
<div class="u-corps"><p class="genre">Cours · ${c.duree} min</p><h2>${c.titre}</h2><p class="idee">${c.idee}</p>
  ${c.parties.map((x) => `<h3>${x.titre}</h3><p>${x.texte}</p>${visuel(x.visuel)}`).join('')}
  <div class="note"><b>À retenir</b><p>${c.retenir}</p></div><div class="note"><b>L’erreur classique</b><p>${c.piege}</p></div></div>
<div class="pied"><button class="u-cta" data-go="theme:${t}">${ico('coche', 18)}J’ai compris</button></div>`;
    },
    css: CSS_ETAPE.replace(/\.v-etape/g, '.v-fiche'),
  }]);

  /* ---------- Après l'exercice ---------- */
  ECRAN('fini', [{
    id: 'fini', nom: 'Après l’exercice', idee: 'Réussi : on enchaîne. Raté : réessayer, revoir le cours ou passer pour l’instant.',
    html: (D, p) => {
      const { n, i, k } = lire(D, p), ok = String(p || '').split('.')[1] !== '0', liste = etapes(n, i);
      const e = liste[Math.min(k, liste.length - 1)], suivante = liste[e.k + 1];
      const cours = liste.find((x) => x.cours && x.bloc === e.bloc);
      const apres = suivante ? `etape:${suivante.cle}` : `objectif:${n}-${i}`;
      return `${haut(n, i, liste, e.k)}<div class="u-corps"><span class="rond ${ok ? 'oui' : 'non'}">${ico(ok ? 'coche' : 'repete', 48)}</span>
        <h2>${ok ? 'C’est acquis' : 'Pas encore'}</h2><p>${ok ? (suivante ? 'On enchaîne.' : 'C’était le dernier de cet objectif.') : 'Ça se travaille. Recommence quand tu veux.'}</p></div>
        <div class="pied">${ok
    ? `<button class="u-cta" data-go="${apres}">${ico('suite', 18)}Continuer</button>`
    : `<button class="u-cta" data-go="etape:${e.cle}">${ico('repete', 18)}Réessayer</button>${cours ? `<button class="second" data-go="etape:${cours.cle}">Revoir le cours</button>` : ''}<button class="second" data-go="${apres}">Passer pour l’instant</button>`}</div>`;
    },
    css: `${base('fini')}
.v-fini .seg{flex:none;display:flex;align-items:center;gap:10px;padding:14px 16px 10px}
.v-fini .seg .barres{flex:1;display:flex;gap:3px}
.v-fini .seg i{flex:1;height:6px;border-radius:6px;background:var(--ligne)}
.v-fini .seg i.ok{background:var(--accent)}
.v-fini .seg small{font-weight:800;color:var(--doux)}
.v-fini .u-corps{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px}
.v-fini .rond{display:grid;place-items:center;width:104px;height:104px;border-radius:50%;color:#fff;margin-bottom:8px}
.v-fini .oui{background:var(--accent2)}
.v-fini .non{background:var(--or);color:#241d45}
.v-fini h2{font-size:26px;font-weight:800}`,
  }]);
})();
