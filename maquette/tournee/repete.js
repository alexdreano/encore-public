// Répète : le local de répétition. Des exercices ciblés, à volonté, sans note ni chrono.
(() => {
  const ico = (n, t) => UI.icone(n, t);
  // [clé, nom, icône, teinte, exercices [titre, ce qu'on y travaille]]
  // Le troisième élément d'un exercice est son écran (sinon celui du thème). Repris et complété depuis le premier prototype.
  const THEMES = [
    ['accords', 'Accords', 'accords', '#c4533f', [['Changements d’accords', 'Passer d’un accord à l’autre en rythme'], ['Suites à jouer', 'Quatre accords à enchaîner dans une tonalité', 'suites'], ['Arpèges au doigt', 'Un motif de main droite, des accords tirés au sort', 'arpeges'], ['Trouve l’accord', 'Reconnaître un diagramme']]],
    ['gammes', 'Gammes', 'gammes', '#2f7f6d', [['Monter et descendre', 'Une gamme, position par position'], ['Arpèges de la gamme', 'Les notes qui sonnent sur chaque accord'], ['Reconnais la gamme', 'Majeure, mineure, blues ?', 'reconnaitre'], ['Improviser avec la radio', 'Jouer librement sur une grille']]],
    ['manche', 'Manche', 'manche', '#8a5a2b', [['Trouve la note', 'Le tirage insiste sur tes erreurs'], ['Les octaves', 'La même note, ailleurs'], ['La roue des intervalles', 'Voir les distances sur le manche']]],
    ['rythme', 'Rythme', 'rythme', '#b07a10', [['Tape le rythme', 'Lire et reproduire un motif'], ['Rythmiques à suivre', 'Coup par coup, au tempo que tu veux', 'rythmiques'], ['Le bon tempo', 'Devine, tape ou reproduis', 'tempo'], ['Tiens le tempo', 'Le métronome se tait, continue']]],
    ['oreille', 'Oreille', 'oreille', '#5a4fa3', [['Reconnais l’intervalle', 'Deux notes, quelle distance ?'], ['Majeur ou mineur', 'La couleur d’un accord'], ['Retrouve la hauteur', 'Des sons à retenir, puis à retrouver', 'hauteur'], ['Rejoue la mélodie', 'Une note de départ, le reste à l’oreille', 'melodie'], ['Chante la note', 'Le micro vérifie ta justesse']]],
    ['technique', 'Technique', 'pratique', '#4a6b3a', [['Les quatre doigts', 'Indépendance de la main gauche', 'technique'], ['Aller-retour', 'La régularité du médiator', 'technique'], ['Pouce et doigts', 'La main droite seule', 'arpeges'], ['Liaisons', 'Hammer-on, pull-off, slide', 'technique']]],
    ['theorie', 'Théorie', 'theorie', '#3d6ea8', [['Les notes d’un accord', 'De quoi est-il fait ?'], ['Les intervalles', 'Compter les demi-tons'], ['Les degrés', 'Les accords d’une tonalité', 'degres']]],
  ];
  const theme = (cle) => THEMES.find((t) => t[0] === cle) || THEMES[0];
  const base = (id) => `.v-${id}{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-${id} .u-corps{padding:8px 16px 16px}
`;

  // Le local : mur de mousse acoustique, ampli, pied de micro. Personne.
  const local = () => `<svg viewBox="0 0 343 112" width="100%" aria-hidden="true" style="display:block">
    <rect width="343" height="112" rx="14" fill="#1f1c2b"/>
    ${Array.from({ length: 22 }, (_, i) => { const x = (i % 11) * 32, y = Math.floor(i / 11) * 40; return `<path d="M${x + 3} ${y + 4}h26v32h-26z" fill="#2b2739"/><path d="${(i + Math.floor(i / 11)) % 2 ? `M${x + 9} ${y + 4}v32M${x + 16} ${y + 4}v32M${x + 23} ${y + 4}v32` : `M${x + 3} ${y + 12}h26M${x + 3} ${y + 20}h26M${x + 3} ${y + 28}h26`}" stroke="#1a1725" stroke-width="3"/>`; }).join('')}
    <rect y="88" width="343" height="24" fill="#6b452b"/><path d="M0 96h343M0 104h343" stroke="#4d301d"/>
    <ellipse cx="96" cy="100" rx="56" ry="5" fill="#000" opacity=".3"/>
    <rect x="52" y="42" width="88" height="58" rx="6" fill="#2e4a3f"/><rect x="59" y="56" width="74" height="38" rx="3" fill="#c9b893"/><path d="M59 64h74M59 72h74M59 80h74M59 88h74" stroke="#a8966f" stroke-width="2"/>
    ${[68, 82, 96, 110].map((x) => `<circle cx="${x}" cy="49" r="3.500" fill="#f4efe4"/>`).join('')}<circle cx="128" cy="49" r="3" fill="#ffb84d"/>
    <path d="M252 98V42M252 92l-20 10M252 92l20 10" stroke="#c9ced8" stroke-width="3" stroke-linecap="round"/><g transform="rotate(34 252 40)"><rect x="247" y="33" width="10" height="18" rx="3" fill="#4a4a58"/><rect x="244" y="18" width="16" height="18" rx="8" fill="#d9dce6"/></g></svg>`;

  ECRAN('repete', [{
    id: 'repete', nom: 'Le local',
    idee: 'Le troisième onglet : on choisit un thème et on répète autant qu’on veut. Rien n’est noté ni chronométré.',
    html: (D) => `${UI.tete('Répète', { profil: D.prenom[0] })}
      <div class="u-corps">${local()}
      <button class="reprise" data-go="libre:oreille"><span><small>Reprendre</small><b>Reconnais l’intervalle</b></span>${ico('lecture', 20)}</button>
      <div class="themes">${THEMES.map(([cle, nom, ic, teinte, ex]) => `<button data-go="atelier:${cle}"><i style="background:${teinte}">${ico(ic, 24)}</i><b>${nom}</b><small>${ex.length} exercices</small></button>`).join('')}</div></div>${UI.nav('repete')}`,
    css: base('repete') + `.v-repete .reprise{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:62px;margin-top:12px;padding:8px 16px;text-align:left;border-radius:var(--rayon);background:var(--accent);color:var(--sur-accent)}
.v-repete .reprise small{display:block;font-size:12px;font-weight:700;opacity:.85}
.v-repete .reprise b{font:800 17px var(--titre)}
.v-repete .themes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
.v-repete .themes button:last-child{grid-column:1/-1}
.v-repete .themes button{display:grid;grid-template-columns:auto minmax(0,1fr);align-content:center;column-gap:10px;min-height:68px;padding:8px 10px;text-align:left;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-repete .themes i{grid-row:span 2;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;color:#fff}
.v-repete .themes b{font:800 16px var(--titre)}
.v-repete .themes small{font-size:12px;color:var(--doux)}`,
  }]);

  ECRAN('atelier', [{
    id: 'atelier', nom: 'Un thème',
    idee: 'Les exercices d’un thème. Les anciens jeux (arpèges, intervalles, reconnaissance, rythme, tempo) sont rangés ici.',
    etats: THEMES.map(([cle, nom]) => [cle, nom]),
    html: (D, e = 'accords') => {
      const [cle, nom, ic, teinte, ex] = theme(e);
      return `${UI.tete(nom, { retour: 'repete', sur: 'Répète' })}<div class="u-corps">
        ${ex.map(([t, d, ecran]) => `<button class="exo" data-go="${t.startsWith('Improviser') ? 'improviser' : `libre:${ecran || cle}`}"><i style="background:${teinte}">${ico(ic, 22)}</i><span><b>${t}</b><small>${d}</small></span>${ico('suite', 18)}</button>`).join('')}</div>${UI.nav('repete')}`;
    },
    css: base('atelier') + `.v-atelier .exo{display:flex;align-items:center;gap:12px;width:100%;min-height:72px;margin-bottom:10px;padding:10px 12px;text-align:left;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-atelier .exo i{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:12px;color:#fff}
.v-atelier .exo span{flex:1;min-width:0}
.v-atelier .exo b{display:block;font:800 16px var(--titre)}
.v-atelier .exo small{display:block;font-size:13px;color:var(--doux)}`,
  }]);

  const choix = (l, juste, go = 'libre:juste') => `<div class="rep">${l.map((t) => `<button class="${t === juste ? 'bon' : ''}"${go ? ` data-go="${go}"` : ''}>${t}</button>`).join('')}</div>`;
  const manche = (points) => `<svg data-main viewBox="0 0 343 130" width="100%" aria-hidden="true"><rect x="24" y="8" width="315" height="114" rx="4" fill="#5a3a28"/><path d="M24 8v114" stroke="#f4efe2" stroke-width="6"/>${[1, 2, 3, 4, 5].map((f) => `<path d="M${24 + f * 62} 8v114" stroke="#c9ced8" stroke-width="3"/>`).join('')}${[0, 1, 2, 3, 4, 5].map((c) => `<path d="M24 ${17 + c * 19}H339" stroke="#e8dcc4" stroke-width="${1 + c * 0.35}"/>`).join('')}${['Mi', 'Si', 'Sol', 'Ré', 'La', 'Mi'].map((n, i) => `<text x="10" y="${21 + i * 19}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--doux)">${n}</text>`).join('')}${points.map(([c, f]) => `<circle cx="${24 + (f - 0.5) * 62}" cy="${17 + c * 19}" r="9" fill="var(--accent)" stroke="#fff" stroke-width="2"/>`).join('')}</svg>`;
  const diagramme = (nom, pts, vides, muettes = []) => `<figure><svg data-main viewBox="0 0 130 160" width="128" height="158" aria-hidden="true"><path d="M15 30h100" stroke="var(--encre)" stroke-width="5"/>${[0, 1, 2, 3, 4, 5].map((c) => `<path d="M${15 + c * 20} 30v120" stroke="var(--encre)" stroke-width="1.5"/>`).join('')}${[1, 2, 3, 4].map((f) => `<path d="M15 ${30 + f * 30}h100" stroke="var(--ligne)" stroke-width="2"/>`).join('')}${pts.map(([c, f]) => `<circle cx="${15 + c * 20}" cy="${15 + f * 30}" r="9" fill="var(--accent)"/>`).join('')}${vides.map((c) => `<circle cx="${15 + c * 20}" cy="15" r="5" fill="none" stroke="var(--encre)" stroke-width="2"/>`).join('')}${muettes.map((c) => `<path d="M${11 + c * 20} 11l8 8M${19 + c * 20} 11l-8 8" stroke="var(--encre)" stroke-width="2"/>`).join('')}</svg><figcaption>${nom}</figcaption></figure>`;
  const tempo = (n) => `<div class="tempo"><button aria-label="Ralentir">${ico('moins', 20)}</button><span><b>${n}</b><small>BPM</small></span><button aria-label="Accélérer">${ico('plus', 20)}</button></div>`;
  const ecoute = `<button class="ecoute" aria-label="Écouter">${ico('lecture', 30)}</button><p class="doux">Touche pour réécouter</p>`;
  const INTERVALLES = ['Tierce majeure', 'Quarte juste', 'Quinte juste', 'Octave'];
  // clé : [thème, consigne, corps]
  const EXOS = {
    accords: ['accords', 'Enchaîne Do et Sol', `<div class="paire">${diagramme('Do', [[1, 3], [2, 2], [4, 1]], [3, 5], [0])}${diagramme('Sol', [[0, 3], [1, 2], [5, 3]], [2, 3, 4])}</div>${tempo(60)}<p class="doux">Un accord par mesure</p>`],
    gammes: ['gammes', 'Pentatonique de La mineur', `${manche([[0, 1], [0, 4], [1, 1], [1, 4], [2, 1], [2, 3], [3, 1], [3, 3], [4, 1], [4, 3], [5, 1], [5, 4]])}<p class="doux">Position à la case 5 : monte, puis redescends</p>${tempo(72)}`],
    manche: ['manche', 'Quelle est cette note ?', `${manche([[4, 3]])}<p class="doux">Corde de La, case 3</p>${choix(['Si', 'Do', 'Ré', 'Mi'], '', '')}`],
    rythme: ['rythme', 'Tape ce rythme', `<svg viewBox="0 0 320 90" width="100%" aria-hidden="true">${[20, 95, 130, 185, 260, 295].map((x) => `<ellipse cx="${x}" cy="66" rx="10" ry="7" fill="var(--encre)" transform="rotate(-20 ${x} 66)"/><path d="M${x + 9} 64V18" stroke="var(--encre)" stroke-width="3"/>`).join('')}<path d="M104 20h35M269 20h35" stroke="var(--encre)" stroke-width="8"/></svg><button class="tape">Tape ici</button>${tempo(80)}`],
    oreille: ['oreille', 'Quel est cet intervalle ?', `${ecoute}${choix(INTERVALLES)}`],
    theorie: ['theorie', 'De quelles notes est fait La mineur ?', choix(['La, Do, Mi', 'La, Do♯, Mi', 'La, Ré, Mi', 'La, Si, Mi'], '', '')],
    suites: ['accords', 'En Sol majeur', `<div class="grille4">${['Sol', 'Mi m', 'Do', 'Ré'].map((a, i) => `<span class="${i ? '' : 'ici'}">${a}</span>`).join('')}</div><p class="doux">Une mesure par accord</p>${tempo(70)}`],
    arpeges: ['accords', 'Motif p i m a', `${AIDE.tab('5.0/p 3.2/i 2.1/m 1.0/a 6.0/p 3.0/i 2.0/m 1.0/a', { accent: 'var(--accent)' })}<p class="doux">La mineur, puis Mi mineur</p>${tempo(60)}`],
    reconnaitre: ['gammes', 'Quelle gamme entends-tu ?', `${ecoute}${choix(['Majeure', 'Mineure', 'Pentatonique', 'Blues'], '', '')}`],
    rythmiques: ['rythme', 'Suis la rythmique', `<div class="grille4 coups">${['↓', '', '↓', '↑', '', '↑', '↓', '↑'].map((c, i) => `<span class="${i ? '' : 'ici'}">${c || '·'}</span>`).join('')}</div><p class="doux">1 et 2 et 3 et 4 et</p>${tempo(80)}`],
    tempo: ['rythme', 'Quel est ce tempo ?', `${ecoute}${choix(['70 BPM', '90 BPM', '110 BPM', '130 BPM'], '', '')}`],
    hauteur: ['oreille', 'Retrouve ce son', `${ecoute}<input type="range" min="0" max="100" value="50" aria-label="Hauteur" style="width:100%"><p class="doux">Fais glisser jusqu’à retrouver la même hauteur</p>`],
    melodie: ['oreille', 'Rejoue la mélodie', `${ecoute}${manche([[3, 2]])}<p class="doux">Départ indiqué : quatre notes à retrouver sur le manche</p>`],
    technique: ['technique', 'Chromatique 1-2-3-4', `${AIDE.tab('6.1/1 6.2/2 6.3/3 6.4/4 5.1/1 5.2/2 5.3/3 5.4/4', { accent: 'var(--accent)' })}<p class="doux">Un doigt par case, en aller-retour</p>${tempo(60)}`],
    degres: ['theorie', 'En Do majeur, quel est le 5e degré ?', choix(['Fa', 'Sol', 'La mineur', 'Ré mineur'], '', '')],
    juste: ['oreille', 'Quel est cet intervalle ?', `${ecoute}${choix(INTERVALLES, 'Quinte juste')}<p class="verdict"><b>Juste !</b> Sept demi-tons : une quinte juste.</p>`],
  };

  const REGLAGES = {
    accords: [['Accords travaillés', 'Mi m, La m, Do, Sol, Ré'], ['Barrés', 'Non'], ['Son', 'Guitare folk']],
    gammes: [['Gammes travaillées', 'Pentatonique mineure'], ['Positions', 'La première'], ['Sens', 'En montant']],
    manche: [['Cordes', 'Mi grave et La'], ['Zone du manche', 'Cases 0 à 5'], ['Altérations', 'Non']],
    rythme: [['Tempo', '80'], ['Figures', 'Noires et croches'], ['Son du clic', 'Bois']],
    oreille: [['Intervalles travaillés', 'Tierces, quarte, quinte, octave'], ['Sens', 'En montant'], ['Note de départ', 'Au hasard'], ['Son', 'Guitare folk']],
    theorie: [['Sujets', 'Accords, degrés'], ['Difficulté', 'Débutant']],
    technique: [['Geste', 'Aller-retour'], ['Tempo de départ', '60'], ['Tempo visé', '90']],
  };

  ECRAN('libre', [{
    id: 'libre', nom: 'En répétition',
    idee: 'Pas de score ni de chrono, et la série continue tant qu’on veut. Les réglages remplacent l’exercice, ils ne l’encombrent pas.',
    etats: [['accords', 'Accords'], ['gammes', 'Gammes'], ['manche', 'Manche'], ['rythme', 'Rythme'], ['oreille', 'Oreille'], ['juste', 'Réponse juste'], ['theorie', 'Théorie'], ['suites', 'Suites d’accords'], ['arpeges', 'Arpèges'], ['reconnaitre', 'Reconnaître la gamme'], ['rythmiques', 'Rythmiques'], ['tempo', 'Le bon tempo'], ['hauteur', 'Retrouver la hauteur'], ['melodie', 'Rejouer la mélodie'], ['technique', 'Technique'], ['degres', 'Degrés'], ['reglages', 'Réglages']],
    html: (D, e = 'oreille') => {
      if (e.startsWith('reglages')) {
        const qui = e.split('-')[1] || 'oreille', [cle, consigne] = EXOS[qui] || EXOS.oreille;
        return `${UI.tete('Réglages', { retour: `libre:${qui}`, sur: consigne })}<div class="u-corps">
        ${(REGLAGES[cle] || REGLAGES.oreille).map(([t, v]) => `<button class="reg"><span><b>${t}</b><small>${v}</small></span>${ico('suite', 18)}</button>`).join('')}</div>
        <div class="pied"><button class="u-cta" data-go="libre:${qui}">Reprendre</button></div>`;
      }
      const [cle, consigne, corps] = EXOS[e] || EXOS.oreille;
      return `<header><button data-go="atelier:${cle}" aria-label="Quitter l’exercice">${ico('fermer', 20)}</button><span>12 réponses · 9 justes</span><button data-go="libre:reglages-${e}" aria-label="Réglages de l’exercice">${ico('reglages', 20)}</button></header>
        <div class="u-corps"><p class="sur">${theme(cle)[1]}</p><h2>${consigne}</h2>${corps}</div>
        <div class="pied">${e === 'juste' ? '<button class="u-cta" data-go="libre:oreille">Suivant</button>' : ''}<button class="lien" data-go="atelier:${cle}">Terminer la répétition</button></div>`;
    },
    css: base('libre') + `.v-libre header{flex:none;display:flex;align-items:center;justify-content:space-between;padding:16px}
.v-libre header button{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--ligne)}
.v-libre header span{font-size:13px;font-weight:700;color:var(--doux)}
.v-libre .u-corps{display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center}
.v-libre .u-corps>svg{flex:none}
.v-libre .sur{font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}
.v-libre h2{font-size:24px;font-weight:800}
.v-libre .doux{font-size:14px;color:var(--doux)}
.v-libre .rep{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;margin-top:auto}
.v-libre .rep button{min-height:64px;text-align:center;font:800 15px var(--titre);background:var(--carte);border:2px solid var(--ligne);border-radius:var(--rayon)}
.v-libre .rep button.bon{background:var(--accent2);border-color:var(--accent2);color:#fff}
.v-libre .verdict{font-size:14px}
.v-libre .ecoute{display:grid;place-items:center;width:110px;height:110px;border-radius:50%;background:var(--encre);color:var(--fond);margin-top:14px}
.v-libre .tape{width:180px;height:180px;border-radius:50%;background:var(--accent);color:var(--sur-accent);border:8px solid var(--carte);text-align:center;font:800 22px var(--titre);box-shadow:0 0 0 3px var(--accent)}
.v-libre .grille4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%}
.v-libre .grille4 span{min-height:56px;display:grid;place-items:center;background:var(--carte);border:2px solid var(--ligne);border-radius:var(--rayon);font:800 18px var(--titre)}
.v-libre .grille4 span.ici{border-color:var(--accent);color:var(--accent)}
.v-libre .paire{display:flex;gap:24px;justify-content:center}
.v-libre figure{margin:0}
.v-libre figcaption{font:800 20px var(--titre)}
.v-libre .tempo{display:flex;align-items:center;gap:22px}
.v-libre .tempo button{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--ligne);background:var(--carte)}
.v-libre .tempo b{display:block;font:800 36px var(--titre)}
.v-libre .tempo small{font-size:12px;color:var(--doux);font-weight:700}
.v-libre .reg{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:64px;margin-bottom:10px;padding:10px 14px;text-align:left;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-libre .reg b{display:block;font:800 15px var(--titre)}
.v-libre .reg small{display:block;font-size:13px;color:var(--doux)}
.v-libre .pied{flex:none;display:flex;flex-direction:column;gap:6px;padding:10px 16px 18px;border-top:1px solid var(--ligne)}
.v-libre .lien{min-height:44px;width:100%;text-align:center;font-weight:700;color:var(--doux)}`,
  }]);
})();
