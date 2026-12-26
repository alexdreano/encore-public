// Branche les routes illustrées (../routes/) dans l'application : la route suit le vrai avancement, et les cartes, les introductions
// et les concerts montrent un morceau du même dessin. « Sortie de garage » garde le dessin de decors.js.
const ILLUSTRE = (() => {
  const L = 375, cache = {}, a = (id) => !!DESSINS[id], ICO = (n, t) => UI.icone(n, t);
  const dessin = (id, x) => { const k = id + JSON.stringify(x); if (!cache[k]) { const d = DESSINS[id](x.fini ? 'fin' : x), p = PLAN.dernier; cache[k] = { ...d, p, k: d.H / p.H }; } return cache[k]; };
  // La vitrine : la route finie, sans feux d'artifice. Elle sert aux images, préparées une seule fois par tournée.
  const VITRINE = {}, vitrine = (id) => { if (!VITRINE[id]) { const t = tourneeDe(id), d = dessin(id, { n: t.niveaux.length, passes: t.concerts.map((c) => c.id), verif: true, vitrine: true }); VITRINE[id] = { ...d, url: URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${d.H}" width="${L}" height="${d.H}">${d.c}</svg>`], { type: 'image/svg+xml' })) }; } return VITRINE[id]; };
  const vue = (id, y, l, h, x = 0) => { const v = vitrine(id); return `<svg x="0" y="0" viewBox="${x} ${y} ${l} ${h}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"><image href="${v.url}" x="0" y="0" width="${L}" height="${v.H}"/></svg>`; };
  // Où regarder : le départ (depuis le bas, ou le haut pour l'Enfer), et combien de place garder sous chaque salle.
  const DEPART = { feu: 292, cap: 262, ondes: 318, gratte: 318, piste: 300, ultime: 0 }, SOUS = { feu: 14, cap: 14, ondes: 14, gratte: 4, piste: 46, ultime: 26 };
  const hautDepart = (id, h) => (id === 'ultime' ? 0 : Math.min(vitrine(id).H - h, vitrine(id).H - DEPART[id] - Math.max(0, h - 210) * 0.7));
  const FINALE = { feu: [250, 12], cap: [330, 20], ondes: [400, 30], gratte: [300, 10], piste: [330, 60], ultime: [400, 40] };
  const salleY = (id, c) => { const v = vitrine(id), s = v.p.salles.find((x) => x.id === c); return [s.y * v.k, s.x * v.k, s.t === 'fin']; };
  const p0 = DECORS.profil, s0 = DECORS.salle, deSalle = (c) => TOURNEES.find((t) => t.concerts.some((x) => x.id === c)).id;
  DECORS.profil = (id, o = {}) => {
    if (!a(id)) return p0(id, o);
    const h = o.h || 260; let y = hautDepart(id, h), hh = h, l = L, x = 0;
    if (o.salle) { const [s, , fin] = salleY(id, o.salle); if (fin) { const [H, b] = FINALE[id]; hh = Math.max(h, H * 0.82); y = s + b - hh; } else y = s + SOUS[id] - h; }
    return `<svg viewBox="0 0 ${L} ${hh}" width="100%" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="display:block">${vue(id, y, l, hh, x)}</svg>`;
  };
  // La petite image d'une salle, dans un cadre de 160 sur 120.
  let nc = 0; DECORS.salle = (c) => { const id = deSalle(c); if (!a(id)) return s0(c); const [y, , fin] = salleY(id, c), H = fin ? FINALE[id][0] : 250, l = H * 4 / 3, k = 'ic' + ++nc; return `<clipPath id="${k}"><rect width="160" height="120" rx="16"/></clipPath><g clip-path="url(#${k})"><svg width="160" height="120">${vue(id, y + (fin ? FINALE[id][1] : SOUS[id]) - H, Math.min(L, l), Math.min(L, l) * 0.75, fin ? Math.max(0, (L - l) / 2) : Math.max(0, Math.min(L - Math.min(L, l), salleY(id, c)[1] - l / 2)))}</svg></g>`; };

  // Les zones à toucher, d'après les places calculées par PLAN. Rien n'est dessiné ici, sauf « À toi de jouer » sur un concert ouvert.
  const zone = (id, it, k) => { const g = it.x * k < L / 2, x = it.x * k, y = it.y * k; if (id === 'cap') return [it.cote ? 236 : 0, y - 62, 139, 128]; if (id === 'piste') return [x - 62, y - 44, 124, 104]; return [g ? Math.max(0, x - 44) : Math.min(L, x + 44) - 236, y - 38, 236, 78]; };
  const boite = ([x, y, l, h], cl, attrs, dedans = '') => `<button class="zo ${cl}" ${attrs} style="left:${f1(Math.max(0, x))}px;top:${f1(y)}px;width:${f1(Math.min(L, l))}px;height:${f1(h)}px">${dedans}</button>`;
  const APRES = 330;
  const route = (id) => {
    const t = tourneeDe(id), av = avancement(id), due = auditionDue(id) === 'fin', verif = ETAT.auditions[`${id}-fin`], tout = !!window.TOUT || av.fini;
    const d = dessin(id, { n: av.n, attend: av.attend ? av.attend.id : '', passes: t.concerts.filter((c) => concertPasse(c.id)).map((c) => c.id), due, verif: !!verif || av.fini, fini: av.fini }), { k, p, H, descend } = d;
    const ici = p.items[p.ici], yi = ici.y * k, salle = ici.t === 'concert' || ici.t === 'fin';
    // La suite immédiate reste devinable mais floue ; le reste de la route est coupé.
    const bord = descend ? (ici.t === 'fin' ? H : yi + (salle ? 150 : 62)) : yi - (salle ? (ici.t === 'fin' ? 420 : 250) : 62), haut = tout || descend ? 0 : Math.max(0, bord - APRES), bas = !tout && descend ? Math.min(H, bord + APRES) : H, voile = tout ? '' : descend ? (bord < H - 20 ? `<div class="voile bas" style="top:${f1(bord)}px;height:${f1(bas - bord)}px" aria-hidden="true"><i></i><i></i><i></i></div>` : '') : bord > 20 ? `<div class="voile" style="top:${f1(haut)}px;height:${f1(bord - haut)}px" aria-hidden="true"><i></i><i></i><i></i></div>` : '';
    const cache2 = (y) => !tout && (descend ? y > bord : y < bord);
    const zones = p.items.map((it, i) => {
      const la = i === p.ici && !av.fini ? 'data-ici' : '', y = it.y * k; if (cache2(y) && i !== p.ici) return '';
      if (it.t === 'depart') return boite(descend ? [40, 10, 295, 240] : [0, y - 60, L, H - y + 50], '', `data-go="intro:${id}-0" aria-label="${t.depart} : revoir l’introduction"`);
      if (it.t === 'niveau') { const z = zone(id, it, k), afinir = it.etat === 'fait' && !niveauFini(id, it.k); return boite(z, '', `data-px="${f1(it.x * k - Math.max(0, z[0]))}" data-py="${f1(y - z[1])}" data-go="niv:${id}-${it.k}" ${la} aria-label="Niveau ${it.k}, ${it.nom}${it.etat === 'fait' ? ', réussi' : it.etat === 'ici' ? ', tu es ici' : ''}${afinir ? ', à finir' : ''}"`, afinir ? `<span class="afinir" style="left:${f1(it.x * k - Math.max(0, z[0]))}px;top:${f1(y - z[1] + 20)}px">À finir</span>` : ''); }
      if (it.t === 'audition') return boite(zone(id, it, k), '', `data-go="${verif && verif.n ? 'verdict' : 'audition'}:${id}-fin" ${la} aria-label="Dernière vérification"`);
      const fin = it.t === 'fin', haut2 = fin ? 330 : 200, l = fin ? 330 : 250; return boite([it.x * k - l / 2, y - haut2, l, haut2 + 50], la ? 'salle la' : 'salle', `data-go="scene:${it.id}" ${la} aria-label="Concert : ${it.nom}"`, la ? '<span class="jouer">À toi de jouer</span>' : '');
    }).join('');
    return `<div class="illu ${tout ? 'route tout' : ''}" style="height:${f1(bas - haut)}px;--jouer:${{ feu: 26, ondes: 26, piste: 60, ultime: 36 }[id] || 10}px"><div style="top:${f1(-haut)}px;height:${H}px"><svg viewBox="0 0 ${L} ${H}" width="${L}" height="${H}" aria-hidden="true">${d.c}</svg>${voile}${zones}</div></div>`;
  };
  const CSS = `.v-route .illu{position:relative;width:375px;overflow:hidden;background:#17151d}
.v-route .illu>div{position:absolute;left:0;width:375px}
.v-route .illu svg{display:block}
.v-route .zo{position:absolute;z-index:1;border-radius:18px;background:none;cursor:pointer}
.v-route .zo .jouer{position:absolute;left:50%;top:calc(100% + var(--jouer,8px));transform:translateX(-50%);padding:7px 16px;border-radius:99px;background:#ffc552;color:#1b1233;font:800 15px var(--titre);white-space:nowrap;box-shadow:0 0 0 3px #1b1233,0 6px 16px #0007}
.v-route .zo .afinir{position:absolute;transform:translateX(-50%);padding:3px 10px;border-radius:99px;background:#fff8e6;color:#1b1233;font:800 13px var(--titre);white-space:nowrap;box-shadow:0 0 0 2px #1b1233}
.v-route .illu .voile::after{background:linear-gradient(#17151dcc 4%,#17151d66 45%,transparent 85%)}
.v-route .illu .voile.bas{transform:scaleY(-1)}`;
  return { a, route, CSS, vue, dessin };
})();
