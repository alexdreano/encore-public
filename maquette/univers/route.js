// Les écrans des cours : liste des tournées, introduction, route, niveau, concert, gain.
(() => {
  const { R, C, P, OBJETS, DEPARTS, UNIVERS, profil, salle, hasard } = DECORS;
  const ico = (n, t) => UI.icone(n, t);
  const GAUCHE = 100, DROITE = 275, MILIEU = 187, RAYON = 17, APERCU = 380, HORIZON = 440, SCENE = 164, BANDE = 76;
  const garage = `<path d="M198 142l16-9V57l-16 5z" fill="#c4ad85"/><path d="M110 14l16-9 92 49-8 12z" fill="#83352b"/><path d="M22 142V62l88-44 88 44v80z" fill="#e8d5b0"/><path d="M10 66L110 14l100 52" fill="none" stroke="#a8473a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 142V68h132v74z" fill="#4a2f22"/><path d="M50 142V72h120v70z" fill="#ffd98a"/><path d="M50 122h120v20H50z" fill="#c98a5a"/><path d="M44 62h132v14H44z" fill="#8d8f98"/><path d="M44 67h132M44 72h132" stroke="#5f626c" stroke-width="1.5"/><path d="M110 76v12" stroke="#3a2a22" stroke-width="2"/><path d="M100 96q10-16 20 0z" fill="#2f7f6d"/><circle cx="110" cy="97" r="4" fill="#fff8d8"/><path d="M58 90h30M58 90v-7h6v7M68 90V80h7v10M80 90v-6h6v6" stroke="#7a4530" stroke-width="2.5" fill="none"/>`;
  const depart = (u) => (u === 'garage' ? '<ellipse cx="112" cy="142" rx="106" ry="8" fill="#2c3a20" opacity=".25"/>' + garage : DEPARTS[u]());
  const trace = (pts) => pts.slice(1).reduce((s, [x, y], i) => { const [a, b] = pts[i], k = (y - b) * 0.74; return `${s}C${a} ${b + k} ${x} ${y - k} ${x} ${y}`; }, `M${pts[0][0]} ${pts[0][1]}`);
  const echantillons = (d) => {
    const v = d.match(/-?\d+(\.\d+)?/g).map(Number), pts = []; let x0 = v[0], y0 = v[1];
    for (let i = 2; i + 5 < v.length; i += 6) { const [a, b, c, e, x, y] = v.slice(i, i + 6); for (let k = 0; k <= 60; k++) { const t = k / 60, w = 1 - t; pts.push([w * w * w * x0 + 3 * w * w * t * a + 3 * w * t * t * c + t * t * t * x, w * w * w * y0 + 3 * w * w * t * b + 3 * w * t * t * e + t * t * t * y]); } x0 = x; y0 = y; }
    return pts;
  };
  const distance = (pts, [x, y, l, h]) => pts.reduce((m, [px, py]) => Math.min(m, Math.hypot(Math.max(x - px, 0, px - x - l), Math.max(y - py, 0, py - y - h))), Infinity);
  const touche = ([x, y, l, h], [a, b, c, d], m = 0) => x < a + c + m && a < x + l + m && y < b + d + m && b < y + h + m;

  // Le paysage d'un univers : sol, mer éventuelle, silhouettes au bord de la route, lumières du soir.
  const paysage = (u, total, axe, reserves) => {
    const U = UNIVERS[u], g = 'pu-' + u, avance = (y) => Math.min(1, Math.max(0, (total - 270 - y) / (total - 270 - HORIZON)));
    const pris = reserves.slice(), sol = [], objets = [], lueurs = [];
    const rive = U.mer ? total - 270 - U.mer * (total - 270 - HORIZON) : 0; // au-dessus de cette ligne : la mer
    if (U.mer) {
      const bord = (dy, a) => `M0 ${rive + dy}${Array.from({ length: 5 }, (_, i) => `q37.5 ${i % 2 ? a : -a} 75 0`).join('')}`;
      sol.push(`<path d="${bord(16, 20)}V${HORIZON - 40}H0z" fill="#e3c588"/><path d="${bord(4, 20)}V${HORIZON - 40}H0z" fill="#fff" opacity=".85"/><path d="${bord(-5, 20)}V${HORIZON - 40}H0z" fill="#8fdcd8"/><path d="${bord(-60, 16)}V${HORIZON - 40}H0z" fill="#4fbcc4"/><path d="${bord(-170, 14)}V${HORIZON - 40}H0z" fill="#2f9db0"/>`);
      for (let i = 0; i < (rive - HORIZON) / 16; i++) { const x = hasard(i + 5) * 330 + 8, y = rive - 40 - hasard(i + 60) * (rive - HORIZON - 40); sol.push(`<path d="M${x.toFixed(1)} ${y.toFixed(1)}q5-4 10 0t10 0" fill="none" stroke="#fff" stroke-width="1.6" opacity=".45" stroke-linecap="round"/>`); }
    } else for (let i = 0; i < total / 22; i++) { // petites touches, pour que le sol vive
      const x = hasard(i + 9) * 360 + 6, y = HORIZON + hasard(i + 40) * (total - HORIZON - 20);
      sol.push(U.nuit ? `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q16-6 34 0" fill="none" stroke="#7a62a6" stroke-width="1.6" opacity=".4" stroke-linecap="round"/>` : `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l2-6l2 6l3-5" fill="none" stroke="${U.herbe || (u === 'feu' ? '#5f5427' : '#6f9a4c')}" stroke-width="1.4" opacity=".45" stroke-linecap="round"/>`);
    }
    const libre = (b, marge, ecart = 2) => b[0] >= 1 && b[0] + b[2] <= 374 && b[1] >= HORIZON + 4 && b[1] + b[3] <= total - 4 && !pris.some((q) => touche(b, q, ecart)) && distance(axe, b) >= RAYON + marge;
    const MARINS = ['voilier', 'ile', 'bouee', 'barque'];
    const poser = (nom, x, y, n) => {
      const o = OBJETS[nom], b = [x + o.b[0], y + o.b[1], o.b[2], o.b[3]];
      if (!libre(b, 6, 8)) return false;
      if (U.mer && (MARINS.includes(nom) ? b[1] + b[3] > rive - 24 : b[1] < rive + 24)) return false;
      pris.push(b);
      const t = `translate(${x.toFixed(1)} ${y.toFixed(1)})`, soir = U.soir(avance(y)); let k = n;
      const dessin = o.s(n).replace(/<rect [^>]*fill="#ffd98a"[^>]*\/>/g, (f) => { if (hasard(++k * 3.7 + x) < soir) lueurs.push(`<g transform="${t}">${f}</g>`); return f.replace('#ffd98a', '#5f7290'); });
      if (nom === 'feu' && soir > 0.1) lueurs.push(`<g transform="${t}"><circle cy="-6" r="30" fill="#ffb347" opacity="${(Math.min(1, soir) * 0.28).toFixed(2)}"/></g>`);
      objets.push({ y, s: `<g transform="${t}">${dessin}</g>` });
      return true;
    };
    const chercher = (nom, ycible, n) => { for (let dy = 0; dy < 260; dy += 8) for (const s of [1, -1]) for (let x = 30; x <= 346; x += 8) if (poser(nom, n % 2 ? x : 376 - x, ycible + s * dy, n)) return; };
    U.reperes.forEach(([nom, p], i) => chercher(nom, total - 270 - p * (total - 270 - HORIZON), i + 1));
    if (U.aplat) { let n = 0, dernier = total; for (let y = total - 130; y > HORIZON + 40; y -= 30) for (const gauche of n % 2 ? [false, true] : [true, false]) { const l = 92, h = 58, x = gauche ? 3 : 372 - l; if (dernier - y < 170 || !libre([x, y, l, h], 2, 5)) continue; pris.push([x, y, l, h]); sol.push(U.aplat(x, y, l, h, n++)); dernier = y; } }
    let parcouru = 0, seuil = 0, n = 0, cote = 1;
    for (let i = 1; i < axe.length; i++) {
      parcouru += Math.hypot(axe[i][0] - axe[i - 1][0], axe[i][1] - axe[i - 1][1]);
      if (parcouru < seuil) continue;
      const [px, py] = axe[i], z = U.zones.find(([f]) => avance(py) <= f) || U.zones.at(-1), nom = z[1][++n % z[1].length], [bx, , bl, bh] = OBJETS[nom].b;
      seuil = parcouru + z[2]; cote = -cote;
      essai: for (const k of [cote, -cote]) for (let ecart = RAYON + 14; ecart < RAYON + 70; ecart += 4) if (poser(nom, px + k * (ecart + (k > 0 ? -bx : bl + bx)), py + bh / 2, n)) break essai;
    }
    const stops = [...U.sol].reverse().map((c, i) => `<stop offset="${i / (U.sol.length - 1)}" stop-color="${c}"/>`).join('');
    return `<svg class="paysage" viewBox="0 0 375 ${total}" width="375" height="${total}" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="${HORIZON}" x2="0" y2="${total}" gradientUnits="userSpaceOnUse">${stops}</linearGradient><linearGradient id="${g}v" x1="0" y1="${HORIZON}" x2="0" y2="${HORIZON + (total - HORIZON) * 0.75}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${U.voile[0]}" stop-opacity="${U.voile[1]}"/><stop offset="1" stop-color="${U.voile[0]}" stop-opacity="0"/></linearGradient></defs><rect width="375" height="${total}" fill="url(#${g})"/>${sol.join('')}${objets.sort((a, b) => a.y - b.y).map((o) => o.s).join('')}<rect width="375" height="${total}" fill="url(#${g}v)"/>${lueurs.join('')}</svg>`;
  };

  // La salle en grand, le soir du concert, sous le ciel de son univers.
  const lieu = (u, id, h = SCENE) => `<span class="lieu" style="height:${h}px">${profil(u, { h: Math.max(250, h), salle: id, sol: 170 })}</span>`;
  const largeur = (t, k = 8.2) => Math.ceil(t.length * k) + 24;

  const route = (id) => {
    if (ILLUSTRE.a(id)) return ILLUSTRE.route(id);
    const t = tourneeDe(id), U = UNIVERS[id], av = avancement(id), tout = !!window.TOUT || av.fini, due = auditionDue(id), dernier = t.concerts.at(-1);
    const items = [{ t: 'depart', h: 270 }]; let cote = 1;
    t.niveaux.forEach((n, i) => {
      items.push({ t: 'niveau', h: 96, n, k: i + 1, g: cote++ % 2 === 0 });
      t.concerts.filter((c) => c.apres === i + 1 && c !== dernier).forEach((c) => items.push(c === av.attend ? { t: 'affiche', h: SCENE + BANDE + 40, c } : { t: 'concert', h: 128, c, g: cote++ % 2 === 0 }));
    });
    items.push({ t: 'audition', h: 104, q: 'fin', g: cote++ % 2 === 0 }, { t: 'horizon', h: HORIZON });
    let y = 0; [...items].reverse().forEach((it) => { it.y = y; y += it.h; });
    const total = y, pts = [], html = [], reserves = []; let ici = 0, debut = '', seuil = 0, bout = '';
    items.forEach((it) => {
      const cy = it.y + it.h / 2;
      if (it.t === 'depart') {
        const s = it.y + 182;
        debut = `M122 ${s - 6}C122 ${s + 34} 300 ${s + 34} 300 ${s - 28}`;
        pts.push([300, s - 28], [300, it.y + 36]); reserves.push([12, it.y + 40, 220, 150], [62, it.y + 218, 250, 48]);
        html.push(`<button class="chez-toi" data-go="intro:${id}-0" aria-label="${t.depart} : revoir l’introduction"><svg class="maison0" style="top:${it.y + 40}px" viewBox="0 0 220 150" width="220" height="150" aria-hidden="true">${depart(id)}</svg><span class="depart" style="top:${it.y + 218}px"><b>${t.depart}</b><span>Revoir l’introduction</span></span></button>`);
      } else if (it.t === 'audition') {
        const c = due === it.q, r = c ? 34 : 28, x = it.g ? GAUCHE : DROITE, vue = ETAT.auditions[`${id}-${it.q}`], etat = c ? 'courant' : vue || av.fini ? 'fait' : 'avenir';
        const nom = 'Dernière vérification', l = Math.min(225, largeur(nom, c ? 9 : 8.2));
        pts.push([x, cy]); reserves.push([x - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8], [it.g ? x + 48 : x - 48 - l, cy - (c ? 29 : 18), l, c ? 58 : 36]);
        if (c) { ici = pts.length - 1; seuil = cy - 50; }
        const go = `data-go="${vue && vue.n ? 'verdict' : 'audition'}:${id}-${it.q}"`;
        html.push(`<button class="noeud aud ${etat}" ${go} ${c ? 'data-ici' : ''} aria-label="${nom}" style="left:${x - r}px;top:${cy - r}px"><svg viewBox="0 0 24 24" width="${c ? 32 : 26}" height="${c ? 32 : 26}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/></svg></button><button class="nom ${etat} ${it.g ? 'd' : 'g'}" ${go} style="top:${cy - 28}px;left:${it.g ? x + 48 : x - 48 - 225}px"><span>${c ? '<small>Tu es ici</small>' : ''}<b>${nom}</b></span></button>`);
      } else if (it.t === 'niveau') {
        const etat = it.k <= av.n ? 'fait' : it.k === av.courant ? 'courant' : 'avenir', c = etat === 'courant', r = c ? 34 : 28, x = it.g ? GAUCHE : DROITE, l = Math.min(225, largeur(it.n.nom, c ? 9 : 8.2));
        pts.push([x, cy]); reserves.push([x - r - 4, cy - r - 4, 2 * r + 8, 2 * r + 8], [it.g ? x + 48 : x - 48 - l, cy - (c ? 29 : 18), l, c ? 58 : 36]);
        if (c) { ici = pts.length - 1; seuil = cy - 50; }
        html.push(`<button class="noeud ${etat}" data-go="niv:${id}-${it.k}" ${c ? 'data-ici' : ''} aria-label="Niveau ${it.k}, ${it.n.nom}" style="left:${x - r}px;top:${cy - r}px">${etat === 'fait' ? ico('coche', 26) : it.k}</button><button class="nom ${etat} ${it.g ? 'd' : 'g'}" data-go="niv:${id}-${it.k}" style="top:${cy - 28}px;left:${it.g ? x + 48 : x - 48 - 225}px"><span>${c ? '<small>Tu es ici</small>' : ''}<b>${it.n.nom}</b></span></button>`);
      } else if (it.t === 'concert') {
        const c = it.c, x = it.g ? GAUCHE : DROITE, l = Math.max(132, largeur(c.nom)), tl = 62 + l, joue = ETAT.faits.has('c-' + c.id);
        pts.push([x, cy]); reserves.push([x - 62, cy - 50, 124, 100], [it.g ? x + 60 : x - 60 - l, cy - 28, l, 56]);
        html.push(`<button class="etape ${it.g ? 'd' : 'g'}" data-go="scene:${c.id}" style="top:${cy - 46}px;left:${it.g ? x - 58 : x + 58 - tl}px;width:${tl}px"><span class="maison"><svg viewBox="0 0 160 120" width="116" height="87" aria-hidden="true">${salle(c.id)}</svg></span><span class="titre" style="width:${l}px"><b>${c.nom}</b><small>${joue ? 'Concert joué' : concertPasse(c.id) ? 'À jouer quand tu veux' : 'Concert à venir'}</small></span></button>`);
      } else if (it.t === 'affiche') {
        const c = it.c, haut = it.y + 20, hc = SCENE + BANDE;
        pts.push([MILIEU, haut + hc - 4], [MILIEU, haut + 4]); reserves.push([12, haut - 6, 351, hc + 12]); ici = pts.length - 1; seuil = it.y + 8;
        html.push(`<button class="aff" data-go="scene:${c.id}" data-ici style="top:${haut}px;height:${hc}px">${lieu(id, c.id)}<span class="bande"><b>${c.nom}</b><span class="ligne"><i>Concert</i><em>À toi de jouer</em></span></span></button>`);
      } else {
        const joue = ETAT.faits.has('c-' + dernier.id), la = av.attend === dernier && due !== 'fin';
        pts.push([MILIEU, it.h - 2], [MILIEU, it.h - 80]); if (la) { ici = pts.length - 1; seuil = 0; }
        bout = `<div class="horizon ${U.mer ? 'mer' : ''}" style="height:${it.h}px">${profil(id, { h: HORIZON, salle: dernier.id, sol: 268 })}${U.mer ? `<svg class="vague" viewBox="0 0 375 60" width="375" height="60"><path d="M0 14q47-22 94 0t94 0t94 0t94 0V60H0z" fill="#fff" opacity=".85"/><path d="M0 22q47-22 94 0t94 0t94 0t94 0V60H0z" fill="#8fdcd8"/><path d="M0 38q47-18 94 0t94 0t94 0t94 0V60H0z" fill="#2f9db0"/></svg>` : ''}</div>`;
        html.push(`<button class="fin ${la ? 'la' : ''}" data-go="scene:${dernier.id}" ${la ? 'data-ici' : ''} style="top:${HORIZON - 96}px"><b>${dernier.nom}</b><small>${joue ? 'Tournée terminée' : av.fini ? 'À jouer quand tu veux' : la ? 'Dernier concert : à toi de jouer' : 'Le bout de la route'}</small></button>`);
      }
    });
    // Au-dessus du niveau en cours : la suite immédiate, floue et sans texte. Le reste de la route est coupé.
    let coupe = 0;
    if (!tout && seuil > 0) {
      html.forEach((h, i) => { const m = /top:(-?[\d.]+)px/.exec(h); if (!m || +m[1] >= seuil) return; html[i] = /class="etape /.test(h) ? h.replace(/ data-go="[^"]*"/, ' disabled aria-hidden="true"').replace(/<span class="titre"[\s\S]*<\/span>(?=<\/button>)/, '') : ''; });
      coupe = Math.max(0, Math.round(seuil - APERCU));
      html.push(`<div class="voile" style="top:${coupe}px;height:${seuil - coupe}px" aria-hidden="true"><i></i><i></i><i></i></div>`);
    }
    const tracer = (l) => debut + trace(l).replace(/^M[^C]*/, ''), d = tracer(pts), r = U.route;
    const trait = r.butt ? 'butt' : 'round';
    return `<div class="route ${tout ? 'tout' : ''}" style="height:${total}px;margin-top:-${coupe}px">${paysage(id, total, echantillons(d), reserves)}${bout}
      <svg class="fond" viewBox="0 0 375 ${total}" width="375" height="${total}" aria-hidden="true"><path d="${d}" stroke="${r.bord}" stroke-width="34"/><path d="${d}" stroke="${r.chaussee}" stroke-width="28"/><path d="${d}" stroke="${r.asphalte}" stroke-width="25"/><path d="${d}" stroke="${r.axe[0]}" stroke-width="${r.axe[1]}" stroke-dasharray="${r.axe[2]}" style="stroke-linecap:${trait}"/>${ici || tout ? `<path d="${tracer(tout && av.fini ? pts : pts.slice(0, ici || 2))}" stroke="${U.accent}" stroke-width="4"/>` : ''}</svg>${html.join('')}</div>`;
  };
  const jauge = (av, u) => `<span class="jauge" role="img" aria-label="${av.n} niveaux sur ${av.total}"><i><u style="width:${(av.n / av.total) * 100}%;background:${u}"></u></i><b>${av.n}<small>/${av.total}</small></b></span>`;
  const teinte = (id) => `--accent:${UNIVERS[id].accent};--sur-accent:${UNIVERS[id].sur};--brume:${UNIVERS[id].brume};--nav:${UNIVERS[id].barre || UNIVERS[id].accent}`;
  const catExo = (c) => (c ? `<em class="cat" style="background:${CATS[c].teinte}">${CATS[c].nom}</em>` : '<em class="cat rien">Geste de base</em>');
  const base = (v) => `.v-${v}{display:flex;flex-direction:column;overflow:hidden;position:relative}\n`;
  const JAUGE = (v) => `.v-${v} .jauge{display:flex;align-items:center;gap:10px}.v-${v} .jauge i{flex:1;height:9px;border-radius:9px;background:var(--fond2);overflow:hidden}.v-${v} .jauge u{display:block;height:100%;border-radius:9px}.v-${v} .jauge b{font:800 17px var(--titre);font-variant-numeric:tabular-nums}.v-${v} .jauge b small{font-size:13px;font-weight:700;color:var(--doux)}\n`;

  /* ---------- Cours : la liste des tournées ---------- */
  ECRANS.cours = [];
  ECRAN('cours', [{
    id: 'cours', nom: 'Les tournées', idee: 'Toujours dans le même ordre. Seules les tournées en cours sont montrées. Celles qui sont fermées ou terminées sont repliées en bas.',
    html: (D) => {
      const l = TOURNEES.filter(visible).map((t) => ({ t, av: avancement(t.id) }));
      const enCours = l.filter((x) => !x.av.fini && ouverte(x.t)), finies = l.filter((x) => x.av.fini), fermees = l.filter((x) => !ouverte(x.t));
      const mot = ({ t, av }) => (!ouverte(t) ? cle(t) : av.fini ? 'Terminée' : !av.commence ? av.n && !av.attend ? `Partir au niveau ${av.courant} : ${t.niveaux[av.courant - 1].nom}` : 'Partir en tournée' : auditionDue(t.id) === 'fin' ? 'Dernière vérification avant le concert' : av.attend ? `Concert : ${av.attend.nom}` : `Niveau ${av.courant} : ${t.niveaux[av.courant - 1].nom}`);
      const carte = (x) => `<button class="tour ${x.av.fini ? 'finie' : ''} ${ouverte(x.t) ? '' : 'fermee'}" ${ouverte(x.t) ? `data-go="${x.av.commence ? `route:${x.t.id}` : `intro:${x.t.id}-0`}"` : 'disabled'} aria-label="${x.t.nom}, ${x.t.sujet}. ${x.av.n} niveaux sur ${x.av.total}. ${mot(x)}">
        <span class="vue">${profil(x.t.id, { h: 210 })}</span><span class="bas"><span class="noms"><b>${x.t.nom}</b><small>${x.t.sujet}</small></span>${ouverte(x.t) ? jauge(x.av, x.av.fini ? 'var(--doux)' : UNIVERS[x.t.id].barre || UNIVERS[x.t.id].accent) : ''}<span class="mot">${!ouverte(x.t) ? ico('cadenas', 16) : x.av.fini ? ico('coche', 16) : ''}${mot(x)}</span></span></button>`;
      // Repliés de base : ce qui n'est pas encore ouvert, puis ce qui est fini.
      const pli = (icone, nom, liste) => (liste.length ? `<details class="pli"><summary>${ico(icone, 20)}<b>${nom}</b><em>${liste.length}</em><span class="fl">${ico('suite', 18)}</span></summary>${liste.map(carte).join('')}</details>` : '');
      return `${UI.tete('En tournée', { profil: D.prenom[0] })}<div class="u-corps">${enCours.map(carte).join('') || '<p class="tout">Toutes tes tournées sont terminées. Tu peux y retourner quand tu veux.</p>'}
        ${pli('cadenas', 'Pas encore disponibles', fermees)}${pli('coche', 'Terminées', finies)}</div>${UI.nav('cours')}`;
    },
    css: base('cours') + JAUGE('cours') + `.v-cours .u-corps{padding:2px 16px 18px}
.v-cours .tour{display:block;width:100%;margin-bottom:14px;border-radius:var(--rayon);overflow:hidden;background:var(--carte);box-shadow:0 0 0 1px var(--ligne),0 6px 16px #0000001c}
.v-cours .vue{display:block;height:138px;overflow:hidden;display:flex;align-items:flex-end}
.v-cours .vue svg{width:100%;flex:none}
.v-cours .bas{display:block;padding:12px 14px 13px}
.v-cours .noms{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:8px}
.v-cours .noms b{font:800 21px var(--titre)}
.v-cours .noms small{font-size:13px;font-weight:700;color:var(--doux);text-align:right}
.v-cours .mot{display:flex;align-items:center;gap:6px;margin-top:6px;font-size:14px;font-weight:700}
.v-cours .finie .vue{height:64px;filter:grayscale(1) opacity(.55)}
.v-cours .fermee{cursor:default}
.v-cours .fermee .vue{height:92px;filter:grayscale(.75) brightness(.8)}
.v-cours .fermee .noms{margin-bottom:0}
.v-cours .fermee .mot{color:var(--doux)}
.v-cours .finie{background:var(--fond2);box-shadow:0 0 0 1px var(--ligne)}
.v-cours .finie b,.v-cours .finie .mot{color:var(--doux)}
.v-cours .finie .jauge i{background:var(--ligne)}
.v-cours .pli{border-top:1px solid var(--ligne)}
.v-cours .pli summary{display:flex;align-items:center;gap:10px;min-height:56px;padding:0 4px;list-style:none;cursor:pointer;color:var(--doux)}
.v-cours .pli summary::-webkit-details-marker{display:none}
.v-cours .pli summary b{flex:1;font:800 16px var(--titre)}
.v-cours .pli summary em{font-style:normal;font-size:14px;font-weight:800}
.v-cours .pli .fl{display:grid;transition:transform .2s}
.v-cours .pli[open] .fl{transform:rotate(90deg)}
.v-cours .tout{padding:36px 20px;text-align:center;font-weight:700;color:var(--doux)}`,
  }]);

  /* ---------- L'introduction d'un univers ---------- */
  ECRAN('intro', [{
    id: 'intro', nom: 'L’introduction', idee: 'Au premier départ seulement : l’univers, ce qu’on saura faire au bout, ce qu’il faut avant de partir. On la revoit en touchant le point de départ.',
    html: (D, p) => {
      const [id, k] = p.split('-'), t = tourneeDe(id), n = +k, clair = UNIVERS[id].clair ? 'clair' : '', min = '20 minutes environ par niveau';
      const pages = [
        `<p class="sujet">${t.sujet}</p><h2>${t.nom}</h2><p class="phrase">${t.phrase.replace(/ ([:;!?])/g, "\u00a0$1")}</p>`,
        `<h3>Au bout, tu sauras</h3><ul>${t.bout.map((b) => `<li>${ico('coche', 20)}<span>${b}</span></li>`).join('')}</ul>`,
        `<h3>${t.concerts.length > 1 ? `${t.concerts.length} concerts sur la route` : 'Un concert au bout'}</h3><ol>${t.concerts.map((c) => `<li><svg viewBox="0 0 160 120" width="76" height="57" aria-hidden="true">${salle(c.id)}</svg><span><b>${c.nom}</b></span></li>`).join('')}</ol><p class="avant"><b>Prends ta guitare.</b> ${min}.<br>${t.avant}</p>`];
      return `<div class="ciel ${clair}" style="height:${n === 2 && t.concerts.length > 3 ? (t.concerts.length > 5 ? 170 : t.concerts.length > 4 ? 230 : 300) : n ? 330 : 440}px">${profil(id, { h: 440, roule: true })}<button class="x u-rond" data-go="cours" aria-label="Fermer">${ico('fermer', 20)}</button></div>
        <div class="texte">${pages[n]}</div>
        <div class="pied"><span class="points" role="img" aria-label="Page ${n + 1} sur 3">${[0, 1, 2].map((i) => `<i class="${i === n ? 'on' : ''}"></i>`).join('')}</span><button class="u-cta" ${n < 2 ? `data-go="intro:${id}-${n + 1}"` : `data-partir="${id}"`}>${n < 2 ? 'Suivant' : avancement(id).commence ? 'Reprendre la route' : 'Prendre la route'}</button></div>`;
    },
    style: (p) => teinte(p.split('-')[0]),
    css: base('intro') + `.v-intro .ciel{flex:none;position:relative;height:372px;overflow:hidden;display:flex;align-items:flex-end}
.v-intro .ciel svg{flex:none;width:375px}
.v-intro .ciel .x{position:absolute;right:16px;top:16px}
.v-intro .ciel .x svg{width:20px}
.v-intro .texte{flex:1;min-height:0;overflow-y:auto;padding:20px 24px 0}
.v-intro .sujet{font-size:14px;font-weight:800;color:var(--doux)}
.v-intro h2{font-size:38px;font-weight:800;margin:2px 0 12px}
.v-intro .phrase{font-size:17px;line-height:1.5}
.v-intro h3{font-size:22px;font-weight:800;margin-bottom:12px}
.v-intro ul,.v-intro ol{list-style:none;margin:0;padding:0}
.v-intro ul li{display:flex;gap:12px;align-items:flex-start;padding:10px 0;font-size:17px;font-weight:600;line-height:1.35}
.v-intro ul svg{flex:none;margin-top:1px;color:var(--accent2)}
.v-intro ol li{display:flex;align-items:center;gap:12px;min-height:60px}
.v-intro ol svg{flex:none}
.v-intro ol b,.v-intro ol small{display:block}
.v-intro ol b{font:800 16px var(--titre)}
.v-intro ol small{font-size:13px;color:var(--doux)}
.v-intro .avant{margin-top:10px;padding:10px 0;border-top:1px solid var(--ligne);font-size:14px;line-height:1.45}
.v-intro .pied{flex:none;padding:10px 24px 22px}
.v-intro .points{display:flex;justify-content:center;gap:8px;margin-bottom:12px}
.v-intro .points i{width:8px;height:8px;border-radius:8px;background:var(--ligne)}
.v-intro .points .on{width:24px;background:var(--accent)}`,
  }]);

  /* ---------- La route d'une tournée ---------- */
  ECRAN('route', [{
    id: 'route', nom: 'La route', idee: 'Chaque tournée a son décor. On fait défiler, on touche un niveau ou une salle. Ce qui vient après reste flou. Les concerts bloquent la suite.',
    style: (p) => teinte(p),
    html: (D, p) => { const t = tourneeDe(p), av = avancement(p); return `${UI.tete(t.nom, { sur: t.sujet, retour: 'cours', profil: D.prenom[0] })}<div class="barre">${jauge(av, 'var(--nav)')}</div><div class="u-corps">${route(p)}</div>${UI.nav('cours')}`; },
    css: base('route') + JAUGE('route') + `.v-route .barre{flex:none;padding:0 16px 12px;border-bottom:1px solid var(--ligne)}
.v-route .route{position:relative;width:375px;overflow:hidden}
.v-route .fond,.v-route .paysage{position:absolute;left:0;top:0;pointer-events:none}
.v-route .u-nav{--accent:var(--nav)}
.v-route .fond path{fill:none;stroke-linecap:round}
.v-route button.chez-toi{display:contents;cursor:pointer}
.v-route .maison0{position:absolute;left:12px;overflow:visible}
.v-route .depart{position:absolute;left:62px;width:250px;min-height:46px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:var(--rayon);background:var(--carte);border:2px solid var(--encre);line-height:1.25;text-align:center}
.v-route .depart b{font:800 16px var(--titre)}
.v-route .depart span{font-size:12px;color:var(--doux)}
.v-route .noeud{position:absolute;width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--carte);border:3px solid var(--ligne);color:var(--doux);font:800 19px var(--titre)}
.v-route .noeud.fait{background:var(--encre);border-color:var(--carte);color:var(--fond)}
.v-route .noeud.courant{width:68px;height:68px;font-size:26px;background:var(--accent);border-color:var(--carte);color:var(--sur-accent);box-shadow:0 0 0 4px var(--accent)}
.v-route .aud{border-radius:18px}
.v-route .nom{position:absolute;width:225px;height:56px;display:flex;align-items:center}
.v-route .nom.g{justify-content:flex-end;text-align:right}
.v-route .nom span{display:block;max-width:100%;padding:4px 8px;border-radius:10px;background:var(--carte);border:1px solid var(--ligne);font-size:14px;line-height:1.25}
.v-route .nom b{display:block}
.v-route .nom.avenir b{font-weight:600;color:var(--doux)}
.v-route .nom.courant span{border:2px solid var(--accent);padding:6px 12px;font-size:15px}
.v-route .nom small{display:block;font-size:12px;font-weight:800;color:var(--encre)}
.v-route button.aff{position:absolute;left:16px;width:343px;overflow:hidden;border-radius:var(--rayon);background:#141126;color:#fbf5e6;display:flex;flex-direction:column;box-shadow:0 0 0 4px var(--or),0 10px 22px rgba(10,6,30,.28)}
.v-route .lieu{flex:none;display:flex;align-items:flex-end;overflow:hidden}
.v-route .lieu svg{flex:none;width:100%}
.v-route .bande{flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center;line-height:1.25}
.v-route .bande b{font:800 20px var(--titre)}
.v-route .ligne{display:flex;align-items:center;justify-content:center;gap:10px;font-size:13px;margin-top:2px}
.v-route .ligne em{font-style:normal;font-weight:700}
.v-route .ligne i{font-style:normal;font-weight:800;padding:3px 10px;border-radius:999px;background:#ffc552;color:#1b1233}
.v-route button.etape{position:absolute;height:92px;display:flex;align-items:center;justify-content:space-between}
.v-route button.etape.g{flex-direction:row-reverse}
.v-route .maison{flex:none;width:116px;height:87px}
.v-route .maison svg{display:block;overflow:visible}
.v-route .titre{flex:none;height:52px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px;border-radius:12px;background:#141126;color:#fbf5e6;line-height:1.2;white-space:nowrap}
.v-route .titre b{font:800 14px var(--titre)}
.v-route .titre small{font-size:12px;color:#c9c2e0}
.v-route .horizon{position:absolute;left:0;top:0;width:375px}
.v-route .horizon:not(.mer){-webkit-mask-image:linear-gradient(#000 76%,transparent);mask-image:linear-gradient(#000 76%,transparent)}
.v-route .vague{position:absolute;left:0;bottom:-22px}
.v-route .fin{position:absolute;left:62px;width:251px;height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:14px;background:#141126;color:#fbf5e6;text-align:center;line-height:1.25}
.v-route .fin.la{box-shadow:0 0 0 4px var(--or)}
.v-route .fin b{font:800 18px var(--titre)}
.v-route .fin small{font-size:12px;color:#d6cfec}
.v-route .voile{position:absolute;left:0;width:375px;z-index:2;pointer-events:none}
.v-route .voile i{position:absolute;inset:0;-webkit-backdrop-filter:blur(1.5px);backdrop-filter:blur(1.5px);-webkit-mask-image:linear-gradient(#000 65%,transparent);mask-image:linear-gradient(#000 65%,transparent)}
.v-route .voile i:nth-child(2){-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);-webkit-mask-image:linear-gradient(#000 35%,transparent 75%);mask-image:linear-gradient(#000 35%,transparent 75%)}
.v-route .voile i:nth-child(3){-webkit-backdrop-filter:blur(9px);backdrop-filter:blur(9px);-webkit-mask-image:linear-gradient(#000 15%,transparent 50%);mask-image:linear-gradient(#000 15%,transparent 50%)}
.v-route .voile::after{content:'';position:absolute;inset:0;background:linear-gradient(var(--brume) 4%,color-mix(in srgb,var(--brume) 50%,transparent) 35%,transparent 70%)}
.v-route .ro-clin{animation:ro-clin 2.4s ease-in-out infinite}
@keyframes ro-clin{50%{opacity:.2}}
@media (prefers-reduced-motion:reduce){.v-route .ro-clin{animation:none}}
` + ILLUSTRE.CSS,
  }]);

  /* ---------- Un niveau : deux cours, quatre exercices, chacun dans son talent ---------- */
  ECRAN('niv', [{
    id: 'niv', nom: 'Un niveau', idee: 'Deux cours, deux exercices chacun. Chaque exercice dit dans quel talent il compte.',
    style: (p) => teinte(p.split('-')[0]),
    html: (D, p) => {
      const [id, k] = p.split('-'), t = tourneeDe(id), n = t.niveaux[k - 1], ex = exosDe(id, +k), reste = ex.filter((e) => !su(e.cle));
      return `${UI.tete(n.nom, { sur: `${t.nom} · niveau ${k} sur ${t.niveaux.length}`, retour: `route:${id}` })}<div class="u-corps">${n.briques.map((b, i) => `<section>${AIDES[b] ? `<button class="lecon" data-go="lecon:${b}|${p}">${ico('cours', 20)}<b>${BRIQUES[b][0]}</b>${ico('suite', 18)}</button>` : `<p class="lecon">${ico('cours', 20)}<b>${BRIQUES[b][0]}</b></p>`}${ex.filter((e) => e.i === i).map((e) => { const ok = ETAT.faits.has(e.cle), deja = !ok && su(e.cle); return `<button class="ex ${ok ? 'ok' : deja ? 'deja' : ''}" data-fait="exo:${e.cle}"><i>${ok || deja ? ico('coche', 18) : ''}</i><span>${e.nom}${deja ? '<small>Déjà connu</small>' : ''}</span>${catExo(e.cat)}</button>`; }).join('')}</section>`).join('')}
        ${p === 'feu-11' ? `<a class="vrai" href="../niveau-9/index.html" target="_blank" rel="noopener">Essayer ce niveau pour de vrai</a>` : ''}</div>
        <div class="pied">${reste.length ? `<button class="u-cta" data-fait="exo:${reste[0].cle}">${reste.length === ex.length ? 'Commencer' : 'Continuer'}</button><button class="triche" data-fait="niv:${p}">Maquette : tout réussir</button>` : `<button class="u-cta" data-go="route:${id}">Reprendre la route</button>`}</div>`;
    },
    css: base('niv') + `.v-niv .u-corps{padding:4px 16px 16px}
.v-niv .u-tete h2{font-size:22px}
.v-niv section{margin-bottom:14px;padding:4px 14px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-niv .lecon{display:flex;align-items:center;gap:10px;min-height:52px}
.v-niv .lecon svg{flex:none;color:var(--doux)}
.v-niv button.lecon{width:100%;text-align:left}
.v-niv button.lecon b{flex:1}
.v-niv .lecon b{font:800 17px/1.2 var(--titre)}
.v-niv .ex{display:flex;align-items:center;gap:10px;width:100%;min-height:54px;border-top:1px solid var(--ligne);font-size:15px;font-weight:600}
.v-niv .ex i{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;border:2px solid var(--ligne)}
.v-niv .ex.ok i{background:var(--accent2);border-color:var(--accent2);color:#fff}
.v-niv .ex.deja i{border-color:var(--accent2);color:var(--accent2)}
.v-niv .ex small{display:block;font-size:13px;font-weight:600;color:var(--doux)}
.v-niv .ex>span{flex:1;min-width:0;line-height:1.25}
.v-niv .cat{flex:none;font-style:normal;font-size:12px;font-weight:800;color:#fff;padding:3px 9px;border-radius:999px}
.v-niv .cat.rien{background:none;color:var(--doux);padding:0;font-weight:600}
.v-niv .vrai{display:grid;place-items:center;min-height:48px;border-radius:999px;border:2px solid var(--encre);color:var(--encre);font-weight:800;text-decoration:none}
.v-niv .pied{flex:none;padding:10px 16px 16px}
.v-niv .triche{display:block;width:100%;min-height:40px;text-align:center;font-size:13px;font-weight:600;color:var(--doux)}`,
  }]);

  /* ---------- Un concert ---------- */
  ECRAN('scene', [{
    id: 'scene', nom: 'Un concert', idee: 'Le concert demande que tout soit acquis depuis le précédent. Il ouvre la suite de la route.',
    style: (p) => teinte(TOURNEES.find((t) => t.concerts.some((c) => c.id === p)).id),
    html: (D, p) => {
      const t = TOURNEES.find((x) => x.concerts.some((c) => c.id === p)), c = t.concerts.find((x) => x.id === p), av = avancement(t.id), joue = ETAT.faits.has('c-' + p), pret = av.n >= c.apres;
      return `<div class="affiche">${lieu(t.id, p, c === t.concerts.at(-1) && ILLUSTRE.a(t.id) ? 350 : 250)}<button class="u-rond x" data-go="route:${t.id}" aria-label="Retour">${ico('retour', 20)}</button></div>
        <div class="u-corps"><p class="sur">${t.nom}</p><h2>${c.nom}</h2>${joue ? `<ol class="joues" aria-label="Ce que tu as joué">${c.morceaux.map((m) => `<li>${m}</li>`).join('')}</ol>` : `<p class="morceau">${c.morceaux.length} morceaux, à découvrir sur scène</p><p class="quoi">Avec ce que tu as appris depuis le début de la route.</p>`}<p class="cats">${c.cats.map(catExo).join('')}</p></div>
        <div class="pied">${joue ? `<button class="u-cta" data-go="route:${t.id}">Reprendre la route</button>` : pret ? `<button class="u-cta" data-fait="concert:${p}">${ico('lecture', 18)}Monter sur scène</button>` : `<button class="u-cta" data-go="route:${t.id}">Pas encore : continue la route</button>`}</div>`;
    },
    css: base('scene') + `.v-scene .affiche{flex:none;position:relative}
.v-scene .lieu{display:flex;align-items:flex-end;overflow:hidden;background:#141126}
.v-scene .lieu svg{flex:none;width:100%}
.v-scene .affiche .x{position:absolute;left:16px;top:16px}
.v-scene .u-corps{padding:22px 24px;text-align:center}
.v-scene .sur{font-weight:700;color:var(--doux)}
.v-scene h2{font-size:32px;font-weight:800;margin-top:2px}
.v-scene .morceau{margin-top:16px;font-size:19px;font-weight:800}
.v-scene .joues{margin:16px auto 0;padding:0;list-style:none;font-size:17px;font-weight:700;line-height:1.3}
.v-scene .joues li{padding:6px 0}
.v-scene .quoi{margin-top:8px;color:var(--doux);font-size:15px}
.v-scene .cats{display:flex;justify-content:center;gap:8px;margin-top:18px}
.v-scene .cat{font-style:normal;font-size:13px;font-weight:800;color:#fff;padding:4px 12px;border-radius:999px}
.v-scene .pied{flex:none;padding:10px 16px 22px}`,
  }]);
})();
