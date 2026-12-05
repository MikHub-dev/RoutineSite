// Tests de l'examen FFJM chronométré (node worker/test/examen.test.mjs)
// Données FICTIVES : sujets inventés et code de test calculé ici (aucun vrai sujet, aucune vraie réponse, aucun vrai code).
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import worker from "../src/index.js";
import { reponseJuste, profilEnPourcents, profilGlobal, ouverture, finExamen } from "../src/examen.js";

// ----- Fonctions pures -----
assert.equal(ouverture(21), "2026-11-28"); assert.equal(ouverture(20), "2026-11-28");
assert.equal(ouverture(19), "2026-11-29"); assert.equal(ouverture(1), "2026-12-08");
assert.equal(new Date(finExamen("5e")).toISOString(), "2026-12-15T22:59:59.999Z", "fin à 23 h 59 heure de Paris (hiver)");
const P = (attendu, formes = []) => ({ attendu, formes });
assert.ok(reponseJuste(P(4), "4 vols")); assert.ok(reponseJuste(P(4), "il faut 8/2 = 4")); assert.ok(!reponseJuste(P(4), "8"));
assert.ok(reponseJuste(P(102692), "SOLEIL = 102 692")); assert.ok(reponseJuste(P(1070), "1 070 g"));
assert.ok(reponseJuste(P(5), "5 valeurs : 17, 19, 20, 21 et 22")); assert.ok(!reponseJuste(P(5), ""));
assert.ok(reponseJuste(P(210, ["3 min 30"]), "3 min 30")); assert.ok(reponseJuste(P(4), "x = 4 cm"));
assert.ok(reponseJuste(P({ mots: ["vert"], interdits: ["jaune"] }), "Vert !")); assert.ok(!reponseJuste(P({ mots: ["vert"], interdits: ["jaune"] }), "vert ou jaune"));
assert.ok(reponseJuste(P({ ordre: ["ana", "bob", "eve"] }), "1er Ana, 2e Bob, 3e Ève")); assert.ok(!reponseJuste(P({ ordre: ["ana", "bob", "eve"] }), "Bob, Ana, Eve"));
assert.deepEqual(profilEnPourcents({ claude: 6, gemini: 3, copilot: 1 }, { claude: true, gemini: true, copilot: true }), { claude: 60, gemini: 30, copilot: 10 });
assert.deepEqual(profilEnPourcents({ claude: 6, gemini: 2, copilot: 9 }, { claude: true, gemini: true, copilot: false }), { claude: 75, gemini: 25 }, "sans méthode Copilot : Copilot neutre, partage entre Claude et Gemini");
assert.deepEqual(profilGlobal([{ claude: 60, gemini: 30, copilot: 10 }, { claude: 50, gemini: 50 }]), { claude: 52, gemini: 38, copilot: 10 });

// ----- Serveur -----
const CODE = "TESTEXA";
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
const problemes = Array.from({ length: 21 }, (_, i) => ({
  n: i + 1, titre: `Sujet fictif ${i + 1}`, pattern: "Pattern fictif", question: "Combien ?", enonce: `<p>Énoncé fictif ${i + 1}</p>`,
  reponse: `${7000 + i} choses`, attendu: 7000 + i, formes: [], reference: "",
  methodes: { claude: "<p>méthode C</p>", gemini: "<p>méthode G</p>", copilot: i % 2 ? "<p>méthode P</p>" : null }, titresMethodes: {}
}));
const depot = new Map([["examen-ffjm/5e.json", JSON.stringify({ classe: "5e", regle: "Règle fictive", problemes })]]);
let sha = 0;
globalThis.fetch = async (url, opt = {}) => {
  const p = decodeURIComponent(new URL(String(url)).pathname), m = opt.method || "GET";
  const rep = (corps, statut = 200) => new Response(typeof corps === "string" ? corps : JSON.stringify(corps), { status: statut });
  if (/^\/repos\/[^/]+\/[^/]+$/.test(p)) return rep({ private: true });
  const x = p.match(/^\/repos\/[^/]+\/[^/]+\/contents\/(.+)$/);
  if (!x) return rep({}, 404);
  const chemin = x[1];
  if (m === "PUT") { const b = JSON.parse(opt.body); depot.set(chemin, Buffer.from(b.content, "base64").toString()); return rep({ content: { sha: "s" + (++sha) } }, 201); }
  if (!depot.has(chemin)) return rep({}, 404);
  if (String(opt.headers && opt.headers.Accept).includes("raw")) return rep(depot.get(chemin));
  return rep({ sha: "x", content: Buffer.from(depot.get(chemin)).toString("base64") });
};
let maintenant = Date.parse("2026-11-28T16:00:00Z");
Date.now = () => maintenant;
const appel = async (chemin, corps) => {
  const r = await worker.fetch(new Request("https://w.example" + chemin, { method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://mikhub-dev.github.io", "CF-Connecting-IP": "1.2.3.4" }, body: JSON.stringify(corps) }), env);
  return { statut: r.status, corps: await r.json() };
};
const moi = { classe: "5e", code: CODE.toLowerCase() };

let r = await appel("/examen/etat", { classe: "5e", code: "INCONNU1" }); assert.equal(r.statut, 403);
r = await appel("/examen/etat", moi);
assert.equal(r.statut, 200);
const parN = n => r.corps.sujets.find(s => s.n === n);
assert.equal(parN(21).statut, "a_faire"); assert.equal(parN(20).statut, "a_faire"); assert.equal(parN(19).statut, "verrouille");
assert.equal(parN(19).titre, undefined, "titre d'un sujet fermé jamais envoyé");
assert.ok(!JSON.stringify(r.corps).includes("7020"), "aucune réponse dans l'état");

r = await appel("/examen/commencer", { ...moi, n: 19 }); assert.equal(r.statut, 403, "sujet pas encore ouvert");
r = await appel("/examen/commencer", { ...moi, n: 21 });
assert.equal(r.statut, 200); assert.equal(r.corps.enonce, "<p>Énoncé fictif 21</p>"); assert.equal(r.corps.regle, "Règle fictive");
assert.ok(!JSON.stringify(r.corps).includes("7020"), "pas de réponse avec l'énoncé"); assert.ok(!("methodes" in r.corps));
const debut1 = r.corps.debut;
maintenant += 5 * 60e3;
r = await appel("/examen/commencer", { ...moi, n: 21 }); assert.equal(r.corps.debut, debut1, "recharger ne relance pas le chrono");
r = await appel("/examen/brouillon", { ...moi, n: 21, reponse: "12", raisonnement: "brouillon" }); assert.equal(r.statut, 200);
r = await appel("/examen/rendre", { ...moi, n: 21, reponse: "Il y en a 12", raisonnement: "J'ai compté" });
assert.equal(r.corps.verdict, "a_refaire");
assert.ok(depot.has(`examen/copies/5e/${CODE}/n-21/essai-1.json`), "copie déposée pour Claude");
r = await appel("/examen/rendre", { ...moi, n: 21, reponse: "7020" }); assert.equal(r.corps.deja, true); assert.equal(r.corps.verdict, "a_refaire", "pas de second rendu");
r = await appel("/examen/commencer", { ...moi, n: 21 }); assert.equal(r.statut, 409, "un « À refaire » revient le lendemain");
r = await appel("/examen/resultat", { ...moi, n: 21 });
assert.equal(r.corps.retour.statut, "en_cours"); assert.equal(r.corps.methodes, undefined, "pas de méthode avant un Bravo");
assert.ok(!JSON.stringify(r.corps).includes("7020 choses"));

// Retour de Claude avec une piste qui donne la réponse : retirée par le serveur
depot.set(`examen/retours/5e/${CODE}/n-21/essai-1.json`, JSON.stringify({ statut: "ok", relance: 0, retour: {
  texte: "Tu as compté trop vite.", erreurs: "La réponse est 7020, pas 12.", pattern: "Pattern fictif",
  methodesPossibles: ["Faire un tableau"], pistes: ["Compte par paquets de 10", "Tu dois trouver 7 020"] } }));
maintenant += 20e3;
r = await appel("/examen/resultat", { ...moi, n: 21 });
assert.equal(r.corps.retour.statut, "pret"); assert.equal(r.corps.retour.erreurs, ""); assert.deepEqual(r.corps.retour.pistes, ["Compte par paquets de 10"]);
assert.ok(!JSON.stringify(r.corps).includes("7020"), "la réponse n'est jamais envoyée avant un Bravo");

// Lendemain : nouvel essai juste -> Bravo, méthodes, profil
maintenant = Date.parse("2026-11-29T09:00:00Z");
r = await appel("/examen/etat", moi); assert.equal(r.corps.sujets.find(s => s.n === 21).statut, "a_refaire"); assert.equal(r.corps.sujets.find(s => s.n === 19).statut, "a_faire");
r = await appel("/examen/commencer", { ...moi, n: 21 }); assert.equal(r.corps.essai, 2);
r = await appel("/examen/rendre", { ...moi, n: 21, reponse: "7020 choses", raisonnement: "Par paquets de 10" });
assert.equal(r.corps.verdict, "bravo");
const fil = JSON.parse(kv.get("mur:fil") || "[]"); assert.equal(fil.length, 0, "sans prénom connu, rien sur le mur (jamais de code)");
depot.set(`examen/retours/5e/${CODE}/n-21/essai-2.json`, JSON.stringify({ statut: "ok", relance: 0, retour: { texte: "Bravo, 7020 est juste.", ressemblance: { claude: 8, gemini: 4, copilot: 6 } } }));
r = await appel("/examen/resultat", { ...moi, n: 21 });
assert.equal(r.corps.verdict, "bravo"); assert.equal(r.corps.methodes.claude, "<p>méthode C</p>"); assert.equal(r.corps.methodes.copilot, null);
assert.deepEqual(r.corps.retour.profil, { claude: 67, gemini: 33 }, "n°21 sans Copilot : profil sur Claude et Gemini");
r = await appel("/examen/etat", moi); assert.equal(r.corps.sujets.find(s => s.n === 21).statut, "bravo"); assert.deepEqual(r.corps.profil, { claude: 67, gemini: 33 });
r = await appel("/examen/commencer", { ...moi, n: 21 }); assert.equal(r.statut, 409, "sujet réussi : plus de chrono");

// Chrono dépassé sans rendu : clos avec le brouillon à la consultation suivante
r = await appel("/examen/commencer", { ...moi, n: 20 });
await appel("/examen/brouillon", { ...moi, n: 20, reponse: "7019", raisonnement: "presque" });
maintenant += 21 * 60e3;
r = await appel("/examen/rendre", { ...moi, n: 20, reponse: "7019 (corrigé après coup)" });
assert.equal(r.corps.verdict, "bravo", "rendu en retard : c'est le brouillon enregistré à temps qui compte"); assert.equal(r.corps.auto, true);
r = await appel("/examen/commencer", { ...moi, n: 19 });
maintenant += 30 * 60e3;
r = await appel("/examen/etat", moi); assert.equal(r.corps.sujets.find(s => s.n === 19).statut, "attente", "temps écoulé : copie close et partie en correction");

// Fin de l'examen
maintenant = Date.parse("2026-12-15T23:30:00Z");
r = await appel("/examen/etat", moi); assert.equal(r.corps.termine, true);
r = await appel("/examen/commencer", { ...moi, n: 5 }); assert.equal(r.statut, 403);

// Enseignant
r = await appel("/admin/examen", { motdepasse: "faux" }); assert.equal(r.statut, 401);
r = await appel("/admin/examen", { motdepasse: "secret-test" }); assert.equal(r.statut, 200); assert.ok(r.corps.examen.length >= 3);
assert.ok(!JSON.stringify(r.corps).includes(`"${CODE}"`), "l'espace enseignant ne renvoie pas le code");
// Sujets et corrigés (onglet de l'espace enseignant) : seulement avec le mot de passe
r = await appel("/admin/examen/sujets", {}); assert.equal(r.statut, 401);
assert.ok(!JSON.stringify(r.corps).includes("7000"), "sans mot de passe : aucune réponse");
r = await appel("/admin/examen/sujets", { motdepasse: "secret-test" }); assert.equal(r.statut, 200);
assert.equal(r.corps.classes["5e"].problemes.length, 21); assert.equal(r.corps.classes.seconde, null, "classe sans fichier : null");
const s1 = r.corps.classes["5e"].problemes[0];
assert.equal(s1.n, 1); assert.equal(s1.reponse, "7000 choses"); assert.equal(s1.ouverture, "2026-12-08"); assert.equal(s1.methodes.gemini, "<p>méthode G</p>");
console.log("examen : tous les tests passent");
