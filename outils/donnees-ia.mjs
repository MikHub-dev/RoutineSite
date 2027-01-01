/* Fabrique data/ia.json et ia-60-jours-progression.md à partir de ia/outils.js et ia/jours/*.js
   (à relancer après toute modification de ces fichiers) :
     node outils/donnees-ia.mjs
   La page de l'élève n'utilise pas ce fichier. Il sert à la correction des réponses écrites par Claude, à la liste des séances,
   à la recherche et aux « Exercices et corrigés » de l'espace enseignant : même format que les autres routines. */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const racine = new URL("../", import.meta.url);
const lire = f => readFileSync(new URL(f, racine), "utf8");
const esc = 'const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", \'"\': "&quot;" }[c]));\n';   // dans la page, esc() vient de commun.js
const code = esc + ["ia/outils.js", ...readdirSync(new URL("ia/jours/", racine)).sort().map(f => "ia/jours/" + f)].map(lire).join("\n;\n");
const { JOURS, MODULES, CRITERES, T, ordreChoix } = vm.runInNewContext(code + "\n;({ JOURS, MODULES, CRITERES, T, ordreChoix })", { TextEncoder });

const texte = h => String(h).replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ").replace(/ ([.,])/g, "$1").trim();
const ech = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Un schéma est remplacé par sa légende.
const sansSvg = h => h.replace(/<svg[^>]*aria-label="([^"]*)"[\s\S]*?<\/svg>/g, "<p><em>Schéma : $1</em></p>");
const parties = d => [...d.p, ...(d.x || [])].map(p => `<h3>${p[0]}</h3>${sansSvg(p[1])}`).join("");

const erreurs = [];
const jours = Array.from({ length: 60 }, (_, i) => {
  const n = i + 1, d = JOURS[n], m = Math.floor(i / 5);
  if (!d) { erreurs.push(`jour ${n} absent`); return null; }
  if (d.p.length !== 2 || d.p.some(p => (p[1].match(/<svg/g) || []).length !== 1)) erreurs.push(`jour ${n} : il faut deux points, avec un schéma chacun`);
  if (d.q.length !== 5 || d.q.some(q => q[1].length !== 3)) erreurs.push(`jour ${n} : il faut 5 questions à 3 choix`);
  return { n, module: m + 1, titre: T(d.t), titreTxt: texte(T(d.t)), niveau: "Terminale", objectif: texte(T(d.p[0][2])),
    apprendre: T(d.i + parties(d) + `<h3>Les mots du jour</h3><ul>${d.m.map(x => `<li><strong>${x[0]}</strong> : ${x[1]}</li>`).join("")}</ul>`) + (d.py ? `<h3>${d.py[0]}</h3>${T(`<p>${d.py[2]}</p>`)}<pre>${ech(d.py[1])}</pre>` : ""),
    quiz: d.q.map((q, k) => { const o = ordreChoix(n, k); return { question: texte(T(q[0])), choix: o.map(j => texte(T(q[1][j]))), bonne: o.indexOf(0), explication: texte(T(q[2])) }; }),
    exercices: [{ etoiles: n % 5 ? 2 : 3, titre: "À rédiger",
      enonce: T(`<p>${d.e[0]}</p><p>Ta réponse est jugée sur ces ${CRITERES.length} critères, un point chacun :</p><ol>${CRITERES.map(c => `<li>${c}</li>`).join("")}</ol>`),
      correction: T(`<p>Un point par critère rempli, ${CRITERES.length} points au total. Le corrigé est un exemple : une autre démarche ou d'autres exemples comptent s'ils sont justes. Signaler les erreurs de calcul en refaisant l'étape fausse.</p>${d.e[1]}`) }],
    retenir: [...d.p.map(p => p[2]), ...(d.r ? [d.r] : [])].map(x => T(x)).join("</p><p>") };
});
if (erreurs.length) { console.error(erreurs.join("\n")); process.exit(1); }
const modules = MODULES.map((titre, i) => ({ id: i + 1, titre, resume: `Jours ${i * 5 + 1} à ${i * 5 + 5}`, niveau: "Terminale" }));
writeFileSync(new URL("data/ia.json", racine), JSON.stringify({ modules, defs: "", jours }, null, 1) + "\n");
writeFileSync(new URL("ia-60-jours-progression.md", racine), `# Créer une IA de zéro en 60 jours

Une séance de 30 minutes par jour, au niveau de la Terminale. Chaque jour : une activité à manipuler, un cours avec deux schémas, les mots du jour, cinq questions et une réponse écrite, corrigée sur trois critères. Le cinquième jour de chaque module est un bilan.

` + MODULES.map((t, m) => `## Module ${m + 1} · ${t}\n\n` + jours.slice(m * 5, m * 5 + 5).map(j => `- **Jour ${j.n} · ${j.titreTxt}** : ${j.objectif}`).join("\n")).join("\n\n") + "\n");
console.log(`${jours.length} jours, ${jours.reduce((s, j) => s + j.quiz.length, 0)} questions, ${Math.round(JSON.stringify(jours).length / 1024)} Ko`);
