/* Cartes de la routine « Géopolitique » : tracés calculés à partir de Natural Earth (domaine public). */
(function () {
"use strict";
const NS = "http://www.w3.org/2000/svg", G = window.GEO, F = window.FONDS;
const el = (n, a, t) => { const e = document.createElementNS(NS, n); for (const k in a || {}) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; return e; };
const fr = (x, d) => Number(x).toLocaleString("fr-FR", { minimumFractionDigits: d || 0, maximumFractionDigits: d == null ? 1 : d });
const calme = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const ZONES = G.feature(F.zones, F.zones.objects.z).features;
// bases britanniques de Chypre : pas de zone économique propre, on les rattache à l'île
ZONES.forEach(f => { if (/^(Akrotiri|Dhekelia)$/.test(f.properties.t)) f.properties = { s: "Chypre", t: "", l: 0, a: f.properties.a }; });
// chaque polygone : le plus grand anneau dehors, les autres dedans, dans le sens attendu ; anneaux minuscules écartés
ZONES.forEach(f => { const g = f.geometry, T = 4 * Math.PI, A = r => G.geoArea({ type: "Polygon", coordinates: [r] }), m = r => { const a = A(r); return Math.min(a, T - a); };
  g.coordinates = (g.type === "Polygon" ? [g.coordinates] : g.coordinates).map(c => { const v = c.map(r => [m(r), r]).filter(x => x[0] > 4e-6).sort((x, y) => y[0] - x[0]).map(x => x[1]); v.forEach((r, i) => { if ((A(r) > T / 2) !== (i > 0)) r.reverse(); }); return v; }).filter(v => v.length && (v.length < 2 || m(v[0]) > 5e-5)); g.type = "MultiPolygon"; });
const PAYS = G.feature(F.monde, F.monde.objects.countries).features;

// Territoires hachurés : non membres de l'ONU ou statut contesté
const STATUT = {
  "Crimée": "annexée par la Russie en 2014. L'Assemblée générale de l'ONU a affirmé la même année qu'elle fait partie de l'Ukraine.",
  "Taïwan": "gouverné séparément depuis 1949, revendiqué par la Chine. Non membre de l'ONU ; une douzaine d'États le reconnaissent.",
  "Kosovo": "indépendance proclamée en 2008, reconnue par une centaine d'États, refusée notamment par la Serbie.",
  "Palestine": "État observateur à l'ONU depuis 2012, reconnu par une grande majorité d'États, mais pas par tous.",
  "Sahara occidental": "territoire non autonome selon l'ONU, contrôlé en grande partie par le Maroc et revendiqué par le Front Polisario.",
  "Chypre du Nord": "autoproclamée en 1983, reconnue seulement par la Turquie.",
  "Somaliland": "a proclamé son indépendance de la Somalie en 1991. Israël est le premier État de l'ONU à l'avoir reconnu, en décembre 2025."
};
const NOTE = "Fond de carte : Natural Earth, tracé simplifié. Hachures : territoires non membres de l'ONU ou au statut contesté. À cette échelle, d'autres litiges (Cachemire, Golan…) ne se voient pas : une carte ne tranche jamais un conflit.";

let num = 0;
function base(boite, L, H, titre) {
  boite.textContent = "";
  const id = "h" + (++num), s = el("svg", { viewBox: `0 0 ${L} ${H}`, role: "img", "aria-label": titre, class: L < 700 ? "carte petit" : "carte" });
  const d = el("defs"), p = el("pattern", { id, width: 5, height: 5, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
  p.append(el("rect", { width: 5, height: 5, fill: "#39425a" }), el("rect", { width: 2, height: 5, fill: "#8f9ab8" })); d.append(p);
  const lt = el("pattern", { id: id + "z", width: 6, height: 6, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }); lt.append(el("rect", { width: 2, height: 6, fill: "#0b1220", opacity: .62 })); d.append(lt);
  s.append(d, el("rect", { width: L, height: H, class: "mer" })); boite.append(s); s.hach = `url(#${id})`; s.litige = `url(#${id}z)`; return s;
}
function pays(s, proj, o) {
  o = o || {}; const path = G.geoPath(proj), g = el("g", { class: "terres" });
  if (o.grille !== false) s.append(el("path", { d: path(G.geoGraticule10()), class: "grille" }));
  if (o.zones) { const z = el("g", { class: "zones" }); ZONES.forEach(f => { const d = path(f), q = f.properties; if (!d) return; const e = el("path", { d, class: "zone" }), c = o.zones(q); if (c) { e.style.fill = c; e.classList.add("puiss"); } e.dataset.s = q.s; e.dataset.t = q.t;
      if (o.clicZone) { e.classList.add("clic"); e.addEventListener("click", () => { s.querySelectorAll(".choisi").forEach(x => x.classList.remove("choisi")); e.classList.add("choisi"); o.clicZone(q); }); } z.append(e); if (q.l) z.append(el("path", { d, fill: s.litige, "pointer-events": "none" })); }); s.append(z); }
  PAYS.forEach(f => {
    const d = path(f); if (!d) return; const n = f.properties.n, e = el("path", { d, class: "pays" });
    if (STATUT[n]) e.style.fill = s.hach; if (o.teinte && o.teinte[n]) e.style.fill = o.teinte[n];
    if (o.clic) { e.classList.add("clic"); e.addEventListener("click", () => { s.querySelectorAll(".choisi").forEach(x => x.classList.remove("choisi")); e.classList.add("choisi"); o.clic(n, f); }); }
    g.append(e);
  }); s.append(g); return path;
}
const boutons = (boite, liste, actif, fn) => { boite.textContent = ""; liste.forEach(([k, t]) => { const b = document.createElement("button"); b.type = "button"; b.className = "puce"; b.textContent = t; b.setAttribute("aria-pressed", k === actif); b.onclick = () => { boite.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); fn(k); }; boite.append(b); }); };
const etiq = (s, x, y, t, c, a) => { const e = el("text", { x, y, class: "etq " + (c || ""), "text-anchor": a || "middle" }, t); s.append(e); return e; };

/* 1. Quatre points de vue sur le même monde, terres et mers */
const COUL = { "États-Unis": "#4583c9", "France": "#f0b73c", "Royaume-Uni": "#d4608c", "Russie": "#8d6abb", "Chine": "#c9503f", "Japon": "#e6a18e", "Inde": "#2f9c95", "Australie": "#55a463", "Brésil": "#93a83a" };
const DIFF = { "Mayotte": "Les Comores revendiquent Mayotte.", "Tromelin": "Maurice revendique cet îlot.", "Glorieuses": "Madagascar revendique ces îles.", "Juan de Nova": "Madagascar revendique cette île.", "Europa": "Madagascar revendique cette île.", "Bassas da India": "Madagascar revendique cet atoll.", "Matthew et Hunter": "Le Vanuatu revendique ces îlots.",
  "îles Malouines": "L'Argentine revendique ces îles.", "Géorgie du Sud": "L'Argentine revendique cette île.", "Îles Sandwich du Sud": "L'Argentine revendique ces îles.", "archipel des Chagos": "Un traité de 2025 prévoit de rendre l'archipel à Maurice ; il n'était pas en vigueur en décembre 2026.", "îles Kouriles du Sud": "Le Japon revendique ces îles.", "Crimée": "Annexée par la Russie en 2014, ukrainienne selon l'Assemblée générale de l'ONU.", "îles Paracels": "Le Viêt Nam et Taïwan les revendiquent aussi.", "îles Senkaku": "La Chine et Taïwan revendiquent ces îles.", "Okinotorishima": "La Chine et la Corée du Sud estiment que ce récif est trop petit pour donner droit à une zone de 200 milles.", "île Wake": "Les îles Marshall revendiquent cet atoll.", "île de la Navasse": "Haïti revendique cette île.", "mer de Chine méridionale": "Plusieurs États riverains, dont la Chine, revendiquent ces îlots.", "Caraïbes": "Plusieurs États revendiquent ces récifs." };
const surf = k => k >= 950 ? fr(k / 1000, 1) + (k >= 1950 ? " millions" : " million") + " de km²" : k < 10 ? "moins de 10 000 km²" : fr(k < 100 ? k : Math.round(k / 10) * 10, 0) + " 000 km²";
const direZone = q => `<b>${q.s}${q.t ? ", " + q.t : ""}</b> : zone maritime d'environ ${surf(q.a)}.${q.l ? " <b>Disputée.</b> " + (DIFF[q.t] || (STATUT[q.s] ? "Statut du territoire : " + STATUT[q.s] : "")) : ""}`;
const TOT = {}; ZONES.forEach(f => { TOT[f.properties.s] = (TOT[f.properties.s] || 0) + f.properties.a / 1000; });
const VUES = {
  egale: ["À surfaces égales", "<b>Ce qu'elle montre :</b> les vraies proportions, sur terre comme en mer. <b>Ce qu'elle fausse :</b> les formes, un peu étirées ou aplaties. <b>L'effet :</b> l'Afrique retrouve sa taille, et la France apparaît dans presque tous les océans."],
  mercator: ["Mercator", "<b>Ce qu'elle montre :</b> les formes et les angles. Mercator l'a conçue en 1569 pour les marins. <b>Ce qu'elle fausse :</b> les surfaces, énormes près des pôles. <b>L'effet :</b> l'Arctique russe et canadien écrase les mers tropicales, donc l'outre-mer français."],
  pacifique: ["Centrée sur le Pacifique", "<b>Ce qu'elle montre :</b> des îles minuscules commandent des mers immenses. Les États-Unis et la France y sont deux grandes puissances. <b>Ce qu'elle cache :</b> l'Atlantique, coupé en deux. <b>L'effet :</b> l'Hexagone n'est plus qu'un bord de carte."],
  pole: ["Vue du pôle Nord", "<b>Ce qu'elle montre :</b> la Russie, l'Alaska, le Canada, le Groenland et la Norvège se partagent presque tout le tour de l'océan Arctique. <b>Ce qu'elle cache :</b> l'hémisphère Sud. <b>L'effet :</b> on comprend pourquoi l'Arctique intéresse autant d'États."]
};
const REPL = [["États-Unis", -99, 39], ["Russie", 96, 62], ["Chine", 103, 35], ["Inde", 78.5, 21], ["Brésil", -52, -10], ["France", 0, 47], ["Australie", 134, -25], ["Japon", 146, 38.5], ["R.-Uni", -13, 58]];
// Surfaces en millions de km² : [terres, zones maritimes estimées par cette carte]
const TM = { "États-Unis": 9.5, "France": .67, "Australie": 7.7, "Russie": 17.1, "Royaume-Uni": .24, "Japon": .38, "Brésil": 8.5, "Inde": 3.3, "Chine": 9.6 };
function vues(boite, choix, texte, modes, compar, suivre) {
  const lien = n => { if (!MERS[n] || !suivre) return; suivre(n); const b = document.createElement("button"); b.type = "button"; b.className = "lien"; b.textContent = "Voir ses mers en détail"; b.onclick = () => document.getElementById("f-titre").scrollIntoView({ block: "start" }); texte.append(" ", b); };
  let k = "egale", mer = "oui", s;
  const dess = () => {
    const L = 900, H = k === "pole" ? 560 : k === "mercator" ? 600 : 440; s = base(boite, L, H, "Carte du monde : " + VUES[k][0]);
    let p;
    if (k === "mercator") p = G.geoMercator().scale(L / (2 * Math.PI)).translate([L / 2, 385]).rotate([-11, 0]).clipExtent([[0, 0], [L, H]]);
    else if (k === "pole") { p = G.geoAzimuthalEqualArea().rotate([-10, -90]).clipAngle(80).scale(214).translate([L / 2, H / 2]).precision(.2); }
    else p = G.geoEqualEarth().rotate([k === "pacifique" ? -160 : -11, 0]).fitExtent([[6, 6], [L - 6, H - 6]], { type: "Sphere" });
    if (k === "pole") s.append(el("circle", { cx: L / 2, cy: H / 2, r: 214 * 2 * Math.sin(40 * Math.PI / 180), class: "disque" }));
    pays(s, p, { teinte: COUL, zones: mer === "oui" ? q => COUL[q.s] : null, clicZone: q => { texte.innerHTML = direZone(q); lien(q.s); }, clic: n => { texte.innerHTML = `<b>${n}</b>${STATUT[n] ? " : " + STATUT[n] : TOT[n] && COUL[n] ? ` : environ ${fr(TOT[n], 1)} millions de km² de zones maritimes.` : ""}`; lien(n); } });
    REPL.forEach(([t, x, y]) => { if (k === "pole" && y < 0) return; const q = p([x, y]); etiq(s, q[0], q[1] + 5, t, "fort"); });
    texte.innerHTML = mer === "oui" ? VUES[k][1] : "<b>Terres seules.</b> C'est la carte habituelle. La France, le Royaume-Uni et le Japon y paraissent minuscules. Remets les mers et compare.";
  };
  boutons(choix, Object.keys(VUES).map(x => [x, VUES[x][0]]), k, x => { k = x; dess(); }); boutons(modes, [["oui", "Terres et mers"], ["non", "Terres seules"]], mer, x => { mer = x; dess(); }); dess();
  const tot = TOT;
  Object.keys(TM).sort((a, b) => tot[b] - tot[a]).forEach(n => { const d = document.createElement("div"), l = v => v / 17.1 * 100; d.className = "tm"; d.innerHTML = `<b>${n}</b><span class="tb"><i style="width:${l(TM[n])}%;background:#6b7590"></i><em>${fr(TM[n], TM[n] < 1 ? 2 : 1)}</em></span><span class="tb"><i style="width:${l(tot[n])}%;background:${COUL[n]}"></i><em>${fr(tot[n], 1)}</em></span>`; compar.append(d); });
}

/* 1 bis. Les mers de chaque puissance. Groupe : [nom, zones, longitude, latitude, ancrage, texte, surface officielle s'il y en a une] */
const MERS = {
"France": { t: "La France des mers", c: -50, monde: 1, i: "Avec environ <b>10,2 millions de km²</b>, la France a le deuxième espace maritime du monde après les États-Unis, selon les chiffres officiels français. C'est environ 18 fois la surface de l'Hexagone, et plus de 96 % se trouvent outre-mer.",
  n: "Surfaces officielles au 26 janvier 2023 (limitesmaritimes.gouv.fr), en millions de km², sans l'extension du plateau continental ni la Terre Adélie. Avec cette extension, le total atteint 10,9 millions : selon ce que l'on compte, la France est classée première ou deuxième. Même un classement est un point de vue.", g: [
  ["Polynésie française", ["Polynésie française"], -143, -16, "middle", "118 îles réparties sur une mer plus vaste que l'Union européenne.", 4793620],
  ["Terres australes", ["îles Crozet", "îles Kerguelen", "îles Saint-Paul et Amsterdam"], 62, -56, "middle", "Kerguelen, Crozet, Saint-Paul et Amsterdam : aucun habitant permanent, mais des scientifiques, des légines à pêcher et une zone aussi vaste que l'Iran.", 1649341],
  ["Nouvelle-Calédonie", ["Nouvelle-Calédonie", "Matthew et Hunter"], 164, -30, "middle", "Une position clé entre l'Australie et le Pacifique, d'importantes réserves de nickel, et une forte question politique : l'avenir du territoire est débattu. Le Vanuatu revendique les îlots Matthew et Hunter.", 1364591],
  ["Réunion, Mayotte, Éparses", ["La Réunion", "Mayotte", "Tromelin", "Glorieuses", "Juan de Nova", "Europa", "Bassas da India"], 58, -29, "middle", "De part et d'autre de Madagascar. Plusieurs de ces îles sont revendiquées par Madagascar, Maurice ou les Comores.", 1021447],
  ["Clipperton", ["Clipperton"], -109.2, 4.4, "middle", "Un atoll inhabité au large du Mexique : moins de 10 km² de terre, plus de 430 000 km² de mer.", 436431],
  ["Hexagone et Corse", ["France hexagonale et Corse"], 10, 47, "start", "La France « habituelle » : une toute petite partie de l'ensemble.", 371096],
  ["Wallis-et-Futuna", ["Wallis-et-Futuna"], -177, -7.5, "middle", "Au cœur du Pacifique, entre Fidji et Samoa.", 262563],
  ["Antilles", ["Guadeloupe et îles du Nord", "Martinique"], -55, 17, "start", "La Guadeloupe, la Martinique, Saint-Martin et Saint-Barthélemy, dans un archipel partagé entre de nombreux États.", 143642],
  ["Guyane", ["Guyane"], -46.5, 7, "start", "Sur le continent sud-américain : la France y a le Brésil pour voisin, sur terre et en mer.", 131506],
  ["Saint-Pierre-et-Miquelon", ["Saint-Pierre-et-Miquelon"], -61, 47, "end", "Un cas d'école : en 1992, un tribunal arbitral n'a accordé à la France qu'une petite zone prolongée d'un couloir étroit, entourée par celle du Canada.", 12387]] },
"Royaume-Uni": { t: "Le Royaume-Uni des mers", c: -30, monde: 1, i: "Il reste de l'Empire britannique un chapelet d'îles, surtout dans l'Atlantique. Elles donnent au Royaume-Uni une zone maritime plus de vingt fois plus grande que ses terres. Une bonne part est contestée par l'Argentine ou promise à Maurice.", g: [
  ["Géorgie du Sud et Sandwich", ["Géorgie du Sud", "Îles Sandwich du Sud"], -22, -61.5, "start", "Pas de population permanente, mais des pêcheries surveillées. L'Argentine revendique ces îles."],
  ["Îles Britanniques", ["", "Gibraltar"], -13, 57, "end", "La Grande-Bretagne, l'Irlande du Nord et les îles voisines. La mer du Nord y fournit du pétrole, du gaz et du vent pour les éoliennes. Gibraltar, revendiqué par l'Espagne, n'y ajoute presque rien, mais surveille l'entrée de la Méditerranée."],
  ["Îles Pitcairn", ["îles Pitcairn"], -127, -33, "middle", "Quelques dizaines d'habitants, au milieu du Pacifique Sud."],
  ["Tristan da Cunha", ["Tristan da Cunha"], -5, -43, "start", "L'une des îles habitées les plus isolées du monde."],
  ["Chagos", ["archipel des Chagos"], 72, 3.5, "middle", "Diego Garcia abrite une base commune avec les États-Unis. Un traité de 2025 prévoit de rendre l'archipel à Maurice ; il n'était pas en vigueur en décembre 2026."],
  ["Malouines", ["îles Malouines"], -66, -53.5, "end", "Revendiquées par l'Argentine, qui les a envahies en 1982 avant d'être vaincue par le Royaume-Uni."],
  ["Antilles britanniques", ["îles Caïmans", "îles Turques-et-Caïques", "îles Vierges britanniques", "Anguilla", "Montserrat"], -84, 14.5, "end", "Caïmans, Turques-et-Caïques, Vierges britanniques, Anguilla et Montserrat. Plusieurs sont aussi des centres financiers."],
  ["Bermudes", ["Bermudes"], -59, 33, "start", "Un archipel isolé face à la côte est des États-Unis."],
  ["Sainte-Hélène", ["Sainte-Hélène"], 0, -16, "start", "L'île où Napoléon a été exilé et où il est mort en 1821."],
  ["Ascension", ["île de l'Ascension"], -8, -7, "start", "Une escale militaire entre l'Europe et l'Atlantique Sud."]] },
"États-Unis": { t: "Les États-Unis des mers", c: -140, monde: 1, i: "Première zone maritime du monde. Elle s'étend surtout dans le Pacifique, où des îles parfois inhabitées relient la Californie aux portes de l'Asie. Les États-Unis n'ont pourtant pas ratifié la convention de 1982 : ils ont proclamé leur zone de 200 milles eux-mêmes, en 1983.", g: [
  ["Alaska", ["Alaska"], -172, 50, "end", "La plus vaste, riche en poissons, avec la Russie pour voisine et un accès direct à l'Arctique."],
  ["Hawaï, Midway, Johnston", ["Hawaï", "îles Midway", "Atoll Johnston"], -150, 34, "end", "Hawaï abrite le commandement militaire américain pour toute la région indo-pacifique."],
  ["Côtes des 48 États", [""], -98, 40, "middle", "Trois façades : Atlantique, Pacifique et golfe du Mexique, officiellement appelé « golfe d'Amérique » par les États-Unis depuis 2025."],
  ["Palmyra, Jarvis, Howland, Baker", ["Palmyra et Kingman", "île Jarvis", "Howland et Baker"], -150, 11.5, "start", "Des îlots sans population permanente, en grande partie classés en réserve marine."],
  ["Guam et Mariannes", ["Guam", "îles Mariannes du Nord"], 160, 6, "end", "Guam est une grande base militaire, à portée de Taïwan et de la mer de Chine méridionale."],
  ["Samoa américaines", ["Samoa américaines"], -170, -21, "middle", "Le seul territoire américain habité au sud de l'équateur."],
  ["Wake", ["île Wake"], 159, 22.5, "end", "Un atoll militaire, revendiqué par les îles Marshall."],
  ["Porto Rico et Caraïbes", ["Porto Rico", "îles Vierges des États-Unis", "île de la Navasse"], -62, 25, "start", "Porto Rico, les îles Vierges des États-Unis et la petite île de la Navasse, revendiquée par Haïti."]] },
"Russie": { t: "La Russie des mers", c: 100, pole: 62, i: "Une très longue façade, mais peu commode : une partie est prise par les glaces, et la Baltique comme la mer Noire débouchent sur des détroits tenus par d'autres. L'accès aux mers libres est un vieux souci de la Russie.", g: [
  ["Arctique, Pacifique, Baltique, mer Noire", [""], 95, 63, "middle", "La façade arctique est la plus longue. Le réchauffement y ouvre peu à peu une route maritime entre l'Asie et l'Europe."],
  ["Kouriles du Sud", ["îles Kouriles du Sud"], 150, 38, "end", "Prises en 1945, revendiquées par le Japon. À cause d'elles, les deux pays n'ont toujours pas signé de traité de paix."],
  ["Crimée", ["Crimée"], 34, 41.5, "middle", "Annexée par la Russie en 2014, ukrainienne selon l'Assemblée générale de l'ONU. Elle commande une grande partie de la mer Noire."]] },
"Chine": { t: "La Chine des mers", c: 113, i: "Un pays immense et une zone maritime modeste : le Japon, la Corée du Sud, Taïwan, les Philippines et le Viêt Nam sont tout près. La carte montre les zones calculées depuis les côtes. La Chine revendique bien davantage en mer de Chine méridionale, ce que contestent ses voisins et ce qu'un tribunal arbitral a rejeté en 2016.", g: [
  ["Continent et Hainan", [""], 108, 31, "middle", "De la mer Jaune au golfe du Tonkin. Une grande partie du commerce chinois passe ensuite par le détroit de Malacca."],
  ["Îles Paracels", ["îles Paracels"], 113, 13.6, "middle", "Tenues entièrement par la Chine depuis 1974, revendiquées aussi par le Viêt Nam et Taïwan."]] },
"Japon": { t: "Le Japon des mers", c: 140, i: "Un archipel de quelques grandes îles et de milliers de petites. Certaines, très au large, lui donnent une zone plus de dix fois plus vaste que ses terres.", g: [
  ["Archipel principal et îles du large", [""], 139, 45.8, "middle", "Des grandes îles jusqu'à Minamitori, à près de 2 000 km de Tokyo, où l'on a repéré des terres rares au fond de l'océan."],
  ["Okinotorishima", ["Okinotorishima"], 136, 15.6, "middle", "Quelques rochers protégés par du béton. La Chine et la Corée du Sud jugent qu'un simple rocher ne donne pas droit à une zone de 200 milles."],
  ["Senkaku", ["îles Senkaku"], 122.6, 28.7, "end", "Administrées par le Japon, revendiquées par la Chine, qui les nomme Diaoyu, et par Taïwan."]] },
"Inde": { t: "L'Inde des mers", c: 83, i: "La péninsule avance au milieu des grandes routes entre le Golfe et l'Asie de l'Est. Deux archipels étendent encore cette position.", g: [
  ["Péninsule", [""], 79, 22, "middle", "Deux façades : la mer d'Arabie, vers le Golfe, et le golfe du Bengale, vers l'Asie du Sud-Est."],
  ["Andaman-et-Nicobar", ["îles Andaman-et-Nicobar"], 92, 4.4, "middle", "Un poste avancé à l'entrée du détroit de Malacca, par où passe une grande partie du commerce chinois."],
  ["Lakshadweep", ["Lakshadweep"], 70, 7.4, "middle", "De petits atolls, juste au nord des Maldives."]] },
"Australie": { t: "L'Australie des mers", c: 120, i: "Un continent entouré d'eau, plus des îles lointaines dans trois directions. L'Australie revendique aussi une part de l'Antarctique, non comptée ici.", g: [
  ["Continent et Tasmanie", [""], 134, -25, "middle", "Du gaz au nord-ouest, la Grande Barrière de corail au nord-est."],
  ["Îles Cocos", ["îles Cocos"], 95, -18, "middle", "De petits atolls au milieu de l'océan Indien."],
  ["Macquarie", ["île Macquarie"], 159, -60.5, "middle", "Une île de manchots et de scientifiques, à mi-chemin de l'Antarctique."],
  ["Norfolk", ["Île Norfolk"], 168, -35, "middle", "Une ancienne colonie pénitentiaire, entre la Nouvelle-Calédonie et la Nouvelle-Zélande."],
  ["Heard-et-MacDonald", ["îles Heard-et-MacDonald"], 76, -59.5, "middle", "Des îles volcaniques inhabitées, voisines des Kerguelen françaises : les deux pays y coopèrent contre la pêche illégale."],
  ["Christmas", ["île Christmas"], 106, -5.8, "middle", "Plus proche de l'Indonésie que de l'Australie."],
  ["Mer de Corail", ["Îles de la mer de Corail"], 158, -14, "start", "Des îlots et récifs à l'est de la Grande Barrière."],
  ["Ashmore-et-Cartier", ["Îles Ashmore-et-Cartier"], 123, -8.2, "start", "Des récifs inhabités, face à l'Indonésie et au Timor."]] },
"Brésil": { t: "Le Brésil des mers", c: -40, i: "La marine brésilienne appelle cet espace l'« Amazonie bleue ». Presque tout le pétrole du pays vient de la mer, au large de Rio de Janeiro.", g: [
  ["Côte et îles du large", [""], -52, -10, "middle", "Trois petits ensembles d'îles l'agrandissent vers l'est : Fernando de Noronha, Trindade et le minuscule archipel de Saint-Pierre et Saint-Paul."]] }
};
function mers(o) {
  const NOTE_EST = "En millions de km². Estimations de cette routine, à environ 10 % près : 200 milles autour de chaque côte, ligne médiane entre voisins. Rayures : territoire disputé.";
  function voir(n) {
    const M = MERS[n], col = COUL[n], miennes = ZONES.filter(f => f.properties.s === n), aire = g => g[6] || miennes.filter(f => g[1].includes(f.properties.t)).reduce((x, f) => x + f.properties.a * 1000, 0);
    const L = 900, H = M.monde ? 440 : 500, s = base(o.carte, L, H, M.t + " : carte des zones maritimes"), p = M.pole ? G.geoAzimuthalEqualArea().rotate([-M.c, -M.pole]).clipAngle(90).precision(.2) : G.geoEqualEarth().rotate([-M.c, 0]), T = M.g.map(g => [g, aire(g)]).sort((a, b) => b[1] - a[1]), tot = T.reduce((x, g) => x + g[1], 0), max = T[0][1];
    if (M.monde) p.fitExtent([[6, 6], [L - 6, H - 6]], { type: "Sphere" }); else p.fitExtent([[70, 46], [L - 70, H - 46]], { type: "FeatureCollection", features: miennes }).clipExtent([[0, 0], [L, H]]);
    o.titre.textContent = M.t; o.intro.innerHTML = M.i; o.note.textContent = M.n || NOTE_EST; o.barres.textContent = ""; o.barres.style.setProperty("--c", col); [...o.choix.children].forEach(b => b.setAttribute("aria-pressed", b.textContent === n));
    const noms = [], montre = i => { const [g, a] = T[i]; s.querySelectorAll(".zone.puiss").forEach(z => z.classList.toggle("vif", g[1].includes(z.dataset.t))); noms.forEach((e, j) => e.classList.toggle("or", j === i)); [...o.barres.children].forEach((b, j) => b.setAttribute("aria-pressed", j === i));
      o.texte.innerHTML = `<b>${g[0]} : ${g[6] ? fr(a, 0) + " km²" : "environ " + surf(a / 1000)}${T.length > 1 ? `, soit ${a / tot < .01 ? "moins de 1" : fr(a / tot * 100, 0)} % du total` : ""}.</b> ${g[5]}`; };
    pays(s, p, { teinte: { [n]: col }, zones: q => q.s === n ? col : null, clicZone: q => { const i = T.findIndex(([g]) => q.s === n && g[1].includes(q.t)); if (i >= 0) montre(i); else if (MERS[q.s]) voir(q.s); else o.texte.innerHTML = direZone(q); }, clic: x => { if (MERS[x] && x !== n) voir(x); } });
    T.forEach(([g, a], i) => { const q = p([g[2], g[3]]), e = etiq(s, q[0], q[1] + 4, g[0], "", g[4]); noms.push(e);
      const b = document.createElement("button"); b.type = "button"; b.className = "fb"; b.innerHTML = `<span>${g[0]}</span><i style="width:${Math.max(.6, a / max * 100)}%"></i><em>${fr(a / 1e6, 2)}</em>`; b.onclick = () => montre(i); o.barres.append(b); });
    montre(0);
  }
  boutons(o.choix, Object.keys(MERS).map(n => [n, n]), "France", voir); voir("France"); return voir;
}

/* 2. La vraie taille : on fait glisser un pays sur la carte de Mercator */
const GL = { "Groenland": 2.17, "Russie": 17.1, "RD Congo": 2.34, "France": .55 };
function taille(boite, choix, curseur, texte) {
  let nom = "Groenland"; const L = 900, H = 600, p = G.geoMercator().scale(L / (2 * Math.PI)).translate([L / 2, 385]).rotate([-11, 0]).clipExtent([[0, 0], [L, H]]);
  const s = base(boite, L, H, "Carte de Mercator sur laquelle on fait glisser un pays du nord au sud"); const path = pays(s, p), ombre = el("path", { class: "glisse" }); s.append(ombre);
  let forme, c0;
  const prend = () => { const f = PAYS.find(x => x.properties.n === nom);
    // le plus grand morceau suffit (France métropolitaine, Russie continentale)
    let g = f.geometry; if (g.type === "MultiPolygon") { const A = G.geoPath(G.geoAzimuthalEqualArea().scale(100)); let m = null, a = -1; g.coordinates.forEach(c => { const q = { type: "Polygon", coordinates: c }, ce = G.geoCentroid(q), z = Math.abs(G.geoPath(G.geoAzimuthalEqualArea().rotate([-ce[0], -ce[1]]).scale(100)).area(q)); if (z > a) { a = z; m = q; } }); g = m; }
    forme = g; c0 = G.geoCentroid(g); };
  const bouge = () => { const lat = +curseur.value, a = G.geoRotation([-c0[0], -c0[1]]), b = G.geoRotation([-20, -lat]);
    ombre.setAttribute("d", path({ type: "Polygon", coordinates: forme.coordinates.map(r => r.map(q => b.invert(a(q)))) }) || "");
    const k = 1 / Math.cos(lat * Math.PI / 180) ** 2;
    texte.innerHTML = `<b>${nom}</b> ${Math.abs(lat) < 3 ? "sur l'équateur : ici, Mercator respecte presque les surfaces." : `à ${Math.abs(lat)}° de latitude ${lat < 0 ? "sud" : "nord"} : ici, Mercator multiplie les surfaces par <b>${fr(k, 1)}</b> environ.`} Surface réelle : ${fr(GL[nom], 2)} ${GL[nom] < 2 ? "million" : "millions"} de km² (l'Afrique : environ 30,4).${nom === "France" ? " Il s'agit de l'Hexagone seul, sans l'outre-mer ni les mers." : ""}`; };
  const met = n => { nom = n; prend(); curseur.value = Math.round(Math.min(74, Math.max(-60, c0[1]))); bouge(); };
  boutons(choix, Object.keys(GL).map(n => [n, n]), nom, met); curseur.oninput = bouge; met(nom);
  return () => { // le Groenland descend jusqu'à l'équateur en 7 secondes
    const de = +curseur.value > 10 ? +curseur.value : 74; if (calme()) { curseur.value = 0; bouge(); return; } const t0 = performance.now();
    const pas = t => { const x = Math.min(1, (t - t0) / 7000), y = x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2; curseur.value = Math.round(de * (1 - y)); bouge(); if (x < 1) requestAnimationFrame(pas); }; requestAnimationFrame(pas); };
}

/* 2 bis. Qui a quoi ? Production 2025 des principaux pays, cercles proportionnels */
const RES = {
  petrole: ["Pétrole", "#f2c063", "millions de barils par jour", 84.5, { "États-Unis": 13.6, "Russie": 9.9, "Arabie saoudite": 9.6, "Canada": 5, "Irak": 4.4, "Chine": 4.3, "Brésil": 3.8, "Iran": 3.1, "Émirats arabes unis": 3.1, "Koweït": 2.6 },
    "<b>À quoi il sert :</b> transports, plastiques, engrais, armées. <b>Le rapport de force :</b> cinq pays en produisent la moitié, mais ce sont surtout les exportateurs du Golfe qui dépendent d'un passage étroit. <b>Le piège :</b> être premier producteur ne rend pas invulnérable, car le prix se fixe sur un marché mondial."],
  terres: ["Terres rares", "#d4608c", "milliers de tonnes", 390, { "Chine": 270, "États-Unis": 51, "Australie": 29, "Myanmar": 22, "Thaïlande": 4.8, "Inde": 2.9, "Madagascar": 2.7, "Russie": 2.6, "Brésil": 2 },
    "<b>À quoi elles servent :</b> aimants des éoliennes, des voitures électriques, des missiles et des téléphones. <b>Le rapport de force :</b> la Chine extrait près de 70 % du total et raffine environ 85 % des terres rares destinées aux aimants. En avril 2025, elle a restreint ses exportations : des usines automobiles ont dû ralentir ou s'arrêter à l'étranger. <b>Le piège :</b> elles ne sont pas si rares. Ce qui manque ailleurs, ce sont les usines pour les séparer, coûteuses et polluantes."],
  cobalt: ["Cobalt", "#7aa2ff", "milliers de tonnes", 310, { "RD Congo": 230, "Indonésie": 44, "Russie": 7.7, "Madagascar": 3.9, "Australie": 3.7, "Philippines": 3.7, "Canada": 3.5 },
    "<b>À quoi il sert :</b> batteries et moteurs d'avion. <b>Le rapport de force :</b> la RD Congo extrait près des trois quarts du cobalt mondial. En 2025, elle a suspendu puis limité ses exportations pour faire remonter les prix. <b>Le piège :</b> posséder n'est pas transformer. Le premier raffineur est la Chine, dont des entreprises exploitent aussi des mines congolaises."],
  lithium: ["Lithium", "#5fc98a", "milliers de tonnes", 290, { "Australie": 92, "Chine": 62, "Chili": 56, "Zimbabwe": 28, "Argentine": 23, "Brésil": 12, "Mali": 9.4, "Canada": 5.6 },
    "<b>À quoi il sert :</b> presque toutes les batteries. <b>Le rapport de force :</b> plusieurs pays en produisent, donc aucun ne peut bloquer seul le marché. Le Chili et l'Argentine l'extraient des déserts de sel des Andes. <b>Le piège :</b> l'extraction demande beaucoup d'eau dans des régions arides ; la rivalité oppose aussi les mines aux habitants."]
};
const PT = { "États-Unis": [-98, 39], "Russie": [96, 62], "Canada": [-108, 57], "Chine": [103, 35], "Chili": [-71, -28], "Argentine": [-65, -35] };
function ressources(boite, choix, texte, barres, note) {
  const voir = k => {
    const [nom, col, unite, tot, d, t] = RES[k], L = 900, H = 440, s = base(boite, L, H, "Carte du monde : principaux producteurs, " + nom), p = G.geoEqualEarth().rotate([-11, 0]).fitExtent([[6, 6], [L - 6, H - 6]], { type: "Sphere" });
    const teinte = {}; Object.keys(d).forEach(n => { teinte[n] = "#59637f"; }); pays(s, p, { teinte, clic: n => { texte.innerHTML = d[n] ? `<b>${n}</b> : ${fr(d[n], 1)} ${unite}, soit ${fr(d[n] / tot * 100, 0)} % de la production mondiale de 2025.` : `<b>${n}</b> ne figure pas parmi les principaux producteurs affichés ici.`; } });
    const noms = Object.keys(d), et = []; noms.forEach((n, i) => { const f = PAYS.find(x => x.properties.n === n), [x, y] = p(PT[n] || G.geoCentroid(f)), R = Math.sqrt(d[n] / tot) * 62; s.append(el("circle", { cx: x, cy: y, r: R, fill: col, "fill-opacity": .55, stroke: col, "stroke-width": 1.4, "pointer-events": "none" })); if (i < 4) et.push([x, y + (R > 24 ? 5 : R + 15), n]); }); et.forEach(e => etiq(s, ...e, "fort"));
    texte.innerHTML = t; barres.style.setProperty("--c", col); barres.textContent = "";
    noms.slice(0, 6).forEach(n => { const b = document.createElement("div"); b.className = "fb"; b.innerHTML = `<span>${n}</span><i style="width:${d[n] / d[noms[0]] * 100}%;opacity:1"></i><em>${fr(d[n] / tot * 100, 0)} %</em>`; barres.append(b); });
    note.textContent = `Part de la production mondiale de 2025. ${k === "petrole" ? "Pétrole brut et condensats. Source : EIA, par USAFacts et Enerdata ; selon les relevés, l'Irak se situe entre 3,9 et 4,4 millions de barils par jour. Ces chiffres datent d'avant la crise d'Ormuz de 2026." : "Source : USGS, Mineral Commodity Summaries 2026 (estimations)" + (k === "terres" ? " et Agence internationale de l'énergie pour le raffinage (2026). Pour la Chine, il s'agit du quota officiel." : ".")}`;
  };
  boutons(choix, Object.keys(RES).map(k => [k, RES[k][0]]), "terres", voir); voir("terres");
}

/* 3. Les passages : cercles proportionnels au pétrole transporté (EIA) */
const TRIM = ["2ᵉ trim. 2025", "3ᵉ trim. 2025", "4ᵉ trim. 2025", "1ᵉʳ trim. 2026", "2ᵉ trim. 2026", "3ᵉ trim. 2026"];
const PASS = [
  { id: "malacca", n: "Détroit de Malacca", c: "Malacca", p: [101.5, 2.8], v: [23.9, 23.5, 25, 21.4, 16.7, 19.4], t: "Entre la Malaisie, l'Indonésie et Singapour. La route la plus courte entre l'océan Indien et l'Asie de l'Est.", e: [0, 1, "middle"] },
  { id: "ormuz", n: "Détroit d'Ormuz", c: "Ormuz", p: [56.5, 26.5], v: [21.1, 21.4, 21.6, 15, 5.1, 9.1], t: "Entre l'Iran et Oman. La seule sortie du golfe Persique par la mer.", e: [1, 0, "start"] },
  { id: "suez", n: "Canal de Suez (et oléoduc SUMED)", c: "Suez", p: [32.4, 30.4], v: [5.1, 5.6, 5.9, 5.7, 5.8, 7.1], t: "En Égypte. Relie la mer Rouge à la Méditerranée et évite le tour de l'Afrique.", e: [-1, 0, "end"] },
  { id: "bab", n: "Bab el-Mandeb", c: "Bab el-Mandeb", p: [43.3, 12.6], v: [4.5, 4.7, 5.4, 5.6, 8.1, 6.3], t: "Entre le Yémen, Djibouti et l'Érythrée. La porte sud de la mer Rouge.", e: [0, 1, "middle"] },
  { id: "danois", n: "Détroits danois", c: "Détroits danois", p: [11.5, 56], v: [4.8, 5, 5, 4.9, 4.7, 4.5], t: "Entre le Danemark et la Suède. La sortie de la mer Baltique, donc d'une partie des ports russes.", e: [-1, 0, "end"] },
  { id: "turcs", n: "Détroits turcs", c: "Détroits turcs", p: [28, 40.6], v: [3.7, 3.7, 3.7, 3.3, 4.1, 3.4], t: "Bosphore et Dardanelles, en Turquie. La seule sortie de la mer Noire.", e: [1, 0, "start"] },
  { id: "panama", n: "Canal de Panama", c: "Panama", p: [-79.7, 9.1], v: [2.5, 2.8, 2.8, 2.9, 3.2, 3], t: "Relie l'Atlantique au Pacifique et évite le tour de l'Amérique du Sud.", e: [0, 1, "middle"] },
  { id: "cap", n: "Cap de Bonne-Espérance", c: "Cap de B.-Espérance", p: [18.5, -35.5], v: [9.4, 9.1, 10, 8.3, 9.5, 8.7], t: "Au sud de l'Afrique. Ce n'est pas un détroit : c'est la route de secours quand la mer Rouge est dangereuse.", e: [0, -1, "middle"] }
];
const cadre = { type: "MultiPoint", coordinates: [[-100, 10], [132, 10], [20, 63], [20, -44]] };
const projPass = (L, H) => G.geoEqualEarth().rotate([-16, 0]).fitExtent([[4, 4], [L - 4, H - 4]], cadre).clipExtent([[0, 0], [L, H]]);
function passages(boite, curseur, texte, etiqTrim) {
  const L = 900, H = 470, s = base(boite, L, H, "Carte du monde des grands passages pétroliers, cercles proportionnels aux volumes"), p = projPass(L, H); pays(s, p, { grille: false });
  let t = 0, sel = "ormuz"; const R = v => Math.sqrt(v) * 6.4, items = PASS.map(q => { const [x, y] = p(q.p), g = el("g", { class: "passage", tabindex: 0, role: "button" });
    const c = el("circle", { cx: x, cy: y, class: "bulle" }), pt = el("circle", { cx: x, cy: y, r: 2.6, class: "point" }), tx = el("text", { class: "etq fort", "text-anchor": q.e[2] }, q.c);
    g.append(c, pt, tx); g.onclick = () => { sel = q.id; maj(); }; g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); g.onclick(); } }; s.append(g); return { q, x, y, g, c, tx }; });
  function maj() { etiqTrim.textContent = TRIM[t]; items.forEach(i => { const r = R(i.q.v[t]); i.c.setAttribute("r", r); i.g.classList.toggle("actif", i.q.id === sel); i.g.setAttribute("aria-label", `${i.q.n} : ${fr(i.q.v[t], 1)} millions de barils par jour`);
      i.tx.setAttribute("x", i.x + i.q.e[0] * (r + 5)); i.tx.setAttribute("y", i.y + (i.q.e[1] ? (i.q.e[1] > 0 ? r + 15 : -r - 6) : 4)); });
    const q = PASS.find(z => z.id === sel), m = 26; texte.innerHTML = `<b>${q.n}</b> : ${q.t}<div class="barres">${q.v.map((v, i) => `<div class="${i === t ? "ici" : ""}"><i style="height:${v / m * 62}px"></i><b>${fr(v, 1)}</b><span>${["T2 25", "T3 25", "T4 25", "T1 26", "T2 26", "T3 26"][i]}</span></div>`).join("")}</div><small>Millions de barils de pétrole par jour.</small>`; }
  curseur.oninput = () => { t = +curseur.value; maj(); }; maj(); let h;
  return () => { clearInterval(h); t = 0; curseur.value = 0; sel = "ormuz"; maj(); h = setInterval(() => { if (t >= 5) return clearInterval(h); t++; curseur.value = t; maj(); }, 1500); };
}

/* 4. Un lieu, trois échelles */
function ligne(s, proj, pts, c) { const d = "M" + pts.map(q => proj(q).map(v => v.toFixed(1)).join(",")).join("L"); const e = el("path", { d, class: "flux " + (c || "") }); s.append(e); return e; }
const ECH = {
  monde: ["Échelle mondiale", b => { const L = 900, H = 520, s = base(b, L, H, "Du golfe Persique à l'Asie de l'Est : la route du pétrole d'Ormuz"), or = "#6b5327", p = G.geoEqualEarth().rotate([-90, 0]).fitExtent([[0, 0], [L, H]], { type: "MultiPoint", coordinates: [[40, 20], [152, 20], [90, 46], [90, -9]] }).clipExtent([[0, 0], [L, H]]);
      pays(s, p, { grille: false, teinte: { "Chine": or, "Inde": or, "Japon": or, "Corée du Sud": or } });
      const deb = [[51, 27.5], [54.5, 26], [56.6, 26.5], [59.5, 24.3]];
      ligne(s, p, deb.concat([[66, 21], [71.5, 19.4]])); ligne(s, p, deb.concat([[66, 16], [76, 7], [81, 5.2], [94, 6.2], [98.5, 5.4], [101.3, 2.7], [103.9, 1.2], [105.5, 4], [110, 10], [115, 18], [119.5, 23.4], [123, 29.5]])); ligne(s, p, [[121, 26], [123.8, 27.6], [127, 29.5], [128.6, 33.5], [129, 34.8]]); ligne(s, p, [[127, 29.5], [132, 31.3], [137.2, 33.9]]);
      [["Chine", 104, 34], ["Inde", 79, 22.5], ["Japon", 146.5, 34.5], ["Corée du Sud", 126, 40.6], ["Iran", 54, 32.5], ["Arabie saoudite", 45.8, 23.6]].forEach(([t, x, y]) => { const q = p([x, y]); etiq(s, q[0], q[1], t, "fort"); });
      const o = p([56.5, 26.5]), m = p([101.5, 2.8]); s.append(el("circle", { cx: o[0], cy: o[1], r: 9, class: "cible" }), el("circle", { cx: m[0], cy: m[1], r: 6, class: "cible" })); etiq(s, o[0] + 14, o[1] - 8, "Ormuz", "fort or", "start"); etiq(s, m[0] - 12, m[1] + 14, "Malacca", "fort or", "end"); etiq(s, ...p([68, 3]), "océan Indien", "eau"); },
    "<b>Question : qui dépend de ce passage ?</b> Début 2025, environ un cinquième du pétrole consommé dans le monde passait par Ormuz. Près de 89 % du brut partait vers l'Asie ; la Chine, l'Inde, le Japon et la Corée du Sud (en brun) en recevaient ensemble 74 %. À cette échelle, une crise dans le Golfe est aussi une affaire asiatique."],
  region: ["Échelle régionale", b => { const m = F.golfe, s = base(b, m.L, m.H, "Le golfe Persique et ses oléoducs de contournement"), pr = G.geoMercator().scale(m.s).translate(m.t);
      m.pays.forEach(([id, n, d]) => { const e = el("path", { d, class: "pays" }); if (n === "Palestine") e.style.fill = s.hach; if (n === "Iran") e.style.fill = "#5a4634"; if (n === "Oman") e.style.fill = "#2f5548"; s.append(e); });
      ligne(s, pr, [[49.7, 25.9], [47, 25.2], [44, 24.7], [41, 24.3], [38.1, 24.1]], "tuyau"); ligne(s, pr, [[53.6, 23.8], [55, 24.4], [56.3, 25.15]], "tuyau"); ligne(s, pr, [[50.7, 29.8], [52.5, 28.4], [55, 27.4], [57.7, 25.7]], "tuyau"); ligne(s, pr, [[49.3, 28.6], [51.3, 27.2], [53.5, 26], [55.4, 26], [56.45, 26.55], [57, 25.6], [59.3, 24.3], [61.8, 23.2]]);
      [["Iran", 54.5, 31.6], ["Arabie saoudite", 44.6, 22.6], ["Oman", 57.2, 21.7], ["Émirats", 54.3, 22.95], ["Irak", 44, 32.6], ["Qatar", 50.2, 24.25], ["Koweït", 46.6, 29.75]].forEach(([t, x, y]) => { const q = pr([x, y]); etiq(s, q[0], q[1], t, "fort"); });
      [["Yanbu", 38.06, 24.09, "end", -8, 4], ["Fujaïrah", 56.35, 25.13, "start", 9, 12], ["Jask", 57.77, 25.65, "start", 8, 0]].forEach(([t, x, y, a, dx, dy]) => { const q = pr([x, y]); s.append(el("circle", { cx: q[0], cy: q[1], r: 4, class: "ville" })); etiq(s, q[0] + dx, q[1] + dy, t, "", a); });
      const o = pr([56.45, 26.5]); s.append(el("circle", { cx: o[0], cy: o[1], r: 11, class: "cible" })); etiq(s, o[0] + 16, o[1] - 7, "Ormuz", "fort or", "start"); etiq(s, ...pr([51.6, 26.95]), "golfe Persique", "eau"); etiq(s, ...pr([36.6, 22.4]), "mer Rouge", "eau"); etiq(s, ...pr([61.8, 21]), "mer d'Arabie", "eau", "end"); },
    "<b>Question : peut-on contourner ?</b> Les traits verts sont des oléoducs (tracés schématiques) : ceux de l'Arabie saoudite et des Émirats pouvaient dévier environ 4,7 millions de barils par jour, celui de l'Iran environ 0,3. À comparer aux quelque 21 millions qui passaient chaque jour par le détroit. Le Koweït, le Qatar et Bahreïn n'ont pas d'autre sortie par la mer. <small>Une partie des pays arabes emploie le nom « golfe Arabique » : les noms aussi sont un enjeu.</small>"],
  local: ["Échelle locale", b => { const m = F.ormuz, H = 470, s = base(b, m.L, H, "Le détroit d'Ormuz, ses îles et les eaux territoriales de 12 milles"), pr = G.geoMercator().scale(m.s).translate([m.t[0], m.t[1] - 20]), nm = m.s * Math.PI / 180 / (60 * Math.cos(26.4 * Math.PI / 180)), clip = "c" + (++num);
      s.querySelector("defs").append((() => { const c = el("clipPath", { id: clip }); c.append(el("rect", { width: m.L, height: H })); return c; })());
      const g = el("g", { "clip-path": `url(#${clip})` }), dedans = el("g", { transform: "translate(0,-20)" }); g.append(dedans); s.append(g);
      const C = { "Iran": "#d8965a", "Oman": "#5fc98a", "Émirats arabes unis": "#7aa2ff" };
      m.pays.forEach(([, n, d]) => dedans.append(el("path", { d, fill: "none", stroke: C[n], "stroke-width": 24 * nm, "stroke-linejoin": "round", opacity: .24 })));
      m.pays.forEach(([, n, d]) => dedans.append(el("path", { d, fill: { "Iran": "#5a4634", "Oman": "#2f5548" }[n] || "#34466f", stroke: "#0f1116", "stroke-width": .7 })));
      const q = (x, y) => pr([x, y]), il = q(56.51, 26.5); g.append(el("circle", { cx: il[0], cy: il[1], r: 12 * nm, fill: C.Oman, opacity: .24 })); ligne(s, pr, [[54.7, 26.05], [55.4, 26.2], [56.1, 26.5], [56.5, 26.64], [56.85, 26.45], [57.1, 25.9], [57.5, 25.2]]);
      const a = q(56.37, 26.83), z = q(56.51, 26.5); s.append(el("line", { x1: a[0], y1: a[1], x2: z[0], y2: z[1], class: "mesure" })); etiq(s, z[0] + 32, (a[1] + z[1]) / 2 - 12, "21 milles (39 km)", "fort", "start"); s.append(el("circle", { cx: z[0], cy: z[1], r: 3.4, class: "ville" })); etiq(s, z[0] + 12, z[1] + 16, "îlots d'Oman", "", "start");
      [["Iran", 56.9, 27.4, "fort"], ["Oman", 56.27, 25.93, "fort"], ["Émirats", 55.72, 25.17, "fort"], ["Bandar Abbas", 56.2, 27.29, ""], ["Qeshm", 55.72, 26.76, ""], ["golfe d'Oman", 57.0, 25.22, "eau"], ["golfe Persique", 55.12, 26.52, "eau"]].forEach(([t, x, y, c]) => { const w = q(x, y); etiq(s, w[0], w[1], t, c); });
      [["Grande Tunb", 55.3, 26.26, 0, -8], ["Abou Moussa", 55.03, 25.87, 6, 17]].forEach(([t, x, y, dx, dy]) => { const w = q(x, y); s.append(el("circle", { cx: w[0], cy: w[1], r: 3.4, class: "ville" })); etiq(s, w[0] + dx, w[1] + dy, t); });
      const k = 50 / 1.852 * nm; s.append(el("path", { d: `M20,${H - 22}v6h${k}v-6`, class: "regle" })); etiq(s, 20 + k / 2, H - 28, "50 km"); },
    "<b>Question : à qui est l'eau ?</b> Un État peut étendre sa mer territoriale jusqu'à 12 milles (22 km) de ses côtes. Or le détroit n'a que 21 milles au plus étroit : 12 + 12 = 24. Les bandes de couleur, calculées à 12 milles, se chevauchent donc : aucun navire ne passe sans traverser les eaux de l'Iran ou d'Oman. <small>Bandes et couloir de navigation schématiques, pas des limites officielles. Les îles d'Abou Moussa et des Tunb sont tenues par l'Iran depuis 1971 et revendiquées par les Émirats.</small>"]
};
function echelles(boite, choix, texte) {
  const voir = k => { ECH[k][1](boite); texte.innerHTML = ECH[k][2]; }; boutons(choix, Object.keys(ECH).map(k => [k, ECH[k][0]]), "monde", voir); voir("monde");
}

/* 5. Place sur la carte */
function placer(boite, consigne, bilan, cibles, fini, jeu) {
  jeu = jeu || {}; const PASS_ = jeu.pts || PASS;
  let L = 900, H = 470, s, p; if (jeu.fond) { s = region(boite, jeu.fond, "Carte muette", jeu.o); L = F[jeu.fond].L; H = (jeu.o && jeu.o.H) || F[jeu.fond].H; p = s.proj; } else if (jeu.pole) { L = 760; H = 640; s = pole(boite, "Carte muette", {}); p = s.proj; } else if (jeu.cadre) { H = 440; s = monde(boite, "Carte muette", { cadre: jeu.cadre, c: jeu.c0 }); p = s.proj; } else { s = base(boite, L, H, "Carte du monde muette"); p = projPass(L, H); pays(s, p, { grille: false }); }
  let i = 0, ok = 0, bloque = false; const pts = PASS_.map(q => { const [x, y] = p(q.p), g = el("g", { class: "place", tabindex: 0, role: "button", "aria-label": "Point à identifier" }); g.append(el("circle", { cx: x, cy: y, r: 22, fill: "transparent" }), el("circle", { cx: x, cy: y, r: 8, class: "rond" })); g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); joue(q); } }; s.append(g); return { q, x, y, g }; });
  s.addEventListener("click", e => { const r = s.getBoundingClientRect(), x = (e.clientX - r.left) * L / r.width, y = (e.clientY - r.top) * H / r.height; const n = pts.map(a => [Math.hypot(a.x - x, a.y - y), a]).sort((a, b) => a[0] - b[0])[0]; if (n[0] < 45) joue(n[1].q); });
  const dire = () => { consigne.innerHTML = i < cibles.length ? `<b>${i + 1} / ${cibles.length}</b> Clique sur : <b>${PASS_.find(q => q.id === cibles[i]).n}</b>` : `<b>${ok} / ${cibles.length}</b> bien placés.`; };
  function joue(q) { if (bloque || i >= cibles.length) return; const bon = pts.find(a => a.q.id === cibles[i]), juste = q.id === cibles[i]; if (juste) ok++; bon.g.classList.add(juste ? "juste" : "rate"); const nom = el("text", { x: bon.x, y: bon.y < 34 || bon.q.bas ? bon.y + 28 : bon.y - 13, class: "etq fort", "text-anchor": bon.x < 110 ? "start" : bon.x > L - 110 ? "end" : "middle" }, bon.q.c); s.append(nom);
    bilan.innerHTML = juste ? `<span class="vert">Oui.</span> ${bon.q.t}` : `<span class="rouge">Non, c'était ${q.n}.</span> ${bon.q.n} : regarde le point rouge. ${bon.q.t}`; i++; dire(); if (i === cibles.length) fini(ok); }
  dire();
}
/* Outils communs aux autres jours */
function region(boite, nom, titre, o) {
  o = o || {}; const m = F[nom], s = base(boite, m.L, o.H || m.H, titre), dy = o.dy || 0, p = G.geoMercator().scale(m.s).translate([m.t[0], m.t[1] + dy]).clipExtent([[-5, -5], [m.L + 5, (o.H || m.H) + 5]]);
  if (o.zones) { const path = G.geoPath(p); ZONES.forEach(f => { const c = o.zones(f.properties); if (!c) return; const d = path(f); if (!d) return; const e = el("path", { d, class: "zone puiss" }); e.style.fill = c; s.append(e); if (f.properties.l) s.append(el("path", { d, fill: s.litige, "pointer-events": "none" })); }); }
  const g = el("g", dy ? { transform: `translate(0,${dy})` } : {}); s.append(g);
  m.pays.forEach(([, n, d, , , sur]) => { if (sur && !(o.teinte && o.teinte[n])) return; const e = el("path", { d, class: "pays" }); if (STATUT[n]) e.style.fill = s.hach; const t = o.teinte && o.teinte[n]; if (t) e.style.fill = t; if (o.clic) { e.classList.add("clic"); e.addEventListener("click", () => o.clic(n)); } g.append(e); });
  (m.riv || []).forEach(d => s.append(el("path", { d, class: "riv", transform: `translate(0,${dy})` })));
  s.pt = (x, y) => p([x, y]); s.proj = p;
  s.nom = (t, x, y, c, a, dx, dy) => { const q = p([x, y]); return etiq(s, q[0] + (dx || 0), q[1] + (dy || 0), t, c, a); };
  s.ville = (t, x, y, a, dx, dy, c) => { const q = p([x, y]); s.append(el("circle", { cx: q[0], cy: q[1], r: 5, class: "ville" })); return etiq(s, q[0] + (dx == null ? 9 : dx), q[1] + (dy == null ? 4 : dy), t, c || "", a || "start"); };
  s.trait = (pts, c) => ligne(s, p, pts, c); return s;
}
// Carte du monde colorée par une fonction pays -> couleur, avec légende
function monde(boite, titre, o) {
  const L = 900, H = o.H || 440, s = base(boite, L, H, titre), p = G.geoEqualEarth().rotate([-(o.c == null ? 11 : o.c), 0]); if (o.cadre) p.fitExtent([[4, 4], [L - 4, H - 4]], { type: "MultiPoint", coordinates: o.cadre }).clipExtent([[0, 0], [L, H]]); else p.fitExtent([[6, 6], [L - 6, H - 6]], { type: "Sphere" });
  const teinte = {}; PAYS.forEach(f => { const c = o.couleur && o.couleur(f.properties.n); if (c) teinte[f.properties.n] = c; }); pays(s, p, { teinte, clic: o.clic, grille: false, zones: o.zones });
  s.proj = p; s.nom = (t, x, y, c, a, dx, dy) => { const q = p([x, y]); return etiq(s, q[0] + (dx || 0), q[1] + (dy || 0), t, c, a); }; s.trait = (pts, c) => { const d = G.geoPath(p)({ type: "LineString", coordinates: pts }); const e = el("path", { d, class: "flux " + (c || "") }); s.append(e); return e; };
  s.rond = (x, y, r, c) => { const q = p([x, y]), e = el("circle", { cx: q[0], cy: q[1], r, class: c || "cible" }); s.append(e); return e; }; return s;
}
const legende = (boite, l) => { boite.innerHTML = l.map(([c, t]) => `<span><i style="background:${c}"></i>${t}</span>`).join(""); };
// Frontière commune à deux pays
const GEOM = F.monde.objects.countries, frontieres = f => G.mesh(F.monde, GEOM, (a, b) => a !== b && f(a.properties.n, b.properties.n));
// Barres horizontales : [nom, valeur, étiquette, couleur]
function barres(boite, l, max) { boite.textContent = ""; l.forEach(([n, v, e, c]) => { const d = document.createElement("div"); d.className = "fb"; d.style.setProperty("--c", c); d.innerHTML = `<span>${n}</span><i style="width:${Math.max(.6, v / max * 100)}%;opacity:1"></i><em>${e}</em>`; boite.append(d); }); }
// Jeu de tri : chaque affirmation va dans une catégorie, corrigé immédiatement
function tri(boite, cats, items, score) {
  boite.textContent = ""; let ok = 0, n = 0; items.forEach(([t, r, x]) => { const d = document.createElement("div"); d.className = "tri"; const p = document.createElement("p"); p.textContent = t; const z = document.createElement("div"); z.className = "puces"; const a = document.createElement("div"); a.className = "av"; a.hidden = true; d.append(p, z, a);
    cats.forEach(([k, l]) => { const b = document.createElement("button"); b.type = "button"; b.className = "puce"; b.textContent = l; b.onclick = () => { [...z.children].forEach((e, i) => { e.disabled = true; if (cats[i][0] === r) e.classList.add("ok"); }); if (k === r) ok++; else b.classList.add("ko"); n++; a.hidden = false; a.innerHTML = (k === r ? '<span class="vert">Oui.</span> ' : '<span class="rouge">Plutôt « ' + cats.find(c => c[0] === r)[1] + ' ».</span> ') + x; if (score) score.textContent = n === items.length ? `${ok} / ${n}` : ""; }; z.append(b); }); boite.append(d); });
}
// Vue polaire (Arctique)
function pole(boite, titre, o) {
  const L = 760, H = o.H || 640, s = base(boite, L, H, titre), p = G.geoAzimuthalEqualArea().rotate([-(o.c || 0), -90]).translate([L / 2, H / 2]).scale(o.z || 640).clipAngle(44).clipExtent([[0, 0], [L, H]]);
  const teinte = {}; PAYS.forEach(f => { const c = o.couleur && o.couleur(f.properties.n); if (c) teinte[f.properties.n] = c; }); pays(s, p, { teinte, clic: o.clic });
  const c = G.geoPath(p)({ type: "LineString", coordinates: Array.from({ length: 73 }, (_, i) => [i * 5 - 180, 66.56]) }); s.append(el("path", { d: c, class: "cercle" }));
  s.proj = p; s.nom = (t, x, y, k, a, dx, dy) => { const q = p([x, y]); return etiq(s, q[0] + (dx || 0), q[1] + (dy || 0), t, k, a); }; return s;
}
// Atlas : une figure faite de plusieurs vues décrites par des données
const POSSES = { "Groenland": "Danemark", "Porto Rico": "États-Unis", "Nouvelle-Calédonie": "France", "Terres australes françaises": "France", "Îles Malouines": "Royaume-Uni" };
function atlas(boite, V, o) {
  o = o || {}; boite.className = "fig"; boite.innerHTML = '<div class="puces"></div><div class="c"></div><div class="glis" hidden></div><div class="lg"></div><p class="leg" aria-live="polite"></p><p class="note"></p><p class="note"></p>'; const [pu, ca, gl, lg, tx, n1, n2] = boite.children; n2.textContent = o.schema ? "Schéma simplifié, dessiné pour cette routine." : NOTE;
  const voir = i => { const v = Object.assign({}, o.base, V[i]), m = {}, q = {}; (v.g || []).forEach(([c, l, p]) => (p || "").split(",").forEach(n => { n = n.trim(); if (n) { m[n] = c; q[n] = l; } })); const nu = n => !v.f && !m[n] && POSSES[n] ? POSSES[n] : n;
    const clic = n => { const k = nu(n); if (/^(Mer|x)/.test(k) && !q[k]) return; tx.innerHTML = `<b>${k}</b> : ` + (v.info && v.info[k] || (q[k] ? q[k] + "." : STATUT[k] ? STATUT[k] : (v.def || "pas concerné par cette carte."))); }, cl = n => m[nu(n)] || null;
    const s = v.f === "pole" ? pole(ca, v.b, { H: v.H, c: v.c, z: v.z, couleur: cl, clic }) : v.f ? region(ca, v.f, v.b, { H: v.H, dy: v.dy, teinte: m, clic, zones: v.zee && (q => v.zee[q.s]) }) : monde(ca, v.b, { H: v.H, c: v.c, cadre: v.cadre, couleur: cl, clic, zones: v.zee && (q => v.zee["!"] && q.l ? v.zee["!"] : v.zee[q.s] || v.zee["*"]) });
    const PA = G.geoPath(s.proj), gros = matchMedia("(max-width:700px)").matches ? 1.35 : 1;
    (v.tr || []).forEach(([p, c, w, t, x]) => { const e = el("path", { d: PA({ type: "LineString", coordinates: p }) || "", fill: "none", stroke: c, "stroke-width": (w || 3) * gros, "stroke-linecap": "round", "stroke-linejoin": "round" }); if (t === "flux") e.setAttribute("class", "flux2"); else if (t) e.setAttribute("stroke-dasharray", t); if (x) { e.style.cursor = "pointer"; e.onclick = () => { tx.innerHTML = x; }; } s.append(e); });
    (v.pts || []).forEach(([n, x, y, t, a, dx, dy, r, c]) => { const k = s.proj([x, y]); if (!k) return; const e = el("circle", { cx: k[0], cy: k[1], r: (r || 6) * (r > 9 ? 1 : gros), fill: c || v.cp || "#f0b73c", stroke: "#fff", "stroke-width": 1.4 }); if (r > 9) { e.setAttribute("fill-opacity", .55); e.setAttribute("stroke", c || v.cp || "#f0b73c"); } s.append(e); const d = () => { if (t) tx.innerHTML = `<b>${n}</b> : ${t}`; }; if (t) { e.style.cursor = "pointer"; e.onclick = d; } if (a !== "-") { const z = etiq(s, k[0] + (dx == null ? 0 : dx) * gros, k[1] + (dy == null ? -11 : dy) * gros, n, "fort", a || "middle"); if (t && z) { z.style.pointerEvents = "auto"; z.style.cursor = "pointer"; z.onclick = d; } } });
    (v.noms || []).forEach(([t, x, y, c, a, dx, dy]) => s.nom(t, x, y, c || "fort", a, dx, dy));
    legende(lg, (v.g || []).filter(x => x[1]).map(x => [x[0], x[3] || x[1]]).concat(v.lg || [])); tx.innerHTML = v.x || ""; n1.innerHTML = v.n || ""; n1.hidden = !v.n; };
  if (V.length < 2) { pu.hidden = true; voir(0); } else if (o.temps) { pu.hidden = true; gl.hidden = false; gl.innerHTML = `<button class="btn" type="button">Lancer l'animation</button><input type="range" min="0" max="${V.length - 1}" value="0" step="1" aria-label="Étape"><output style="min-width:5em"></output>`; const [b, r, u] = gl.children; let h; const f = () => { u.textContent = V[+r.value].b; voir(+r.value); }; r.oninput = () => { clearInterval(h); f(); }; b.onclick = () => { clearInterval(h); r.value = 0; f(); h = setInterval(() => { if (+r.value >= V.length - 1 || !document.body.contains(r)) return clearInterval(h); r.value = +r.value + 1; f(); }, o.pas || 2200); }; f(); }
  else { boutons(pu, V.map((v, i) => [String(i), v.b]), "0", k => voir(+k)); voir(0); }
}
// Courbe simple : séries [nom, couleur, [[x, y], …]]
function courbe(boite, o) {
  const pt = matchMedia("(max-width:700px)").matches, L = pt ? 520 : 900, H = pt ? 380 : 360, s = base(boite, L, H, o.t), X = o.x, Y = o.y, g = pt ? 78 : 64, x = v => g + (v - X[0]) / (X[1] - X[0]) * (L - g - 24), y = v => H - 44 - (v - Y[0]) / (Y[1] - Y[0]) * (H - 80);
  for (let v = Y[0]; v <= Y[1] + 1e-9; v += Y[2]) { s.append(el("line", { x1: g, x2: L - 24, y1: y(v), y2: y(v), stroke: "#26334e" })); etiq(s, g - 8, y(v) + 5, (o.fy || (z => fr(z)))(v), "", "end"); } for (let v = X[0]; v <= X[1] + 1e-9; v += pt ? X[2] * 2 : X[2]) etiq(s, x(v), H - 12, String(v), "");
  o.s.forEach(([n, c, p, dx, dy]) => { s.append(el("path", { d: "M" + p.map(q => x(q[0]) + "," + y(q[1])).join("L"), fill: "none", stroke: c, "stroke-width": 3.4, "stroke-linejoin": "round" })); const q = p[p.length - 1]; const e = etiq(s, x(q[0]) + (dx || 0), y(q[1]) + (dy == null ? -10 : dy), n, "fort", "end"); if (e && e.style) e.style.fill = c; });
  (o.m || []).forEach(([v, t, h]) => { s.append(el("line", { x1: x(v), x2: x(v), y1: 26, y2: H - 44, stroke: "#8f9ab8", "stroke-dasharray": "4 5" })); etiq(s, x(v) + 6, h || 22, t, "", "start"); });
}
window.CARTES = { atlas, pole, courbe, barres, tri, region, monde, legende, frontieres, base, pays, etiq, ligne, boutons, el, fr, surf, G, FONDS: F, ZONES, COUL, STATUT, projPass, PASS, calme, vues, ressources, RES, PAYS, mers, MERS, taille, passages, echelles, placer, NOTE };
})();
