// La visite guidée, mise à jour, avec une page de plus : comment le niveau est mesuré. La même page se relit depuis le profil.
(() => {
  const ico = (n, t) => UI.icone(n, t), vis = ECRANS.visite[0], N = 7;
  const POINTS = [
    ['De 1 à 10', 'Un niveau par talent. Un talent, ici, ça se travaille.'],
    ['D’après tes réponses', 'Quelques questions à ton arrivée, puis à la fin de chaque tournée, ou quand tu veux.'],
    ['Il peut monter ou descendre', 'Ce n’est pas un examen : tu ne peux pas échouer.'],
  ];
  const explique = () => `<div class="ex-n"><div class="modele">${MESURES.pastille('rythme', 24)}<span><b>Rythme</b>${MESURES.crans('rythme', 4)}</span><strong>4</strong></div><ul>${POINTS.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div>`;
  const CSS = (v) => MESURES.CRANS(v) + `.v-${v} .modele{display:flex;align-items:center;gap:14px;margin:18px 0 8px;padding:16px;text-align:left;border-radius:var(--rayon);background:var(--carte);color:var(--encre);box-shadow:0 0 0 1px var(--ligne)}
.v-${v} .modele>span{flex:1}
.v-${v} .modele b{display:block;margin-bottom:6px;font:800 17px var(--titre)}
.v-${v} .modele strong{font:800 30px var(--titre)}
.v-${v} .ex-n ul{margin:0;padding:0;list-style:none;text-align:left}
.v-${v} .ex-n li{padding:13px 0}
.v-${v} .ex-n li b{display:block;font:800 18px var(--titre)}
.v-${v} .ex-n li span{display:block;margin-top:2px;font-size:16px;line-height:1.4;opacity:.82}
`;
  const TEXTES = { 1: ['Daily', 'Quatre exercices par jour, pour progresser sans y penser.'], 2: ['Tournées', 'Tes cours, rangés par thème. De nouvelles tournées se débloquent à mesure que tu avances.'], 3: ['Répète', 'Des exercices à volonté, et tous les cours à relire.'], 6: ['Ton profil', 'En haut à droite : ton niveau par talent, tes trophées et tes réglages.'] };
  ECRANS.visite = [];
  ECRAN('visite', [{ ...vis, etats: null,
    html: (D, p = '0') => {
      const k = Math.min(N, +p || 0);
      let h = vis.html(D, String(Math.min(k, N - 1)));
      // Un point de plus en haut, et la dernière page après le profil.
      h = h.replace(/<header>[\s\S]*?<\/header>/, `<header><button data-go="${k ? `visite:${k - 1}` : 'profil'}" aria-label="Revenir en arrière">${ico('retour', 20)}</button><span>${Array.from({ length: N + 1 }, (_, i) => `<i class="${i <= k ? 'on' : ''}"></i>`).join('')}</span><button class="passer" data-go="pret">Passer</button></header>`);
      if (TEXTES[k]) h = h.replace(/<h2>[^<]*<\/h2><p>[^<]*<\/p>/, `<h2>${TEXTES[k][0]}</h2><p>${TEXTES[k][1]}</p>`);
      // Les tournées fermées sont dépliées ici, pour montrer ce qui se débloquera.
      if (k === 2) h = h.replace(/<div class="mini" inert>[\s\S]*?<\/svg><\/div>/, `<div class="mini sans-menu" inert><div class="ecran v-cours">${ECRANS.cours[0].html(D).replace('<details class="pli"', '<details class="pli" open')}</div></div>`);
      if (k === N - 1) h = h.replace(/data-go="pret">Terminer/, `data-go="visite:${N}">Suivant`);
      if (k === N) h = h.replace(/<div class="u-corps">[\s\S]*(?=<div class="pied">)/, `<div class="u-corps"><h2>Comment on mesure ton niveau</h2>${explique()}</div>`);
      return h.replace(/Aujourd’hui(?=<\/(span|h2)>)/g, 'Daily');
    },
    css: vis.css + CSS('visite') }]);
  ECRAN('mesure', [{
    id: 'mesure', nom: 'Comment on mesure ton niveau', idee: 'La même explication que dans la visite, à relire depuis le profil.',
    html: () => `${UI.tete('Comment on mesure ton niveau', { retour: 'profil' })}<div class="u-corps">${explique()}</div><div class="pied"><button class="u-cta" data-go="profil">J’ai compris</button></div>`,
    css: `.v-mesure{display:flex;flex-direction:column;overflow:hidden;position:relative}
.v-mesure .u-corps{padding:4px 20px 16px}
.v-mesure .u-tete h2{font-size:22px}
.v-mesure .pied{flex:none;padding:10px 16px 20px}
` + CSS('mesure') }]);
})();
