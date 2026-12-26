// Profil (récompenses en disques), niveau courant et exercice.
(() => {
  ECRAN('profil', [{
    id: 'profil',
    nom: 'Le mur des disques',
    idee: 'Chaque récompense est un disque au dessin unique, à feuilleter d’un geste.',
    css: `
.v-profil{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-profil .prof-id{display:flex;align-items:center;gap:12px;padding:0 16px}
.v-profil .prof-av{flex:none;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:var(--sur-accent);font:800 24px var(--titre)}
.v-profil .prof-qui{min-width:0}
.v-profil .prof-qui p{font-size:13px;color:var(--doux);overflow-wrap:anywhere}
.v-profil .prof-qui .prof-niv{font-size:12px;font-weight:700}
.v-profil .prof-titre{display:flex;justify-content:space-between;align-items:baseline;padding:22px 16px 10px}
.v-profil h3{font-size:18px;font-weight:800}
.v-profil .prof-titre span{font-size:12px;font-weight:700;color:var(--doux)}
.v-profil .prof-mur{display:flex;gap:12px;overflow-x:auto;overflow-y:hidden;padding:0 16px 8px;scroll-snap-type:x mandatory;scroll-padding:0 16px;scrollbar-width:none}
.v-profil .prof-mur figure{flex:none;width:150px;margin:0;scroll-snap-align:start}
.v-profil .prof-mur svg{display:block}
.v-profil .prof-mur figcaption{padding-top:8px;text-align:center;font-size:13px;font-weight:800;line-height:1.25}
.v-profil .prof-mur small{display:block;font-size:12px;font-weight:600;color:var(--doux)}
.v-profil .prof-bloc{margin:18px 16px 0;padding:16px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-profil .prof-score{display:flex;align-items:baseline;gap:10px;margin:6px 0 12px}
.v-profil .prof-score b{font:800 40px/1 var(--titre);color:var(--accent)}
.v-profil .prof-score span{font-size:13px;color:var(--doux)}
.v-profil .prof-dom{display:grid;grid-template-columns:118px minmax(0,1fr) 24px;gap:8px;align-items:center;font-size:13px;padding:3px 0}
.v-profil .prof-dom i{display:block;height:6px;border-radius:6px;background:var(--fond2);overflow:hidden}
.v-profil .prof-dom i u{display:block;height:100%;background:var(--accent2)}
.v-profil .prof-dom b{text-align:right}
.v-profil .prof-sec{display:flex;justify-content:center;align-items:center;width:100%;min-height:44px;margin-top:12px;border:2px solid var(--accent);border-radius:999px;color:var(--accent);font-weight:800}
.v-profil .prof-h{padding:22px 16px 8px}
.v-profil .prof-liste{margin:0 16px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon);overflow:hidden}
.v-profil .prof-liste button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:48px;padding:6px 12px;border-top:1px solid var(--ligne);font-weight:700;font-size:14px}
.v-profil .prof-liste button:first-child{border-top:0}
.v-profil .prof-liste em{margin-left:auto;font-style:normal;font-weight:600;font-size:12px;color:var(--doux);text-align:right;min-width:0;max-width:170px}
.v-profil .prof-liste svg{flex:none;color:var(--doux)}
.v-profil .prof-fin{height:20px}
.v-profil .u-cta.tout{display:flex;width:auto;align-self:stretch;margin:14px 16px 0}`,
    html: (D) => {
      const tries = [...D.disques.filter((t) => t.obtenu), ...D.disques.filter((t) => !t.obtenu)];
      const VERS = { 'Son de la guitare': 'reglage:son', 'Mon Daily': 'reglage:seances', 'Thème': 'reglage:theme', 'Notes': 'reglage:notes', 'Main qui gratte': 'reglage:main', 'Revoir la visite guidée': 'visite:0', 'Installer l’application': 'application:installer', 'Partager avec un ami': 'application:partager', 'Un mot du développeur': 'application:mot', 'Donner mon avis': 'application:avis', 'Crédits': 'application:credits' };
      const ligne = (nom, val = '') => `<button${VERS[nom] ? ` data-go="${VERS[nom]}"` : ''}><span>${nom}</span>${val ? `<em>${val}</em>` : '<em></em>'}${UI.icone('suite', 16)}</button>`;
      const groupe = (titre, lignes) => `<h3 class="prof-h">${titre}</h3><div class="prof-liste">${lignes}</div>`;
      return `${UI.tete('Mon profil', { retour: 'jour' })}
<div class="u-corps">
  <div class="prof-id" data-go="reglage:compte"><div class="prof-av" aria-hidden="true">${D.prenom[0]}</div><div class="prof-qui"><h3>${D.prenom}</h3><p>${D.email}</p><p class="prof-niv">Niveau ${D.niveauCourant} · ${D.xp} XP</p></div></div>
  <div class="prof-titre"><h3>Tes disques</h3><span>Fais glisser</span></div>
  <div class="prof-mur" tabindex="0" role="group" aria-label="Tes disques, du plus récent au plus ancien">
    ${tries.map((t) => `<figure aria-label="${t.nom}, ${t.obtenu ? `obtenu le ${t.date}` : 'à décrocher'}">${t.obtenu ? `<span data-go="recompense:${t.id}">${UI.disque('p', t)}</span>` : UI.disque('p', t)}<figcaption>${t.nom}<small>${t.obtenu ? t.date : 'À décrocher'}</small></figcaption></figure>`).join('')}
  </div>
  <section class="prof-bloc">
    <h3>Ton évaluation</h3>
    <div class="prof-score"><b>${D.evaluation.score}</b><span>le ${D.evaluation.date}</span></div>
    ${D.evaluation.domaines.map(([n, v]) => `<div class="prof-dom"><span>${n}</span><i><u style="width:${Math.round((v / 12) * 100)}%"></u></i><b>${v}</b></div>`).join('')}
    <button class="prof-sec" data-go="evaluations">Voir mes bilans</button>
  </section>
  ${groupe('Réglages', D.reglages.filter(([n]) => n !== 'Tout débloquer').map(([n, v]) => ligne(n, { 'Son de la guitare': PREF_NOM('son'), Thème: PREF_NOM('theme'), Notes: PREF_NOM('notes'), 'Main qui gratte': PREF_NOM('main') }[n] || v)).join(''))}
  <button class="u-cta tout" data-tout aria-pressed="${typeof window !== 'undefined' && !!window.TOUT}">${typeof window !== 'undefined' && window.TOUT ? 'Reverrouiller la route' : 'Tout débloquer (test)'}</button>
  ${groupe('L’application', D.application.map((n) => ligne(n)).join(''))}
  ${groupe('À propos', D.aPropos.map((n) => ligne(n)).join(''))}
  <div class="prof-fin"></div>
</div>
${UI.nav('')}`;
    },
  }]);

  ECRAN('exercice', [{
    id: 'exercice',
    nom: 'La répétition',
    idee: 'Consigne, tablature, tempo et points d’écoute : tout sous les yeux, guitare en main.',
    css: `
.v-exercice{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-exercice .exo-corps{padding:0 16px 16px}
.v-exercice .exo-consigne{font-size:16px;font-weight:700}
.v-exercice .exo-bloc{margin-top:14px;padding:12px;background:var(--carte);border:1px solid var(--ligne);border-radius:var(--rayon)}
.v-exercice .exo-metro{display:flex;align-items:center;justify-content:space-between;gap:8px}
.v-exercice .exo-rond{flex:none;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;border:2px solid var(--ligne)}
.v-exercice .exo-rond.jouer{background:var(--encre);border-color:var(--encre);color:var(--fond)}
.v-exercice .exo-tempo{text-align:center;flex:1}
.v-exercice .exo-tempo b{font:800 34px/1 var(--titre)}
.v-exercice .exo-tempo small{display:block;font-size:12px;font-weight:700;color:var(--doux)}
.v-exercice .exo-barre{height:6px;margin-top:10px;border-radius:6px;background:var(--fond2);overflow:hidden}
.v-exercice .exo-barre i{display:block;height:100%;background:var(--accent)}
.v-exercice h3{font-size:16px;font-weight:800;margin:18px 0 4px}
.v-exercice label{display:flex;align-items:center;gap:12px;min-height:48px;border-bottom:1px solid var(--ligne);font-size:14px;font-weight:600;cursor:pointer}
.v-exercice input{flex:none;width:22px;height:22px;margin:0;accent-color:var(--accent2)}
.v-exercice .exo-pied{flex:none;padding:10px 16px 16px}`,
    html: (D) => {
      const e = D.exercice;
      return `${UI.tete(e.titre, { sur: `Exercice ${e.etape} sur ${e.etapes}`, retour: 'niveau' })}
<div class="u-corps exo-corps">
  <p class="exo-consigne">${e.consigne}</p>
  <div class="exo-bloc">${AIDE.tab(e.tab, { actif: 2, accent: 'var(--accent)' })}</div>
  <div class="exo-bloc">
    <div class="exo-metro">
      <button class="exo-rond" aria-label="Ralentir">${UI.icone('moins', 20)}</button>
      <button class="exo-rond" aria-label="Accélérer">${UI.icone('plus', 20)}</button>
      <div class="exo-tempo"><b>${e.bpm}</b><small>BPM · objectif ${e.cible}</small></div>
      <button class="exo-rond jouer" aria-label="Lancer le métronome">${UI.icone('lecture', 20)}</button>
    </div>
    <div class="exo-barre" aria-hidden="true"><i style="width:${Math.round((e.bpm / e.cible) * 100)}%"></i></div>
  </div>
  <h3>Vérifie à l’oreille</h3>
  ${e.criteres.map((c) => `<label><input type="checkbox"><span>${c}</span></label>`).join('')}
</div>
<div class="exo-pied"><button class="u-cta" data-go="niveau">${UI.icone('coche', 18)}C’est validé</button></div>`;
    },
  }]);
})();
