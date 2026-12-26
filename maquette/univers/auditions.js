// Une audition par tournée, juste avant le dernier concert. On compare avec le niveau connu au départ, sans rien redemander à ce moment-là.
// Elle ne bloque pas et ne se rate pas. Les personnages parlent, on ne les dessine pas : un objet les annonce.
(() => {
  const { R, C, P, T, texte } = DECORS, ico = (n, t) => UI.icone(n, t);
  const OBJET = {
    'garage-fin': () => `<g transform="rotate(-6 60 55)">${R(24, 12, 72, 84, '#fffaf0', 3)}${R(24, 12, 72, 16, '#d9483f', 3)}${texte(61, 24, 'PROGRAMME', 9, '#fff', .5)}${T('M34 42H86M34 54H74', '#c9b893', 4)}${T('M34 70H70', '#211c33', 5)}${texte(80, 86, '?', 22, '#d9483f', 0)}</g>` + C(24, 88, 11, 'none', 'stroke="#a86a34" stroke-width="3" opacity=".6"'),
    'feu-fin': () => P('M34 42H86L80 98H40z', '#4d8fb0') + P('M34 42H86L84.500 56H35.500z', '#3a7594') + '<ellipse cx="60" cy="42" rx="26" ry="7" fill="#bfe4f0"/>' + T('M34 42Q60-6 86 42', '#c9ced8', 4) + P('M98 98q-8-14 2-24q0 8 6 10q4-6 2-12q12 12 4 26z', '#f08a24') + P('M101 98q-3-8 3-12q5 6 2 12z', '#ffd36b'),
    'cap-fin': () => R(44, 14, 32, 8, '#24343c', 3) + T('M52 14Q60 0 68 14', '#24343c', 4) + P('M40 34L46 22H74L80 34z', '#24343c') + R(42, 34, 36, 46, '#dff2f6', 3) + T('M42 34V80M78 34V80M60 34V80', '#24343c', 2.5) + R(36, 80, 48, 12, '#24343c', 3) + T('M60 66V58', '#3a2c2a', 2.5),
    'ondes-fin': () => R(10, 20, 100, 66, '#1b2a4a', 8) + T('M18 54h16l6-20l8 40l8-30l6 18l6-8h34', '#6fe0b0', 3.5) + R(48, 86, 24, 8, '#4a5a7a') + R(34, 94, 52, 6, '#4a5a7a', 3) + texte(93, 40, '?', 18, '#ffb84d', 0),
    'gratte-fin': () => R(26, 12, 68, 88, '#8a5a36', 6) + R(32, 22, 56, 72, '#fffaf0', 2) + R(46, 6, 28, 12, '#c9ced8', 4) + [36, 48, 60, 72].map((y) => T(`M40 ${y}H72`, '#b9b2c8', 4) + T(`M77 ${y - 1}l3 3l5-7`, '#2f7f6d', 2.6)).join('') + T('M40 85H60', '#d9483f', 4) + texte(80, 90, '?', 15, '#d9483f', 0),
    'piste-fin': () => P('M4 100L40 34L60 64L82 22L116 100z', '#8aa6c8') + P('M40 34l-12 22l8-3l6 6l7-7l5 3zM82 22l-14 28l9-3l7 7l8-8l9 4z', '#fff') + [14, 24, 34].map((r, i) => T(`M${60 + r * 0.7} ${64 - r * 0.4}q${8 + i * 2} ${12} 0 ${24 + i * 4}`, '#c8382c', 3, `opacity="${1 - i * 0.28}"`)).join(''),
  };
  // Le portier d'en bas : sa lanterne et sa clé.
  OBJET['ultime-fin'] = () => '<g stroke="#2a0f0c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M44 26Q60 2 76 26" fill="none"/><path d="M42 26H78L74 36H46z" fill="#6b5a52"/><path d="M46 36H74V84H46z" fill="#ffd27a"/><path d="M60 44Q74 62 67 74Q60 82 53 74Q47 64 60 44z" fill="#e2552b"/><path d="M60 58Q66 68 62 74Q58 78 56 73Q54 68 60 58z" fill="#ffe9a8" stroke="none"/><path d="M60 36V84" fill="none" stroke-width="2" opacity=".5"/><path d="M40 84H80V96H40z" fill="#6b5a52"/><circle cx="98" cy="62" r="9" fill="none" stroke="#2a0f0c" stroke-width="8"/><circle cx="98" cy="62" r="9" fill="none" stroke="#e0a63a" stroke-width="4"/><path d="M98 72V100M98 90H107M98 98H107" stroke="#2a0f0c" stroke-width="8"/><path d="M98 72V100M98 90H107M98 98H107" stroke="#e0a63a" stroke-width="4"/></g>';
  const objet = (k, t = 150) => `<svg viewBox="0 0 120 110" width="${t}" height="${Math.round(t * 110 / 120)}" aria-hidden="true">${(OBJET[k] || OBJET['garage-fin'])()}</svg>`;
  const lire = (p) => { const [id, q, n] = p.split('-'); return { id, q, n: +n || 0, t: tourneeDe(id), a: AUDITIONS[id][q], cats: AUDITIONS[id].cats, k: `${id}-${q}` }; };
  const couleur = (id) => `--accent:${DECORS.UNIVERS[id].accent};--sur-accent:${DECORS.UNIVERS[id].sur}`;
  const base = (v) => `.v-${v}{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-${v} .u-corps{padding:4px 20px 14px}
.v-${v} .pied{flex:none;padding:10px 16px 18px}
.v-${v} .autre{display:block;width:100%;min-height:48px;text-align:center;font-weight:700;color:var(--doux)}
.v-${v} .bulle{position:relative;margin-top:14px;padding:16px 18px;background:var(--carte);border-radius:18px;box-shadow:0 0 0 1px var(--ligne);font-size:18px;line-height:1.45}
.v-${v} .bulle:before{content:"";position:absolute;left:50%;top:-8px;width:16px;height:16px;margin-left:-8px;background:var(--carte);border-left:1px solid var(--ligne);border-top:1px solid var(--ligne);transform:rotate(45deg)}
.v-${v} .qui{margin-top:4px;text-align:center;font:800 17px var(--titre)}
.v-${v} .chose{display:flex;justify-content:center}
`;

  ECRAN('audition', [{
    id: 'audition', nom: 'Une audition', idee: 'Avant le dernier concert, quelqu’un veut vérifier. On peut toujours passer : rien ne bloque.',
    style: (p) => couleur(p.split('-')[0]),
    html: (D, p) => {
      const { t, a, cats, k } = lire(p);
      return `${UI.tete(a.titre, { sur: `${t.nom} · dernière vérification`, retour: `route:${t.id}` })}<div class="u-corps"><div class="chose">${objet(k)}</div><p class="qui">${a.qui}</p><p class="bulle">${a.mot}</p>
        <ul>${cats.map((c) => `<li>${MESURES.pastille(c)}<b>${CATS[c].nom}</b></li>`).join('')}</ul><p class="duree">${cats.length} passages, ${cats.length * 2} minutes environ. Impossible d’échouer.</p></div>
        <div class="pied"><button class="u-cta" data-go="passage:${k}-0">Relever le défi</button><button class="autre" data-fait="sauter:${k}">Aller directement au concert</button></div>`;
    },
    css: base('audition') + `.v-audition ul{display:flex;justify-content:center;gap:22px;margin:22px 0 0;padding:0;list-style:none}
.v-audition li{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:14px}
.v-audition .pic{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;color:#fff}
.v-audition .duree{margin-top:16px;text-align:center;font-size:14px;color:var(--doux)}`,
  }]);

  const qst = ECRANS.question[0];
  ECRAN('passage', [{ ...qst, etats: null, style: (p) => couleur(p.split('-')[0]), html: (D, p) => {
    const { cats, k, n } = lire(p), fin = n + 1 >= cats.length;
    return qst.html(D, cats[n]).replace(/data-go="balance:\d" aria-label="[^"]*"/, `data-go="audition:${k}" aria-label="Arrêter l’audition"`).replace(/<div class="jauge"><i style="[^"]*">/, `<div class="jauge"><i style="width:${((n + 0.5) / cats.length) * 100}%">`).replace(/data-go="balance:\d"/g, fin ? `data-fait="audition:${k}"` : `data-go="passage:${k}-${n + 1}"`);
  } }]);

  ECRAN('verdict', [{
    id: 'verdict', nom: 'Le verdict', idee: 'Le niveau connu au départ et celui d’aujourd’hui, l’un sur l’autre, pour voir le progrès.',
    style: (p) => couleur(p.split('-')[0]),
    html: (D, p) => {
      const { t, a, cats, k } = lire(p), x = ETAT.auditions[k], d = ETAT.depart[t.id] || {}, avant = cats.some((c) => d[c]) && d;
      const mieux = avant && cats.some((c) => !avant[c] || x.n[c] > avant[c]);
      return `<div class="u-corps haut"><div class="chose">${objet(k, 116)}</div><p class="qui">${a.qui}</p><p class="bulle">${avant && !mieux ? 'Pareil qu’au départ, d’après tes réponses. Mais tu as fait toute la route, et ça, je l’ai vu. Monte sur scène.' : a.apres}</p>
        <h3>${avant ? 'Le chemin parcouru' : 'Où tu en es'}</h3>${cats.map((c) => `<button class="l" data-fait="rouvrir:${c}-${k}" aria-label="${CATS[c].nom} : ajuster">${MESURES.pastille(c)}<div><b>${CATS[c].nom}</b>${avant && avant[c] ? `<span class="av"><small>Au départ</small>${MESURES.crans(c, avant[c])}<em>${avant[c]}</em></span>` : ''}<span class="ap">${avant ? '<small>Maintenant</small>' : ''}${MESURES.crans(c, x.n[c])}<em>${x.n[c]}</em></span></div></button>`).join('')}<p class="aj">Pas d’accord ? Touche un talent pour l’ajuster.</p></div>
        <div class="pied"><button class="u-cta" data-go="scene:${t.concerts.at(-1).id}">En scène</button></div>`;
    },
    css: base('verdict') + MESURES.CRANS('verdict') + `.v-verdict .haut{padding-top:26px}
.v-verdict h3{margin:22px 0 4px;font-size:20px;font-weight:800}
.v-verdict .aj{margin-top:10px;text-align:center;font-size:14px;color:var(--doux)}
.v-verdict .l{display:flex;width:100%;text-align:left;align-items:center;gap:14px;padding:11px 0;border-top:1px solid var(--ligne)}
.v-verdict .l>div{flex:1}
.v-verdict .l b{display:block;font:800 16px var(--titre)}
.v-verdict .av,.v-verdict .ap{display:flex;align-items:center;gap:10px;min-height:24px}
.v-verdict .l small{width:74px;font-size:12px;font-weight:700;color:var(--doux)}
.v-verdict .crans{flex:1}
.v-verdict .av .crans{opacity:.45}
.v-verdict .l em{width:26px;text-align:right;font:800 18px var(--titre)}
.v-verdict .ap em{font-size:24px}
.v-verdict .av em{color:var(--doux)}`,
  }]);
  window.OBJET_AUDITION = objet;
})();
