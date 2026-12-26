// L'évaluation : ce que tu sais, mesuré par des questions. Les XP : ce que tu as travaillé. Deux mesures, jamais mélangées.
(() => {
  const ico = (n, t) => UI.icone(n, t), cles = Object.keys(CATS);
  const pastille = (c, t = 22) => `<i class="pic" style="background:${CATS[c].teinte}">${ico(CATS[c].icone, t)}</i>`;
  // Le niveau : dix crans pleins ou vides. Les XP : un nombre, jamais une jauge.
  const crans = (c, n) => `<span class="crans">${Array.from({ length: NIVEAU_MAX }, (_, i) => `<u style="${n && i < n ? `background:${CATS[c].teinte}` : ''}"></u>`).join('')}</span>`;
  const CRANS = (v) => `.v-${v} .crans{display:grid;grid-template-columns:repeat(${NIVEAU_MAX},1fr);gap:3px}
.v-${v} .crans u{height:9px;border-radius:3px;background:var(--fond2)}
.v-${v} .pic{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:11px;color:#fff}
`;
  const base = (v) => `.v-${v}{display:flex;flex-direction:column;overflow:hidden;position:relative}\n.v-${v} .pied{flex:none;padding:10px 16px 20px}\n`;
  const nb = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  window.MESURES = { crans, CRANS, nb, pastille };

  ECRANS.evaluations = []; // plus de page générale : l'historique est dans chaque talent

  /* ---------- Passer l'évaluation : les écrans de l'arrivée, avec les six talents ---------- */
  const bal = ECRANS.balance[0], qst = ECRANS.question[0], pt = ECRANS.point[0];
  ECRANS.balance = []; ECRANS.question = []; ECRANS.point = [];
  ECRAN('balance', [{ ...bal, etats: null, html: (D, p) => {
    const n = +p || 0, premiere = enArrivee(), h = bal.html(D, 'debut');
    return (premiere ? h : h.replace(/L’audition · 2 sur 2/, 'Évaluation').replace(/data-go="estimer[^"]*"/, 'data-go="profil"')).replace(/<p class="doux">[\s\S]*?<\/p>/, `<p class="doux">${n === 6 ? 'Les six passages sont faits.' : `${n ? `${n} passage${n > 1 ? 's' : ''} sur 6.` : 'Six passages, environ deux minutes chacun.'} Réponds honnêtement : « Je ne sais pas » est une bonne réponse.`}</p>`)
      .replace(/<ol>[\s\S]*<\/ol>/, `<ol>${cles.map((c, i) => `<li><button ${i === n ? `data-go="question:${c}"` : 'disabled'} class="${i < n ? 'ok' : i === n ? 'ici' : ''}"><i>${i + 1}</i><b>${CATS[c].nom}</b>${i < n ? '<span class="tampon">Fait</span>' : `<span>${i === n ? 'À toi' : ''}</span>`}</button></li>`).join('')}</ol>`)
      .replace(/<div class="pied">[\s\S]*$/, `<div class="pied">${n === 6 ? '<button class="u-cta" data-fait="bilan:x">Voir où j’en suis</button>' : `<button class="u-cta" data-go="question:${cles[n]}">Passage ${n + 1} : ${CATS[cles[n]].nom}</button>`}</div>`);
  } }]);
  ECRAN('question', [{ ...qst, html: (D, p = 'accords') => { const [c, seul] = p.split('-'), i = cles.indexOf(c);
    // « accords-seul » : un seul talent, évaluation lancée depuis sa page. On y revient si on arrête.
    if (seul) return qst.html(D, c).replace(/data-go="balance:milieu" aria-label="[^"]*"/, `data-go="cat:${c}" aria-label="Arrêter"`).replace(/<div class="jauge"><i style="[^"]*">/, '<div class="jauge"><i style="width:50%">').replace(/data-go="balance:milieu"/g, `data-fait="mesure:${c}-seul"`);
    return qst.html(D, c).replace(/data-go="balance:milieu" aria-label/, `data-go="balance:${i}" aria-label`).replace(/data-go="balance:milieu"/g, `data-fait="mesure:${c}-complet"`); } }]);
  ECRAN('point', [{
    id: 'point', nom: 'Le résultat', idee: 'Le niveau par talent, et ce qui a bougé. Le travail (XP) n’y change rien.',
    html: (D, seul) => {
      const b = ETAT.bilans.at(-1), liste = CATS[seul] ? [seul] : cles;
      return `<div class="u-corps"><h2>Voilà où tu en es</h2><p class="doux">Ton niveau sur ${NIVEAU_MAX}${liste.some(CONFIRME.reglable) ? ' : tu peux encore modifier chaque talent' : ''}.</p>${liste.map((c) => { const a = mesures(c).at(-2), e = a ? b.n[c] - a.n[c] : 0; const m = CONFIRME.reglable(c); return `<${m ? `button data-fait="rouvrir:${c}"` : 'div'} class="l">${pastille(c)}<div><p><b>${CATS[c].nom}</b>${e ? `<em>${e > 0 ? '+' : '−'}${Math.abs(e)}</em>` : ''}</p>${crans(c, b.n[c])}</div><strong>${b.n[c]}</strong>${m ? '<u class="mod">Modifier</u></button>' : '</div>'}`; }).join('')}</div><div class="pied"><button class="u-cta" data-go="${enArrivee() ? 'depart' : CATS[seul] ? `cat:${seul}` : 'profil'}">Continuer</button></div>`;
    },
    css: base('point') + CRANS('point') + `.v-point .u-corps{padding:44px 20px 16px}
.v-point h2{font-size:30px;font-weight:800}
.v-point .doux{margin:6px 0 16px;color:var(--doux)}
.v-point .l{display:flex;width:100%;text-align:left;align-items:center;gap:11px;padding:12px 0;border-top:1px solid var(--ligne)}
.v-point .l>div{flex:1}
.v-point .l p{display:flex;justify-content:space-between;margin-bottom:6px}
.v-point .l .mod{flex:none;padding:7px 11px;border:2px solid var(--ligne);border-radius:99px;font-size:13px;font-weight:800;text-decoration:none}
.v-point .l b{font:800 17px var(--titre)}
.v-point .l em{font-style:normal;font-weight:800;color:var(--accent2)}
.v-point .l strong{width:32px;text-align:right;font:800 26px var(--titre)}`,
  }]);
})();
