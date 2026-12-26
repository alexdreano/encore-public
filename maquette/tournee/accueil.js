// L'arrivée : de la route au soleil couchant à la visite guidée. Aucun personnage.
(() => {
  const ico = (n, t) => UI.icone(n, t);
  const n1 = (v) => v.toFixed(1);
  const hasard = (n) => { const v = Math.sin(n * 91.7 + 13.1) * 43758.5453; return v - Math.floor(v); };

  /* ---------- Une route dans le paysage, au soleil couchant ---------- */
  const paysageSoir = () => {
    const H = 540, ho = 310, f = (v) => v.toFixed(1);
    // Axe et demi-largeur de la route selon la profondeur s (0 à l'horizon, 1 au premier plan).
    const axe = (s) => 196 + Math.sin(s * 5.2) * 46 * (1 - s) - s * 9;
    const demi = (s) => 1.5 + s * s * 118, yy = (s) => ho + (H - ho) * s;
    const bord = (k, s0 = 0, s1 = 1) => { const pas = Array.from({ length: 41 }, (_, i) => s0 + (s1 - s0) * (i / 40)); return `M${pas.map((s) => `${f(axe(s) - demi(s) * k)} ${f(yy(s))}`).join('L')}L${pas.reverse().map((s) => `${f(axe(s) + demi(s) * k)} ${f(yy(s))}`).join('L')}z`; };
    // Tirets centraux, immobiles : seul le ciel est animé.
    const tiret = (t) => { const s0 = Math.min(1, t * t), s1 = Math.min(1, (t + 0.07) ** 2); return `M${f(axe(s0) - 0.2 - s0 * 3)} ${f(yy(s0))}L${f(axe(s0) + 0.2 + s0 * 3)} ${f(yy(s0))}L${f(axe(s1) + 0.2 + s1 * 3)} ${f(yy(s1))}L${f(axe(s1) - 0.2 - s1 * 3)} ${f(yy(s1))}z`; };
    const tirets = Array.from({ length: 8 }, (_, i) => `<path d="${tiret((i + 0.5) / 8)}" fill="#f4e7c4"/>`).join('');
    const etoiles = Array.from({ length: 60 }, (_, i) => `<circle class="${i % 4 ? '' : 'enc-clin'}" style="animation-delay:-${f(hasard(i + 5) * 3)}s" cx="${f(hasard(i) * 375)}" cy="${f(hasard(i + 300) * 150)}" r="${f(0.4 + hasard(i + 600))}" fill="#fff" opacity="${f(0.3 + hasard(i + 900) * 0.6)}"/>`).join('');
    const oiseaux = `<g class="enc-oiseaux">${[[0, 150], [20, 162], [-18, 166]].map(([x, y], i) => `<path class="enc-aile" style="animation-delay:-${i * 0.2}s" d="M${x} ${y}q5-6 9 0q4-6 9 0" fill="none" stroke="#2a2148" stroke-width="1.6" stroke-linecap="round"/>`).join('')}</g>`;
    const tons = ['#152c2c', '#21423a', '#3f6247'];
    const lointains = Array.from({ length: 34 }, (_, i) => { const x = i * 11.5 + hasard(i) * 6; return Math.abs(x - axe(0)) < 26 ? '' : UI.arbre(x, ho + 8 + hasard(i + 9) * 9, 11 + hasard(i + 4) * 9, i, { touffes: 10, tons: ['#2c3050', '#373d5e', '#48506c'], tronc: '#2c3050' }); }).join('');
    const arbres = UI.peuplier(108, ho + 62, 74, 3, { tons }) + UI.peuplier(130, ho + 52, 56, 8, { tons }) + UI.arbre(318, ho + 66, 92, 21, { tons, touffes: 70 }) + UI.arbre(272, ho + 40, 46, 33, { tons })
      + UI.arbre(34, ho + 150, 172, 47, { tons, touffes: 130, tronc: '#2a1f22' }) + UI.arbre(358, ho + 186, 126, 63, { tons, touffes: 90, tronc: '#2a1f22' });
    const herbes = Array.from({ length: 70 }, (_, i) => { const s = 0.15 + hasard(i + 40) * 0.85, cote = i % 2 ? 1 : -1, x = axe(s) + cote * (demi(s) * 1.25 + 8 + hasard(i + 80) * 110); return `<path d="M${f(x)} ${f(yy(s))}l${f(-2 - s * 3)} ${f(-4 - s * 8)}M${f(x)} ${f(yy(s))}v${f(-6 - s * 9)}M${f(x)} ${f(yy(s))}l${f(2 + s * 3)} ${f(-4 - s * 7)}" stroke="#56764a" stroke-width="1.2" fill="none" opacity=".6"/>`; }).join('');
    return `<svg viewBox="0 0 375 ${H}" width="375" height="${H}" aria-hidden="true" preserveAspectRatio="xMidYMid slice" style="display:block">${UI.styleScene}
      <defs><linearGradient id="ac-ciel" x1="0" y1="0" x2="0" y2="${ho}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0c1030"/><stop offset=".45" stop-color="#2e2c66"/><stop offset=".72" stop-color="#765089"/><stop offset=".9" stop-color="#e07f6e"/><stop offset="1" stop-color="#ffc07a"/></linearGradient>
      <linearGradient id="ac-pre" x1="0" y1="${ho}" x2="0" y2="${H}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#4b5a5c"/><stop offset=".35" stop-color="#2f4a3c"/><stop offset="1" stop-color="#141126"/></linearGradient>
      <linearGradient id="ac-asphalte" x1="0" y1="${ho}" x2="0" y2="${H}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9a6f7c"/><stop offset=".3" stop-color="#4b4356"/><stop offset="1" stop-color="#201d2e"/></linearGradient>
      <linearGradient id="ac-fondu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141126" stop-opacity="0"/><stop offset="1" stop-color="#141126"/></linearGradient></defs>
      <rect width="375" height="${H}" fill="url(#ac-ciel)"/>${etoiles}<path class="enc-filante" d="M300 44l26-13" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>
      <circle class="enc-halo" cx="${f(axe(0))}" cy="${ho - 4}" r="74" fill="#ffd493" opacity=".3"/><circle cx="${f(axe(0))}" cy="${ho + 2}" r="30" fill="#ffe3ab"/>
      ${UI.nuage(0, 112, 1.1, 70, 30, '#ffb0a0', 0.22)}${UI.nuage(0, 186, 0.8, 52, 8, '#ffc9a8', 0.32)}${UI.nuage(0, 232, 1.3, 90, 62, '#8a5c96', 0.45)}${UI.nuage(0, 62, 0.6, 62, 48, '#c9b8ee', 0.14)}
      ${oiseaux}
      <path d="M0 ${ho - 38}l52-30 40 26 34-16 40 40h62l46-42 36 26 30-14 35 24v40H0z" fill="#5a4676"/>
      <path d="M0 ${ho - 8}q60-34 128-6t118 0q66-30 129-4v24H0z" fill="#3d3a5e"/>
      <rect y="${ho + 6}" width="375" height="${H - ho - 6}" fill="url(#ac-pre)"/>
      <path d="M0 ${ho + 7}q90-10 188 1t187-5v8H0z" fill="#4b5a5c"/>${lointains}
      <path d="${bord(1.16)}" fill="#8a7a6a" opacity=".55"/><path d="${bord(1)}" fill="url(#ac-asphalte)"/>
      <path d="${bord(0.9, 0.04)}" fill="none" stroke="#e9ddc4" stroke-width="1" opacity=".5"/>${tirets}
      ${herbes}${arbres}<rect y="${H - 90}" width="375" height="90" fill="url(#ac-fondu)"/></svg>`;
  };

  const nuit = (id) => `.v-${id}{display:flex;flex-direction:column;overflow:hidden;position:relative;background:#141126;color:#fbf5e6}
.v-${id} h2{font-size:28px;font-weight:800}
.v-${id} .lead{color:#c9c2e0;font-size:15px}
.v-${id} .lien{min-height:44px;width:100%;text-align:center;font-weight:700;color:#e8e2f8}
.v-${id} .pied{flex:none;display:flex;flex-direction:column;gap:6px;padding:10px 20px 20px}
`;

  ECRAN('bienvenue', [{
    id: 'bienvenue', nom: 'Le premier soir',
    idee: 'Une route dans le paysage, à la tombée du soir : seul le ciel vit : nuages, oiseaux, étoiles. Trois portes : commencer, se connecter, ou juste les outils.',
    html: () => `<div class="haut">${paysageSoir()}<h2>Encore</h2></div>
      <div class="pied"><button class="u-cta" data-go="deroule">Commencer la tournée</button><button class="lien" data-go="compte:connexion">J’ai déjà un compte</button><button class="lien faible" data-go="outils">Je veux juste les outils</button></div>`,
    css: nuit('bienvenue') + `.v-bienvenue .haut{flex:1;min-height:0;position:relative;overflow:hidden}
.v-bienvenue .haut svg{width:100%;height:100%;object-fit:cover}
.v-bienvenue h2{position:absolute;left:0;right:0;top:62px;text-align:center;font-size:54px;letter-spacing:.01em;text-shadow:0 2px 20px #0c103099}
.v-bienvenue .faible{color:#a9a1c8;font-size:14px}`,
  }]);

  ECRAN('deroule', [{
    id: 'deroule', nom: 'Voilà ton plan de route',
    idee: 'Avant de demander quoi que ce soit : les quatre étapes, le long d’une route qui descend à gauche jusqu’au bouton.',
    html: () => {
      const etapes = [['Ton compte', 'Pour garder ta route.'], ['Ton audition', 'Quelques questions, guitare en main. C’est toi qui réponds.'], ['Ta route', 'Elle part de ce que tu sais déjà.'], ['Ton premier Daily', 'Quelques minutes, dès ce soir.']];
      const d = 'M40 32C8 64 8 96 40 128S72 192 40 224S8 288 40 320S40 372 40 400';
      const trait = (c, w, plus = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="butt" vector-effect="non-scaling-stroke" ${plus}/>`;
      return `<header><button class="retour" data-go="bienvenue" aria-label="Retour">${ico('retour', 20)}</button></header>
        <div class="u-corps"><h2>Voilà ton plan de route</h2>
        <ol><svg viewBox="0 0 80 400" preserveAspectRatio="none" aria-hidden="true">${trait('#e9d2a0', 34)}${trait('#4a4954', 27)}${trait('#f4efe2', 2, 'stroke-dasharray="9 10"')}</svg>
        ${etapes.map(([t, texte], i) => `<li style="top:${8 + i * 24}%"><i>${i + 1}</i><span><b>${t}</b><small>${texte}</small></span></li>`).join('')}</ol></div>
        <div class="pied"><button class="u-cta" data-go="compte">C’est parti</button></div>`;
    },
    css: nuit('deroule') + `.v-deroule header{flex:none;padding:14px 16px 0}
.v-deroule .retour{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:1px solid #6b648f;color:#fbf5e6}
.v-deroule .u-corps{flex:1;min-height:0;display:flex;flex-direction:column;padding:10px 20px 0;overflow:hidden}
.v-deroule .pied{padding-top:0;position:relative}
.v-deroule h2{font-size:26px}
.v-deroule ol{flex:1;position:relative;list-style:none;margin:14px 0 0;padding:0}
.v-deroule ol svg{position:absolute;left:0;top:0;width:80px;height:100%}
.v-deroule li{position:absolute;left:14px;right:0;display:flex;align-items:center;gap:30px;transform:translateY(-50%)}
.v-deroule li i{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:var(--sur-accent);border:3px solid #fbf5e6;font:800 20px var(--titre);font-style:normal}
.v-deroule li b{display:block;font:800 17px var(--titre)}
.v-deroule li small{display:block;font-size:13px;color:#c9c2e0;line-height:1.35}`,
  }]);

  const tete = (retour, sur, titre) => `${UI.tete(titre, { retour, sur })}`;
  const clair = (id) => `.v-${id}{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-${id} .u-corps{padding:6px 16px 16px}
.v-${id} .pied{flex:none;display:flex;flex-direction:column;gap:6px;padding:10px 16px 18px;border-top:1px solid var(--ligne)}
.v-${id} .lien{min-height:44px;width:100%;text-align:center;font-weight:700;color:var(--doux)}
.v-${id} .doux{color:var(--doux);font-size:14px}
`;

  ECRAN('compte', [{
    id: 'compte', nom: 'Le pass',
    idee: 'Le compte avant l’évaluation, pour que rien ne se perde. Lien envoyé par e-mail, sans mot de passe (à confirmer).',
    etats: [['creer', 'Créer'], ['erreur', 'Adresse incorrecte'], ['lien', 'E-mail envoyé'], ['connexion', 'Se connecter']],
    html: (D, e = 'creer') => {
      if (e === 'lien') return `${tete('compte:creer', 'Étape 1 sur 4', 'Regarde tes e-mails')}<div class="u-corps centre">
        <svg width="200" height="140" viewBox="0 0 200 140" aria-hidden="true"><rect x="20" y="24" width="160" height="100" rx="10" fill="var(--carte)" stroke="var(--encre)" stroke-width="3"/><path d="M24 32l76 56 76-56" fill="none" stroke="var(--encre)" stroke-width="3" stroke-linejoin="round"/><circle cx="168" cy="30" r="20" fill="var(--accent)"/><path d="M159 30l7 7 12-14" fill="none" stroke="var(--sur-accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <p>Un lien t’attend à<br><b>${D.email}</b></p><p class="doux">Ouvre-le sur ce téléphone pour continuer.</p></div>
        <div class="pied"><button class="u-cta" data-go="prenom">J’ai ouvert le lien</button><button class="lien">Renvoyer l’e-mail</button></div>`;
      const co = e === 'connexion';
      return `${tete(co ? 'bienvenue' : 'deroule', co ? 'Content de te revoir' : 'Étape 1 sur 4', co ? 'Se connecter' : 'Récupère ton pass')}<div class="u-corps">
        <div class="porte-pass">${UI.pass({ l: co ? 190 : 170 })}</div>
        <p>${co ? 'Entre ton adresse : on t’envoie un lien.' : 'Ta route te suivra sur ton téléphone comme sur ton ordinateur.'}</p>
        <label class="champ ${e === 'erreur' ? 'ko' : ''}"><span>Ton adresse e-mail</span><input type="email" value="${e === 'erreur' ? 'alex@exemple' : ''}" placeholder="toi@exemple.fr" autocomplete="off"></label>
        ${e === 'erreur' ? '<p class="alerte">Il manque la fin de l’adresse (par exemple « .fr »).</p>' : ''}
        ${co ? '' : '<label class="case"><input type="checkbox" checked><span>J’accepte les conditions d’utilisation</span></label>'}</div>
        <div class="pied"><button class="u-cta" data-go="compte:lien">${co ? 'Recevoir mon lien' : 'Créer mon compte'}</button></div>`;
    },
    css: clair('compte') + `.v-compte .centre{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}
.v-compte .porte-pass{display:flex;justify-content:center;margin:-6px 0 10px}
.v-compte .u-corps>p{text-align:center;font-size:14px}
.v-compte .champ{display:block;margin-top:16px}
.v-compte .champ span{display:block;font-size:13px;font-weight:800;margin-bottom:6px}
.v-compte .champ input{width:100%;min-height:52px;padding:0 14px;font:16px var(--texte);color:var(--encre);background:var(--carte);border:2px solid var(--ligne);border-radius:14px}
.v-compte .champ.ko input{border-color:var(--accent)}
.v-compte .alerte{margin-top:8px;font-size:13px;font-weight:700;color:var(--accent)}
.v-compte .case{display:flex;align-items:center;gap:10px;min-height:48px;margin-top:10px;font-size:13px}
.v-compte .case input{width:22px;height:22px;accent-color:var(--accent2)}`,
  }]);

  ECRAN('prenom', [{
    id: 'prenom', nom: 'Ton nom de scène',
    idee: 'Le nom de scène s’imprime sur le pass à mesure qu’on l’écrit. Dix caractères au maximum.',
    etats: [['vide', 'Vide'], ['rempli', 'Rempli'], ['max', '10 caractères']],
    html: (D, e = 'vide') => {
      const nom = e === 'rempli' ? D.prenom : e === 'max' ? 'WWWWWWWWWW' : '';
      return `${tete('compte:lien', 'Étape 1 sur 4', 'Ton nom de scène ?')}<div class="u-corps">
      ${UI.pass({ nom: nom.toUpperCase(), l: 280 })}
      <label><input type="text" value="${nom}" maxlength="10" placeholder="Ton nom de scène" aria-label="Ton nom de scène" autocomplete="off" oninput="this.closest('.u-corps').querySelector('.pass-nom').textContent=this.value.slice(0,10).toUpperCase()"><span>10 caractères au maximum.</span></label></div>
      <div class="pied"><button class="u-cta" data-go="reglages">Continuer</button></div>`;
    },
    css: clair('prenom') + `.v-prenom .u-corps{display:flex;flex-direction:column;justify-content:flex-end;gap:34px;align-items:center;padding-bottom:30px}
.v-prenom label{width:100%}
.v-prenom label span{display:block;font-size:14px;color:var(--doux);margin-top:8px;text-align:center}
.v-prenom input{width:100%;min-height:56px;padding:0 16px;font:800 22px var(--titre);text-align:center;color:var(--encre);background:var(--carte);border:2px solid var(--ligne);border-radius:14px}
.v-prenom svg{flex:none;overflow:visible}`,
  }]);

  /* ---------- La balance : l'évaluation ---------- */
  const DOMAINES = [['accords', 'Accords', 'Les jouer et les enchaîner.'], ['gammes', 'Gammes', 'T’en servir pour improviser.'], ['manche', 'Manche', 'Trouver n’importe quelle note.'], ['rythme', 'Rythme', 'Tenir le tempo, varier les battements.'], ['oreille', 'Oreille', 'Reconnaître à l’écoute.'], ['theorie', 'Théorie', 'Comprendre comment c’est construit.']];
  const CHOIX = ['Jamais', 'Un peu', 'À l’aise', 'Très'];

  // La scène d'audition : un pied de micro sous un projecteur, et personne.
  const scene = (h = 132) => `<svg class="scene" viewBox="0 0 343 ${h}" width="100%" aria-hidden="true">${UI.styleScene}<rect width="343" height="${h}" rx="14" fill="#171229"/>
    <path d="M0 0h46q-10 ${h / 2} 8 ${h - 26}H0zM343 0h-46q10 ${h / 2}-8 ${h - 26}h54z" fill="#7d2430"/><path d="M14 0q-4 60 6 ${h - 28}M32 0q-6 60 6 ${h - 28}M329 0q4 60-6 ${h - 28}M311 0q6 60-6 ${h - 28}" stroke="#56161f" stroke-width="5" fill="none"/>
    <path class="enc-halo" d="M150 0h43l52 ${h - 18}H98z" fill="#ffe9b0" opacity=".2"/><rect y="${h - 26}" width="343" height="26" fill="#6b452b"/><path d="M0 ${h - 17}h343M0 ${h - 8}h343" stroke="#4d301d"/><ellipse cx="171" cy="${h - 17}" rx="76" ry="8" fill="#ffe9b0" opacity=".4"/>
    <path d="M171 ${h - 20}V${h - 92}" stroke="#c9ced8" stroke-width="3"/><path d="M171 ${h - 24}l-19 8M171 ${h - 24}l19 8" stroke="#c9ced8" stroke-width="3" stroke-linecap="round"/>
    <g transform="rotate(32 171 ${h - 94})"><rect x="165" y="${h - 100}" width="12" height="22" rx="3" fill="#3a3a48"/><rect x="162" y="${h - 116}" width="18" height="20" rx="9" fill="#d9dce6"/><path d="M163 ${h - 109}h16M163 ${h - 103}h16M171 ${h - 115}v18" stroke="#7b7f8f" stroke-width="1"/></g></svg>`;

  // Les coulisses : le rideau est fermé, la scène est allumée derrière. Fait le lien entre le pass et l'audition.
  const rideau = () => {
    // Des plis larges, plus serrés vers l'ouverture ; le bas du rideau ondule sur le plancher.
    const plis = (x0, sens) => Array.from({ length: 8 }, (_, i) => { const x = x0 + sens * i * 25, l = sens * 25, b = 330 + (i % 2) * 5; return `<path d="M${x} -170Q${x + sens * 5} 90 ${x} ${b}Q${x + l / 2} ${b + 8} ${x + l} ${b}Q${x + l + sens * 5} 90 ${x + l} -170z" fill="url(#cl-p${sens > 0 ? 'd' : 'g'})"/>`; }).join('');
    const pli = (id, a, b) => `<linearGradient id="${id}" x1="${a}" y1="0" x2="${b}" y2="0"><stop offset="0" stop-color="#b23a45"/><stop offset=".35" stop-color="#8d2a35"/><stop offset="1" stop-color="#4c121b"/></linearGradient>`;
    return `<svg viewBox="0 -170 375 560" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${pli('cl-pg', 1, 0)}${pli('cl-pd', 0, 1)}<linearGradient id="cl-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc75e"/><stop offset="1" stop-color="#fff3cf"/></linearGradient><linearGradient id="cl-o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141126" stop-opacity=".9"/><stop offset=".5" stop-color="#141126" stop-opacity="0"/></linearGradient><linearGradient id="cl-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141126" stop-opacity="0"/><stop offset="1" stop-color="#141126"/></linearGradient><linearGradient id="cl-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c4"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></linearGradient><radialGradient id="cl-h"><stop offset="0" stop-color="#ffd98a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
      <rect y="322" width="375" height="68" fill="#4a2e1d"/><path d="M0 346H375M0 368H375" stroke="#2f1c11" stroke-width="2"/><rect x="160" y="-170" width="55" height="500" fill="url(#cl-s)"/>
      <path d="M181 330H195L282 390H94z" fill="url(#cl-r)"/>
      <g class="gauche">${plis(181, -1)}</g><g class="droite">${plis(195, 1)}</g>
      <rect y="-170" width="375" height="510" fill="url(#cl-o)"/><ellipse class="lueur" cx="188" cy="140" rx="105" ry="250" fill="url(#cl-h)"/><rect y="350" width="375" height="40" fill="url(#cl-b)"/></svg>`;
  };
  ECRAN('coulisses', [{
    id: 'coulisses', nom: 'En coulisses',
    idee: 'Le lien entre le pass et l’audition : une phrase, pas plus.',
    html: (D) => {
      return `<div class="decor">${rideau()}<div class="accroche">${UI.pass({ nom: D.prenom.toUpperCase(), l: 150 })}</div><button class="retour" data-go="reglages" aria-label="Retour">${ico('retour', 20)}</button></div>
        <div class="u-corps"><h2>${D.prenom},<br>c’est bientôt à toi</h2><p class="lead">On va évaluer ton niveau ensemble, pour définir ton parcours.</p></div>
        <div class="pied"><button class="u-cta" data-go="estimer">C’est parti</button><button class="lien" data-go="visite:0">Je n’ai jamais touché une guitare</button></div>`;
    },
    css: nuit('coulisses') + `.v-coulisses .decor{flex:1 1 0;min-height:150px;position:relative;overflow:hidden}
.v-coulisses .decor>svg{display:block}
.v-coulisses .retour{position:absolute;left:16px;top:16px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#141126cc;color:#fbf5e6}
.v-coulisses .accroche{position:absolute;right:22px;top:-4px;transform-origin:50% 0;animation:cl-pend 4s ease-in-out infinite alternate}
.v-coulisses .accroche svg{display:block;overflow:visible}
.v-coulisses .gauche{animation:cl-g 5s ease-in-out infinite alternate}
.v-coulisses .droite{animation:cl-d 5s ease-in-out infinite alternate}
@keyframes cl-pend{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
@keyframes cl-g{to{transform:translateX(-5px)}}
@keyframes cl-d{to{transform:translateX(5px)}}
@media (prefers-reduced-motion:reduce){.v-coulisses .accroche,.v-coulisses .gauche,.v-coulisses .droite{animation:none}}
.v-coulisses .u-corps{flex:none;padding:10px 24px 30px;text-align:center}
.v-coulisses h2{font-size:32px;line-height:1.1}
.v-coulisses .lead{margin-top:14px;font-size:18px;line-height:1.4}`,
  }]);

  ECRAN('estimer', [{
    id: 'estimer', nom: 'Ta première audition',
    idee: 'La fiche d’audition : tu coches ce que tu sais déjà jouer, les passages partent de là, ce qui les raccourcit.',
    html: () => `<header class="retour-seul"><button class="u-rond" data-go="coulisses" aria-label="Retour">${ico('retour', 20)}</button><span>L’audition · 1 sur 2</span></header><div class="u-corps">
      <div class="consigne"><p>Pour chaque talent, coche ce que tu sais <b>déjà faire</b>.</p><p>Réponds à l’instinct. Tu joueras juste après, guitare en main.</p></div>
      <div class="fiche">
      ${DOMAINES.map(([, nom, att], i) => `<div class="bloc"><b>${nom}</b><small>${att}</small><div role="group" aria-label="${nom}">${CHOIX.map((c, k) => `<button class="${k === [2, 1, 1, 2, 1, 0][i] ? 'on' : ''}">${c}</button>`).join('')}</div></div>`).join('')}</div></div>
      <div class="pied"><button class="u-cta" data-go="balance:debut">Monter sur scène</button></div>`,
    css: clair('estimer') + `.v-estimer .retour-seul{flex:none;display:flex;align-items:center;gap:12px;padding:14px 16px 6px}
.v-estimer .retour-seul span{font-size:13px;font-weight:700;color:var(--doux)}
.v-estimer .consigne p{font-size:14px;color:var(--doux);margin-bottom:4px}
.v-estimer .consigne p:first-child{font:800 19px/1.3 var(--titre);color:var(--encre);margin-bottom:8px}
.v-estimer .fiche{margin:12px 6px 0;text-align:center;padding:4px 16px;background:#fdfaf0;color:#211c33;border-radius:6px;box-shadow:0 2px 10px #0002}
.v-estimer .bloc{padding:10px 0;border-bottom:1px solid #ddd5c2}
.v-estimer .bloc:last-child{border:0}
.v-estimer .bloc b{display:block;font:800 15px var(--titre)}
.v-estimer .bloc small{display:block;font-size:12px;color:#645d7d;margin-bottom:6px}
.v-estimer .bloc div{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.v-estimer .bloc button{min-height:44px;text-align:center;font-size:13px;font-weight:700;border-radius:10px;border:2px solid #ddd5c2;color:#211c33}
.v-estimer .bloc button.on{background:#211c33;border-color:#211c33;color:#fdfaf0}`,
  }]);

  // Six passages devant le jury : chacun reçoit son tampon.
  ECRAN('balance', [{
    id: 'balance', nom: 'Les six passages',
    idee: 'Six passages courts, un par domaine. Chacun est tamponné une fois fait ; on peut sortir de scène et reprendre plus tard.',
    etats: [['debut', 'Au début'], ['milieu', 'En cours'], ['fini', 'Terminée']],
    html: (D, e = 'debut') => {
      const faits = e === 'debut' ? 0 : e === 'milieu' ? 3 : 6;
      const niv = [10, 8, 9, 11, 8, 9];
      const suivant = DOMAINES[Math.min(faits, 5)];
      return `${tete('estimer', 'L’audition · 2 sur 2', faits === 6 ? 'C’est dans la boîte' : 'Sur scène')}<div class="u-corps">
        ${scene()}
        <p class="doux">${faits === 6 ? 'Les six passages sont faits.' : `${faits} passage${faits > 1 ? 's' : ''} sur 6, environ deux minutes chacun.`}</p>
        <ol>${DOMAINES.map(([cle, nom], i) => `<li><button data-go="question:${cle}" class="${i < faits ? 'ok' : i === faits ? 'ici' : ''}"><i>${i + 1}</i><b>${nom}</b>${i < faits ? `<span class="tampon">Niveau ${niv[i]}</span>` : `<span>${i === faits ? 'À toi' : 'En coulisses'}</span>`}</button></li>`).join('')}</ol></div>
        <div class="pied">${faits === 6 ? '<button class="u-cta" data-go="point:intermediaire">Voir où j’en suis</button>' : `<button class="u-cta" data-go="question:${suivant[0]}">Passage ${faits + 1} : ${suivant[1]}</button><button class="lien" data-go="point:intermediaire">Finir avec mes réponses</button>`}</div>`;
    },
    css: clair('balance') + `.v-balance .scene{display:block}
.v-balance .u-corps>p{margin:12px 0 8px}
.v-balance ol{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.v-balance li button{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:0 14px;text-align:left;background:var(--carte);border:2px solid var(--ligne);border-radius:var(--rayon)}
.v-balance li i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--fond2);font:800 14px var(--titre);font-style:normal}
.v-balance li b{font:800 15px var(--titre)}
.v-balance li span{margin-left:auto;font-size:12px;font-weight:700;color:var(--doux)}
.v-balance li .ici{border-color:var(--accent)}
.v-balance li .ici i{background:var(--accent);color:var(--sur-accent)}
.v-balance li .ici span{color:var(--accent)}
.v-balance li .tampon{padding:3px 9px;border:2px solid var(--accent2);border-radius:6px;color:var(--accent2);font-weight:800;text-transform:uppercase;letter-spacing:.06em;transform:rotate(-6deg)}`,
  }]);

  /* ---------- Les épreuves de la balance ---------- */
  const manche = (marque) => `<svg data-main viewBox="0 0 343 130" width="100%" aria-hidden="true"><rect x="24" y="8" width="315" height="114" rx="4" fill="#5a3a28"/><path d="M24 8v114" stroke="#f4efe2" stroke-width="6"/>${[1, 2, 3, 4, 5].map((f) => `<path d="M${24 + f * 62} 8v114" stroke="#c9ced8" stroke-width="3"/>`).join('')}${[0, 1, 2, 3, 4, 5].map((c) => `<path d="M24 ${17 + c * 19}H339" stroke="#e8dcc4" stroke-width="${1 + c * 0.35}"/>`).join('')}<circle cx="${24 + 2.5 * 62}" cy="65" r="6" fill="#f4efe2" opacity=".5"/><circle cx="${24 + 4.5 * 62}" cy="65" r="6" fill="#f4efe2" opacity=".5"/>${['Mi', 'Si', 'Sol', 'Ré', 'La', 'Mi'].map((n, i) => `<text x="10" y="${21 + i * 19}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--doux)">${n}</text>`).join('')}${marque}</svg>`;
  const reponses = (l) => `<div class="rep">${l.map((t) => `<button data-go="balance:milieu">${t}</button>`).join('')}</div>`;
  const ecoute = `<button class="ecoute" aria-label="Écouter">${ico('lecture', 30)}</button><p class="doux">Touche pour réécouter</p>`;
  // À la guitare, rien n'est écouté : c'est ta parole.
  const parole = `<p class="doux parole">Joue, puis dis ce qu’il en est.</p><div class="rep"><button data-go="balance:milieu">Pas encore</button><button data-go="balance:milieu">C’est acquis</button></div>`;
  const QUESTIONS = {
    accords: ['Joue un Mi mineur', `<svg data-main width="150" height="180" viewBox="0 0 150 180" aria-hidden="true"><path d="M15 30h120" stroke="var(--encre)" stroke-width="6"/>${[0, 1, 2, 3, 4, 5].map((c) => `<path d="M${15 + c * 24} 30v140" stroke="var(--encre)" stroke-width="1.5"/>`).join('')}${[1, 2, 3, 4].map((f) => `<path d="M15 ${30 + f * 35}h120" stroke="var(--ligne)" stroke-width="2"/>`).join('')}<circle cx="39" cy="82" r="11" fill="var(--accent)"/><circle cx="63" cy="82" r="11" fill="var(--accent)"/>${[0, 3, 4, 5].map((c) => `<circle cx="${15 + c * 24}" cy="16" r="6" fill="none" stroke="var(--encre)" stroke-width="2"/>`).join('')}</svg>${parole}`],
    gammes: ['Joue la pentatonique de La mineur', `${manche([[0, 5], [0, 8], [1, 5], [1, 8], [2, 5], [2, 7], [3, 5], [3, 7], [4, 5], [4, 7], [5, 5], [5, 8]].map(([c, f]) => `<circle cx="${24 + (f - 4.5) * 62}" cy="${17 + c * 19}" r="8" fill="var(--accent)"/>`).join(''))}<p class="doux">Cases 5 à 8, de la corde grave à l’aiguë</p>${parole}`],
    manche: ['Quelle est cette note ?', `${manche('<circle cx="179" cy="112" r="11" fill="var(--accent)" stroke="#fff" stroke-width="2"/>')}<p class="doux">Corde de Mi grave, case 3</p>${reponses(['Fa', 'Sol', 'La', 'Si'])}`],
    rythme: ['Tape ce rythme', `<svg viewBox="0 0 320 90" width="100%" aria-hidden="true">${[[20, 1], [95, 0], [130, 0], [185, 1], [260, 0], [295, 0]].map(([x, noire]) => `<ellipse cx="${x}" cy="66" rx="10" ry="7" fill="var(--encre)" transform="rotate(-20 ${x} 66)"/><path d="M${x + 9} 64V18" stroke="var(--encre)" stroke-width="3"/>${noire ? '' : ''}`).join('')}<path d="M104 20h35M269 20h35" stroke="var(--encre)" stroke-width="8"/></svg><button class="tape">Tape ici</button><p class="doux">80 BPM, quatre temps d’élan</p>`],
    oreille: ['Majeur ou mineur ?', `${ecoute}${reponses(['Majeur', 'Mineur'])}`],
    theorie: ['De quelles notes est fait Do majeur ?', reponses(['Do, Mi, Sol', 'Do, Fa, La', 'Do, Mi bémol, Sol', 'Do, Ré, Mi'])],
  };
  ECRAN('question', [{
    id: 'question', nom: 'Une épreuve',
    idee: 'Une question à la fois, guitare en main ou à l’écoute. Réussie, on monte ; manquée, on redescend.',
    etats: DOMAINES.map(([cle, nom]) => [cle, nom]),
    html: (D, e = 'accords') => {
      const i = DOMAINES.findIndex(([c]) => c === e), [titre, corps] = QUESTIONS[e];
      return `<header><button data-go="balance:milieu" aria-label="Mettre en pause">${ico('fermer', 20)}</button><div class="jauge"><i style="width:${((i + 0.5) / 6) * 100}%"></i></div></header>
        <div class="u-corps"><p class="sur">${DOMAINES[i][1]}</p><h2>${titre}</h2>${corps}</div>
        <div class="pied"><button class="lien" data-go="balance:milieu">Je ne sais pas</button></div>`;
    },
    css: clair('question') + `.v-question header{flex:none;display:flex;align-items:center;gap:12px;padding:16px}
.v-question header button{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--ligne)}
.v-question .jauge{flex:1;height:8px;border-radius:8px;background:var(--fond2);overflow:hidden}
.v-question .jauge i{display:block;height:100%;background:var(--accent2)}
.v-question .u-corps{display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center}
.v-question .sur{font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}
.v-question h2{font-size:24px;font-weight:800}
.v-question .rep{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;margin-top:auto}
.v-question .rep button{min-height:64px;text-align:center;font:800 16px var(--titre);background:var(--carte);border:2px solid var(--ligne);border-radius:var(--rayon)}
.v-question .ecoute{display:grid;place-items:center;width:110px;height:110px;border-radius:50%;background:var(--encre);color:var(--fond);margin-top:20px}
.v-question .tape{width:200px;height:200px;border-radius:50%;background:var(--accent);color:var(--sur-accent);border:8px solid var(--carte);text-align:center;font:800 22px var(--titre);box-shadow:0 0 0 3px var(--accent)}
.v-question .parole{margin-top:auto}
.v-question .parole+.rep{margin-top:0}`,
  }]);

  /* ---------- Le point de départ ---------- */
  ECRAN('point', [{
    id: 'point', nom: 'Ton point de départ',
    idee: 'Le résultat est une position sur la route, pas une note : ce qui est derrière est déjà coché.',
    etats: [['debutant', 'Débutant : niveau 1'], ['intermediaire', 'Intermédiaire : niveau 9']],
    html: (D, e = 'debutant') => {
      const deb = e === 'debutant', niv = deb ? 1 : 9;
      return `<div class="vue">${UI.routeProfil({ h: deb ? 320 : 262, panneau: deb ? '' : 'NIVEAU 9' })}</div>
        <div class="u-corps"><p class="sur">Audition terminée</p><h2>${deb ? 'Ta tournée part du garage' : 'Tu démarres au niveau 9'}</h2>
        ${deb ? '<p class="doux">Aucun souci : on part des premiers sons et on avance pas à pas. Ta première date : la fête de Saint-Aubin, après le niveau 2.</p>'
          : `<p class="doux">8 niveaux et 4 concerts déjà derrière toi. Prochaine date : La Cave Bleue, après le niveau 10.</p><div class="dom">${D.evaluation.domaines.map(([n, v]) => `<div><span>${n}</span><i><u style="width:${(v / 18) * 100}%"></u></i><b>${v}</b></div>`).join('')}</div>`}</div>
        <div class="pied"><button class="u-cta" data-go="visite:0">Découvrir l’application</button></div>`;
    },
    css: clair('point') + `.v-point .vue{flex:none}
.v-point .u-corps{display:flex;flex-direction:column;gap:10px;padding-top:16px;text-align:center}
.v-point .sur{font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}
.v-point h2{font-size:25px;font-weight:800}
.v-point .dom{text-align:left;padding:10px 12px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-point .dom div{display:grid;grid-template-columns:118px minmax(0,1fr) 24px;gap:8px;align-items:center;font-size:13px;padding:2px 0}
.v-point .dom i{height:6px;border-radius:6px;background:var(--fond2);overflow:hidden}
.v-point .dom u{display:block;height:100%;background:var(--accent2)}
.v-point .dom b{text-align:right}`,
  }]);

  /* ---------- La visite guidée : les vrais écrans, en petit ---------- */
  const PAGES = [['jour', 'Aujourd’hui', 'Tes exercices quotidiens, à faire pour progresser.'], ['cours', 'Tournées', 'Tes cours, rangés par thème. De nouvelles tournées se débloquent à mesure que tu avances.'], ['repete', 'Répète', 'Ton local : des exercices ciblés par thème, autant que tu veux.'], ['defis', 'Défis', 'Des festivals : une épreuve chronométrée, à rejouer pour battre ton record.'], ['outils', 'Outils', 'L’étagère : accordeur, métronome, radio pour improviser et dictionnaires.'], ['profil', 'Ton profil', 'En haut à droite : tes disques, ton bilan et tes réglages.']];
  // La route au début : seulement la route et les premiers niveaux, avec leurs vrais noms.
  const debutRoute = (D) => {
    const d = 'M46 405C46 355 164 355 164 305S46 255 46 205S164 155 164 105S105 40 105 -10';
    const places = [[46, 405], [164, 305], [46, 205], [164, 105]];
    const niveaux = D.niveaux.slice(0, 4).map((n, i) => { const [x, y] = places[i], ici = !i, g = x < 105;
      return `<circle cx="${x}" cy="${y}" r="${ici ? 21 : 17}" fill="${ici ? 'var(--accent)' : 'var(--carte)'}" stroke="${ici ? '#fff' : 'var(--ligne)'}" stroke-width="3"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="${ici ? '#fff' : 'var(--doux)'}">${n.numero}</text>
        <foreignObject x="${g ? x + 27 : x - 137}" y="${y - 24}" width="110" height="48"><div style="display:flex;height:48px;align-items:center;justify-content:${g ? 'flex-start' : 'flex-end'}"><span style="padding:3px 7px;border-radius:8px;background:var(--carte);color:var(--encre);border:${ici ? '2px solid var(--accent)' : '1px solid var(--ligne)'};font:800 11px/1.2 var(--texte);text-align:${g ? 'left' : 'right'}">${n.nom}</span></div></foreignObject>`; }).join('');
    return `<svg viewBox="0 0 210 455" width="210" height="455" aria-hidden="true" style="display:block">
      <rect width="210" height="455" fill="#b7d488"/>
      <path d="${d}" fill="none" stroke="#c9b893" stroke-width="27"/><path d="${d}" fill="none" stroke="#4a4954" stroke-width="20"/><path d="${d}" fill="none" stroke="#f4efe2" stroke-width="1.4" stroke-dasharray="7 8"/>
      ${niveaux}
      <rect x="10" y="10" width="190" height="34" rx="10" fill="var(--fond)"/><text x="105" y="32" text-anchor="middle" font-size="15" font-weight="800" fill="var(--encre)">Les bases</text></svg>`;
  };
  const apercu = (D, nom, sansMenu) => {
    if (nom === 'cours') return `<div class="mini" inert>${debutRoute(D)}</div>`;
    const liste = ECRANS[nom] || [];
    const v = nom === 'jour' ? liste[Math.floor((D.niveauCourant - 1) / 2)] || liste[0] : liste[0];
    return v ? `<div class="mini ${sansMenu ? 'sans-menu' : ''}" inert><div class="ecran v-${v.id}">${v.html(D)}</div></div>` : '';
  };
  ECRAN('visite', [{
    id: 'visite', nom: 'La visite guidée',
    idee: 'Le menu d’abord, puis chaque page, avec l’écran réel en petit. Passable, et rejouable depuis le profil.',
    etats: [['0', 'Introduction'], ...PAGES.map(([, n], i) => [String(i + 1), n])],
    html: (D, e = '0') => {
      const k = +e, haut = `<header><button data-go="${k ? 'visite:' + (k - 1) : 'point:intermediaire'}" aria-label="Revenir en arrière">${ico('retour', 20)}</button><span>${[0, ...PAGES.map((_, i) => i + 1)].map((i) => `<i class="${i <= k ? 'on' : ''}"></i>`).join('')}</span><button class="passer" data-go="pret">Passer</button></header>`;
      const menu = (actif) => `<div class="menu">${PAGES.slice(0, 5).map(([c, n]) => `<span class="${c === actif ? 'on' : ''}">${ico(c)}${n}</span>`).join('')}</div>`;
      const pied = `<div class="pied"><button class="u-cta" data-go="${k < PAGES.length ? 'visite:' + (k + 1) : 'pret'}">${k === 0 ? 'On y va' : k < PAGES.length ? 'Suivant' : 'Terminer'}</button></div>`;
      if (!k) return `${haut}<div class="u-corps intro"><h2>L’application tient en cinq pages</h2>${menu()}</div>${pied}`;
      const [cle, nom, texte] = PAGES[k - 1];
      return `${haut}<div class="u-corps"><h2>${nom}</h2><p>${texte}</p>${apercu(D, cle, k < PAGES.length)}</div>${k < PAGES.length ? menu(cle) : ''}${pied}`;
    },
    css: nuit('visite') + `.v-visite header{flex:none;display:flex;align-items:center;gap:12px;padding:14px 16px 6px}
.v-visite header button{flex:none;min-width:44px;height:44px;border-radius:999px;display:grid;place-items:center;color:#fbf5e6}
.v-visite header>button:first-child{border:1px solid #6b648f}
.v-visite header span{flex:1;display:flex;gap:5px}
.v-visite header span i{flex:1;height:4px;border-radius:2px;background:#38325c}
.v-visite header span .on{background:#ffc552}
.v-visite .passer{padding:0 8px;font-weight:700}
.v-visite .u-corps{text-align:center;padding:6px 20px 0;overflow:hidden}
.v-visite .u-corps p{margin-top:6px;color:#c9c2e0;font-size:14px;min-height:40px}
.v-visite h2{font-size:24px}
.v-visite .intro{display:flex;flex-direction:column;justify-content:center;gap:40px}
.v-visite .menu{flex:none;display:grid;grid-template-columns:repeat(5,1fr);margin:8px 12px 0;padding:6px;border-radius:18px;background:var(--carte);color:var(--doux)}
.v-visite .menu span{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 0;border-radius:12px;font-size:12px;font-weight:700}
.v-visite .menu .on{background:var(--accent);color:var(--sur-accent)}
.v-visite .mini{position:relative;width:210px;height:455px;margin:14px auto 0;overflow:hidden;border-radius:24px;border:3px solid #6b648f;text-align:left;pointer-events:none}
.v-visite .mini.sans-menu .u-nav{display:none}
.v-visite .mini>.ecran{transform:scale(.544);transform-origin:top left;position:absolute;left:0;top:0}`,
  }]);

  ECRAN('pret', [{
    id: 'pret', nom: 'En route',
    idee: 'Le tour bus démarre et s’en va : la suite se passe sur la route des cours.',
    html: () => `<div class="haut">${UI.routeProfil({ h: 540, depart: true })}</div>
      <div class="texte"><h2>Tout est prêt</h2><p class="lead">La tournée commence.</p></div>
      <div class="pied"><button class="u-cta" data-go="cours">Voir ma route</button></div>`,
    css: nuit('pret') + `.v-pret .haut{flex:none}
.v-pret .texte{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center}`,
  }]);
})();
