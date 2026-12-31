/* Jour 5 : bilan 1, construire un croquis */
(function () {
const EL = [
 { id: "prod", n: "Les grands producteurs de pétrole et de gaz", f: "surface", p: 1, a: "Un pays occupe une surface : on le colorie." },
 { id: "ormuz", n: "Le détroit d'Ormuz", f: "point", p: 2, a: "À cette échelle, un détroit est un lieu précis : un symbole suffit." },
 { id: "route", n: "La route maritime du pétrole", f: "ligne", p: 2, a: "Un déplacement se représente par une flèche." },
 { id: "tubes", n: "Les oléoducs qui évitent le détroit", f: "ligne", p: 2, a: "Un tuyau relie deux lieux : c'est une ligne." },
 { id: "bases", n: "Des bases militaires américaines", f: "point", p: 3, a: "Chaque base est un lieu précis : un symbole par base." },
 { id: "iles", n: "Des îles disputées entre l'Iran et les Émirats", f: "point", p: 3, a: "Des îles minuscules se marquent par un point." },
 { id: "rival", n: "La rivalité entre l'Iran et l'Arabie saoudite", f: "ligne", p: 3, a: "Une tension entre deux acteurs se montre par une double flèche." }];
const FIG = { surface: "une surface colorée", point: "un point ou un symbole", ligne: "une ligne ou une flèche" }, PART = { 1: "I. Un espace riche en énergie", 2: "II. Des flux qui passent par un point étroit", 3: "III. Un espace de tensions" };
(window.JOURS = window.JOURS || {})[5] = {
noms: ["1. Croquis"], min: [11, 8, 2, 5, 4],
s0: `<h1>Bilan 1&nbsp;: construire un croquis</h1>
<p class="chapo">Tu sais lire une carte. Aujourd'hui, tu en construis une, sur un sujet que tu connais déjà&nbsp;: le golfe Persique et le détroit d'Ormuz.</p>
<h2>À toi de cartographier</h2>
<p class="texte">Pour chaque information, choisis un <b>figuré</b>, puis la <b>partie de la légende</b> où elle a sa place. La carte se dessine au fur et à mesure.</p>
<div class="fig"><div id="cq-carte"></div><p class="note">Tracés schématiques. Situation générale, hors épisodes de la crise de 2026.</p></div>
<div id="cq"></div>
<h3>Quel titre choisis-tu&nbsp;?</h3><div class="puces" id="cq-titre"></div><p class="texte" id="cq-ta" aria-live="polite"></p>
<p style="margin-top:18px"><button class="btn" id="cq-v">Vérifier mon croquis</button> <span class="score" id="cq-s" aria-live="polite"></span></p>
<div class="fig" id="cq-fin" hidden><h3 style="margin-top:0">Ta légende organisée</h3><div class="leg2" id="cq-leg"></div></div>`,
s1: `<h1>La méthode du croquis, et le bilan</h1>
<h2>Trois familles de figurés</h2>
<div class="fig"><div id="fam"></div></div>
<p class="texte">Deux règles à retenir. <b>Un figuré, un sens</b>&nbsp;: si le rouge veut dire «&nbsp;tension&nbsp;», il ne sert à rien d'autre. <b>L'importance se voit</b>&nbsp;: plus un phénomène compte, plus le trait est épais ou la couleur foncée.</p>
<h2>TOLE&nbsp;: la vérification en dix secondes</h2>
<ol class="cinq"><li><span><b>Titre.</b> Il répond au sujet et dit une idée, pas seulement un lieu.</span></li><li><span><b>Orientation.</b> Une flèche indique le nord.</span></li><li><span><b>Légende.</b> Elle est organisée en deux ou trois parties, comme le plan d'un devoir.</span></li><li><span><b>Échelle.</b> Une barre graduée, en kilomètres.</span></li></ol>
<h2>Attention&nbsp;: les mêmes chiffres, deux messages</h2>
<p class="texte">Un croquis peut tromper sans mentir. Ici, un pays est coloré s'il produit plus de pétrole que le seuil choisi. Déplace le seuil&nbsp;: la carte raconte d'abord «&nbsp;le pétrole est partout&nbsp;», puis «&nbsp;trois pays dominent&nbsp;».</p>
<div class="fig"><div id="se-carte"></div><div class="glis"><label for="se-c">Seuil</label><input type="range" id="se-c" min="1" max="11" step="1" value="3"><output id="se-o" style="min-width:13em"></output></div><p class="leg" id="se-txt" aria-live="polite"></p><p class="note">Dix premiers producteurs seulement, production de 2025. Mêmes sources que le jour 1.</p></div>
<h2>Ce que tu sais maintenant faire</h2>
<div class="defile"><table><thead><tr><th>Jour</th><th>L'idée à garder</th><th>La question à te poser</th></tr></thead><tbody>
<tr><th>1</th><td>Une carte est un choix. La géopolitique étudie les rapports de force pour des territoires, des ressources et des flux.</td><td>Qui est au centre&nbsp;? Que ne montre-t-on pas&nbsp;?</td></tr>
<tr><th>2</th><td>La réponse change avec l'échelle.</td><td>Que verrais-je en zoomant ou en reculant&nbsp;?</td></tr>
<tr><th>3</th><td>Une frontière sépare, filtre et relie.</td><td>Qui passe, qui ne passe pas, et qui a tracé la ligne&nbsp;?</td></tr>
<tr><th>4</th><td>Un État existe aussi par le regard des autres.</td><td>Qui le reconnaît, et quel intérêt y trouve-t-il&nbsp;?</td></tr></tbody></table></div>
<div class="def"><b class="t">Du croquis au texte</b><p>Chaque partie de la légende peut devenir un paragraphe. Une phrase d'idée, un lieu précis, un chiffre daté&nbsp;: ton croquis est déjà le plan de ta réponse.</p></div>
<h2>Le vocabulaire du jour</h2>
<dl><div><dt>Figuré</dt><dd>Signe utilisé sur une carte pour représenter une information.</dd></div><div><dt>Légende</dt><dd>Liste organisée qui explique les figurés.</dd></div><div><dt>Croquis</dt><dd>Carte simplifiée qui démontre une idée, sur un fond réel.</dd></div><div><dt>Schéma</dt><dd>Dessin encore plus simple, sans fond précis.</dd></div><div><dt>Nomenclature</dt><dd>Ensemble des noms écrits sur la carte.</dd></div><div><dt>Seuil</dt><dd>Valeur à partir de laquelle on change de catégorie.</dd></div></dl>`,
i0($, C) {
  const ch = {}; let titre = null; EL.forEach(e => ch[e.id] = { f: "", p: "" });
  const POS = { prod: [["Arabie saoudite", 46, 23.6], ["Iran", 54.5, 32], ["Irak", 44, 31.6], ["Koweït", 47.6, 29.3], ["Émirats arabes unis", 54.3, 23.6], ["Qatar", 51.2, 25.3]], ormuz: [[56.45, 26.55]], bases: [[50.6, 26.1], [51.3, 25.1], [47.9, 29.1]], iles: [[55.15, 26.05]] };
  const L = { route: [[49.3, 28.6], [51.3, 27.2], [53.5, 26], [55.4, 26], [56.45, 26.55], [57, 25.6], [59.3, 24.3], [61.6, 23.2]], tubes: [[[49.7, 25.9], [44, 24.7], [38.1, 24.1]], [[53.6, 23.8], [56.3, 25.15]]], rival: [[47.6, 26.6], [51.8, 29.6]] }, COL = { prod: "#a8703a", ormuz: "#ffffff", route: "#7aa2ff", tubes: "#5fc98a", bases: "#ff6b6b", iles: "#ff6b6b", rival: "#ff6b6b" };
  const dess = () => {
    const t = {}; if (ch.prod.f === "surface") POS.prod.forEach(q => t[q[0]] = "#80562f"); const s = C.region($("cq-carte"), "golfe", "Ton croquis du golfe Persique", { teinte: t }), d = s.querySelector("defs");
    ["route", "tubes", "rival"].forEach(k => { const m = C.el("marker", { id: "fl-" + k, viewBox: "0 0 10 10", refX: 7, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto-start-reverse" }); m.append(C.el("path", { d: "M0,0L10,5L0,10z", fill: COL[k] })); d.append(m); });
    const ligne = (pts, k, deux) => { const e = C.el("path", { d: "M" + pts.map(q => s.pt(...q).map(v => v.toFixed(1)).join(",")).join("L"), fill: "none", stroke: COL[k], "stroke-width": k === "tubes" ? 3 : 5, "stroke-linejoin": "round", "marker-end": `url(#fl-${k})` }); if (k === "tubes") e.setAttribute("stroke-dasharray", "8 5"); if (deux) e.setAttribute("marker-start", `url(#fl-${k})`); s.append(e); };
    const point = (q, k) => { const [x, y] = s.pt(...q); if (k === "bases") s.append(C.el("path", { d: `M${x},${y - 9}l8,15h-16z`, fill: COL[k], stroke: "#fff" })); else if (k === "ormuz") s.append(C.el("circle", { cx: x, cy: y, r: 12, fill: "none", stroke: "#fff", "stroke-width": 4 })); else s.append(C.el("circle", { cx: x, cy: y, r: 6, fill: COL[k], stroke: "#fff", "stroke-width": 1.5 })); };
    const surface = (q, k) => { const [x, y] = s.pt(...q); s.append(C.el("circle", { cx: x, cy: y, r: 34, fill: COL[k], "fill-opacity": .35 })); };
    EL.forEach(e => { const f = ch[e.id].f; if (!f) return; if (e.id === "prod") { if (f === "point") POS.prod.forEach(q => { const [x, y] = s.pt(q[1], q[2]); s.append(C.el("circle", { cx: x, cy: y, r: 8, fill: COL.prod, stroke: "#fff" })); }); if (f === "ligne") ligne(POS.prod.slice(0, 3).map(q => [q[1], q[2]]), "tubes"); return; }
      const lin = e.f === "ligne", pts = POS[e.id] || (e.id === "tubes" ? [L.tubes[0][1]] : [L[e.id][lin ? 1 : 0]]);
      if (f === "ligne") { if (e.id === "tubes") L.tubes.forEach(x => ligne(x, "tubes")); else if (lin) ligne(L[e.id], e.id, e.id === "rival"); else ligne([[pts[0][0] - 2, pts[0][1]], [pts[0][0] + 2, pts[0][1]]], "rival"); } else pts.forEach(q => f === "point" ? point(q, e.id) : surface(q, e.id)); });
    [["Iran", 55.5, 31], ["Arabie saoudite", 44.6, 22.3], ["Irak", 43.4, 32.5], ["Oman", 57.2, 21.7], ["Émirats", 54.2, 22.9], ["Qatar", 50.2, 24.2], ["Égypte", 35, 27.2]].forEach(x => s.nom(x[0], x[1], x[2], "fort")); s.nom("mer Rouge", 36.6, 22.4, "eau");
    s.append(C.el("path", { d: "M868,58V26M868,20l-7,13h14z", fill: "#fff", stroke: "#fff", "stroke-width": 2 })); C.etiq(s, 868, 76, "N", "fort"); const u = s.pt(34, 21), k = 500 / (111.32 * Math.cos(21 * Math.PI / 180)), v = s.pt(34 + k, 21); s.append(C.el("path", { d: `M${u[0]},${u[1] - 6}v6H${v[0]}v-6`, class: "regle" })); C.etiq(s, (u[0] + v[0]) / 2, u[1] - 9, "500 km");
  };
  EL.forEach(e => { const d = document.createElement("div"); d.className = "cq"; d.innerHTML = `<p>${e.n}</p><select aria-label="Figuré : ${e.n}"><option value="">Figuré…</option>${Object.keys(FIG).map(k => `<option value="${k}">${FIG[k]}</option>`).join("")}</select><select aria-label="Partie : ${e.n}"><option value="">Partie…</option>${[1, 2, 3].map(k => `<option value="${k}">${PART[k]}</option>`).join("")}</select><div class="av" hidden></div>`;
    const [a, b] = d.querySelectorAll("select"); a.onchange = () => { ch[e.id].f = a.value; dess(); }; b.onchange = () => { ch[e.id].p = b.value; }; e.av = d.querySelector(".av"); $("cq").append(d); });
  const TI = [["a", "Le golfe Persique", "C'est un lieu, pas une idée. Le correcteur ne sait pas ce que tu veux démontrer."], ["b", "Le golfe Persique : un espace riche en énergie, dépendant d'un passage étroit et disputé", "Très bon titre : il annonce les trois parties de la légende."], ["c", "Pourquoi l'Iran a raison dans la crise d'Ormuz", "Ce titre prend parti. Un croquis démontre une situation, il ne plaide pas pour un camp."]];
  C.boutons($("cq-titre"), TI.map(t => [t[0], t[1]]), null, k => { titre = k; $("cq-ta").textContent = TI.find(t => t[0] === k)[2]; });
  $("cq-v").onclick = () => { let ok = 0; EL.forEach(e => { const c = ch[e.id], bf = c.f === e.f, bp = +c.p === e.p; ok += bf + bp; e.av.hidden = false; e.av.innerHTML = (bf ? '<span class="vert">Figuré bien choisi.</span> ' : `<span class="rouge">Figuré à revoir${c.f ? "" : " (non choisi)"}.</span> ${e.a} `) + (bp ? '<span class="vert">Bonne partie.</span>' : `<span class="rouge">Partie attendue :</span> ${PART[e.p]}.`); });
    if (titre === "b") ok++; $("cq-s").textContent = `${ok} / 15`; $("cq-fin").hidden = false; const ic = { surface: c => `<rect x="2" y="2" width="30" height="14" fill="${c}"/>`, point: c => `<circle cx="17" cy="9" r="6" fill="${c}" stroke="#fff"/>`, ligne: c => `<path d="M2,9H26M24,4l7,5l-7,5z" stroke="${c}" stroke-width="3" fill="${c}"/>` };
    $("cq-leg").innerHTML = [1, 2, 3].map(k => `<div><h4>${PART[k]}</h4>${EL.filter(e => e.p === k).map(e => `<div><svg viewBox="0 0 34 18" aria-hidden="true">${ic[e.f](COL[e.id])}</svg>${e.n}</div>`).join("")}</div>`).join(""); };
  dess();
},
i1($, C) {
  const s = C.base($("fam"), 900, 190, "Les trois familles de figurés"), T = (x, y, t, c) => C.etiq(s, x, y, t, c);
  s.append(C.el("rect", { x: 60, y: 30, width: 90, height: 60, fill: "#a8703a" }), C.el("rect", { x: 165, y: 30, width: 90, height: 60, fill: s.hach })); T(157, 122, "Les surfaces", "fort"); T(157, 146, "pays, régions, mers"); T(157, 166, "« où cela s'étend »", "eau");
  s.append(C.el("circle", { cx: 385, cy: 60, r: 14, fill: "#f2c063" }), C.el("path", { d: "M450,42l18,34h-36z", fill: "#ff6b6b" }), C.el("rect", { x: 498, y: 46, width: 28, height: 28, fill: "#7aa2ff" })); T(452, 122, "Les points et symboles", "fort"); T(452, 146, "villes, bases, détroits, îles"); T(452, 166, "« où cela se trouve »", "eau");
  s.append(C.el("path", { d: "M650,75C700,30 760,30 800,55", fill: "none", stroke: "#7aa2ff", "stroke-width": 6 }), C.el("path", { d: "M792,42l24,20l-30,4z", fill: "#7aa2ff" }), C.el("path", { d: "M650,95H820", stroke: "#ff6b6b", "stroke-width": 4, "stroke-dasharray": "10 6" })); T(742, 122, "Les lignes et flèches", "fort"); T(742, 146, "flux, frontières, tensions"); T(742, 166, "« ce qui relie ou sépare »", "eau");
  const d = C.RES.petrole[4], maj = () => { const v = +$("se-c").value, l = Object.keys(d).filter(n => d[n] >= v); C.monde($("se-carte"), "Producteurs de pétrole au-dessus du seuil", { couleur: n => l.includes(n) ? "#c98a3a" : null }); $("se-o").textContent = `${v} million${v > 1 ? "s" : ""} de barils par jour`; $("se-txt").innerHTML = `<b>${l.length} pays coloré${l.length > 1 ? "s" : ""}</b> : ${l.join(", ")}. ${v <= 3 ? "Message perçu : le pétrole est présent sur plusieurs continents." : v <= 5 ? "Message perçu : quelques grands se détachent." : v <= 9 ? "Message perçu : trois pays dominent le monde." : "Message perçu : les États-Unis sont seuls."}`; };
  $("se-c").oninput = maj; maj();
},
place: { h: "Le grand mélange", p: "Six lieux vus depuis le jour 1, sur une seule carte.", cibles: ["may", "orm", "kos", "mal", "cor", "sah"], jeu: { pts: [
  { id: "orm", n: "Détroit d'Ormuz", c: "Ormuz", p: [56.5, 26.5], t: "Jour 1 : la seule sortie du golfe Persique par la mer." }, { id: "mal", n: "Détroit de Malacca", c: "Malacca", p: [101.5, 2.8], t: "Jour 1 : la route la plus courte entre l'océan Indien et l'Asie de l'Est." }, { id: "may", n: "Mayotte", c: "Mayotte", p: [45.16, -12.8], t: "Jour 2 : un département français dans le canal du Mozambique." }, { id: "cor", n: "La frontière entre les deux Corées", c: "Deux Corées", p: [127, 38.3], t: "Jour 3 : une ligne de cessez-le-feu depuis 1953." },
  { id: "kos", n: "Kosovo", c: "Kosovo", p: [20.9, 42.6], t: "Jour 4 : reconnu par environ 110 États." }, { id: "sah", n: "Sahara occidental", c: "Sahara occidental", p: [-13, 24.5], t: "Jour 4 : territoire non autonome selon l'ONU." }, { id: "pan", n: "Canal de Panama", c: "Panama", p: [-79.7, 9.1], t: "Jour 1 : il relie l'Atlantique au Pacifique." }, { id: "tai", n: "Taïwan", c: "Taïwan", p: [121, 23.7], t: "Jour 4 : une île revendiquée par la Chine." }] } },
quiz: [
 ["Quel figuré convient le mieux pour montrer une route maritime ?", ["Une surface colorée", "Une flèche", "Un point"], 1, "Un flux va d'un lieu à un autre. L'épaisseur de la flèche peut montrer son importance."],
 ["Quel titre convient à un croquis sur les frontières de l'Europe ?", ["L'Europe", "Les frontières sont-elles méchantes ?", "Des frontières ouvertes à l'intérieur, renforcées à l'extérieur"], 2, "Il annonce une idée que la légende pourra démontrer en deux parties."],
 ["Que signifie le E de TOLE ?", ["Échelle", "Enjeu", "État"], 0, "Titre, orientation, légende, échelle. Sans échelle, on ne peut évaluer aucune distance."],
 ["Jour 1. Pourquoi l'espace maritime français est-il si vaste ?", ["Grâce à la longueur des côtes de l'Hexagone", "Grâce aux îles et territoires d'outre-mer", "Grâce à un accord avec les pays voisins"], 1, "Plus de 96 % de cet espace se trouvent outre-mer, dont près de la moitié en Polynésie."],
 ["Jour 1. Pourquoi extraire un minerai ne suffit-il pas à dominer son marché ?", ["Parce que les mines s'épuisent en quelques mois", "Parce que les minerais n'ont pas de prix mondial", "Parce que le raffinage peut se faire ailleurs"], 2, "La RD Congo extrait près des trois quarts du cobalt, mais la Chine en est le premier raffineur."],
 ["Jour 2. Une carte au 1/25 000 est à…", ["grande échelle", "petite échelle", "échelle mondiale"], 0, "Elle montre un petit territoire avec beaucoup de détails."],
 ["Jour 2. Quel principe les Comores invoquent-elles à propos de Mayotte ?", ["La liberté de navigation", "L'intégrité territoriale", "Le droit de veto"], 1, "Face à elles, la France invoque le choix des habitants."],
 ["Jour 3. L'espace Schengen a supprimé les contrôles systématiques…", ["entre tous les pays d'Europe", "avec les pays voisins de l'Union", "entre les pays qui en sont membres"], 2, "29 États à la fin de 2026. Le contrôle s'est reporté sur les frontières extérieures."],
 ["Jour 4. Lequel de ces territoires est État observateur à l'ONU ?", ["La Palestine", "Taïwan", "Le Kosovo"], 0, "Depuis 2012. Taïwan et le Kosovo n'ont pas ce statut."],
 ["Une carte n'utilise aucun chiffre faux. Peut-elle quand même tromper ?", ["Non, des chiffres exacts donnent toujours une carte neutre", "Oui, par le choix des seuils, des couleurs ou du cadrage", "Oui, mais seulement si elle est dessinée à la main"], 1, "C'est toute l'idée du module : une carte est un choix. Il faut lire la légende avant de croire l'image."]],
ecrire: { h: "Du croquis au texte", q: "Montre que le golfe Persique est un espace riche, mais fragile.", c: "Réponds en 8 à 10 lignes. Suis les trois parties de ta légende.", ph: "Le golfe Persique concentre d'abord…", crit: ["J'écris une phrase d'idée pour chaque partie.", "Je cite au moins deux lieux précis.", "Je donne au moins un chiffre, avec sa date.", "Je nomme au moins deux acteurs.", "Je reste neutre : j'explique, je ne prends pas parti."],
 modele: "Le golfe Persique est d'abord un espace riche en énergie : l'Arabie saoudite, l'Irak, l'Iran, les Émirats arabes unis et le Koweït font partie des dix premiers producteurs de pétrole en 2025, et le Qatar exporte beaucoup de gaz. Mais cette richesse dépend de flux qui passent par un point étroit, le détroit d'Ormuz, large de 39 km. Début 2025, environ 21 millions de barils le franchissaient chaque jour ; les oléoducs vers Yanbu et Fujaïrah ne peuvent en dévier qu'une partie. Enfin, c'est un espace de tensions. L'Iran et l'Arabie saoudite rivalisent pour l'influence régionale, les États-Unis y disposent de bases, et des îles sont disputées entre l'Iran et les Émirats. La crise de 2026 l'a montré : quand le détroit se ferme, l'effet se ressent jusqu'en Asie." },
sources: `<li>Pétrole, détroit d'Ormuz et oléoducs&nbsp;: mêmes sources que le jour 1 (EIA, USAFacts, Enerdata).</li><li>Rappels des jours 2 à 4&nbsp;: voir la page «&nbsp;Sources&nbsp;» de chaque jour.</li><li>Méthode du croquis&nbsp;: rédaction originale, d'après les usages des classes de lycée.</li>`
};
})();
