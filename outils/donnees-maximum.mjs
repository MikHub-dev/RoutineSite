/* Fabrique data/maximum.json à partir de maximum/m01.js … m10.js (à relancer après toute modification de ces fichiers) :
     node outils/donnees-maximum.mjs
   La page de l'élève (maximum.html) n'utilise pas ce fichier. Il sert à la liste des séances (seances.html), à la recherche,
   et aux « Exercices et corrigés » de l'espace enseignant (corrige.html) : même format que les autres routines. */
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const racine = new URL("../", import.meta.url);
const lire = f => readFileSync(new URL(f, racine), "utf8");
const boite = lire("maximum.html").split("<script>")[1].split("</script>")[0];   // boîte à dessin et formats D, N, M
const fichiers = Array.from({ length: 10 }, (_, i) => lire(`maximum/m${String(i + 1).padStart(2, "0")}.js`));
const { JOURS, MOD } = vm.runInNewContext([boite, ...fichiers, "({ JOURS, MOD })"].join("\n"), { Math, console });

// Même mélange des choix que sur la page de l'élève (« ordre » dans maximum/moteur.js).
const ordre = vm.runInNewContext(lire("maximum/moteur.js").match(/^const ordre=(.*?);$/m)[1]);
const nombre = n => String(n).replace("-", "−").replace(".", ",");
const code = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const partie = ([titre, html]) => `<h3>${titre}</h3>${html}`;
const exercice = n => (q, i) => ({
  etoiles: i < 6 ? 1 : 2,
  titre: i < 6 ? "Pour tous" : "Lycée, bonus au collège",
  enonce: `<p>${q.q}</p>` + (q.c ? `<ul>${(q.r === undefined ? ordre(n, i, q.c.length).map(k => q.c[k]) : q.c).map(x => `<li>${x}</li>`).join("")}</ul>` : `<p>Réponse attendue : un nombre${q.u ? ` (${q.u})` : ""}.</p>`),
  correction: `<p><strong>${q.c ? q.c[q.r || 0] : `${nombre(q.n)} ${q.u || ""}`.trim()}</strong>${!q.c && q.t ? ` (accepté à ${nombre(q.t)} près)` : ""}</p><p>${q.e}</p>`
});
const jours = JOURS.map((d, n) => d && {
  n, module: Math.floor((n - 1) / 5) + 1, titre: d.t, titreTxt: d.t.replace(/<[^>]+>/g, ""), niveau: "Collège et lycée",
  objectif: d.a.replace(/<[^>]+>/g, ""),
  apprendre: d.c.map(partie).join("") + partie(["Côté lycée : " + d.l[0], d.l[1]]),
  exercices: d.q.map(exercice(n)),
  python: { titre: d.py.t, solution: code(d.py.c.trim().split("\n").map(l => l.replace(/\s*#@ .*$/, "")).join("\n")) },
  retenir: d.r.join("<br>")
}).filter(Boolean);
const modules = MOD.map((titre, i) => ({ id: i + 1, titre, resume: `Jours ${i * 5 + 1} à ${i * 5 + 5}`, niveau: "" }));
writeFileSync(new URL("data/maximum.json", racine), JSON.stringify({ modules, defs: "", jours }));

const lignes = ["# Le maximum avec le minimum en 50 jours", "",
  "Une séance de 30 minutes par jour, pour le collège et le lycée : partir d'un résultat moyen, l'améliorer sans dépenser plus, et s'approcher de la limite. Chaque jour : un schéma interactif ou une animation, un cours, 10 questions notées (6 au collège, les 4 autres en bonus) et un atelier Python pour le lycée."];
modules.forEach(m => { lignes.push("", `## Module ${m.id} · ${m.titre}`, ""); jours.filter(j => j.module === m.id).forEach(j => lignes.push(`- **Jour ${j.n} · ${j.titreTxt}** : ${j.objectif}`)); });
writeFileSync(new URL("maximum-minimum-50-jours-progression.md", racine), lignes.join("\n") + "\n");
console.log(`${jours.length} jours écrits`);
