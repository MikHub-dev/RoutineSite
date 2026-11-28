// Tests de la progression des jeux (node worker/test/progres.test.mjs)
import assert from "node:assert/strict";
import worker from "../src/index.js";

const kv = new Map();
const env = {
  ALLOWED_ORIGINS: "https://mikhub-dev.github.io", SEL: "mathsite:", ADMIN_PASSWORD: "secret-test",
  EMPREINTES: '{"5e":["654d4fa909495b0710821b8082beebf52b06171c7f472707a81d0cef502248ee"],"seconde":["94e8298f0ac4d1e3465d9f8681ce4917e8b8cd088f26be28ddbef9bf6a7d4c81"],"famille":["8fcce93c08b4a5eeac2572ca661b19db7077c73c344e66b0c4a7915d6d9f5729"]}',
  SUIVI: {
    async get(k) { return kv.get(k) ?? null; },
    async put(k, v) { kv.set(k, v); },
    async delete(k) { kv.delete(k); },
    async list({ prefix }) { return { keys: [...kv.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }; }
  }
};
const appel = async (chemin, corps) => {
  const r = await worker.fetch(new Request("https://w.example" + chemin, {
    method: "POST", headers: { "Content-Type": "application/json", Origin: "https://mikhub-dev.github.io", "CF-Connecting-IP": "1.2.3.4" }, body: JSON.stringify(corps)
  }), env);
  return { statut: r.status, corps: await r.json() };
};

let r = await appel("/progres/lire", { classe: "5e", code: "ESSAIC" });
assert.equal(r.statut, 200); assert.deepEqual(r.corps.progres, {}); assert.deepEqual(r.corps.dates, []);
r = await appel("/progres/ecrire", { classe: "5e", code: "ESSAIC", site: "iasite", valeurs: { "quiz:iasite:donnees": { score: 2, total: 3 }, "iasite:etapes-vues": [1, 3] } });
assert.equal(r.statut, 200);
r = await appel("/progres/ecrire", { classe: "5e", code: "ESSAIC", site: "iasite", valeurs: { "quiz:iasite:donnees": { score: 3, total: 3 }, "iasite:etapes-vues": null } });
r = await appel("/progres/lire", { classe: "5e", code: "ESSAIC" });
assert.deepEqual(r.corps.progres, { iasite: { "quiz:iasite:donnees": { score: 3, total: 3 } } }, "fusion et effacement");
r = await appel("/progres/lire", { classe: "seconde", code: "ESSAIS" });
assert.deepEqual(r.corps.progres, {}, "chaque code a sa progression");
r = await appel("/progres/ecrire", { classe: "seconde", code: "ESSAIC", site: "iasite", valeurs: {} });
assert.equal(r.statut, 403, "code d'une autre classe refusé");
r = await appel("/progres/ecrire", { classe: "5e", code: "ESSAIC", site: "autre", valeurs: {} });
assert.equal(r.statut, 400, "site inconnu");
r = await appel("/progres/ecrire", { classe: "5e", code: "ESSAIC", site: "iasite", valeurs: { x: "a".repeat(5000) } });
assert.equal(r.statut, 400, "valeur trop longue");
await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "probabilites", jour: 4 });
r = await appel("/progres/lire", { classe: "5e", code: "ESSAIC" });
assert.equal(r.corps.dates.length, 1, "dates des jours faits");
r = await appel("/admin/progres", { motdepasse: "faux" }); assert.equal(r.statut, 401);
r = await appel("/admin/progres", { motdepasse: "secret-test" });
assert.equal(r.corps.eleves.length, 1); assert.equal(r.corps.eleves[0].code, "ESSAIC");
// Classe « Famille » (code de test, pas un vrai code)
r = await appel("/progres/lire", { classe: "famille", code: "testfamille" }); assert.equal(r.statut, 200);
r = await appel("/progres/lire", { classe: "famille", code: "ESSAIC" }); assert.equal(r.statut, 403);
r = await appel("/progres/lire", { classe: "5e", code: "TESTFAMILLE" }); assert.equal(r.statut, 403);
console.log("progres.test.mjs : OK");
