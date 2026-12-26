// Les six talents : exercices du jour, XP, niveaux, disques, profil.
(() => {
  const ico = (n, t) => UI.icone(n, t);
  const base = (v) => `.v-${v}{display:flex;flex-direction:column;overflow:hidden;position:relative}\n`;
  const cles = Object.keys(CATS);

  /* ---------- Les disques : un motif par talent, une couleur par moment ---------- */
  let nd = 0;
  const disque = (t, taille = 104) => {
    if (!t.obtenu) return UI.disque('x', { id: 'x', obtenu: false }, taille);
    const p = `dk${++nd}`, c = 75, tons = t.or ? ['#fff0b0', '#e2aa2c', '#8a5a08'] : { accords: [['#ffc27a', '#d9553f', '#7a1f1f'], ['#ffd98a', '#e0803a', '#7a3a12'], ['#ffb3a0', '#b93a4a', '#5a1230'], ['#ffe0a0', '#c4533f', '#4a1a2a']], gammes: [['#c9f2dc', '#2f9d80', '#0f4a3e'], ['#d8f0b0', '#5a9a3c', '#23491c'], ['#b8f0f0', '#23889a', '#0c3f4e'], ['#fff0b0', '#3aa58a', '#12403a']], manche: [['#f3d3a0', '#a86a34', '#4d2a12'], ['#ffe2b0', '#c48a3a', '#5f3a10'], ['#e8c9b0', '#8a5a48', '#3c2018'], ['#f7e0b8', '#7a5a2b', '#33240e']], rythme: [['#fff0a0', '#e0a020', '#7a4a06'], ['#ffe08a', '#e07a20', '#7a3208'], ['#fff3c0', '#c9921a', '#5a3a06'], ['#ffd0a0', '#d98a2a', '#6a3a10']], oreille: [['#d9ccff', '#6a5cc4', '#2a2068'], ['#ffc9ee', '#9a4fae', '#43185a'], ['#c0d8ff', '#4a5cc0', '#182060'], ['#e6d0ff', '#7a48b8', '#2c1458']], theorie: [['#c4e2ff', '#3d7ec4', '#123a6a'], ['#c0f0f4', '#2f88a8', '#0c3f58'], ['#d0dcff', '#4a68b8', '#182a60'], ['#d8f4ff', '#3a9ac4', '#10405e']] }[t.cat][t.i % 4];
    const pt = (a, r) => `${(c + Math.cos(a) * r).toFixed(1)} ${(c + Math.sin(a) * r).toFixed(1)}`, n = t.or ? 2 : t.i % 4;
    const motif = {
      accords: () => Array.from({ length: 10 + n * 2 }, (_, i, z) => { const a = (i * Math.PI * 2) / (10 + n * 2); return `<path d="M${pt(a - 0.13, 28)}L${pt(a, 64)}L${pt(a + 0.13, 28)}z" fill="${i % 2 ? '#fff' : tons[0]}" opacity=".55"/>`; }).join(''),
      gammes: () => [0, 1, 2, 3].map((i) => `<path d="${'M' + Array.from({ length: 73 }, (_, j) => { const a = (j * Math.PI) / 36; return pt(a, 61 - i * 9 + Math.sin(a * (5 + n)) * 3.6); }).join('L')}z" fill="none" stroke="${i % 2 ? '#fff' : tons[0]}" stroke-width="3" opacity=".6"/>`).join(''),
      manche: () => Array.from({ length: 7 }, (_, i) => `<path d="M${18 + i * 19} 0V150" stroke="${tons[0]}" stroke-width="3" opacity=".6"/>`).join('') + [38, 52, 98, 112].map((y) => `<path d="M0 ${y}H150" stroke="#fff" stroke-width="1.4" opacity=".7"/>`).join('') + [[46, 45], [104, 105], [103, 45], [46, 105]].slice(0, n + 1).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff"/>`).join(''),
      rythme: () => Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12, r = 46 + ((i * (5 + n * 2)) % 7) * 3.2; return `<path d="M${pt(a, 30)}L${pt(a, r)}" stroke="${i % 3 ? '#fff' : tons[0]}" stroke-width="4.500" stroke-linecap="round" opacity=".7"/>`; }).join(''),
      oreille: () => [0, 1, 2, 3].map((i) => `<circle cx="${40 + n * 8}" cy="${100 - n * 14}" r="${20 + i * 18}" fill="none" stroke="${i % 2 ? '#fff' : tons[0]}" stroke-width="3.500" opacity="${0.75 - i * 0.12}"/>`).join(''),
      theorie: () => Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<circle cx="${pt(a, 52).split(' ')[0]}" cy="${pt(a, 52).split(' ')[1]}" r="5" fill="${[0, 4, 7, 2].slice(0, n + 1).includes(i) || n > 3 ? '#fff' : tons[0]}" opacity=".85"/>`; }).join('') + `<path d="M${pt(0, 52)}L${pt((4 * Math.PI) / 6, 52)}L${pt((7 * Math.PI) / 6 + n * 0.2, 52)}z" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>`,
    }[t.cat];
    return `<svg width="${taille}" height="${taille}" viewBox="0 0 150 150" aria-hidden="true"><defs><radialGradient id="${p}"><stop offset=".15" stop-color="${tons[0]}"/><stop offset=".6" stop-color="${tons[1]}"/><stop offset="1" stop-color="${tons[2]}"/></radialGradient><clipPath id="${p}c"><circle cx="75" cy="75" r="70"/></clipPath></defs><circle cx="75" cy="77" r="72" opacity=".2"/><circle cx="75" cy="75" r="72" fill="url(#${p})"/><g clip-path="url(#${p}c)">${motif()}</g>${[66, 58, 42, 34].map((r) => `<circle cx="75" cy="75" r="${r}" fill="none" stroke="#fff" stroke-width=".7" opacity=".3"/>`).join('')}<path d="M75 75L24 24A72 72 0 0 1 58 5zM75 75l51 51a72 72 0 0 1-34 19z" fill="#fff" opacity=".18"/><circle cx="75" cy="75" r="25" fill="${t.or ? '#fff7dc' : '#fffaf0'}"/><g transform="translate(61 61)" color="${tons[2]}">${ico(CATS[t.cat].icone, 28)}</g></svg>`;
  };
  window.DISQUE = disque;
  const pastille = (c, t = 24) => `<i class="pic" style="background:${CATS[c].teinte}">${ico(CATS[c].icone, t)}</i>`;

  // La page du jour s'appelle « Daily » dans le menu. Le dossier ../tournee/ garde l'ancien nom.
  const nav0 = UI.nav; UI.nav = (actif) => nav0(actif).replace('Aujourd’hui', 'Daily');

  /* ---------- Daily : la même page, d'autres talents selon le jour ---------- */
  const JOURS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  const DUREES = { oreille: '4 min', rythme: '4 min', manche: '4 min', theorie: '4 min', accords: '6 min', gammes: '6 min' };
  window.JOURS = JOURS;
  window.seancesDuJour = () => categoriesDuJour(ETAT.jour, ouvertes().filter((c) => !ETAT.sans.includes(c))).map((c) => ({ id: c, nom: CATS[c].nom, duree: DUREES[c], detail: '' }));

  // Réglage « Mon Daily » : les talents qui peuvent tomber (Accords et Gammes après leur premier cours). Il en reste toujours un.
  window.talentsDuDaily = () => { const l = ouvertes(), n = l.filter((c) => !ETAT.sans.includes(c)).length; return Object.keys(CATS).filter((c) => l.includes(c)).map((c) => { const on = !ETAT.sans.includes(c); return { id: c, nom: CATS[c].nom, duree: DUREES[c], on, seul: on && n === 1 }; }); };

  const seance0 = ECRANS.seance[0];
  const THEO = [['Quelle note vient juste après Mi ?', ['Fa', 'Fa dièse', 'Sol']], ['Quelle note est à une case de Si ?', ['Do', 'La', 'Ré']], ['Entre Do et Ré, combien de cases ?', ['Une', 'Deux', 'Trois']]];
  const TIRAGE = { gammes: [['La gamme de cinq notes en La, en aller-retour', '6.5/b 6.8/h 5.5/b 5.7/h 4.5/b 4.7/h 3.5/b 3.7/h'], ['La gamme de Do, en montant', '5.3/b 4.0/h 4.2/b 4.3/h 3.0/b 3.2/h 2.0/b 2.1/h']] };
  ECRANS.seance = [];
  ECRAN('seance', [{
    ...seance0,
    idee: 'Un exercice du talent, choisi parmi ce que tu travailles. Fini, la ligne se barre.',
    html: (D, k) => {
      const l = window.seancesDuJour(), i = Math.max(0, l.findIndex((s) => s.id === k)), s = l[i] || l[0];
      const vieux = { oreille: 'oreille', rythme: 'rythme', manche: 'manche' }[s.id] || 'pratique';
      let h = seance0.html({ ...D, seances: l.map((x, j) => (j === i ? { ...x, id: vieux } : { ...x, id: 'z' + j })) }, vieux);
      if (s.id === 'theorie') { const [q, r] = THEO[ETAT.jour % 3]; h = h.replace(/<div class="u-corps corps">[\s\S]*?<\/div>\n<div class="pied">/, `<div class="u-corps corps"><p class="consigne" style="margin-top:40px">${q}</p><div class="choix">${r.map((x) => `<button>${x}</button>`).join('')}</div></div>\n<div class="pied">`); }
      if (s.id === 'accords') h = h.replace(/<p class="consigne">[^<]*<\/p>\s*<div class="bloc">[\s\S]*?<\/div>/, `<p class="consigne">De Mi m à La m, un coup par temps.</p><div class="bloc" style="display:flex;justify-content:space-around">${grille('Mi m', [0, 2, 2, 0, 0, 0])}${grille('La m', ['x', 0, 2, 2, 1, 0])}</div>`);
      if (s.id === 'gammes') { const [q, tab] = TIRAGE.gammes[ETAT.jour % 2]; h = h.replace(/<p class="consigne">[^<]*<\/p>\s*<div class="bloc">[\s\S]*?<\/div>/, `<p class="consigne">${q}</p><div class="bloc">${AIDE.tab(tab, { largeur: 319, actif: 2, accent: 'var(--accent)' })}</div>`); }
      if (s.id === 'theorie') h = h.replace('J’ai fini de jouer', 'Valider et terminer');
      return h.replace(/<button class="u-cta" data-go="bilan:seance">/, `<button class="u-cta" data-fait="jour:${s.id}">`);
    },
  }]);
  // Un diagramme d'accord : cordes de Mi grave à Mi aigu.
  const grille = (nom, cases) => `<svg data-main viewBox="0 0 110 140" width="118" height="150" role="img" aria-label="${nom}"><text x="55" y="16" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">${nom}</text><path d="M15 40H95" stroke="currentColor" stroke-width="4"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${15 + i * 16} 40V130" stroke="currentColor" stroke-width="1.3" opacity=".6"/>`).join('')}${[1, 2, 3, 4].map((i) => `<path d="M15 ${40 + i * 22.5}H95" stroke="currentColor" stroke-width="1.3" opacity=".6"/>`).join('')}${cases.map((f, i) => (f === 'x' ? `<text x="${15 + i * 16}" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">×</text>` : f ? `<circle cx="${15 + i * 16}" cy="${40 + (f - 0.5) * 22.5}" r="7" fill="var(--accent)"/>` : `<circle cx="${15 + i * 16}" cy="30" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/>`)).join('')}</svg>`;

  /* ---------- Ce que ça rapporte ---------- */
  ECRAN('gain', [{
    id: 'gain', nom: 'La fin d’un niveau', idee: 'À la fin d’un niveau, tout arrive d’un coup : les deux objectifs, puis les XP par talent. Un disque n’apparaît que pour un grand moment.',
    html: () => {
      const g = ETAT.gain || { titre: 'C’est acquis', retour: 'cours', lignes: [], trophees: [], tournees: [] };
      return `<div class="u-corps">${g.trophees.length ? `<div class="tro">${g.trophees.map((t) => `<figure>${disque(t, g.trophees.length > 2 ? 100 : g.trophees.length > 1 || (g.tournees || []).length ? 130 : 190)}<figcaption>${t.nom}</figcaption></figure>`).join('')}</div>` : g.niveau ? NIVEAU.eclats() : `<div class="rond">${ico('coche', 54)}</div>`}
        <h2>${g.trophees.length ? (g.trophees.length > 1 ? 'De nouveaux disques !' : 'Un nouveau disque !') : g.titre}</h2>${g.trophees.length ? `<p class="t">${g.titre}</p>` : ''}
        ${g.joues ? `<ol class="joues" aria-label="Ce que tu as joué">${g.joues.map((m) => `<li>${m}</li>`).join('')}</ol>` : ''}${g.niveau ? `<ul class="objs">${tourneeDe(g.niveau.t).niveaux[g.niveau.n - 1].briques.map((b, i) => `<li style="--d:${0.7 + i * 0.25}s"><i>${ico('coche', 16)}</i>${OBJECTIFS[b]}</li>`).join('')}</ul>` : ''}<div class="xps ${g.niveau ? 'tard' : ''}">${g.lignes.map((l) => `<div class="ligne">${pastille(l.cat)}<div><b>${CATS[l.cat].nom}</b><small>${MESURES.nb(l.apres)} XP en tout</small></div><em>+${l.apres - l.avant} XP</em></div>`).join('') || (g.niveau ? '' : '<p class="t">C’est fait.</p>')}</div>
        ${(g.tournees || []).map((t) => `<button class="ouvre" data-go="intro:${t.id}-0"><span class="vue">${DECORS.profil(t.id, { h: 210 })}</span><span class="quoi"><small>Nouvelle tournée</small><b>${t.nom}</b><small>${t.sujet}</small></span></button>`).join('')}</div>
        <div class="pied"><button class="u-cta" data-go="${(g.awards || []).length ? `award:${g.awards[0]}|${g.awards.slice(1).reduce((r, a) => `award~${a}`, g.retour.replace(':', '~'))}` : g.retour}">${g.niveau ? 'Reprendre la route' : 'Continuer'}</button></div>`;
    },
    css: base('gain') + `.v-gain .u-corps{padding:36px 24px 16px;text-align:center}
.v-gain .ecl{width:220px;height:220px;margin-top:-14px}
.v-gain .ecl+h2{margin-top:0}
.v-gain .objs{margin:18px 0 0;padding:0;list-style:none;text-align:left}
.v-gain .objs li{display:flex;align-items:center;gap:12px;padding:7px 0;font-size:17px;font-weight:700;line-height:1.25;animation:gain-monte .4s var(--d) ease-out backwards}
.v-gain .objs i{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--accent2);color:#fff}
.v-gain .tard{margin-top:12px;border-top:1px solid var(--ligne);animation:gain-monte .4s 1.3s ease-out backwards}
.v-gain .tard:empty{border:0}
.v-gain .tard .ligne{margin-top:14px}
.v-gain .tard .ligne em{animation-delay:1.45s}
.v-gain .rond{display:grid;place-items:center;width:112px;height:112px;margin:24px auto 0;border-radius:50%;background:var(--accent2);color:#fff}
.v-gain h2{font-size:30px;font-weight:800;margin-top:22px}
.v-gain .t{margin-top:6px;font-size:16px;color:var(--doux)}
.v-gain .joues{margin:14px 0 0;padding:0;list-style:none;font-size:16px;font-weight:700}
.v-gain .joues li{padding:4px 0}
.v-gain .tro{display:flex;justify-content:center;flex-wrap:wrap;gap:14px}
.v-gain figure{margin:0}
.v-gain figcaption{margin-top:8px;font:800 18px var(--titre)}
.v-gain .ligne{display:flex;align-items:center;gap:14px;margin-top:22px;text-align:left}
.v-gain .ligne>div{flex:1;min-width:0}
.v-gain .ligne b,.v-gain .ligne small{display:block}
.v-gain .ligne b{font:800 18px var(--titre)}
.v-gain .ligne small{font-size:14px;color:var(--doux)}
.v-gain .ligne em{font:800 22px var(--titre);animation:gain-xp .5s .15s ease-out backwards}
.v-gain .pic{flex:none;display:grid;place-items:center;width:50px;height:50px;border-radius:14px;color:#fff}
@keyframes gain-xp{from{transform:translateY(10px);opacity:0}}
.v-gain .ouvre{display:flex;width:100%;margin-top:16px;border-radius:var(--rayon);overflow:hidden;background:var(--carte);box-shadow:0 0 0 2px var(--or)}
.v-gain .ouvre .vue{flex:none;width:130px;height:92px;overflow:hidden;display:flex;align-items:flex-end;justify-content:center}
.v-gain .ouvre .vue svg{flex:none;width:200px}
.v-gain .ouvre .quoi{display:flex;flex-direction:column;justify-content:center;padding:0 14px;text-align:left}
.v-gain .ouvre b{font:800 20px var(--titre)}
.v-gain .ouvre small{font-size:13px;font-weight:700;color:var(--doux)}
.v-gain .pied{flex:none;padding:10px 16px 22px}
@media (prefers-reduced-motion:reduce){.v-gain *{animation:none!important}}`,
  }]);

  /* ---------- Un talent ---------- */
  const FEST = { accords: 'accords', rythme: 'rythme', manche: 'manche', oreille: 'intervalles', theorie: 'theorie' };
  ECRAN('cat', [{
    id: 'cat', nom: 'Un talent', idee: 'Le niveau, son historique (dates et notes), les XP, les disques obtenus, et où s’entraîner. On ne montre pas les disques qui manquent.',
    html: (D, c) => {
      const n = niveauDe(c), tr = tropheesDe(c).filter((t) => t.obtenu), F = FEST[c], h = mesures(c).slice(-6).reverse();
      return `${UI.tete(CATS[c].nom, { retour: 'profil' })}<div class="u-corps">
        <div class="haut">${pastille(c, 32)}<div><b>${n ? `Niveau ${n}` : 'Pas encore évalué'}</b>${MESURES.crans(c, n)}</div></div>
        <button class="point" data-go="question:${c}-seul">${n ? 'Refaire le point' : 'Faire le point'}</button>${n > 1 ? `<button class="quoi" data-go="savoir:${c}">Ce que je sais faire à ce niveau</button>` : ''}
        ${h.length ? `<h3>Historique</h3><ol>${h.map((x) => `<li><span>${x.date}</span><b>${x.n[c]}</b></li>`).join('')}</ol>` : ''}
        <p class="xp"><b>${MESURES.nb(xpDe(c))} XP</b><span>gagnés en t’entraînant</span></p>
        ${tr.length ? `<h3>${tr.length > 1 ? 'Tes disques' : 'Ton disque'}</h3><div class="mur" tabindex="0" role="group" aria-label="Tes disques, à faire glisser">${tr.slice().reverse().map((t) => `<figure>${disque(t, 130)}<figcaption><b>${t.nom}</b><small>${t.quoi}</small></figcaption></figure>`).join('')}</div>` : ''}
        <h3>T’entraîner</h3><button class="lien" data-go="atelier:${c}">${ico('repete', 20)}<span>Répéter</span>${ico('suite', 18)}</button><button class="lien" data-go="theme:${RESSOURCES.LETTRE[c]}">${ico('cours', 20)}<span>Relire les cours</span>${ico('suite', 18)}</button>${F ? `<button class="lien" data-go="defis">${ico('defis', 20)}<span>Relever un défi</span>${ico('suite', 18)}</button>` : ''}</div>`;
    },
    css: base('cat') + `.v-cat .u-corps{padding:4px 16px 20px}
${MESURES.CRANS('cat')}.v-cat .haut{display:flex;align-items:center;gap:16px}
.v-cat .haut .pic{width:64px;height:64px;border-radius:18px}
.v-cat .haut>div{flex:1}
.v-cat .haut b{display:block;margin-bottom:8px;font:800 26px/1.1 var(--titre)}
.v-cat .point{display:block;width:100%;min-height:44px;margin-top:16px;border:2px solid var(--accent);border-radius:999px;text-align:center;font-weight:800;color:var(--accent)}
.v-cat .quoi{display:block;margin:6px auto 0;min-height:44px;padding:0 12px;font-size:14px;font-weight:700;color:var(--doux);text-decoration:underline;text-underline-offset:3px}
.v-cat ol{margin:0;padding:0 14px;list-style:none;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-cat ol li{display:flex;align-items:center;justify-content:space-between;min-height:44px}
.v-cat ol li+li{border-top:1px solid var(--ligne)}
.v-cat ol span{color:var(--doux)}
.v-cat ol b{font:800 18px var(--titre)}
.v-cat .xp{display:flex;align-items:baseline;gap:8px;margin-top:20px}
.v-cat .xp b{font:800 20px var(--titre)}
.v-cat .xp span{font-size:14px;color:var(--doux)}
.v-cat h3{margin:24px 0 8px;font-size:18px;font-weight:800}
.v-cat .mur{display:flex;gap:14px;overflow-x:auto;margin:0 -16px;padding:4px 16px 6px;scroll-snap-type:x proximity;scroll-padding:16px;scrollbar-width:none}
.v-cat .mur::-webkit-scrollbar,.v-profil .vitrine::-webkit-scrollbar{display:none}
.v-cat figure{flex:none;width:130px;margin:0;scroll-snap-align:start;text-align:center}
.v-cat figure>svg{display:block;margin-bottom:8px}
.v-cat figcaption b,.v-cat figcaption small{display:block}
.v-cat figcaption b{font:800 17px var(--titre)}
.v-cat figcaption small{font-size:14px;color:var(--doux);line-height:1.3}
.v-cat .lien{display:flex;align-items:center;gap:12px;width:100%;min-height:54px;border-top:1px solid var(--ligne);font-weight:700}
.v-cat .lien span{flex:1}`,
  }]);

  /* ---------- Ce que je sais faire : le niveau actuel, puis ceux d'avant. Rien sur la suite. ---------- */
  ECRAN('savoir', [{
    id: 'savoir', nom: 'Ce que je sais faire', idee: 'Ouvert seulement si on le demande, depuis la page d’un talent. Le niveau actuel en premier, les précédents repliés. On ne montre pas ce qui manque.',
    html: (D, c) => {
      const n = niveauDe(c), l = SAVOIRS[c].slice(0, n).map(([plus, , sait], i) => ({ k: i + 1, plus, sait })).filter((x) => x.sait.length).reverse(), liste = (x) => `<ul>${x.sait.map((s) => `<li>${ico('coche', 18)}<span>${s}</span></li>`).join('')}</ul>`;
      return `${UI.tete('Ce que je sais faire', { sur: `${CATS[c].nom} · niveau ${n}`, retour: `cat:${c}` })}<div class="u-corps">${l.length ? `<h3>${l[0].plus}</h3>${liste(l[0])}${l.length > 1 ? `<h4>Et tout ce qui vient avant</h4>${l.slice(1).map((x) => `<details><summary><i>${x.k}</i><b>${x.plus}</b>${ico('suite', 18)}</summary>${liste(x)}</details>`).join('')}` : ''}` : '<p class="doux">Fais le point pour le découvrir.</p>'}</div>`;
    },
    css: base('savoir') + `.v-savoir .u-corps{padding:6px 18px 24px}
.v-savoir .u-tete h2{font-size:22px}
.v-savoir h3{margin:10px 0 8px;font:800 24px/1.2 var(--titre)}
.v-savoir h4{margin:26px 0 6px;font:800 17px var(--titre)}
.v-savoir ul{margin:0;padding:0;list-style:none}
.v-savoir li{display:flex;gap:10px;padding:8px 0;font-size:16px;line-height:1.4}
.v-savoir li svg{flex:none;margin-top:2px;color:var(--accent2)}
.v-savoir details{border-top:1px solid var(--ligne)}
.v-savoir details ul{padding-bottom:12px}
.v-savoir summary{display:flex;align-items:center;gap:12px;min-height:56px;padding:6px 0;list-style:none;cursor:pointer}
.v-savoir summary::-webkit-details-marker{display:none}
.v-savoir summary i{flex:none;width:20px;font:800 18px var(--titre);color:var(--doux)}
.v-savoir summary b{flex:1;font-size:16px;line-height:1.25}
.v-savoir summary svg{flex:none;color:var(--doux);transition:transform .2s}
.v-savoir details[open] summary svg{transform:rotate(90deg)}
.v-savoir .doux{color:var(--doux)}
@media (prefers-reduced-motion:reduce){.v-savoir summary svg{transition:none}}`,
  }]);

  /* ---------- Profil : un niveau par talent ---------- */
  const profil0 = ECRANS.profil[0]; ECRANS.profil = [];
  ECRAN('profil', [{
    ...profil0, idee: 'Un niveau par talent, rien d’autre. L’historique, les XP et les disques sont dans le détail de chacune. En dessous, les trophées gagnés.',
    html: (D) => {
      const b = ETAT.bilans[ETAT.bilans.length - 1], h = profil0.html(D), fin = h.slice(h.indexOf('<h3 class="prof-h">Réglages')).replace(/<button class="u-cta tout"[\s\S]*?<\/button>/, '');
      return `${UI.tete('Mon profil', { retour: 'jour' })}<div class="u-corps">
  <div class="prof-id" data-go="reglage:compte"><div class="prof-av" aria-hidden="true">${D.prenom[0]}</div><div class="prof-qui"><h3>${D.prenom}</h3><p>${D.email}</p></div></div>
  <div class="six">${cles.map((c) => { const n = niveauDe(c); return `<button data-go="cat:${c}" aria-label="${CATS[c].nom}, ${n ? `niveau ${n} sur ${NIVEAU_MAX}` : 'pas encore évalué'}">${pastille(c, 22)}<span><b>${CATS[c].nom}</b>${MESURES.crans(c, n)}</span><strong>${n || '–'}</strong>${ico('suite', 16)}</button>`; }).join('')}</div>
  <div class="refaire"><button class="prof-sec" data-go="balance:0">${b ? 'Refaire le point' : 'Faire le point'}</button><button class="comment" data-go="mesure">Comment on mesure mon niveau ?</button></div>
  ${ETAT.awards.size ? `<div class="prof-titre"><h3>${ETAT.awards.size > 1 ? 'Tes trophées' : 'Ton trophée'}</h3></div><div class="vitrine" tabindex="0" role="group" aria-label="Tes trophées, à faire glisser">${[...ETAT.awards].reverse().map((a) => `<button data-go="award:${a}">${TROPHEE.statue(a, 124)}<b>${AWARDS[a][0]}</b></button>`).join('')}</div>` : ''}
  ${fin}`;
    },
    css: profil0.css + `
.v-profil .prof-mur figure{width:130px}
.v-profil .six{margin:18px 16px 0;padding:0 14px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-profil .six button{display:flex;align-items:center;gap:12px;width:100%;min-height:62px}
.v-profil .six button+button{border-top:1px solid var(--ligne)}
.v-profil .six button>span{flex:1;min-width:0}
.v-profil .six b{display:block;margin-bottom:5px;font:800 16px var(--titre)}
.v-profil .six strong{min-width:26px;text-align:right;font:800 24px var(--titre)}
.v-profil .six button>svg{flex:none;color:var(--doux)}
.v-profil .vitrine{display:flex;gap:10px;overflow-x:auto;padding:6px 16px 4px;scroll-snap-type:x proximity;scroll-padding:16px;scrollbar-width:none}
.v-profil .vitrine button{flex:none;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;gap:8px;width:128px;text-align:center}
.v-profil .vitrine b{font:800 14px/1.25 var(--titre)}
.v-profil .refaire{padding:0 16px}
.v-profil .comment{display:block;width:100%;min-height:44px;margin-top:4px;text-align:center;font-size:14px;font-weight:700;color:var(--doux);text-decoration:underline;text-underline-offset:3px}
${MESURES.CRANS('profil')}`,
  }]);

  /* ---------- Répète : « Technique » rejoint Accords et Gammes, pour n'avoir que les six talents ---------- */
  const rep0 = ECRANS.repete[0], at0 = ECRANS.atelier[0];
  const technique = (D) => at0.html(D, 'technique').match(/<button class="exo"[\s\S]*?<\/button>/g);
  const N = { accords: [2], gammes: [0, 1, 3] };
  ECRANS.repete = []; ECRANS.atelier = [];
  ECRAN('repete', [{ ...rep0, idee: 'La page d’avant, avec exactement les six talents : les exercices de technique ont rejoint Accords et Gammes.',
    html: (D) => rep0.html(D).replace(/<button data-go="atelier:technique">[\s\S]*?<\/button>/, '').replace(/(<button data-go="atelier:(accords|gammes)">[\s\S]*?<small>)(\d+)/g, (m, a, c, n) => a + (+n + N[c].length)),
    css: rep0.css + '\n.v-repete .themes button:last-child{grid-column:auto}' }]);
  ECRAN('atelier', [{ ...at0, html: (D, e = 'accords') => { const t = N[e] ? technique(D) : [], h = at0.html(D, e), teinte = CATS[e] && CATS[e].teinte; return t.length ? h.replace('</div><nav', N[e].map((i) => t[i].replace(/background:#4a6b3a/, `background:${teinte}`)).join('') + '</div><nav') : h; } }]);
})();
