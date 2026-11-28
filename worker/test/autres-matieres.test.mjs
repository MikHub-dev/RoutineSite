// Tests des « Préparations aux autres matières » (node worker/test/autres-matieres.test.mjs)
// Données FICTIVES : code de test calculé ici, faux dépôt GitHub en mémoire.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import worker from "../src/index.js";

const CODE = "TESTAMX";
const emp = createHash("sha256").update(`mathsite:5e:${CODE}`).digest("hex");
const kv = new Map();
const env = {
  ALLOWED_ORIGINS: "https://mikhub-dev.github.io", SEL: "mathsite:", ADMIN_PASSWORD: "secret-test",
  EMPREINTES: JSON.stringify({ "5e": [emp], seconde: [] }), GITHUB_TOKEN: "ghp_test", AUDIO_REPO: "Test/prive",
  SUIVI: {
    async get(k) { return kv.get(k) ?? null; }, async put(k, v) { kv.set(k, v); }, async delete(k) { kv.delete(k); },
    async list({ prefix }) { return { keys: [...kv.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }; }
  }
};
const depot = new Map(); let sha = 0; const puts = [];
globalThis.fetch = async (url, opt = {}) => {
  const p = decodeURIComponent(new URL(String(url)).pathname), m = opt.method || "GET";
  const rep = (corps, statut = 200) => new Response(JSON.stringify(corps), { status: statut });
  if (/^\/repos\/[^/]+\/[^/]+$/.test(p)) return rep({ private: true });
  const x = p.match(/^\/repos\/[^/]+\/[^/]+\/contents\/(.+)$/);
  if (!x) return rep({}, 404);
  const chemin = x[1];
  if (m === "PUT") {
    const b = JSON.parse(opt.body);
    if (depot.has(chemin) && !b.sha) return rep({}, 422);
    depot.set(chemin, Buffer.from(b.content, "base64").toString()); puts.push(chemin);
    return rep({ content: { sha: "s" + (++sha) } }, 201);
  }
  if (!depot.has(chemin)) return rep({}, 404);
  return rep({ sha: "x", content: Buffer.from(depot.get(chemin)).toString("base64") });
};
let maintenant = Date.now(); // new Date() du Worker garde l’heure réelle
Date.now = () => maintenant;
const appel = async (chemin, corps) => {
  const r = await worker.fetch(new Request("https://w.example" + chemin, { method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://mikhub-dev.github.io", "CF-Connecting-IP": "1.2.3.4" }, body: JSON.stringify(corps) }), env);
  return { statut: r.status, corps: await r.json() };
};
const moi = { classe: "5e", code: CODE.toLowerCase() };

// Code inconnu, matière inconnue, score incohérent
let r = await appel("/am/quiz", { classe: "5e", code: "INCONNU1", matiere: "maths", quiz: 1, justes: 3, total: 15, envoi: "1795800000000" });
assert.equal(r.statut, 403);
r = await appel("/am/quiz", { ...moi, matiere: "anglais", quiz: 1, justes: 3, total: 15, envoi: "1795800000000" }); assert.equal(r.statut, 400);
r = await appel("/am/quiz", { ...moi, matiere: "maths", quiz: 1, justes: 16, total: 15, envoi: "1795800000000" }); assert.equal(r.statut, 400);

// Quiz enregistré (une seule fois, même si renvoyé)
r = await appel("/am/quiz", { ...moi, matiere: "maths", quiz: 2, titre: "Symétrie", justes: 12, total: 15, erreurs: [3, 7, 99, 11], envoi: "1795800000001" });
assert.equal(r.statut, 200); assert.equal(r.corps.quiz.note, 16); assert.deepEqual(r.corps.quiz.erreurs, [3, 7, 11]);
r = await appel("/am/quiz", { ...moi, matiere: "maths", quiz: 2, titre: "Symétrie", justes: 15, total: 15, envoi: "1795800000001" });
assert.ok(r.corps.deja, "même envoi : pas de second enregistrement");

// Exercice : réponse vide refusée, puis rendu déposé dans le dépôt privé
r = await appel("/am/envoyer", { ...moi, matiere: "svt", exercice: 3, titre: "Spallanzani", envoi: "1795800000002", reponse: " " }); assert.equal(r.statut, 400);
r = await appel("/am/envoyer", { ...moi, matiere: "svt", exercice: 3, titre: "Spallanzani", envoi: "1795800000002", reponse: "1. Le tube A est le témoin." });
assert.equal(r.statut, 200); assert.equal(r.corps.envoi.statut, "en_cours"); assert.equal(r.corps.envoi.essai, 1);
const chemin = "autres-matieres/reponses/5e/TESTAMX/svt/exercice-03/1795800000002.json";
assert.ok(depot.has(chemin), "envoi déposé dans le dépôt privé");
assert.equal(JSON.parse(depot.get(chemin)).reponse, "1. Le tube A est le témoin.");
r = await appel("/am/envoyer", { ...moi, matiere: "svt", exercice: 3, titre: "Spallanzani", envoi: "1795800000002", reponse: "autre" });
assert.ok(r.corps.deja); assert.equal(puts.length, 1, "pas de second dépôt");

// Avant la correction : en cours ; après : note sur 20 et manquements
r = await appel("/am/etat", moi);
assert.equal(r.corps.quiz.length, 1); assert.equal(r.corps.exercices[0].statut, "en_cours"); assert.equal(r.corps.exercices[0].correction, null);
depot.set("autres-matieres/corrections/5e/TESTAMX/svt/exercice-03/1795800000002.json", JSON.stringify({ statut: "ok", relance: 0, date: "2026-11-29T10:02:00Z",
  correction: { note: 13.3, pointsForts: ["Témoin bien identifié"], manquements: ["Facteur variable non cité", "Pas de conclusion"],
    questions: [{ question: "1", verdict: "juste", commentaire: "ok" }, { question: "2", verdict: "vide", commentaire: "" }], texte: "Bonjour Marc…", aVerifier: "" } }));
maintenant += 20000;
r = await appel("/am/etat", moi);
const ex = r.corps.exercices[0];
assert.equal(ex.statut, "corrige"); assert.equal(ex.correction.note, 13.5, "note arrondie au demi-point");
assert.deepEqual(ex.correction.manquements, ["Facteur variable non cité", "Pas de conclusion"]);

// Espace enseignant : mot de passe, prénom au lieu du code, modification, relance, suppression
r = await appel("/admin/am", { motdepasse: "faux" }); assert.equal(r.statut, 401);
r = await appel("/admin/am", { motdepasse: "secret-test" });
assert.equal(r.corps.quiz.length, 1); assert.equal(r.corps.exercices.length, 1);
assert.ok(!("code" in r.corps.exercices[0]) && !("code" in r.corps.quiz[0]), "le code ZF ne sort jamais vers l'enseignant");
const cle = r.corps.exercices[0].cle;
r = await appel("/admin/am/modifier", { motdepasse: "secret-test", cle, note: 21, texte: "x" }); assert.equal(r.statut, 400);
r = await appel("/admin/am/modifier", { motdepasse: "secret-test", cle, note: 15, texte: "Relu par l'enseignant." });
assert.equal(r.corps.correction.note, 15);
r = await appel("/am/etat", moi); assert.ok(r.corps.exercices[0].valide); assert.equal(r.corps.exercices[0].correction.texte, "Relu par l'enseignant.");
r = await appel("/admin/am/relancer", { motdepasse: "secret-test", cle }); assert.equal(r.corps.statut, "en_cours");
assert.equal(JSON.parse(depot.get(chemin)).relance, 1, "relance : fichier mis à jour, nouvelle correction");
r = await appel("/admin/am/supprimer", { motdepasse: "secret-test", cle }); assert.equal(r.corps.supprimes, 1);
r = await appel("/am/etat", moi); assert.equal(r.corps.exercices.length, 0);

// Quota d'exercices par jour
for (let i = 0; i < 30; i++) await appel("/am/envoyer", { ...moi, matiere: "latin", exercice: 1, envoi: String(1795900000000 + i), reponse: "réponse " + i });
r = await appel("/am/envoyer", { ...moi, matiere: "latin", exercice: 1, envoi: "1795999999999", reponse: "encore" }); assert.equal(r.statut, 429);

console.log("autres-matieres : tous les tests passent");
