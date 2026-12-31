/* Fabrique data/geopolitique.json et geopolitique-50-jours-progression.md à partir de geopolitique.html (jour 1) et de
   geopolitique/contenu.js et geopolitique/jours/*.js (à relancer après toute modification de ces fichiers) :
     node outils/donnees-geopolitique.mjs
   La page de l'élève n'utilise pas ce fichier. Il sert à la correction des réponses écrites par Claude, à la liste des séances,
   à la recherche et aux « Exercices et corrigés » de l'espace enseignant : même format que les autres routines. */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const racine = new URL("../", import.meta.url);
const lire = f => readFileSync(new URL(f, racine), "utf8");
const page = lire("geopolitique.html");
const window = {};
const contexte = vm.createContext({ window });
["contenu.js", ...readdirSync(new URL("geopolitique/jours/", racine)).sort().map(f => "jours/" + f)].forEach(f => vm.runInContext(lire("geopolitique/" + f), contexte));
const { PLAN, QUIZ, JOURS } = window;

const section = i => page.split(`<section id="s${i}"`)[1].split("</section>")[0].replace(/^[^>]*>/, "");
const texte = h => String(h).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").replace(/ ([.,])/g, "$1").trim();
const ecrire1 = section(4);
JOURS[1] = { s0: section(0), s1: section(1), quiz: QUIZ, ecrire: {
  h: "À toi d'expliquer", q: texte(ecrire1.match(/<b>(.*?)<\/b>/)[1]), c: texte(ecrire1.match(/<\/b>(.*?)<\/p>/)[1]),
  crit: [...ecrire1.matchAll(/<input type="checkbox"> (.*?)<\/label>/g)].map(x => x[1]), modele: ecrire1.match(/id="r-m" hidden><h3[^>]*>[^<]*<\/h3><p>(.*?)<\/p>/)[1] } };

// Cours en texte : sans les cartes ni leurs commandes, avec les encadrés du site.
const cours = h => h.replace(/<h1>.*?<\/h1>|<p class="chapo">.*?<\/p>/gs, "")
  .replace(/<div class="fig">.*?(?=<h2|<p class="texte|<div class="def|<ul class="dates|<dl|$)/gs, "")
  .replace(/<div[^>]* id="[^"]*"[^>]*><\/div>|<button.*?<\/button>|<textarea.*?<\/textarea>/gs, "")
  .replace(/<h2[^>]*>/g, "<h3>").replace(/<\/h2>/g, "</h3>")
  .replace(/<div class="def[^"]*"[^>]*><b class="t">(.*?)<\/b>/g, '<div class="box box-def"><div class="box-h">$1</div>')
  .replace(/ class="(texte|cinq|dates|defile)"/g, "").replace(/ style="[^"]*"/g, "").replace(/<\/?div class="defile">/g, "")
  .replace(/<li><b>(.*?)<\/b><span>(.*?)<\/span><\/li>/gs, "<li><strong>$1</strong> : $2</li>")
  .replace(/<dl>/g, "<ul>").replace(/<\/dl>/g, "</ul>").replace(/<div><dt>(.*?)<\/dt><dd>(.*?)<\/dd><\/div>/gs, "<li><strong>$1</strong> : $2</li>")
  .replace(/\n+/g, "\n").trim();
const cartes = D => Object.values(D.atlas || {}).flatMap(a => a.v || a).map(v => `<li><strong>${v.b || "Carte"}</strong> : ${v.x || ""}</li>`).join("");
const choix = (q, i, n) => {
  if (Array.isArray(q[1])) return { question: texte(q[0]), choix: q[1].map(texte), bonne: q[2], explication: texte(q[3]) };
  const k = (n + i) % 3, l = [q[2], q[3]]; l.splice(k, 0, q[1]);
  return { question: texte(q[0]), choix: l.map(texte), bonne: k, explication: texte(q[4]) };
};

const jours = Array.from({ length: 50 }, (_, i) => {
  const n = i + 1, D = JOURS[n], m = Math.floor(i / 5), titre = PLAN[m][2][i % 5].split("|")[0], E = D.ecrire;
  const crit = typeof E.crit === "string" ? E.crit.split("|") : E.crit;
  const liste = `<ol>${crit.map(c => `<li>${c}</li>`).join("")}</ol>`, vues = cartes(D);
  const chapo = (D.s0.match(/<p class="chapo">(.*?)<\/p>/s) || [, ""])[1];
  return { n, module: m + 1, titre, titreTxt: texte(titre), niveau: "Lycée", objectif: texte(chapo),
    apprendre: cours(D.s0) + (vues ? `<h3>Ce que montrent les cartes</h3><ul>${vues}</ul>` : "") + cours(D.s1),
    quiz: D.quiz.map((q, k) => choix(q, k, n)),
    exercices: [{ etoiles: n % 5 ? 2 : 3, titre: texte(E.h),
      enonce: `<p><strong>${E.q}</strong> ${E.c}</p><p>Ta réponse est jugée sur ces ${crit.length} critères, un point chacun :</p>${liste}`,
      correction: `<p>Un point par critère rempli, ${crit.length} points au total :</p>${liste}<p>La réponse est libre : tout plan clair et tout exemple exact comptent, même s'ils ne sont pas dans le cours du jour. Une prise de position n'enlève pas de point si les faits sont justes ; signaler les erreurs de date, de lieu ou de chiffre. Les points de vue des acteurs sont présentés à égalité.</p><p><strong>Une réponse possible :</strong> ${E.modele}</p>` }] };
});
const modules = PLAN.map(([titre, programme], i) => ({ id: i + 1, titre, resume: `Jours ${i * 5 + 1} à ${i * 5 + 5}`, niveau: programme }));
writeFileSync(new URL("data/geopolitique.json", racine), JSON.stringify({ modules, defs: "", jours }, null, 1) + "\n");

writeFileSync(new URL("geopolitique-50-jours-progression.md", racine), `# Géopolitique en 50 jours

Une séance de 30 minutes par jour, au niveau du lycée. Chaque jour : des cartes à manipuler, un cours, cinq lieux à placer, dix questions et une réponse écrite de 8 à 12 lignes, corrigée sur cinq critères. Le cinquième jour de chaque module est un bilan. Entre parenthèses : le lien avec le programme de la spécialité histoire-géographie, géopolitique et sciences politiques (HGGSP).

` + PLAN.map(([t, h, l], m) => `## Module ${m + 1} · ${t} (${h})\n\n` + l.map((x, k) => { const [a, c] = x.split("|"), j = jours[m * 5 + k]; return `- **Jour ${j.n} · ${a}** : ${j.objectif} Carte : ${c}.`; }).join("\n")).join("\n\n") + "\n");
console.log(`${jours.length} jours, ${jours.reduce((s, j) => s + j.quiz.length, 0)} questions, ${Math.round(JSON.stringify(jours).length / 1024)} Ko`);
