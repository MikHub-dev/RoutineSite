// Routines « Se préparer à la 1ère » et « Se préparer à la Terminale » : fabrique data/<niveau>-<matière>.json et la progression
// en texte à partir des séances écrites dans outils/<niveau>/<matière>-*.md.
// Usage : node outils/donnees-premiere.mjs            (1ère)
//         node outils/donnees-premiere.mjs terminale
// Écriture d'une séance :
//   # 12 | Titre            (n° du jour)
//   > Objectif du jour
//   texte, listes « - » ou « 1. », tableaux « | a | b | », **gras**, *italique*, `code`, $formule$, $$formule$$
//   ```python … ```  ;  ```svg … ```  ;  « :::def Titre » … « ::: » (def, prop, methode, exemple, attention, info)
//   @@ pieges   @@ 1 Titre   == (corrigé)   @@ 2 Titre   == …   @@ 2 Titre   == …   @@ retenir
//   %% 3*4 == 12          (vérification de calcul en JavaScript, lancée ici, jamais publiée)
//   !courbe f=x*x ; -3,3,-1,9 ; …   (figure tracée à partir d'une formule, voir courbe())
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
const racine = new URL("..", import.meta.url), katex = createRequire(import.meta.url)("../vendor/katex/katex.min.js");
const NIVEAU = process.argv[2] || "premiere";
if (!["premiere", "terminale"].includes(NIVEAU)) throw new Error("niveau inconnu : " + NIVEAU);
const PLAN = NIVEAU === "terminale" ? JSON.parse(readFileSync(new URL("outils/terminale/plan.json", racine), "utf8")) : {
  maths: { nom: "Spécialité mathématiques", modules: [["Second degré et logique", 1, 8], ["Suites", 9, 18], ["Dérivation", 19, 28], ["Variations des fonctions", 29, 35], ["Fonction exponentielle", 36, 41], ["Trigonométrie", 42, 46], ["Produit scalaire et géométrie repérée", 47, 53], ["Probabilités et variables aléatoires", 54, 60]] },
  pc: { nom: "Spécialité physique-chimie", modules: [["Mesurer et compter la matière", 1, 7], ["Réactions et titrages", 8, 16], ["Structure et cohésion", 17, 24], ["Chimie organique et énergie", 25, 33], ["Interactions, fluides et mouvement", 34, 43], ["Énergie", 44, 52], ["Ondes et lumière", 53, 60]] },
  hg: { nom: "Histoire-géographie et EMC", modules: [["L'Europe face aux révolutions", 1, 8], ["La France dans l'Europe des nationalités", 9, 16], ["La Troisième République", 17, 25], ["La Première Guerre mondiale", 26, 33], ["La métropolisation", 34, 38], ["Les espaces de production", 39, 42], ["Les espaces ruraux", 43, 46], ["La Chine", 47, 50], ["Enseignement moral et civique", 51, 60]] },
  fr: { nom: "Français", modules: JSON.parse(readFileSync(new URL("outils/premiere/fr-modules.json", racine), "utf8")) }
};
const erreurs = [];
let ou = "";
const signaler = m => erreurs.push(`${ou} : ${m}`);
const ech = s => s.replace(/&(?!#?\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Espaces insécables du français : avant ; : ! ? » %, après «, entre un nombre et son unité ou ses milliers.
const typo = s => s.replace(/'/g, "’").replace(/ ([;:!?»%€])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u202f")
  .replace(/(\d) (?=(?:km|cm|mm|nm|µm|m|kg|g|mg|L|mL|mol|s|min|h|V|A|W|kW|J|kJ|MJ|N|Pa|hPa|Hz|C|eV|°C|ans|élèves|habitants|millions?|milliards?)(?![\wéèàê]))/g, "$1\u00a0");
// Les indices et exposants écrits en Unicode (H₂O, SO₄²⁻) sont convertis pour KaTeX.
const INDICES = "₀₁₂₃₄₅₆₇₈₉", EXPOSANTS = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻";
const chimie = t => t.replace(/\\text\{([^{}]*[₀-₉⁰¹²³⁴-⁹⁺⁻][^{}]*)\}/g, (_, c) => `{\\mathrm{${c.replace(/ /g, "\\ ")}}}`)
  .replace(/[₀-₉]+/g, c => `_{${[...c].map(x => INDICES.indexOf(x)).join("")}}`).replace(/[⁰¹²³⁴-⁹⁺⁻]+/g, c => `^{${[...c].map(x => "0123456789+-"[EXPOSANTS.indexOf(x)]).join("")}}`);
function formule(t, d) {
  t = chimie(t);
  try { katex.renderToString(t, { displayMode: d, throwOnError: true, strict: "ignore" }); } catch (e) { signaler(`formule « ${t} » : ${e.message}`); }
  return `<${d ? "div" : "span"} class="tex${d ? "-d" : ""}">${ech(t)}</${d ? "div" : "span"}>`;
}
// Équation chimique dans le texte : KaTeX ne peut passer à la ligne qu'entre des morceaux séparés, pas dans un seul \mathrm{…}.
function coupable(t) {
  const m = t.match(/^\\mathrm\{(.*)\}$/s);
  if (!m || !/\\(right|left|long)\w*arrow|\\rightleftharpoons/.test(t)) return t;
  let prof = 0, r = "";
  for (let i = 0; i < m[1].length; i++) {
    const c = m[1][i], f = prof === 0 && m[1].slice(i).match(/^\\(rightarrow|longrightarrow|rightleftharpoons) ?/);
    if (c === "{") prof++; else if (c === "}" && --prof < 0) return t;
    if (f) { r += `}\\${f[1]}\\mathrm{`; i += f[0].length - 1; }
    else r += c === "+" && prof === 0 && m[1][i - 1] !== "^" ? "}+\\mathrm{" : c;
  }
  return `\\mathrm{${r}}`;
}
function ligne(s) {
  const garde = [], ranger = h => `\u0001${garde.push(h) - 1}\u0001`;
  s = s.replace(/`([^`]+)`/g, (_, c) => ranger(`<code>${ech(c)}</code>`)).replace(/\$\$([^$]+)\$\$/g, (_, t) => ranger(formule(t, true))).replace(/\$([^$]+)\$/g, (_, t) => ranger(formule(coupable(t), false)));
  if (s.includes("$")) signaler(`« $ » isolé : ${s.slice(0, 80)}`);
  s = typo(ech(s)).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
  if (/\*\*/.test(s)) signaler(`gras mal fermé : ${s.slice(0, 80)}`);
  // Une ponctuation ne passe pas à la ligne sans la formule courte qui la précède.
  s = s.replace(/\(?\u0001(\d+)\u0001[,.)]+/g, (m, i) => garde[i].startsWith("<span") && garde[i].length < 44 ? `<span class="colle">${m}</span>` : m);
  return s.replace(/\u0001(\d+)\u0001/g, (_, i) => garde[i]);
}
const TITRES = { def: "Définition", prop: "Propriété", methode: "Méthode", exemple: "Exemple", attention: "Attention", info: "Le savais-tu", histoire: "Un peu d'histoire", python: "Python" };
// !courbe f=<JS en x> ; xmin,xmax,ymin,ymax ; f=… ; point x,y,nom ; vertical x ; horizontal y ; segment x1,y1,x2,y2 ; alt texte ; legende texte
function courbe(def) {
  const parts = def.split(";").map(x => x.trim()).filter(Boolean), L = 340, H = 240, b = parts.find(x => /^-?[\d.]+,/.test(x)).split(",").map(Number);
  const [x0, x1, y0, y1] = b, X = x => Math.round(((x - x0) / (x1 - x0) * (L - 20) + 10) * 10) / 10, Y = y => Math.round((H - 10 - (y - y0) / (y1 - y0) * (H - 20)) * 10) / 10;
  const pas = d => { const p = 10 ** Math.floor(Math.log10(d / 5)); return [1, 2, 5, 10].map(k => k * p).find(k => d / k <= 9); }, px = pas(x1 - x0), py = pas(y1 - y0), n2 = v => String(Math.round(v * 1000) / 1000).replace(".", ",").replace("-", "−");
  let s = "", alt = "Courbe", leg = ""; const coul = ["#93a8ff", "#ff8d7a", "#74d3a5"]; let c = 0;
  for (let x = Math.ceil(x0 / px) * px; x <= x1 + 1e-9; x += px) s += `<line x1="${X(x)}" y1="10" x2="${X(x)}" y2="${H - 10}" stroke="#2c3245"/>` + (Math.abs(x) > 1e-9 ? `<text x="${X(x)}" y="${Math.min(H - 12, Math.max(22, Y(0) + 14))}" fill="#b3b9cd" font-size="11" text-anchor="middle">${n2(x)}</text>` : "");
  for (let y = Math.ceil(y0 / py) * py; y <= y1 + 1e-9; y += py) s += `<line x1="10" y1="${Y(y)}" x2="${L - 10}" y2="${Y(y)}" stroke="#2c3245"/>` + (Math.abs(y) > 1e-9 ? `<text x="${Math.min(L - 26, Math.max(28, X(0) - 5))}" y="${Y(y) + 4}" fill="#b3b9cd" font-size="11" text-anchor="end">${n2(y)}</text>` : "");
  if (y0 <= 0 && y1 >= 0) s += `<line x1="10" y1="${Y(0)}" x2="${L - 10}" y2="${Y(0)}" stroke="#868da6" stroke-width="1.5"/>`;
  if (x0 <= 0 && x1 >= 0) s += `<line x1="${X(0)}" y1="10" x2="${X(0)}" y2="${H - 10}" stroke="#868da6" stroke-width="1.5"/>`;
  for (const p of parts) {
    let m;
    if (/^f=/.test(p)) {
      const f = new Function("x", `with(Math){return ${p.slice(2)}}`); let d = "", leve = true;
      for (let i = 0; i <= 160; i++) { const x = x0 + (x1 - x0) * i / 160, y = f(x); if (!Number.isFinite(y) || y > y1 + (y1 - y0) * .02 || y < y0 - (y1 - y0) * .02) { leve = true; continue; } d += (leve ? "M" : "L") + X(x) + " " + Y(y); leve = false; }
      s += `<path d="${d}" fill="none" stroke="${coul[c++ % 3]}" stroke-width="2.4"/>`;
    } else if ((m = p.match(/^point (\S+?),([^,\s]+)(?:,(.+))?$/))) s += `<circle cx="${X(+m[1])}" cy="${Y(+m[2])}" r="4.2" fill="#f0b84f"/>` + (m[3] ? `<text x="${X(+m[1]) + 8}" y="${Y(+m[2]) - 8}" fill="#f0b84f" font-size="13" font-weight="600">${ech(m[3])}</text>` : "");
    else if ((m = p.match(/^vertical (\S+)$/))) s += `<line x1="${X(+m[1])}" y1="10" x2="${X(+m[1])}" y2="${H - 10}" stroke="#f0b84f" stroke-dasharray="5 4"/>`;
    else if ((m = p.match(/^horizontal (\S+)$/))) s += `<line x1="10" y1="${Y(+m[1])}" x2="${L - 10}" y2="${Y(+m[1])}" stroke="#f0b84f" stroke-dasharray="5 4"/>`;
    else if ((m = p.match(/^segment (.+)$/))) { const q = m[1].split(",").map(Number); s += `<line x1="${X(q[0])}" y1="${Y(q[1])}" x2="${X(q[2])}" y2="${Y(q[3])}" stroke="#f0b84f" stroke-width="2"/>`; }
    else if (/^alt /.test(p)) alt = p.slice(4); else if (/^legende /.test(p)) leg = p.slice(8);
    else if (!/^-?[\d.]+,/.test(p)) signaler(`!courbe : « ${p} » incompris`);
  }
  return `<figure class="fig"><svg viewBox="0 0 ${L} ${H}" style="width:100%;max-width:420px" role="img" aria-label="${ech(alt).replace(/"/g, "&quot;")}">${s}</svg>${leg ? `<figcaption>${ligne(leg)}</figcaption>` : ""}</figure>`;
}
// « 1. … 2. … 3. … » écrit sur une seule ligne : une question ou une réponse par ligne.
function numeros(x) {
  if (!/^1\. /.test(x)) return [x];
  const r = [];
  for (let k = 2; ; k++) {
    const m = x.match(new RegExp(`^(.*?[.;?!»)*]) ${k}\\. `));
    if (!m) return [...r, x];
    r.push(m[1].replace(/ ;$/, ""));
    x = x.slice(m[1].length + 1);
  }
}
function bloc(texte) {
  const l = texte.replace(/^\n+|\s+$/g, "").split("\n").flatMap(numeros), out = [];
  for (let i = 0; i < l.length; i++) {
    const x = l[i];
    if (!x.trim()) continue;
    let m;
    if (/^%%/.test(x)) { try { if (!new Function(`with(Math){return ${x.slice(2)}}`)()) signaler(`calcul faux :${x.slice(2)}`); } catch (e) { signaler(`calcul illisible :${x.slice(2)} (${e.message})`); } continue; }
    if ((m = x.match(/^```(\w*)/))) { const c = []; while (++i < l.length && !/^```/.test(l[i])) c.push(l[i]); out.push(m[1] === "svg" ? `<figure class="fig">${c.join("")}</figure>` : `<pre class="code"><code>${ech(c.join("\n"))}</code></pre>`); continue; }
    if ((m = x.match(/^:::(\w+) ?(.*)/))) { if (!TITRES[m[1]]) signaler(`cadre inconnu ${m[1]}`); const c = []; while (++i < l.length && l[i].trim() !== ":::") c.push(l[i]); if (i >= l.length) signaler(`cadre non fermé : ${x}`); out.push(`<div class="box box-${m[1]}"><div class="box-h">${m[1] === "exemple" && /^(Texte|Document|Une réponse|Un argument|Introduction|Conclusion)/.test(m[2]) ? ligne(m[2]) : TITRES[m[1]] + (m[2] ? " · " + ligne(m[2]) : "")}</div>${bloc(c.join("\n"))}</div>`); continue; }
    if (/^!courbe /.test(x)) { out.push(courbe(x.slice(8))); continue; }
    if (/^### /.test(x)) { out.push(`<h3 class="partie">${ligne(x.slice(4))}</h3>`); continue; }
    if (/^\|/.test(x)) { const r = [x]; while (i + 1 < l.length && /^\|/.test(l[i + 1])) r.push(l[++i]); const cel = q => q.replace(/^\||\|$/g, "").split("|").map(z => ligne(z.trim())); const nb = cel(r[0]).length; r.forEach(q => { if (cel(q).length !== nb) signaler(`tableau irrégulier : ${q}`); }); out.push(`<div class="tbl"><table${r.some(q => cel(q).some(z => z.replace(/<[^>]+>/g, "").length > 34)) ? " class=\"texte\"" : ""}><tr>${cel(r[0]).map(z => `<th>${z}</th>`).join("")}</tr>${r.slice(1).filter(q => !/^\|[-| ]+\|$/.test(q)).map(q => `<tr>${cel(q).map(z => `<td>${z}</td>`).join("")}</tr>`).join("")}</table></div>`); continue; }
    if ((m = x.match(/^(- |\d+\. )/))) {
      const o = m[1] !== "- ", re = o ? /^\d+\. / : /^- /, it = [];
      for (; i < l.length && (re.test(l[i]) || /^  /.test(l[i])); i++) re.test(l[i]) ? it.push([l[i].replace(re, "")]) : it[it.length - 1].push(l[i].slice(2));
      i--; out.push(`<${o ? "ol" : "ul"}>${it.map(q => `<li>${ligne(q[0])}${q.length > 1 ? bloc(q.slice(1).join("\n")) : ""}</li>`).join("")}</${o ? "ol" : "ul"}>`); continue;
    }
    if (/^\$\$.*\$\$$/.test(x.trim())) { out.push(ligne(x.trim())); continue; }
    const p = [x]; while (i + 1 < l.length && l[i + 1].trim() && !/^(- |\d+\. |\||:::|```|%%|!courbe |### |\$\$)/.test(l[i + 1])) p.push(l[++i]);
    out.push(`<p>${p.map(ligne).join("<br>")}</p>`);
  }
  return out.join("\n");
}
function seance(cle, texte) {
  const t = texte.match(/^# (\d+) \| (.+)\n+> (.+)\n/);
  if (!t) { signaler("en-tête de séance illisible : " + texte.slice(0, 60)); return null; }
  const n = +t[1]; ou = `${cle} ${n}`;
  const [cours, ...parties] = texte.slice(t[0].length).split(/^@@ /m);
  if (/\$/.test(t[2] + t[3])) signaler("formule dans le titre ou l'objectif (texte simple seulement)");
  const j = { n, module: PLAN[cle].modules.findIndex(m => n >= m[1] && n <= m[2]) + 1, titre: typo(t[2]), titreTxt: typo(t[2]), niveau: NIVEAU === "terminale" ? "Terminale" : "Première", objectif: typo(t[3]), apprendre: bloc(cours), exercices: [] };
  for (const p of parties) {
    const k = p.indexOf("\n"), tete = p.slice(0, k).trim(), corps = p.slice(k + 1);
    if (tete === "pieges") j.pieges = bloc(corps);
    else if (tete === "retenir") j.retenir = corps.trim().split(/\n+/).map(ligne).join("</p><p>");
    else { const m = tete.match(/^([12]) (.+)/), [e, c, trop] = corps.split(/^==$/m); if (!m || !c || trop) { signaler("exercice illisible : " + tete); continue; } if (/\$/.test(m[2])) signaler("formule dans un titre d'exercice : " + m[2]); j.exercices.push({ etoiles: +m[1], titre: typo(m[2]), enonce: bloc(e), correction: bloc(c) }); }
  }
  if (!j.pieges || !j.retenir) signaler("pièges ou « retenir » manquants");
  if (j.exercices.map(e => e.etoiles).join() !== "1,2,2") signaler("il faut 1 exercice ⭐ puis 2 exercices ⭐⭐");
  const mots = j.apprendre.replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, " ").split(/\s+/).length;
  if (mots > 620) signaler(`mini-cours trop long (${mots} mots)`);
  return j;
}
let md = "# Se préparer à " + (NIVEAU === "terminale" ? "la Terminale" : "la 1ère") + " en 60 jours\n\nChaque jour : 4 matières de 30 minutes, à faire quand on veut dans la journée. Une séance = 7 min de mini-cours, 3 min de points de vigilance et de pièges, 20 min d'exercices (un ⭐, deux ⭐⭐).\n";
for (const [cle, plan] of Object.entries(PLAN)) {
  const jours = [];
  for (const f of readdirSync(new URL(`outils/${NIVEAU}/`, racine)).filter(f => f.startsWith(cle + "-") && f.endsWith(".md")).sort()) {
    ou = f;
    for (const s of readFileSync(new URL(`outils/${NIVEAU}/${f}`, racine), "utf8").split(/^(?=# \d+ \|)/m)) if (s.trim()) { const j = seance(cle, s); if (j) { if (jours.some(x => x.n === j.n)) signaler("jour en double"); jours.push(j); } }
  }
  jours.sort((a, b) => a.n - b.n);
  const donnees = { modules: plan.modules.map((m, i) => ({ id: i + 1, titre: m[0], niveau: "" })), defs: "", jours };
  writeFileSync(new URL(`data/${NIVEAU}-${cle}.json`, racine), `{"modules":${JSON.stringify(donnees.modules)},"defs":"","jours":[\n${jours.map(j => JSON.stringify(j)).join(",\n")}\n]}\n`);
  md += `\n## ${plan.nom}\n`;
  plan.modules.forEach(m => { md += `\n### ${m[0]} (jours ${m[1]} à ${m[2]})\n\n${jours.filter(j => j.n >= m[1] && j.n <= m[2]).map(j => `- **Jour ${j.n}** · ${j.titre} : ${j.objectif}`).join("\n")}\n`; });
  console.log(`${cle} : ${jours.length}/60 séances`);
}
writeFileSync(new URL(`${NIVEAU}-60-jours-progression.md`, racine), md);
if (erreurs.length) { console.error(erreurs.join("\n")); process.exit(1); }
