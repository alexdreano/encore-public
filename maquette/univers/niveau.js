// Le déroulement d'un niveau : la page du niveau, puis objectif → cours → deux exercices, deux fois de suite.
// Un objectif = une brique (contenu.js). Les phrases sont dans objectifs.js, les cours écrits dans lecons.js.
// On garde trois sortes de faits : exercice réussi (ETAT.faits), cours lu (ETAT.lus), exercice passé pour l'instant (ETAT.passes).
const NIVEAU = (() => {
  const ico = (n, t) => UI.icone(n, t), min1 = (s) => s[0].toLowerCase() + s.slice(1), lire = (p) => { const [t, n, i, j] = String(p).split('-'); return { t, n: +n, i: +i || 0, j: j === undefined ? undefined : +j }; };
  const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;
  // Un niveau entièrement connu dès l'arrivée se parcourt comme un neuf : on ne saute rien.
  const connuEntier = (t, n) => niveauConnu(t, n);
  const exoFait = (t, n, e) => ETAT.faits.has(e.cle) || (!connuEntier(t, n) && su(e.cle));
  const exos = (t, n, i) => exosDe(t, n).filter((e) => e.i === i);
  const objFait = (t, n, i) => exos(t, n, i).every((e) => exoFait(t, n, e));
  // Un cours est fait quand on l'a lu jusqu'au bout, ou quand ses exercices sont réussis.
  const coursFait = (b) => ETAT.lus.has(b) || TOURNEES.some((t) => t.niveaux.some((n, k) => n.briques.some((x, i) => x === b && exos(t.id, k + 1, i).every((e) => ETAT.faits.has(e.cle)))));
  const etapes = (t, n) => tourneeDe(t).niveaux[n - 1].briques.flatMap((b, i) => [{ i, b, cours: true, nom: BRIQUES[b][0], fait: coursFait(b) || (!connuEntier(t, n) && exos(t, n, i).every((e) => su(e.cle))) }, ...exos(t, n, i).map((e, j) => ({ i, b, j, e, nom: e.nom, cat: e.cat, fait: exoFait(t, n, e), passe: ETAT.passes.has(e.cle) }))]).map((x, k) => ({ ...x, k }));
  const adresse = (t, n, x) => (x.cours ? `lecon:${x.b}|${t}-${n}-${x.i}` : `exo:${x.e.cle}`);
  // nouveau, encours, revoir (il ne reste que des exercices passés), termine, connu, ferme.
  const etat = (t, n) => {
    const av = avancement(t), l = etapes(t, n);
    if (acquisIci(t, n) || (niveauFini(t, n) && !connuEntier(t, n))) return 'termine';
    if (connuEntier(t, n)) return l.some((x) => ETAT.faits.has(x.e && x.e.cle) || ETAT.lus.has(x.b)) ? 'encours' : 'connu';
    if (!ouverte(tourneeDe(t)) || n > av.n + (av.attend || av.n === av.total ? 0 : 1)) return 'ferme';
    if (l.every((x) => x.fait || x.passe || x.cours) && l.some((x) => x.passe && !x.fait)) return 'revoir';
    return l.some((x) => x.fait || x.passe) ? 'encours' : 'nouveau';
  };
  // Où aller après une étape : la suivante qui reste à faire, en présentant l'objectif quand on en change.
  const suite = (t, n, k, i) => {
    const l = etapes(t, n), x = l.slice(k + 1).find((y) => !y.fait && !y.passe) || l.find((y) => !y.fait && !y.passe);
    if (!x) return `niv:${t}-${n}`;
    return x.i !== i ? `objectif:${t}-${n}-${x.i}` : adresse(t, n, x);
  };
  const entrer = (t, n) => {
    const l = etapes(t, n), e = etat(t, n), x = e === 'revoir' ? l.find((y) => y.passe && !y.fait) : l.find((y) => !y.fait && !y.passe) || l.find((y) => !y.fait) || l[0];
    return !l.some((y) => y.i === x.i && (y.fait || y.passe)) ? `objectif:${t}-${n}-${x.i}` : adresse(t, n, x);
  };
  const vers = (go) => { const [ecran, p] = go.split(':'); return { ecran, p }; };
  const base = (v) => `.v-${v}{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-${v} .pied{flex:none;padding:10px 16px 18px}
.v-${v} .lien{display:block;width:100%;min-height:46px;text-align:center;font-weight:700;color:var(--doux)}
`;
  const style = (p) => { const t = String(p).split('|').at(-1).split('-')[0]; return UNIVERSTEINTE(t); };
  const UNIVERSTEINTE = (id) => { const U = DECORS.UNIVERS[id]; return U ? `--accent:${U.accent};--sur-accent:${U.sur}` : ''; };

  /* ---------- 1. La page du niveau ---------- */
  ECRANS.niv = [];
  ECRAN('niv', [{
    id: 'niv', nom: 'Un niveau', idee: 'Les deux objectifs du niveau, et ce qu’il reste à faire. La phrase du haut et le bouton changent selon l’état.',
    style,
    html: (D, p) => {
      const { t: id, n } = lire(p), t = tourneeDe(id), N = t.niveaux[n - 1], l = etapes(id, n), e = etat(id, n), av = avancement(id), ouvert = e !== 'ferme';
      const reste = l.filter((x) => !x.fait), rc = reste.filter((x) => x.cours).length, re = reste.length - rc;
      const ici = ['encours', 'revoir'].includes(e) ? (e === 'revoir' ? reste.find((x) => x.passe) : reste.find((x) => !x.passe) || reste[0]) : null;
      const phrase = {
        nouveau: 'Deux objectifs, environ 20 minutes.',
        encours: `Il te reste ${[rc && pluriel(rc, 'cours').replace('courss', 'cours'), re && pluriel(re, 'exercice')].filter(Boolean).join(' et ')}.`,
        revoir: `Il te reste ${pluriel(re, 'exercice')} à réussir.`,
        termine: 'Niveau terminé. Tu peux tout refaire.',
        connu: 'Vu ton niveau, tu connais déjà tout ça.',
        ferme: av.attend ? `S’ouvre après le concert « ${av.attend.nom} ».` : !ouverte(t) ? `${cle(t)}.` : `S’ouvre après le niveau ${n - 1}.`,
      }[e];
      const ligne = (x) => `<button class="et ${x.fait ? 'ok' : ''} ${ici && ici.k === x.k ? 'ici' : ''}" ${ouvert || x.cours ? `data-go="${adresse(id, n, x)}"` : 'disabled'}><i>${x.fait ? ico('coche', 16) : x.cours ? ico('cours', 16) : ico(x.cat ? CATS[x.cat].icone : 'pratique', 16)}</i><span><small>${x.cours ? 'Cours' : 'Exercice'}${x.fait ? ' · fait' : x.passe ? ' · à revoir' : ''}</small><b>${x.nom}</b></span>${ico('suite', 16)}</button>`;
      const pied = {
        nouveau: `<button class="u-cta" data-go="${entrer(id, n)}">Commencer</button>`,
        encours: `<button class="u-cta" data-go="${entrer(id, n)}">Continuer</button>`,
        revoir: `<button class="u-cta" data-go="${entrer(id, n)}">Réessayer</button><button class="lien" data-go="route:${id}">Continuer la route</button>`,
        termine: `<button class="u-cta" data-go="route:${id}">Reprendre la route</button>`,
        connu: `<button class="u-cta" data-go="${entrer(id, n)}">Le parcourir quand même</button>`,
        ferme: `<button class="u-cta" data-go="route:${id}">Retour à la route</button>`,
      }[e];
      return `${UI.tete(N.nom, { sur: `${t.nom} · niveau ${n} sur ${t.niveaux.length}`, retour: `route:${id}` })}<div class="u-corps"><p class="phrase">${phrase}</p>
        ${N.briques.map((b, i) => { const ok = objFait(id, n, i); return `<section class="${ok ? 'ok' : ''}"><header><i>${ok ? `<svg role="img" aria-label="Réussi" width="20" height="20">${ico('coche', 20)}</svg>` : i + 1}</i><b>${OBJECTIFS[b]}</b></header>${l.filter((x) => x.i === i).map(ligne).join('')}</section>`; }).join('')}
        ${p === 'feu-11' ? `<a class="vrai" href="../niveau-9/index.html" target="_blank" rel="noopener">Essayer ce niveau pour de vrai</a>` : ''}</div>
        <div class="pied">${pied}${!ETAT.demo && ['nouveau', 'encours', 'revoir', 'connu'].includes(e) ? `<button class="triche" data-fait="niv:${p}">Maquette : tout réussir</button>` : ''}</div>`;
    },
    css: base('niv') + `.v-niv .u-corps{padding:0 16px 12px}
.v-niv .u-tete h2{font-size:22px}
.v-niv .phrase{margin:2px 0 14px;font-size:16px;color:var(--doux)}
.v-niv section{margin-bottom:14px;padding:14px 14px 4px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-niv header:not(.u-tete){display:flex;align-items:center;gap:12px;padding-bottom:12px}
.v-niv section>header i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--encre);color:var(--fond);font:800 19px var(--titre)}
.v-niv section.ok>header i{background:var(--accent2);color:#fff}
.v-niv section small{display:block;font-size:13px;font-weight:600;color:var(--doux)}
.v-niv section>header b{flex:1;font:800 19px/1.2 var(--titre)}
.v-niv .et{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:6px 0;border-top:1px solid var(--ligne)}
.v-niv .et i{flex:none;display:grid;place-items:center;width:30px;height:30px;margin:0 5px;border-radius:50%;background:var(--fond2);color:var(--doux)}
.v-niv .et.ok i{background:var(--accent2);color:#fff}
.v-niv .et.ici{margin:0 -10px;padding:6px 10px;width:calc(100% + 20px);border-radius:14px;border-top-color:transparent;background:var(--fond2)}
.v-niv .et.ici i{background:var(--accent);color:var(--sur-accent)}
.v-niv .et.ici+.et{border-top-color:transparent}
.v-niv .et span{flex:1;min-width:0}
.v-niv .et b{display:block;font-size:15px;font-weight:700;line-height:1.25}
.v-niv .et>svg{flex:none;color:var(--doux)}
.v-niv .et:disabled{opacity:.5;cursor:default}
.v-niv .vrai{display:grid;place-items:center;min-height:48px;border-radius:999px;border:2px solid var(--encre);color:var(--encre);font-weight:800;text-decoration:none}
.v-niv .triche{display:block;width:100%;min-height:32px;margin-top:4px;text-align:center;font-size:12px;font-weight:600;color:var(--doux)}`,
  }]);

  /* ---------- Le haut des étapes : revenir en arrière, où l'on en est, fermer ---------- */
  const fleche = (action) => (action ? `<button class="u-rond" ${action} aria-label="Revenir en arrière">${ico('retour', 20)}</button>` : '');
  // L'écran d'avant, dans l'ordre du niveau : objectif, cartes du cours, exercices. Rien avant le premier objectif.
  const avant = (t, n, x) => {
    if (x.cours) return `objectif:${t}-${n}-${x.i}`;
    const y = etapes(t, n)[x.k - 1]; return y.cours ? `${adresse(t, n, y)}|99` : adresse(t, n, y); // 99 : la dernière carte
  };
  const haut = (t, n, k, retour) => { const l = etapes(t, n); return `<header class="seg">${fleche(retour)}<span role="img" aria-label="Étape ${Math.max(0, k) + 1} sur ${l.length}">${l.map((x) => `<i class="${x.fait ? 'ok' : ''} ${x.k === k ? 'la' : ''} ${x.i && x.cours ? 'saut' : ''}"></i>`).join('')}</span><button class="u-rond" data-fait="fermer:${t}-${n}" aria-label="Fermer">${ico('fermer', 20)}</button></header>`; };
  const SEG = (v) => `.v-${v} .seg{flex:none;display:flex;align-items:center;gap:14px;padding:14px 16px 8px}
.v-${v} .seg span{flex:1;display:flex;gap:4px}
.v-${v} .seg i{flex:1;height:7px;border-radius:7px;background:var(--ligne)}
.v-${v} .seg .ok{background:var(--accent2)}
.v-${v} .seg .la{background:var(--accent)}
.v-${v} .seg .saut{margin-left:10px}
@keyframes ${v}-entre{from{transform:translateX(18px);opacity:0}}
.v-${v} .entre{animation:${v}-entre .28s ease-out}
@media (prefers-reduced-motion:reduce){.v-${v} *{animation:none!important}}
`;

  /* ---------- 2. L'objectif, avant son cours ---------- */
  ECRAN('objectif', [{
    id: 'but', nom: 'L’objectif', idee: 'Avant chaque cours : ce qu’on saura faire à la fin. Une phrase, un bouton.',
    style,
    html: (D, p) => {
      const { t, n, i } = lire(p), b = tourneeDe(t).niveaux[n - 1].briques[i], l = etapes(t, n).filter((x) => x.i === i), lu = l[0].fait, x = l.find((y) => !y.fait) || l[0], r = l.filter((y) => !y.cours && !y.fait).length || 2;
      return `${haut(t, n, l[0].k, i ? `data-go="${adresse(t, n, etapes(t, n)[l[0].k - 1])}"` : '')}<div class="u-corps entre"><p class="num">Objectif ${i + 1} sur 2</p><p class="sauras">À la fin, tu sauras</p><h2>${min1(OBJECTIFS[b])}</h2><p class="plan">${lu ? `Tu as déjà lu le cours. Il reste ${pluriel(r, 'exercice')}.` : `Un cours, puis ${pluriel(r, 'exercice')}.`}</p></div>
        <div class="pied"><button class="u-cta" data-go="${adresse(t, n, x)}">${x.cours ? 'Voir le cours' : 'Faire les exercices'}</button>${lu ? `<button class="lien" data-go="${adresse(t, n, l[0])}">Relire le cours</button>` : ''}</div>`;
    },
    css: base('but') + SEG('but') + `.v-but{background:var(--accent)!important;color:var(--sur-accent)!important}
.v-but .u-corps{display:flex;flex-direction:column;justify-content:center;padding:0 28px 40px}
.v-but .num{align-self:flex-start;padding:6px 14px;border-radius:99px;background:var(--sur-accent);color:var(--accent);font-weight:800;font-size:15px}
.v-but .sauras{margin-top:26px;font-size:20px;font-weight:600}
.v-but h2{margin-top:4px;font-size:38px;font-weight:800;line-height:1.12;text-wrap:balance}
.v-but .plan{margin-top:22px;font-size:17px}
.v-but .u-cta{background:var(--sur-accent);color:var(--accent)}
.v-but .lien{color:inherit}
.v-but .seg .u-rond{color:var(--encre)}
.v-but .seg i{background:color-mix(in srgb,var(--sur-accent) 35%,transparent)}
.v-but .seg .ok,.v-but .seg .la{background:var(--sur-accent)}`,
  }]);
  ECRANS.objectif = ECRANS.objectif.slice(-1);

  /* ---------- 3. Le cours : une idée par carte ---------- */
  // Adresse : brique | d'où l'on vient (« feu-13-0 » pour un niveau, « A.3 » pour un rayon de Répète) | carte.
  ECRAN('lecon', [{
    id: 'lecon', nom: 'Un cours', idee: 'Une idée par carte, deux ou trois phrases. Lu jusqu’au bout, il est marqué fait, ici et dans Répète.',
    style: (p) => { const d = String(p).split('|')[1] || ''; return d.includes('-') ? style(d) : ''; },
    html: (D, p) => {
      const [b, d = '', c = '0'] = p.split('|'), niv = d.includes('-') ? lire(d) : null, l = RESSOURCES.ranger(b), retour = `theme:${d || l}`;
      const L = LECONS[b], cartes = L ? L.cartes : [[BRIQUES[b][0], AIDES[b] ? AIDES[b]() : `<span class="vide">${ico('cours', 32)}Maquette : ce cours n’est pas encore écrit.</span>`]], k = Math.min(+c, cartes.length - 1), [titre, texte, v] = cartes[k], fin = k === cartes.length - 1;
      const x = niv && etapes(niv.t, niv.n).find((y) => y.cours && y.i === niv.i);
      const prec = k ? `data-go="lecon:${b}|${d}|${k - 1}"` : niv ? `data-go="${avant(niv.t, niv.n, x)}"` : '';
      const tete = niv ? haut(niv.t, niv.n, x.k, prec) : `<header class="seg">${fleche(prec)}<span></span><button class="u-rond" data-go="${retour}" aria-label="Fermer">${ico('fermer', 20)}</button></header>`;
      return `${tete}<div class="u-corps entre"><p class="sur">Cours · ${BRIQUES[b][0]}</p><h2>${titre}</h2>${v ? `<div class="vis">${v}</div>${JOUER.pour(v)}` : ''}<div class="txt ${L ? '' : 'long'}">${L ? `<p>${texte}</p>` : texte}</div></div>
        <div class="pied">${cartes.length > 1 ? `<div class="points" role="img" aria-label="Carte ${k + 1} sur ${cartes.length}">${cartes.map((_, q) => `<i class="${q === k ? 'on' : ''}"></i>`).join('')}</div>` : ''}<button class="u-cta" ${fin ? `data-fait="lu:${b}|${d}"` : `data-go="lecon:${b}|${d}|${k + 1}"`}>${!fin ? 'Suivant' : niv ? 'Passer aux exercices' : 'Terminer'}</button></div>`;
    },
    css: AIDES.css + base('lecon') + SEG('lecon') + JOUER.css('lecon') + `.v-lecon .u-corps{padding:10px 22px 16px}
.v-lecon .sur{font-size:14px;font-weight:700;color:var(--doux)}
.v-lecon h2{margin-top:4px;font-size:28px;font-weight:800;line-height:1.15;text-wrap:balance}
.v-lecon .vis{display:flex;justify-content:center;gap:14px;margin-top:18px;padding:16px 10px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-lecon .txt{margin-top:18px}
.v-lecon .txt:not(.long) p{font-size:19px;line-height:1.5}
.v-lecon .txt h3{margin:22px 0 6px;font-size:18px;font-weight:800}
.v-lecon .vide{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:220px;padding:20px;text-align:center;color:var(--doux);border:2px dashed var(--ligne);border-radius:var(--rayon)}
.v-lecon .points{display:flex;justify-content:center;gap:7px;margin-bottom:12px}
.v-lecon .points i{width:8px;height:8px;border-radius:8px;background:var(--ligne)}
.v-lecon .points .on{width:22px;background:var(--accent)}`,
  }]);
  ECRANS.lecon = ECRANS.lecon.slice(-1);

  /* ---------- 4. L'exercice ---------- */
  // ETAT.exo : où l'on en est dans l'exercice ouvert. mode : faire, aide (« Pas encore »), ok (dernière question d'un quiz réussie).
  const contenu = (e) => (LECONS[e.brique] ? LECONS[e.brique].exos[+e.cle.slice(-1)] : { vide: true, consigne: 'Maquette : cet exercice n’est pas encore écrit.' });
  const ouvrir = (cle) => { if (!ETAT.exo || ETAT.exo.cle !== cle) { const { t, n } = lire(cle), e = exosDe(t, n).find((x) => x.cle === cle), q = contenu(e).quiz; ETAT.exo = { cle, mode: 'faire', file: q ? q.map((_, k) => k) : [], choix: '' }; } return ETAT.exo; };
  const melanger = (q, k) => { const l = [...q[2]]; l.splice((k * 2 + 1) % (l.length + 1), 0, q[1]); return l; };
  ECRAN('exo', [{
    id: 'exo', nom: 'Un exercice', idee: 'À la guitare, la personne dit si c’est réussi. En quiz, une question ratée revient à la fin. Réussi : on passe directement à la suite.',
    style,
    html: (D, p) => {
      const { t, n } = lire(p), l = etapes(t, n), x = l.find((y) => y.e && y.e.cle === p), c = contenu(x.e), S = ouvrir(p), ok = S.mode === 'ok';
      const page = (corps, pied, cl = '') => `${haut(t, n, x.k, ok ? '' : S.mode === 'aide' ? `data-fait="refaire:${p}"` : `data-go="${avant(t, n, x)}"`)}<div class="u-corps entre"><p class="sur">Exercice${x.cat ? ` · ${CATS[x.cat].nom}` : ''}</p><h2>${x.nom}</h2>${corps}</div><div class="pied ${cl}">${pied}</div>`;
      const vis = (v) => (v ? `<div class="vis">${v}</div>` : ''), passer = `<button class="lien" ${x.fait ? `data-fait="suite:${p}">Continuer` : `data-fait="passer:${p}">Passer pour l’instant`}</button>`;
      if (S.mode === 'aide') return page(`<h3>Qu’est-ce qui coince ?</h3>${(c.aide || [['C’est trop difficile', 'Ralentis, ou reviens au cours.']]).map(([q, r]) => `<details><summary>${q}</summary><p>${r}</p></details>`).join('')}`, `<button class="u-cta" data-fait="refaire:${p}">Réessayer</button><div class="deux"><button class="lien" data-go="${adresse(t, n, l.find((y) => y.cours && y.i === x.i))}">Revoir le cours</button>${passer}</div><button class="lien" data-fait="quitter:${t}-${n}">Quitter le niveau</button>`);
      if (c.quiz) {
        const k = S.file[0] ?? S.der, q = c.quiz[k], rep = S.choix, juste = rep === q[1], tot = c.quiz.length;
        return page(`${tot > 1 ? `<p class="compte" role="img" aria-label="${tot - S.file.length} sur ${tot}">${c.quiz.map((_, z) => `<i class="${z < tot - S.file.length + (rep && juste && !ok ? 1 : 0) ? 'on' : ''}"></i>`).join('')}</p>` : ''}${vis(q[4])}<h3>${q[0]}</h3><div class="rep">${melanger(q, k).map((r) => `<button ${rep ? 'disabled' : `data-fait="repondre:${p}|${r}"`} class="${rep && r === q[1] ? 'bon' : rep === r ? 'faux' : ''}">${r}${rep && r === q[1] ? ico('coche', 20) : ''}</button>`).join('')}</div>`,
          rep ? `<p class="exp"><b>${juste ? 'Oui.' : 'Pas tout à fait.'}</b> ${q[3]}</p><button class="u-cta" ${ok ? `data-fait="suite:${p}">Continuer` : `data-fait="question:${p}">${juste ? 'Question suivante' : 'Compris'}`}</button>` : passer, rep ? 'plein' : '');
      }
      return page(`<p class="consigne">${c.consigne}</p>${vis(c.v)}${c.rythme ? JOUER.rythme(c.rythme) : JOUER.pour(c.v)}${c.quand ? `<p class="quand"><b>C’est réussi quand</b>${c.quand}</p>` : ''}`, `<div class="deux"><button class="non" data-fait="coince:${p}">Pas encore</button><button class="u-cta" data-fait="reussi:${p}">J’y arrive</button></div>${x.fait ? '' : passer}`);
    },
    css: base('exo') + SEG('exo') + JOUER.css('exo') + `.v-exo .u-corps{padding:10px 22px 16px}
.v-exo .sur{font-size:14px;font-weight:700;color:var(--doux)}
.v-exo h2{margin-top:4px;font-size:26px;font-weight:800;line-height:1.15;text-wrap:balance}
.v-exo .consigne{margin-top:12px;font-size:19px;line-height:1.45}
.v-exo .vis{display:flex;justify-content:center;gap:14px;margin-top:16px;padding:14px 10px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-exo .quand{margin-top:16px;padding:12px 16px;border-radius:var(--rayon);background:var(--fond2);font-size:17px;line-height:1.4}
.v-exo .quand b{display:block;font-size:14px;color:var(--doux)}
.v-exo h3{margin:18px 0 12px;font-size:20px;font-weight:800;line-height:1.25}
.v-exo .compte{display:flex;gap:6px;margin-top:14px}
.v-exo .compte i{width:10px;height:10px;border-radius:50%;background:var(--ligne)}
.v-exo .compte .on{background:var(--accent2)}
.v-exo .rep{display:grid;gap:10px}
.v-exo .rep button{display:flex;align-items:center;justify-content:space-between;min-height:56px;padding:8px 18px;border:2px solid var(--ligne);border-radius:16px;background:var(--carte);font-size:17px;font-weight:700}
.v-exo .rep .bon{border-color:var(--accent2);background:var(--accent2);color:#fff}
.v-exo .rep .faux{border-style:dashed;border-color:var(--encre)}
.v-exo .deux{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:10px}
.v-exo .non{min-height:52px;border-radius:999px;border:2px solid var(--ligne);background:var(--carte);text-align:center;font-weight:800}
.v-exo .plein{border-top:1px solid var(--ligne);background:var(--carte);animation:exo-monte .25s ease-out}
.v-exo .exp{margin:4px 0 12px;font-size:16px;line-height:1.4}
.v-exo details{border-top:1px solid var(--ligne)}
.v-exo summary{display:flex;align-items:center;justify-content:space-between;min-height:56px;font-size:17px;font-weight:700;cursor:pointer;list-style:none}
.v-exo summary::-webkit-details-marker{display:none}
.v-exo summary:after{content:"+";font:800 22px var(--titre);color:var(--accent)}
.v-exo details[open] summary:after{content:"−"}
.v-exo details p{padding:0 0 16px;font-size:17px;line-height:1.45}
@keyframes exo-monte{from{transform:translateY(24px);opacity:0}}`,
  }]);

  /* ---------- 5. La fin d'un objectif, puis celle du niveau ---------- */
  // Des éclats qui partent du centre : rayons, puis points. Tout est dans l'accent de la tournée.
  const eclats = () => `<svg class="ecl" viewBox="0 0 300 300" width="300" height="300" aria-hidden="true">${Array.from({ length: 16 }, (_, k) => { const a = (k * Math.PI) / 8, c = Math.cos(a), s = Math.sin(a); return k % 2 ? `<circle cx="150" cy="150" r="${k % 4 === 1 ? 6 : 4}" fill="${k % 4 === 1 ? 'var(--or)' : 'var(--accent2)'}" style="--x:${(c * 128).toFixed(0)}px;--y:${(s * 128).toFixed(0)}px"/>` : `<path d="M${(150 + c * 74).toFixed(1)} ${(150 + s * 74).toFixed(1)}L${(150 + c * 108).toFixed(1)} ${(150 + s * 108).toFixed(1)}" pathLength="1" stroke="var(--accent)" stroke-width="7" stroke-linecap="round"/>`; }).join('')}<circle class="disq" cx="150" cy="150" r="58" fill="var(--accent2)"/><path class="tic" pathLength="1" d="M124 152l18 18 36-40" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const ECLATS = (v) => `.v-${v} .ecl{display:block;margin:0 auto;overflow:visible}
.v-${v} .ecl .disq{transform-origin:150px 150px;animation:${v}-pop .5s cubic-bezier(.2,1.5,.4,1) backwards}
.v-${v} .ecl .tic{stroke-dasharray:1;animation:${v}-trait .35s .35s ease-out backwards}
.v-${v} .ecl path:not(.tic){stroke-dasharray:1;animation:${v}-trait .4s .45s ease-out backwards}
.v-${v} .ecl circle:not(.disq){transform:translate(var(--x),var(--y));animation:${v}-vole .7s .45s cubic-bezier(.1,.8,.3,1) backwards}
@keyframes ${v}-pop{from{transform:scale(0)}}
@keyframes ${v}-trait{from{stroke-dashoffset:1;opacity:0}}
@keyframes ${v}-vole{from{transform:none;opacity:0}}
@keyframes ${v}-monte{from{transform:translateY(16px);opacity:0}}
`;
  ECRAN('bravo', [{
    id: 'bravo', nom: 'Objectif réussi', idee: 'La fin d’un objectif : une animation, ce qu’on sait maintenant, et on enchaîne. Pas d’XP ici, elles arrivent à la fin du niveau.',
    style,
    html: (D, p) => {
      const { t, n, i } = lire(p), b = tourneeDe(t).niveaux[n - 1].briques[i], go = suite(t, n, i ? 5 : 2, i);
      return `<div class="u-corps">${eclats()}<p class="sur">Objectif réussi</p><h2>Tu sais maintenant ${min1(OBJECTIFS[b])}</h2></div><div class="pied"><button class="u-cta" data-go="${go}">${go.startsWith('objectif') ? 'Objectif suivant' : 'Continuer'}</button></div>`;
    },
    css: base('bravo') + ECLATS('bravo') + `.v-bravo .u-corps{display:flex;flex-direction:column;justify-content:center;padding:0 26px 30px;text-align:center}
.v-bravo .sur{margin-top:8px;font-size:17px;font-weight:700;color:var(--doux);animation:bravo-monte .4s .5s ease-out backwards}
.v-bravo h2{margin-top:6px;font-size:28px;font-weight:800;line-height:1.2;text-wrap:balance;animation:bravo-monte .4s .6s ease-out backwards}
@media (prefers-reduced-motion:reduce){.v-bravo *{animation:none!important}}`,
  }]);

  /* ---------- Ce que font les boutons ---------- */
  const terminer = (t, n, action) => { gagner(`Niveau ${n} terminé`, `route:${t}`, action); ETAT.gain.niveau = { t, n }; partir(t); return { ecran: 'gain' }; };
  const valider = (cle) => { const { t, n } = lire(cle), avant = etat(t, n); ETAT.passes.delete(cle);
    if (ETAT.faits.has(cle)) { ETAT.exo.apres = 'deja'; return; }
    const i = exosDe(t, n).find((e) => e.cle === cle).i, fini = () => acquerir(cle); let titre;
    gagner(`Niveau ${n} terminé`, `route:${t}`, fini); partir(t); titre = ETAT.gain;
    ETAT.exo.apres = avant !== 'termine' && etat(t, n) === 'termine' ? 'niveau' : objFait(t, n, i) ? 'objectif' : ''; if (ETAT.exo.apres === 'niveau') titre.niveau = { t, n };
  };
  const FAIT = {
    lu: (q) => { const [b, d] = q.split('|'), av = d.includes('-') && lire(d); ETAT.lus.add(b); if (!av) return vers(`theme:${d || RESSOURCES.ranger(b)}`); partir(av.t); const l = etapes(av.t, av.n).filter((x) => x.i === av.i && !x.cours), x = l.find((y) => !y.fait && !y.passe) || l.find((y) => !y.fait) || l[0], S = ETAT.exo;
      if (S && S.cle === x.e.cle && S.mode !== 'ok') S.mode = 'faire'; else ETAT.exo = null; // un quiz commencé reprend où il en était
      return vers(adresse(av.t, av.n, x)); },
    repondre: (q) => { const [p, r] = q.split('|'), S = ouvrir(p), { t, n } = lire(p), Q = contenu(exosDe(t, n).find((e) => e.cle === p)).quiz, k = S.file[0]; S.choix = r; S.der = k; if (r === Q[k][1] && S.file.length === 1) { S.file = []; S.mode = 'ok'; valider(p); } return vers(`exo:${p}`); },
    question: (p) => { const S = ouvrir(p), { t, n } = lire(p), Q = contenu(exosDe(t, n).find((e) => e.cle === p)).quiz, k = S.file.shift(); if (S.choix !== Q[k][1]) S.file.push(k); S.choix = ''; return vers(`exo:${p}`); },
    reussi: (p) => { ouvrir(p); valider(p); return FAIT.suite(p); },
    coince: (p) => { ouvrir(p).mode = 'aide'; return vers(`exo:${p}`); },
    refaire: (p) => { ouvrir(p).mode = 'faire'; return vers(`exo:${p}`); },
    passer: (p) => { const { t, n } = lire(p); ETAT.passes.add(p); ETAT.exo = null; partir(t); const x = etapes(t, n).find((y) => y.e && y.e.cle === p); return vers(suite(t, n, x.k, x.i)); },
    suite: (p) => { const { t, n } = lire(p), S = ETAT.exo || {}, x = etapes(t, n).find((y) => y.e && y.e.cle === p); ETAT.exo = null; if (S.apres === 'niveau') return { ecran: 'gain' }; if (S.apres === 'objectif') return vers(`bravo:${t}-${n}-${x.i}`); if (S.apres === 'deja' && etat(t, n) === 'termine') return vers(`niv:${t}-${n}`); return vers(suite(t, n, x.k, x.i)); },
    fermer: (p) => { ETAT.exo = null; return vers(`niv:${p}`); },
    quitter: (p) => { ETAT.exo = null; return vers(`route:${lire(p).t}`); },
    niv: (p) => { const { t, n } = lire(p); return terminer(t, n, () => { exosDe(t, n).forEach((e) => { acquerir(e.cle); ETAT.passes.delete(e.cle); ETAT.lus.add(e.brique); }); }); },
    fiche: (id) => { ETAT.lus.add('F-' + id); return vers(`theme:${RESSOURCES.rayonDe(id)}`); },
  };
  ECRANS.gain[0].css += '\n' + ECLATS('gain'); ECRANS.gain[0].style = () => (ETAT.gain && ETAT.gain.niveau ? UNIVERSTEINTE(ETAT.gain.niveau.t) : '');
  return { etat, etapes, coursFait, exoFait, objFait, FAIT, eclats, ECLATS };
})();
