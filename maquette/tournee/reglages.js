// Autour du profil : bilans, récompenses, réglages, application, et les messages du système.
(() => {
  const ico = (n, t) => UI.icone(n, t);
  const base = (id) => `.v-${id}{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-${id} .u-corps{padding:4px 16px 18px}
.v-${id} .pied{flex:none;display:flex;flex-direction:column;gap:6px;padding:10px 16px 18px;border-top:1px solid var(--ligne)}
.v-${id} .doux{color:var(--doux);font-size:14px}
.v-${id} .lien{min-height:44px;width:100%;text-align:center;font-weight:700;color:var(--doux)}
.v-${id} .liste{margin-top:12px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon);overflow:hidden}
.v-${id} .liste>*{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:54px;padding:8px 14px;border-top:1px solid var(--ligne);font-weight:700;font-size:14px}
.v-${id} .liste>*:first-child{border-top:0}
.v-${id} .liste small{display:block;font-size:12px;font-weight:600;color:var(--doux)}
.v-${id} .choix{flex:none;width:24px;height:24px;border-radius:50%;border:2px solid var(--ligne)}
.v-${id} .on .choix{border:7px solid var(--accent)}
.v-${id} .inter{flex:none;width:48px;height:28px;border-radius:999px;background:var(--ligne);position:relative}
.v-${id} .inter:after{content:"";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff}
.v-${id} .on .inter{background:var(--accent2)}
.v-${id} .on .inter:after{left:23px}
`;

  ECRAN('evaluations', [{
    id: 'evaluations', nom: 'Tes auditions',
    idee: 'L’historique des évaluations : la courbe générale, puis le détail domaine par domaine.',
    html: (D) => {
      const h = [['3 oct.', 5.1], ['20 oct.', 7.3], ['17 nov.', 9.2]];
      const x = (i) => 30 + i * 140, y = (v) => 130 - v * 9;
      return `${UI.tete('Tes bilans', { retour: 'profil' })}<div class="u-corps">
        <svg class="courbe" viewBox="0 0 343 165" width="100%" role="img" aria-label="Ton niveau est passé de 5,1 à 9,2">${[0, 5, 10].map((v) => `<path d="M20 ${y(v)}H330" stroke="var(--ligne)" stroke-dasharray="3 5"/><text x="6" y="${y(v) + 4}" font-size="11" fill="var(--doux)">${v}</text>`).join('')}
        <path d="M${h.map(([, v], i) => `${x(i)} ${y(v)}`).join('L')}" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linejoin="round"/>${h.map(([d, v], i) => `<circle cx="${x(i)}" cy="${y(v)}" r="6" fill="var(--carte)" stroke="var(--accent)" stroke-width="3"/><text x="${x(i)}" y="${y(v) - 12}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--encre)">${String(v).replace('.', ',')}</text><text x="${x(i)}" y="155" text-anchor="middle" font-size="11" fill="var(--doux)">${d}</text>`).join('')}</svg>
        <div class="dom">${D.evaluation.domaines.map(([n, v], i) => `<div><span>${n}</span><i><u style="width:${(v / 18) * 100}%"></u></i><b>+${[3, 4, 4, 5, 3, 5][i]}</b></div>`).join('')}</div>
        <div class="liste">${[...h].reverse().map(([d, v]) => `<button data-go="point:intermediaire"><span>Bilan du ${d}</span><span>${String(v).replace('.', ',')}</span></button>`).join('')}</div></div>
        <div class="pied"><button class="u-cta" data-go="balance:debut">Repasser l’audition</button></div>`;
    },
    css: base('evaluations') + `.v-evaluations .courbe{flex:none;display:block;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon);padding-top:8px}
.v-evaluations .dom{margin-top:12px;padding:12px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-evaluations .dom div{display:grid;grid-template-columns:118px minmax(0,1fr) 28px;gap:8px;align-items:center;font-size:13px;padding:3px 0}
.v-evaluations .dom i{height:6px;border-radius:6px;background:var(--fond2);overflow:hidden}
.v-evaluations .dom u{display:block;height:100%;background:var(--accent2)}
.v-evaluations .dom b{font-size:12px;color:var(--accent2);text-align:right}`,
  }]);

  ECRAN('recompense', [{
    id: 'recompense', nom: 'Un disque de plus',
    idee: 'Le moment où une récompense tombe : le disque tourne en grand, puis rejoint ton profil.',
    etats: DONNEES.disques.map((d) => [d.id, d.nom]),
    html: (D, e = 'feu') => {
      const d = D.disques.find((q) => q.id === e) || D.disques[0];
      return `<div class="u-corps"><p class="sur">Nouveau disque</p><div class="disque">${UI.disque('g', { ...d, obtenu: true }, 270)}</div><h2>${d.nom}</h2></div>
        <div class="pied"><button class="u-cta" data-go="profil">Voir mes disques</button><button class="lien" data-go="cours">Reprendre la route</button></div>`;
    },
    css: `.v-recompense{display:flex;flex-direction:column;overflow:hidden;position:relative;background:radial-gradient(90% 60% at 50% 40%,#3b3578,#0c0a1c);color:#fbf5e6}
.v-recompense .u-corps{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;text-align:center}
.v-recompense .sur{font-size:13px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#ffc552}
.v-recompense h2{font-size:30px;font-weight:800}
.v-recompense .disque{animation:v-rec-entre 1s cubic-bezier(.2,1.4,.4,1) both}
.v-recompense .disque svg{display:block;animation:v-rec-tourne 12s linear infinite}
@keyframes v-rec-entre{from{transform:scale(.2);opacity:0}}
@keyframes v-rec-tourne{to{transform:rotate(360deg)}}
.v-recompense .pied{flex:none;display:flex;flex-direction:column;gap:6px;padding:10px 20px 20px}
.v-recompense .lien{min-height:44px;text-align:center;font-weight:700;color:#c9c2e0}`,
  }]);

  // Les choix de la personne. Par défaut : le thème du téléphone, les notes en lettres, une guitare folk.
  window.PREF = { theme: 'auto', notes: 'abc', son: 'folk', main: 'droite' };
  const REGLAGES = window.REGLAGES = {
    son: ['Son de la guitare', 'La guitare que tu entends partout.', [['folk', 'Folk', 'Cordes en métal'], ['classique', 'Classique', 'Cordes en nylon'], ['electrique', 'Électrique', 'Son clair']]],
    theme: ['Thème', 'L’allure de l’application.', [['auto', 'Automatique', 'Comme ton téléphone'], ['clair', 'Clair', ''], ['sombre', 'Sombre', '']]],
    notes: ['Notes', 'La façon d’écrire les notes.', [['abc', 'A B C', 'La corde grave est un E'], ['do', 'Do Ré Mi', 'La corde grave est un Mi']]],
    main: ['Main qui gratte', 'Les dessins d’accords et de manche suivent ta guitare.', [['droite', 'La droite', 'Comme la plupart des guitares'], ['gauche', 'La gauche', 'Tous les dessins sont retournés']]],
  };
  const choisi = (k) => REGLAGES[k][2].find(([id]) => id === PREF[k])[1];
  window.PREF_NOM = choisi;

  // À l'arrivée, juste avant l'audition : tout est déjà choisi, un seul bouton suffit.
  ECRAN('reglages', [{
    id: 'reglages', nom: 'Tes réglages', idee: 'Après le nom de scène, avant l’audition. Tout est déjà choisi. Toucher une guitare la fait entendre.',
    html: () => `${UI.tete('Tes réglages', { retour: 'prenom:rempli', sur: 'Avant l’audition' })}<div class="u-corps">
      ${[['notes', 'Comment écris-tu les notes ?'], ['son', 'Quelle guitare veux-tu entendre ?'], ['theme', 'Quel thème ?'], ['main', 'De quelle main grattes-tu ?']].map(([k, q]) => `<h3>${q}</h3><div class="trois n${REGLAGES[k][2].length}" role="group" aria-label="${REGLAGES[k][0]}">${REGLAGES[k][2].map(([id, n]) => `<button class="${PREF[k] === id ? 'on' : ''}" aria-pressed="${PREF[k] === id}" data-fait="pref:${k}|${id}">${n}</button>`).join('')}</div>`).join('')}
      <p class="doux">Tu pourras tout changer dans ton profil.</p></div><div class="pied"><button class="u-cta" data-go="coulisses">Continuer</button></div>`,
    css: base('reglages') + `.v-reglages .u-corps{padding:6px 20px 18px}
.v-reglages h3{margin:22px 0 10px;font-size:20px;font-weight:800}
.v-reglages .trois{display:grid;grid-template-columns:1.25fr 1fr 1.1fr;gap:8px}
.v-reglages .n2{grid-template-columns:1fr 1fr}
.v-reglages .trois button{min-height:60px;padding:4px;text-align:center;font-size:15px;font-weight:800;border-radius:16px;border:2px solid var(--ligne);background:var(--carte)}
.v-reglages .n2 button{font-size:19px}
.v-reglages .trois .on{border-color:var(--accent);background:var(--accent);color:var(--sur-accent)}
.v-reglages .doux{margin-top:20px;font-size:15px}
.v-reglages .pied{border:0}`,
  }]);
  ECRAN('reglage', [{
    id: 'reglage', nom: 'Un réglage',
    idee: 'Chaque réglage a son écran, simple, ouvert depuis le profil.',
    etats: [['seances', 'Mon Daily'], ['son', 'Son'], ['theme', 'Thème'], ['notes', 'Notes'], ['main', 'Main qui gratte'], ['compte', 'Mon compte']],
    html: (D, e = 'seances') => {
      if (e === 'seances') return `${UI.tete('Mon Daily', { retour: 'profil' })}<div class="u-corps"><p class="doux">Choisis les talents que ton Daily peut te proposer.</p>
        <div class="liste">${(D.talents || D.seances.map((s) => ({ ...s, on: true }))).map((s) => `<button class="${s.on ? 'on' : ''}" aria-pressed="${!!s.on}" data-fait="daily:${s.id}"${s.seul ? ' disabled' : ''}><span>${s.nom}<small>${s.duree}</small></span><i class="inter"></i></button>`).join('')}</div>
        <div class="liste"><button><span>Rappel du soir<small>Une notification, une seule</small></span><span>19 h</span></button></div></div>`;
      if (e === 'compte') return `${UI.tete('Mon compte', { retour: 'profil' })}<div class="u-corps">
        <div class="liste"><button><span>Nom de scène</span><span>${D.prenom}</span></button><button><span>E-mail</span><span>${D.email}</span></button></div>
        <div class="liste"><button data-go="bienvenue"><span>Se déconnecter</span><span></span></button><button><span>Exporter mes données</span><span></span></button><button class="danger"><span>Supprimer mon compte<small>Ta route et tes disques seront effacés</small></span><span></span></button></div></div>`;
      const [titre, aide, choix] = REGLAGES[e];
      return `${UI.tete(titre, { retour: 'profil' })}<div class="u-corps"><p class="doux">${aide}</p><div class="liste">${choix.map(([id, n, d, on = PREF[e] === id]) => `<button class="${on ? 'on' : ''}" aria-pressed="${on}" data-fait="pref:${e}|${id}"><span>${n}${d ? `<small>${d}</small>` : ''}</span><i class="choix"></i></button>`).join('')}</div></div>`;
    },
    css: base('reglage') + `.v-reglage .danger{color:var(--accent)}`,
  }]);

  // Repris de la page « Un retour ? » de Diapason : des cordes qui vibrent, un mot direct, deux pintes qui trinquent.
  const mot = () => {
    const VERRE = 'M12 10H88C92 34 92 50 86 68C80 90 78 122 76 160Q75 168 66 168H34Q25 168 24 160C22 122 20 90 14 68C8 50 8 34 12 10Z';
    const TETE = 'M12 14C13 4 26 2 34 4C42 0 60 0 68 4C78 2 87 5 88 14L89 37Q70 41 50 39T11 37Z';
    const n = (v) => v.toFixed(1), a = (k) => { const v = Math.sin(k * 91.7 + 4.1) * 43758.5453; return v - Math.floor(v); };
    // Le « surge » d'une stout : de fines bulles qui descendent le long des parois.
    const bulles = (g) => Array.from({ length: 46 }, (_, i) => {
      const k = i + g * 100, bord = i % 3, x = bord === 0 ? 18 + a(k) * 14 : bord === 1 ? 68 + a(k) * 14 : 30 + a(k) * 40;
      return `<circle class="bulle" cx="${n(x)}" cy="${n(40 + a(k + 1) * 70)}" r="${n(0.5 + a(k + 2) * (bord === 2 ? 0.6 : 1))}" style="animation-duration:${n(2.2 + a(k + 3) * 2.4)}s;animation-delay:-${n(a(k + 4) * 5)}s"/>`;
    }).join('');
    // Le grain serré de la mousse.
    const grain = (g) => Array.from({ length: 70 }, (_, i) => {
      const k = i + g * 300, y = 7 + a(k + 1) * 30;
      return `<circle cx="${n(15 + a(k) * 70)}" cy="${n(y)}" r="${n(0.4 + a(k + 2) * (y > 28 ? 1.3 : 0.7))}" fill="${i % 3 ? '#d9bd8b' : '#fffdf6'}" opacity="${n(0.45 + a(k + 3) * 0.5)}"/>`;
    }).join('');
    const pinte = (g) => `<clipPath id="mot-v${g}"><path d="${VERRE}"/></clipPath>
      <path d="${VERRE}" fill="#fff" opacity=".35"/>
      <g clip-path="url(#mot-v${g})">
        <g class="biere"><rect y="34" width="100" height="136" fill="url(#mot-stout)"/><rect y="34" width="100" height="30" fill="url(#mot-fondu)"/>${bulles(g)}</g>
      </g>
      <g class="tete"><path d="${TETE}" fill="url(#mot-mousse)" stroke="#c9a86f" stroke-width=".8"/>${grain(g)}
        <path d="M17 11C28 5 44 4 56 6" fill="none" stroke="#fffdf6" stroke-width="2.4" stroke-linecap="round" opacity=".9"/></g>
      <path d="${VERRE}" fill="none" stroke="var(--encre)" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M17 44C16 56 27 74 29 104L32 152" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".28"/>
      <path d="M82 46C82 58 76 72 74 96" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".22"/>
      <path d="M30 161H70" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".25"/>`;
    const degrade = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, op = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${op}"/>`).join('')}</linearGradient>`;
    return `<svg class="cordes-mot" viewBox="0 0 343 58" width="100%" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map((i) => `<path class="corde" style="animation-delay:${i * 110}ms" d="M0 ${7 + i * 9}H343" fill="none" stroke="${i % 3 === 2 ? 'var(--accent)' : '#a8803a'}" stroke-width="${n(2.6 - i * 0.32)}" stroke-linecap="round"/>`).join('')}</svg>
      <h3>Un retour ?</h3>
      <p>Une idée, un bug, un accord qui sonne faux, une page qui t’a perdu : viens m’en parler directement, on se connaît non ?</p>
      <svg class="comptoir" viewBox="0 0 343 250" width="100%" role="img" aria-label="Deux pintes de stout à la mousse crémeuse qui trinquent">
        <defs>${degrade('mot-stout', [[0, '#5a2a16'], [0.18, '#2a130c'], [1, '#0d0706']])}${degrade('mot-fondu', [[0, '#c89b62'], [0.45, '#8a5630', 0.75], [1, '#3a1a0e', 0]])}${degrade('mot-mousse', [[0, '#fffbf0'], [0.65, '#f4e3bd'], [1, '#e2c48d']])}${degrade('mot-bois', [[0, '#a5643a'], [1, '#6a371c']])}
          <radialGradient id="mot-lueur"><stop offset="0" stop-color="#ffb84d" stop-opacity=".45"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient></defs>
        <ellipse cx="171" cy="120" rx="170" ry="118" fill="url(#mot-lueur)"/>
        <rect x="6" y="214" width="331" height="20" rx="6" fill="url(#mot-bois)"/><path d="M16 221q60-5 120 0t190-1M40 228q80 4 150 0t110 1" fill="none" stroke="#4a2a18" stroke-width="1" opacity=".5"/>
        ${[112, 231].map((x) => `<ellipse cx="${x}" cy="214" rx="46" ry="7" fill="#2e4a3f"/><ellipse cx="${x}" cy="213" rx="39" ry="5" fill="none" stroke="#ffb84d" stroke-width="1.2"/>`).join('')}
        <g transform="translate(62 45)"><g class="choc gauche">${pinte(1)}</g></g>
        <g transform="translate(181 45)"><g class="choc droite">${pinte(2)}</g></g>
        <g class="tchin" stroke="#d98a1f" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M171 36V18M155 39l-10-14M187 39l10-14"/><circle cx="165" cy="46" r="2.5" fill="#f4e3bd" stroke="none"/><circle cx="180" cy="42" r="2" fill="#f4e3bd" stroke="none"/></g>
      </svg>
      <p class="tournee">Toute occasion est bonne à prendre pour aller boire ensemble une <b>Guinness</b> bien fraîche !</p>
      <p class="signe">Alexandre Dreano</p>`;
  };

  ECRAN('application', [{
    id: 'application', nom: 'L’application',
    idee: 'Installer sur le téléphone, partager, donner son avis, les crédits.',
    etats: [['installer', 'Installer'], ['partager', 'Partager'], ['mot', 'Mot du développeur'], ['avis', 'Ton avis'], ['credits', 'Crédits']],
    html: (D, e = 'installer') => {
      const tete = (t) => UI.tete(t, { retour: 'profil' });
      if (e === 'installer') return `${tete('Installer')}<div class="u-corps centre">${UI.logo(96)}<p>Ajoute Encore à ton écran d’accueil : elle s’ouvre comme une application.</p>
        <ol class="liste"><li><span>1. Touche le bouton Partager du navigateur</span></li><li><span>2. « Sur l’écran d’accueil »</span></li><li><span>3. Valide : c’est installé</span></li></ol></div>`;
      if (e === 'partager') return `${tete('Partager')}<div class="u-corps centre">${UI.logo(96)}<p>Emmène quelqu’un en tournée.</p></div><div class="pied"><button class="u-cta">Envoyer le lien</button></div>`;
      if (e === 'mot') return `${tete('Un mot')}<div class="u-corps">${mot()}</div>`;
      if (e === 'avis') return `${tete('Ton avis')}<div class="u-corps"><p class="doux">Une idée, un bug, une faute de musique ? Écris-le.</p><textarea placeholder="Ton message" rows="8"></textarea></div><div class="pied"><button class="u-cta">Envoyer</button></div>`;
      return `${tete('Crédits')}<div class="u-corps"><p class="doux">Sons, photos et polices utilisés, avec leur licence. La liste sera établie quand les fichiers seront choisis.</p></div>`;
    },
    css: base('application') + `.v-application .centre{display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center;padding-top:30px}
.v-application ol{list-style:none;padding:0;width:100%;text-align:left}
/* Le mot du développeur */
.v-application h3{font-size:42px;font-weight:800;letter-spacing:-.02em;margin:10px 0 10px;text-align:center}
.v-application h3+p,.v-application p.tournee{font-size:15px;line-height:1.6;text-align:center}
.v-application p.tournee b{color:var(--accent)}
.v-application svg.comptoir{display:block;margin:6px 0 4px;overflow:visible}
.v-application p.signe{margin-top:18px;padding-bottom:12px;text-align:center;font:600 20px var(--titre);letter-spacing:.03em}
.v-application p.signe::before{content:'';display:block;width:64px;height:3px;margin:0 auto 10px;border-radius:3px;background:var(--accent)}
.v-application .corde{animation:mot-vibre 3.4s ease-out infinite}
.v-application .biere{transform-box:fill-box;transform-origin:bottom;animation:mot-verse 2s cubic-bezier(.3,.6,.3,1) .2s both}
.v-application .tete{transform-origin:50px 38px;animation:mot-monte 1s ease-out 1.6s both}
.v-application .bulle{fill:#e8c890;opacity:0;animation:mot-bulle linear infinite}
.v-application .choc{transform-origin:50px 168px;animation:6s ease-in-out 2.6s infinite}
.v-application .choc.gauche{animation-name:mot-choc-g}
.v-application .choc.droite{animation-name:mot-choc-d}
.v-application .tchin{opacity:0;animation:mot-tchin 6s linear 2.6s infinite}
@keyframes mot-vibre{0%,40%,100%{transform:none}4%{transform:translateY(-3px)}9%{transform:translateY(2.4px)}14%{transform:translateY(-1.6px)}20%{transform:translateY(1px)}28%{transform:translateY(-.4px)}}
@keyframes mot-verse{from{transform:scaleY(0)}}
@keyframes mot-monte{from{transform:translateY(12px) scaleY(.15);opacity:0}}
@keyframes mot-bulle{0%{transform:none;opacity:0}15%{opacity:.75}80%{opacity:.45}100%{transform:translateY(58px);opacity:0}}
@keyframes mot-choc-g{0%,30%,62%,100%{transform:none}22%{transform:rotate(-3deg)}44%{transform:rotate(7.8deg)}49%{transform:rotate(6deg)}53%{transform:rotate(7.2deg)}}
@keyframes mot-choc-d{0%,30%,62%,100%{transform:none}22%{transform:rotate(3deg)}44%{transform:rotate(-7.8deg)}49%{transform:rotate(-6deg)}53%{transform:rotate(-7.2deg)}}
@keyframes mot-tchin{0%,43%,58%,100%{opacity:0}45%,52%{opacity:1}}
@media (prefers-reduced-motion:reduce){.v-application .corde,.v-application .biere,.v-application .tete,.v-application .bulle,.v-application .choc,.v-application .tchin{animation:none}}
.v-application textarea{width:100%;margin-top:12px;padding:12px;font:15px var(--texte);color:var(--encre);background:var(--carte);border:2px solid var(--ligne);border-radius:14px}`,
  }]);

  ECRAN('systeme', [{
    id: 'systeme', nom: 'Les messages',
    idee: 'Les cas qu’on oublie : hors connexion, micro, rappel du soir, niveau pas encore ouvert.',
    etats: [['horsligne', 'Hors connexion'], ['micro', 'Autoriser le micro'], ['rappel', 'Rappel du soir'], ['verrou', 'Niveau verrouillé']],
    html: (D, e = 'horsligne') => {
      const M = {
        horsligne: ['Pas de réseau', 'Les outils et ton Daily restent là. Le reste reviendra avec la connexion.', 'Aller aux outils', 'outils', '<path d="M30 70q50-44 100 0M52 92q28-24 56 0" fill="none" stroke="var(--doux)" stroke-width="9" stroke-linecap="round"/><circle cx="80" cy="116" r="9" fill="var(--doux)"/><path d="M36 30l92 100" stroke="var(--accent)" stroke-width="10" stroke-linecap="round"/>'],
        micro: ['Pour t’accorder', 'Le micro ne sert qu’à l’accordeur. Rien n’est enregistré (à confirmer).', 'Autoriser le micro', 'accordeur', '<rect x="62" y="20" width="36" height="68" rx="18" fill="var(--encre)"/><path d="M44 68q0 38 36 38t36-38M80 106v28M58 136h44" fill="none" stroke="var(--encre)" stroke-width="8" stroke-linecap="round"/>'],
        rappel: ['La scène s’allume', 'Un rappel à 19 h, seulement les jours où tu n’as pas encore joué.', 'Activer le rappel', 'jour', '<path d="M40 108V72a40 40 0 0 1 80 0v36l12 14H28z" fill="var(--or)" stroke="var(--encre)" stroke-width="5" stroke-linejoin="round"/><path d="M66 132a15 15 0 0 0 28 0M80 32V20" fill="none" stroke="var(--encre)" stroke-width="6" stroke-linecap="round"/>'],
        verrou: ['Pas encore', 'Termine le niveau en cours pour ouvrir la suite de la route.', 'Retour à mon niveau', 'cours', '<rect x="40" y="70" width="80" height="64" rx="12" fill="var(--encre)"/><path d="M55 70V52a25 25 0 0 1 50 0v18" fill="none" stroke="var(--encre)" stroke-width="11"/><circle cx="80" cy="102" r="9" fill="var(--fond)"/>'],
      };
      const [t, p, b, go, art] = M[e];
      return `<div class="u-corps"><svg width="160" height="150" viewBox="0 0 160 150" aria-hidden="true">${art}</svg><h2>${t}</h2><p>${p}</p></div>
        <div class="pied"><button class="u-cta" data-go="${go}">${b}</button><button class="lien" data-go="jour">Plus tard</button></div>`;
    },
    css: base('systeme') + `.v-systeme .u-corps{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:0 30px}
.v-systeme h2{font-size:26px;font-weight:800}`,
  }]);
})();
