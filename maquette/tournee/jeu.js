// Les écrans où l'on joue : séances du jour, bilan, épreuves de festival, record.
(() => {
  const suite = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
  // État demandé, sinon le premier.
  const choisir = (liste, etat) => (liste.some(([k]) => k === etat) ? etat : liste[0][0]);
  const base = (v) => `${v}{display:flex;flex-direction:column;overflow:hidden;position:relative}
${v} .pied{flex:none;padding:10px 16px 16px}
`;
  const ondes = (classe) => `<div class="${classe}" aria-hidden="true">${suite(21, (i) => `<i style="height:${12 + ((i * 17) % 34)}px;animation-delay:-${(i % 7) * 0.13}s"></i>`)}</div>`;

  /* ================= Les quatre séances ================= */
  const SEANCES = [['oreille', 'Oreille'], ['rythme', 'Rythme'], ['manche', 'Manche et théorie'], ['pratique', 'Pratique']];

  // Manche vertical : corde 6 à gauche, cases 0 à 5. Les Do : corde 5 case 3, corde 3 case 5, corde 2 case 1.
  const manche = () => {
    const x = (corde) => 30 + (6 - corde) * 57, y = (f) => (f === 0 ? 40 : 40 + f * 56);
    let s = `<svg data-main viewBox="0 0 343 378" width="100%" role="img" aria-label="Manche, cordes à vide et cases 1 à 5. Deux Do trouvés sur trois.">`;
    s += `<rect x="6" y="66" width="331" height="306" rx="6" fill="#5a3a28"/><rect x="6" y="62" width="331" height="7" fill="#f4ead2"/>`;
    s += suite(5, (i) => `<path d="M6 ${124 + i * 56}H337" stroke="#cbb995" stroke-width="2.5"/>`);
    s += `<circle cx="171.5" cy="208" r="7" fill="#f4ead2" opacity=".4"/><circle cx="171.5" cy="320" r="7" fill="#f4ead2" opacity=".4"/>`;
    s += suite(6, (i) => `<path d="M${30 + i * 57} 66V372" stroke="#e8ddc4" stroke-width="${3.2 - i * 0.4}"/>`);
    s += ['Mi', 'La', 'Ré', 'Sol', 'Si', 'Mi'].map((n, i) => `<text x="${30 + i * 57}" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">${n}</text>`).join('');
    s += suite(6, (i) => `<circle cx="${30 + i * 57}" cy="40" r="10" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".4"/>`);
    s += suite(5, (i) => `<text x="12" y="${y(i + 1) + 2}" font-size="12" font-weight="700" fill="#f4ead2">${i + 1}</text>`);
    s += [[5, 3], [2, 1]].map(([c, f]) => `<circle cx="${x(c)}" cy="${y(f) - 2}" r="18" fill="var(--accent2)" stroke="#fff" stroke-width="2"/><text x="${x(c)}" y="${y(f) + 3}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">Do</text>`).join('');
    return s + '</svg>';
  };

  // Figures rythmiques : noire, noire, deux croches, noire.
  const portee = (couleur = 'currentColor') => {
    const note = (x) => `<ellipse cx="${x}" cy="58" rx="9" ry="7" transform="rotate(-20 ${x} 58)"/><rect x="${x + 6}" y="14" width="3" height="43"/>`;
    return `<svg viewBox="0 0 300 92" width="100%" fill="${couleur}" role="img" aria-label="Une noire, une noire, deux croches, une noire">${note(30)}${note(105)}${note(170)}${note(208)}<rect x="176" y="14" width="41" height="7"/>${note(268)}
      ${[['1', 30], ['2', 105], ['3', 170], ['et', 208], ['4', 268]].map(([t, x]) => `<text x="${x}" y="88" text-anchor="middle" font-size="13" font-weight="800">${t}</text>`).join('')}</svg>`;
  };

  const EXOS = {
    oreille: () => ({
      q: 3, n: 6,
      corps: `<p class="consigne">Écoute les deux notes. Quel écart entends-tu ?</p>
        <button class="ecouter" aria-label="Réécouter les deux notes">${UI.icone('lecture', 40)}</button>
        ${ondes('ondes')}
        <p class="note">Première note : Do</p>
        <div class="choix"><button>Tierce majeure</button><button class="pris" aria-pressed="true">Quinte juste</button><button>Octave</button></div>`,
      fin: 'Valider et terminer',
    }),
    rythme: () => ({
      q: 2, n: 5,
      corps: `<p class="consigne">Écoute le décompte, puis tape le rythme sur la grosse pastille.</p>
        <div class="bloc">${portee()}</div>
        <div class="temps" aria-hidden="true"><i class="ok"></i><i class="ok"></i><i class="ici"></i><i></i></div>
        <button class="frappe">Tape ici<small>en mesure</small></button>
        <p class="note">80 BPM · 2 frappes bien placées</p>`,
      fin: 'Terminer la séance',
    }),
    manche: () => ({
      q: 4, n: 6,
      corps: `<p class="consigne">Trouve tous les Do jusqu’à la case 5.</p>
        <p class="note">2 trouvés sur 3 · touche la case</p>
        <div class="touche">${manche()}</div>`,
      fin: 'Terminer la séance',
    }),
    pratique: (D) => {
      const t = D.exercice.tab.split(' ');
      return {
        q: 1, n: 3,
        corps: `<p class="consigne">${D.exercice.titre}. ${D.exercice.consigne}</p>
          <div class="bloc">${AIDE.tab(t.slice(0, 8).join(' '), { largeur: 319, actif: 2, accent: 'var(--accent)' })}${AIDE.tab(t.slice(8).join(' '), { largeur: 319, accent: 'var(--accent)' })}</div>
          <button class="modele">${UI.icone('lecture', 18)}Écouter l’exemple</button>
          <p class="note">${D.exercice.bpm} BPM · joue à ton rythme</p>`,
        fin: 'J’ai fini de jouer',
      };
    },
  };

  ECRAN('seance', [{
    id: 'seance', nom: 'Le morceau du jour', idee: 'Chaque piste de la setlist ouvre son exercice : écouter, frapper, chercher, jouer.',
    etats: SEANCES,
    html: (D, etat) => {
      const k = choisir(SEANCES, etat), i = D.seances.findIndex((s) => s.id === k), s = D.seances[i], e = EXOS[k](D);
      return `${UI.tete(s.nom, { sur: `Piste ${i + 1} sur ${D.seances.length} · ${s.duree}`, retour: 'jour' })}
<div class="segments" role="img" aria-label="Question ${e.q} sur ${e.n}">${suite(e.n, (j) => `<i class="${j < e.q - 1 ? 'ok' : j === e.q - 1 ? 'ici' : ''}"></i>`)}</div>
<div class="u-corps corps">${e.corps}</div>
<div class="pied"><button class="u-cta" data-go="bilan:seance">${e.fin}</button></div>`;
    },
    css: `${base('.v-seance')}
.v-seance .segments{flex:none;display:flex;gap:5px;padding:0 16px 14px}
.v-seance .segments i{flex:1;height:6px;border-radius:6px;background:var(--ligne)}
.v-seance .segments .ok{background:var(--accent2)}
.v-seance .segments .ici{background:var(--accent)}
.v-seance .corps{padding:0 16px;text-align:center}
.v-seance .consigne{font-size:17px;font-weight:800;line-height:1.3}
.v-seance .note{margin-top:10px;font-size:13px;font-weight:700;color:var(--doux)}
.v-seance .ecouter{display:grid;place-items:center;width:120px;height:120px;margin:28px auto 0;border-radius:50%;background:var(--accent);color:var(--sur-accent);box-shadow:0 0 0 12px var(--fond2)}
.v-seance .ondes{display:flex;align-items:center;justify-content:center;gap:4px;height:56px;margin-top:22px}
.v-seance .ondes i{width:5px;border-radius:5px;background:var(--accent2);animation:jeu-onde .9s ease-in-out infinite alternate}
.v-seance button.modele{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;margin:22px auto 0;padding:0 22px;border:2px solid var(--ligne);border-radius:999px;background:var(--carte);font-weight:800}
.v-seance .choix{display:grid;gap:10px;margin-top:20px}
.v-seance .choix button{min-height:56px;text-align:center;font-weight:800;font-size:16px;background:var(--carte);border:2px solid var(--ligne);border-radius:var(--rayon)}
.v-seance .choix .pris{border-color:var(--accent);background:var(--fond2)}
.v-seance .bloc{margin-top:16px;padding:12px 11px 8px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-seance .temps{display:flex;justify-content:center;gap:18px;margin-top:24px}
.v-seance .temps i{width:18px;height:18px;border-radius:50%;border:2px solid var(--doux)}
.v-seance .temps .ok{background:var(--accent2);border-color:var(--accent2)}
.v-seance .temps .ici{background:var(--accent);border-color:var(--accent)}
.v-seance .frappe{display:flex;flex-direction:column;align-items:center;justify-content:center;width:220px;height:220px;margin:28px auto 0;border-radius:50%;text-align:center;background:var(--accent);color:var(--sur-accent);border:10px solid var(--carte);box-shadow:0 10px 24px #0003;font:800 28px var(--titre)}
.v-seance .frappe small{font-size:14px}
.v-seance .touche{margin-top:10px}
.v-seance .touche svg{display:block}
@keyframes jeu-onde{from{transform:scaleY(.35)}to{transform:scaleY(1)}}
@keyframes jeu-pouls{50%{transform:scale(1.08)}}
`,
  }]);

  /* ================= Bilan ================= */
  const BILANS = [['seance', 'Un morceau barré'], ['journee', 'La setlist bouclée']];
  const trait = `<svg class="trait" viewBox="0 0 283 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12C40 7 92 11 138 8S228 5 278 8M262 11C214 11 170 14 118 13" fill="none" stroke="#b3341f" stroke-width="3.5" stroke-linecap="round"/></svg>`;
  const feuille = (D, faits) => `<div class="feuille">${D.seances.map((s, i) => `<div class="lg${i < faits ? ' ok' : ''}"><i>${i + 1}</i><span>${s.nom}</span><em>${s.duree}</em>${i < faits ? trait : ''}</div>`).join('')}</div>`;
  ECRAN('bilan', [{
    id: 'bilan', nom: 'On barre la ligne', idee: 'La setlist revient avec le trait de feutre ; à la quatrième, la journée se fête.',
    etats: BILANS,
    html: (D, etat) => {
      const tout = choisir(BILANS, etat) === 'journee';
      const suivante = D.seances[1];
      const fete = tout ? `<svg class="fete" viewBox="0 0 375 200" width="375" height="200" aria-hidden="true">${suite(34, (i) => {
        const x = (i * 83) % 369, y = (i * 47) % 178, c = ['#d9553f', '#e9a92b', '#2f7f6d', '#6f63b8'][i % 4];
        return i % 3 ? `<rect x="${x}" y="${y}" width="6" height="13" fill="${c}" transform="rotate(${(i * 37) % 180} ${x + 3} ${y + 6})"/>` : `<circle cx="${x + 3}" cy="${y + 4}" r="4" fill="${c}"/>`;
      })}</svg>` : '';
      return `${UI.tete(tout ? 'Ta journée' : 'Morceau joué', { retour: 'jour' })}
<div class="u-corps corps">${fete}
  <h3>${tout ? 'Setlist bouclée !' : 'Et de un.'}</h3>
  <p class="mot">${tout ? 'Les quatre morceaux sont barrés. La scène est à toi, à demain.' : D.phraseJour}</p>
  ${feuille(D, tout ? 4 : 1)}
  <div class="chiffres">${(tout ? [['20 min', 'jouées'], ['88 %', 'précision'], ['+60', 'XP']] : [['5/6', 'bonnes réponses'], ['4 min', 'jouées'], ['+15', 'XP']]).map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>
  <p class="conseil">${tout ? 'Ton point fort du jour : le manche.' : 'Quinte et octave se ressemblent : réécoute-les demain.'}</p>
</div>
<div class="pied">${tout
        ? `<button class="u-cta" data-go="jour">Revenir à aujourd’hui</button><button class="plus-tard" data-go="repete">Continuer à répéter</button>`
        : `<button class="u-cta" data-go="seance:${suivante.id}">${UI.icone('lecture', 18)}Enchaîner : ${suivante.nom}</button><button class="plus-tard" data-go="jour">Plus tard</button>`}</div>`;
    },
    css: `${base('.v-bilan')}
.v-bilan .corps{position:relative;padding:8px 16px 12px;text-align:center}
.v-bilan .fete{position:absolute;left:0;top:-10px;pointer-events:none;opacity:.8}
.v-bilan h3{position:relative;font-size:30px;font-weight:800;padding-top:14px}
.v-bilan .mot{position:relative;margin-top:6px;font-size:14px;color:var(--doux);font-weight:600}
.v-bilan .feuille{position:relative;margin:20px 8px 0;padding:8px 18px;background:#fffdf7;color:#201c2b;box-shadow:0 2px 3px #0002,0 12px 24px #0003;transform:rotate(-.8deg);text-align:left}
.v-bilan .lg{position:relative;display:flex;align-items:center;gap:12px;height:58px;border-bottom:1px solid #ddd5c4;font-family:"Marker Felt","Noteworthy",var(--titre)}
.v-bilan .lg:last-child{border-bottom:0}
.v-bilan .lg i{font-style:normal;font-size:24px;width:18px;color:#b3341f}
.v-bilan .lg span{flex:1;min-width:0;font-size:19px;white-space:nowrap}
.v-bilan .lg em{font-style:normal;font-size:14px;color:#544d5f;white-space:nowrap}
.v-bilan .lg.ok span{color:#6c6678}
.v-bilan .trait{position:absolute;left:-2px;top:19px;width:calc(100% + 4px);height:20px}
.v-bilan .chiffres{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:22px}
.v-bilan .chiffres div{padding:10px 4px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-bilan .chiffres b{display:block;font:800 24px/1.2 var(--titre)}
.v-bilan .chiffres span{display:block;font-size:12px;font-weight:700;color:var(--doux)}
.v-bilan .conseil{margin-top:14px;font-size:14px;font-weight:700}
.v-bilan .plus-tard{display:block;width:100%;min-height:44px;margin-top:4px;text-align:center;font-weight:800;color:var(--doux)}
`,
  }]);

  /* ================= La leçon ================= */
  // La m : x02210. p joue la basse, i la corde de Sol, m la corde de Si, a le Mi aigu.
  /* ================= Les épreuves de festival ================= */
  const ETATS_Q = [['question', 'La question'], ['juste', 'Bonne réponse'], ['faux', 'Mauvaise réponse']];
  const etoile4 = (x, y, r, f) => `<path d="M${x} ${y - r}L${x + r / 3} ${y - r / 3}L${x + r} ${y}L${x + r / 3} ${y + r / 3}L${x} ${y + r}L${x - r / 3} ${y + r / 3}L${x - r} ${y}L${x - r / 3} ${y - r / 3}z" fill="${f}"/>`;
  const scene = (s, fond) => `<svg viewBox="0 0 343 150" width="100%" aria-hidden="true"><rect width="343" height="150" fill="${fond}"/>${s}</svg>`;
  const miroir = (...a) => scene(...a).replace('<svg ', '<svg data-main ');

  const FESTIVALS = [
    {
      id: 'intervalles', nom: 'Les Grands Écarts',
      police: '"Cooper Black","Bookman Old Style",Georgia,serif', fond: '#2a1042', papier: '#3b1a5a', encre: '#fbe9b0', accent: '#f7c548', sur: '#2a1042', bord: '#a52d6b', rayon: '22px',
      question: 'De Do jusqu’au Sol au-dessus, quel est l’intervalle ?', reponses: ['Quarte juste', 'Quinte juste', 'Sixte majeure', 'Tierce majeure'], bonne: 1, choisie: 0,
      pourquoi: 'Do, Ré, Mi, Fa, Sol : cinq notes, et 7 demi-tons. C’est une quinte juste.',
      image: () => scene(`<g fill="none" stroke-width="9" opacity=".7">${suite(6, (i) => `<circle cx="171" cy="90" r="${38 + i * 24}" stroke="${['#6d2477', '#a52d6b', '#d9483f'][i % 3]}"/>`)}</g>
        <path d="M78 92C110 8 230 8 266 92" fill="none" stroke="#fbe9b0" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 11"/>
        <circle cx="78" cy="96" r="38" fill="#f07a2b"/><circle cx="266" cy="96" r="38" fill="#ff8fb1"/>
        <g font-size="20" font-weight="800" fill="#2a1042" text-anchor="middle"><text x="78" y="103">Do</text><text x="266" y="103">Sol</text></g>${etoile4(171, 108, 12, '#fbe9b0')}`, '#3b1a5a'),
    },
    {
      id: 'accords', nom: 'Accords Majeurs',
      police: 'Futura,"Century Gothic","Avenir Next",sans-serif', fond: '#efe4cc', papier: '#fbf5e6', encre: '#15130f', accent: '#c73a27', sur: '#ffffff', bord: '#15130f', rayon: '0px',
      question: 'Quel accord forment La, Do et Mi ?', reponses: ['La majeur', 'Do majeur', 'La mineur', 'Mi mineur'], bonne: 2, choisie: 0,
      pourquoi: 'La à Do fait une tierce mineure : l’accord est La mineur. La majeur demanderait Do♯.',
      image: () => scene(`<path d="M0 0H90A90 90 0 0 1 0 90z" fill="#e8702a"/><rect x="0" y="126" width="343" height="24" fill="#15130f"/>
        <circle cx="80" cy="72" r="44" fill="#c73a27"/><path d="M173 24L222 116H124z" fill="#1f4f9a"/><rect x="237" y="36" width="76" height="76" fill="#f2b51d"/>
        <g font-size="20" font-weight="700" text-anchor="middle"><text x="80" y="79" fill="#fff">La</text><text x="173" y="96" fill="#fff">Do</text><text x="275" y="81" fill="#15130f">Mi</text></g>`, '#1f7a72'),
    },
    {
      id: 'rythme', nom: 'Contretemps Fest',
      police: 'Impact,"Avenir Next Condensed","Arial Narrow",sans-serif', fond: '#141014', papier: '#211b21', encre: '#fff8e8', accent: '#f5e63b', sur: '#141014', bord: '#ff3d8b', rayon: '2px',
      question: 'Comment compte-t-on ce motif ?', reponses: ['1 et 2 3 4', '1 2 et 3 4', '1 2 3 et 4', '1 2 3 4 et'], bonne: 2, choisie: 1,
      pourquoi: 'Les deux croches liées sont sur le 3e temps : « 1, 2, 3 et, 4 ».',
      image: () => `<div class="affiche">${portee('#141014').replace(/<text[^>]*>[^<]*<\/text>/g, '')}</div>`,
    },
    {
      id: 'manche', nom: 'Frette Sauvage',
      police: 'Copperplate,"Palatino Linotype",Georgia,serif', fond: '#33162f', papier: '#48203a', encre: '#fff0c2', accent: '#f6a04d', sur: '#2a1030', bord: '#a8432f', rayon: '26px',
      question: 'Corde de Mi grave, case 5 : quelle note ?', reponses: ['Sol', 'La', 'Si', 'Ré'], bonne: 1, choisie: 0,
      pourquoi: 'Depuis Mi : Fa (1), Fa♯ (2), Sol (3), Sol♯ (4), La (5).',
      image: () => miroir(`<circle cx="171" cy="40" r="26" fill="#ffd27a"/><path d="M0 70V44h34l10 18h30l12 8zM343 70V34h-40l-8 16h-26l-12 20z" fill="#7c2a50"/><rect y="70" width="343" height="80" fill="#d9643a"/>
        <rect x="14" y="80" width="315" height="62" fill="#4a2030"/>${suite(6, (i) => `<path d="M14 ${85 + i * 10.5}H329" stroke="#ffe9bd" stroke-width="${1 + i * 0.3}"/>`)}
        <rect x="14" y="80" width="6" height="62" fill="#fff0c2"/>${suite(5, (i) => `<path d="M${80 + i * 60} 80V142" stroke="#f4d9a8" stroke-width="3"/><text x="${50 + i * 60}" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#fff0c2">${i + 1}</text>`)}
        <circle cx="290" cy="137" r="10" fill="#2ff3e0" stroke="#2a1030" stroke-width="3"/>`, '#b83b5e'),
    },
    {
      id: 'theorie', nom: 'La Clé des Champs',
      police: 'Baskerville,"Hoefler Text",Georgia,serif', fond: '#ece3c8', papier: '#f6f0dc', encre: '#1f3b2c', accent: '#1f3b2c', sur: '#f6f0dc', bord: '#1f3b2c', rayon: '6px',
      question: 'Dans la gamme de Sol majeur, quelle note est altérée ?', reponses: ['Fa♯', 'Do♯', 'Si♭', 'Sol♯'], bonne: 0, choisie: 1,
      pourquoi: 'Sol, La, Si, Do, Ré, Mi, Fa♯ : un seul dièse, sur le Fa.',
      image: () => {
        const sapin = (x, h) => `<path d="M${x} ${142 - h}l${h / 5} ${h / 3}h-${h / 12}l${h / 5} ${h / 3}h-${h / 12}l${h / 5} ${h / 3}H${x - h / 4 - h / 12}l${h / 5} -${h / 3}h-${h / 12}l${h / 5} -${h / 3}h-${h / 12}z" fill="#1f3b2c"/>`;
        return scene(`<circle cx="171" cy="68" r="44" fill="#e0a93f"/>${sapin(36, 120)}${sapin(86, 86)}${sapin(262, 94)}${sapin(312, 126)}
          <text x="171" y="80" text-anchor="middle" font-size="34" font-weight="700" font-style="italic" font-family="Baskerville,Georgia,serif" fill="#1f3b2c">Sol</text><path d="M0 142H343" stroke="#1f3b2c" stroke-width="3"/>`, '#ece3c8');
      },
    },
    {
      id: 'degres', nom: 'Cinquième Degré',
      police: '"Avenir Next","Trebuchet MS",system-ui,sans-serif', fond: '#0d0724', papier: '#1b0f40', encre: '#f4eeff', accent: '#2ff3e0', sur: '#0d0724', bord: '#8d4bff', rayon: '10px',
      question: 'En Do majeur, quel accord tombe sur le Ve degré ?', reponses: ['Fa majeur', 'Sol majeur', 'La mineur', 'Mi mineur'], bonne: 1, choisie: 0,
      pourquoi: 'Do (I), Ré (II), Mi (III), Fa (IV), Sol (V). Le Ve degré est Sol majeur.',
      image: () => scene(`<circle cx="171" cy="90" r="62" fill="#ff2e88"/><circle cx="171" cy="90" r="62" fill="#ffe45e" opacity=".35"/>${suite(4, (i) => `<rect x="90" y="${74 + i * 11}" width="162" height="${2 + i}" fill="#0d0724"/>`)}
        <rect y="116" width="343" height="34" fill="#160a38"/><g stroke="#8d4bff" stroke-width="1.5">${suite(9, (i) => `<path d="M${171 + (i - 4) * 24} 116L${171 + (i - 4) * 70} 150"/>`)}<path d="M0 130H343"/></g><path d="M0 116H343" stroke="#2ff3e0" stroke-width="3"/>
        <text x="40" y="60" text-anchor="middle" font-size="28" font-weight="800" fill="#2ff3e0">I</text><text x="304" y="60" text-anchor="middle" font-size="28" font-weight="800" fill="#2ff3e0">V ?</text>`, '#0d0724'),
    },
  ];

  const epreuve = (f) => {
    const id = `epreuve-${f.id}`, v = `.v-${id}`;
    return {
      id, nom: f.nom, idee: `La dernière question, jouée dans les couleurs du festival ${f.nom}.`,
      etats: ETATS_Q,
      html: (D, etat) => {
        const k = choisir(ETATS_Q, etat), fini = k !== 'question';
        const bouton = (r, i) => {
          if (!fini) return `<button data-go="epreuve:${i === f.bonne ? 'juste' : 'faux'}"><span>${r}</span></button>`;
          const bon = i === f.bonne, mauvais = k === 'faux' && i === f.choisie;
          return `<button class="${bon ? 'bon' : mauvais ? 'mauvais' : 'eteint'}" disabled><span>${r}</span>${bon ? `<em>${UI.icone('coche', 16)}Juste</em>` : mauvais ? `<em>${UI.icone('fermer', 16)}Ton choix</em>` : ''}</button>`;
        };
        return `<div class="haut"><button class="retour" data-go="festival:${f.id}" aria-label="Quitter l’épreuve">${UI.icone('retour', 20)}</button>
  <div class="qui">${f.nom}<small>Question 10 sur 10</small></div><span class="chrono" aria-label="Temps restant">${fini ? '0:06' : '0:09'}</span></div>
<div class="jauge" aria-hidden="true"><i style="width:${fini ? 40 : 60}%"></i></div>
<div class="u-corps corps">
  <div class="image">${f.image()}</div>
  <h3>${f.question}</h3>
  <div class="reps">${f.reponses.map(bouton).join('')}</div>
  ${fini ? `<div class="retour-q" role="status"><b>${k === 'juste' ? 'Juste !' : 'Pas cette fois.'}</b><p>${f.pourquoi}</p></div>` : '<p class="aide">Plus tu réponds vite, plus tu marques.</p>'}
</div>
<div class="pied">${fini ? `<button class="suivre" data-go="record:${k === 'juste' ? 'trois' : 'une'}">Voir mon score</button>` : ''}</div>`;
      },
      css: `${base(v)}
${v}.ecran{background:${f.fond};color:${f.encre}}
${v} .haut{flex:none;display:flex;align-items:center;gap:10px;padding:14px 16px 10px}
${v} .retour{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:2px solid ${f.bord}}
${v} .qui{flex:1;min-width:0;font:700 17px/1.2 ${f.police}}
${v} .qui small{display:block;font:700 12px var(--texte)}
${v} .chrono{flex:none;min-width:64px;padding:8px 10px;text-align:center;font:800 20px var(--titre);font-variant-numeric:tabular-nums;background:${f.accent};color:${f.sur};border-radius:${f.rayon}}
${v} .jauge{flex:none;height:6px;margin:0 16px;background:${f.papier};border:1px solid ${f.bord}}
${v} .jauge i{display:block;height:100%;background:${f.accent}}
${v} .corps{padding:12px 16px 0}
${v} .image{border:2px solid ${f.bord};border-radius:${f.rayon};overflow:hidden}
${v} .image>svg{display:block}
${v} .affiche{padding:28px 20px 30px;background:#f5e63b;border-bottom:14px solid #ff3d8b}
${v} .affiche svg{display:block}
${v} h3{margin-top:14px;font:700 20px/1.25 ${f.police};text-align:center}
${v} .reps{display:grid;gap:8px;margin-top:14px}
${v} .reps button{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:52px;padding:6px 16px;font-size:16px;font-weight:800;background:${f.papier};border:2px solid ${f.bord};border-radius:${f.rayon};cursor:pointer}
${v} .reps button:disabled{cursor:default}
${v} .reps em{display:flex;align-items:center;gap:4px;flex:none;font-style:normal;font-size:12px}
${v} .reps .bon{background:#1f7a52;border-color:#8ff0bd;color:#fff}
${v} .reps .mauvais{background:#a5261f;border-color:#ffc0b8;color:#fff}
${v} .reps .eteint{opacity:.45}
${v} .aide{margin-top:12px;text-align:center;font-size:13px}
${v} .retour-q{margin-top:10px;padding-bottom:6px;text-align:center}
${v} .retour-q b{font:700 20px ${f.police}}
${v} .retour-q p{margin-top:2px;font-size:13px}
${v} .suivre{display:block;width:100%;min-height:52px;text-align:center;font:700 18px ${f.police};background:${f.accent};color:${f.sur};border-radius:${f.rayon}}
`,
    };
  };
  ECRAN('epreuve', FESTIVALS.map(epreuve));

  /* ================= Le score ================= */
  const RECORDS = [['trois', 'Trois étoiles'], ['une', 'Une étoile'], ['zero', 'Aucune étoile']];
  const SCORES = {
    trois: { n: 3, sur: 'Nouveau record', titre: 'Triomphe !', mot: 'Sans faute et dans les temps.', points: '980', justes: '10/10', temps: '0:41', avant: 'Ancien record : 720 points' },
    une: { n: 1, sur: 'Scène terminée', titre: 'Une étoile', mot: 'La base est là. Vise moins d’erreurs pour la deuxième.', points: '540', justes: '7/10', temps: '1:12', avant: 'Ton record : 720 points' },
    zero: { n: 0, sur: 'Ce sera pour la prochaine', titre: 'On remet ça', mot: 'Il faut 6 bonnes réponses pour une étoile. Tu y es presque.', points: '310', justes: '5/10', temps: '1:30', avant: 'Ton record : 720 points' },
  };
  ECRAN('record', [{
    id: 'record', nom: 'Fin de scène', idee: 'Des projecteurs et des étoiles : la fête quand le record tombe, un encouragement sinon.',
    etats: RECORDS,
    html: (D, etat) => {
      const k = choisir(RECORDS, etat), s = SCORES[k];
      const astre = (x, y, r, plein) => `<path d="M${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; return `${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }).join('L')}z" fill="${plein ? '#ffc552' : 'none'}" stroke="${plein ? '#ffc552' : '#8d86ad'}" stroke-width="3" stroke-linejoin="round"/>`;
      return `<div class="u-corps corps">
  <div class="scene ${k}">
    <p class="sur">${s.sur}</p><h2>${s.titre}</h2>
    <svg viewBox="0 0 343 170" width="100%" role="img" aria-label="${s.n} étoiles sur 3">
      <path class="faisceau" d="M20 0h34l140 170H90zM289 0h34l-70 170H149z" fill="#ffe3a3" opacity="${k === 'zero' ? 0.05 : 0.13}"/>
      ${astre(72, 100, 36, s.n >= 1)}${astre(171.5, 76, 50, s.n >= 2)}${astre(271, 100, 36, s.n >= 3)}
      ${k === 'trois' ? suite(14, (i) => etoile4((i * 89) % 330 + 6, (i * 53) % 150 + 8, 5 + (i % 3) * 2, ['#ff8fb1', '#63d6bd', '#fbe9b0'][i % 3])) : ''}
    </svg>
    <p class="points"><b>${s.points}</b> points</p><p class="avant">${s.avant}</p>
  </div>
  <p class="mot">${s.mot}</p>
  <div class="chiffres"><div><b>${s.justes}</b><span>Bonnes réponses</span></div><div><b>${s.temps}</b><span>Temps total</span></div></div>
</div>
<div class="pied"><button class="u-cta" data-go="epreuve:question">${UI.icone('lecture', 18)}Rejouer</button><button class="second" data-go="defis">Retour aux défis</button></div>`;
    },
    css: `${base('.v-record')}
.v-record .corps{text-align:center}
.v-record .scene{padding:30px 16px 20px;background:#141126;color:#fbf5e6}
.v-record .sur{font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#ffc552}
.v-record h2{font-size:34px;font-weight:800;padding-top:4px}
.v-record svg{display:block;margin-top:12px}
.v-record .trois .faisceau{animation:jeu-faisceau 1.6s ease-in-out infinite alternate}
.v-record .points{font-size:16px;font-weight:700}
.v-record .points b{font:800 56px/1.1 var(--titre)}
.v-record .avant{margin-top:4px;font-size:13px;color:#c9c2e0}
.v-record .mot{padding:20px 24px 0;font-size:16px;font-weight:700}
.v-record .chiffres{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:18px 16px}
.v-record .chiffres div{padding:12px 6px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-record .chiffres b{display:block;font:800 28px/1.2 var(--titre)}
.v-record .chiffres span{font-size:12px;font-weight:700;color:var(--doux)}
.v-record .second{display:block;width:100%;min-height:44px;margin-top:4px;text-align:center;font-weight:800;color:var(--doux)}
@keyframes jeu-faisceau{from{opacity:.05}to{opacity:.24}}
`,
  }]);
})();
