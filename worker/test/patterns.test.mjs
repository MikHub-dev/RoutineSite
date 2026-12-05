// Tests du quiz des patterns FFJM (node worker/test/patterns.test.mjs). Codes et prénoms FICTIFS, fabriqués ici.
import assert from "node:assert/strict";
import worker from "../src/index.js";
import { PAT_CLES } from "../src/patterns-cles.js";

const SEL = "mathsite:";
const hex = b => Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, "0")).join("");
const sha = async t => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)));
const b64 = u => Buffer.from(u).toString("base64");
async function chiffrer(prenom, code) {
  const k = await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", new TextEncoder().encode("famzak-prenom:" + code)), "AES-GCM", false, ["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  return b64(iv) + "." + b64(new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, new TextEncoder().encode(prenom))));
}
const CODE = "TESTPATT";
const emp = await sha(`${SEL}5e:${CODE}`);
const kv = new Map();
const env = {
  ALLOWED_ORIGINS: "https://mikhub-dev.github.io", SEL, ADMIN_PASSWORD: "secret-test",
  EMPREINTES: JSON.stringify({ "5e": [emp], seconde: [], famille: [] }), PRENOMS: JSON.stringify({ [emp]: await chiffrer("ZOE", CODE) }),
  SUIVI: {
    async get(k) { return kv.get(k) ?? null; }, async put(k, v) { kv.set(k, v); }, async delete(k) { kv.delete(k); },
    async list({ prefix }) { return { keys: [...kv.keys()].filter(k => k.startsWith(prefix)).sort().map(name => ({ name })), list_complete: true }; }
  }
};
const appel = async (chemin, corps) => {
  const r = await worker.fetch(new Request("https://w.example" + chemin, { method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://mikhub-dev.github.io" }, body: JSON.stringify(corps) }), env, { waitUntil() {} });
  return { statut: r.status, corps: await r.json() };
};
const moi = { classe: "5e", code: CODE.toLowerCase() };

// La table couvre les 39 quiz (649 problèmes), patterns de 1 à 26
assert.equal(Object.keys(PAT_CLES).length, 39);
assert.equal(Object.values(PAT_CLES).reduce((n, d) => n + Object.keys(d).length, 0), 649);
for (const d of Object.values(PAT_CLES)) for (const v of Object.values(d)) assert.ok(v.length && v.every(x => Number.isInteger(x) && x >= 1 && x <= 26));

const bonnes = Object.fromEntries(Object.entries(PAT_CLES["2026"]).map(([n, v]) => [n, v[0]]));
const mauvais = n => { for (let p = 1; p <= 26; p++) if (!PAT_CLES["2026"][n].includes(p)) return p; };

// Refus : code inconnu, année inconnue, envoi invalide
let r = await appel("/pat/envoyer", { classe: "5e", code: "INCONNU1", annee: 2026, envoi: "1795800000000", rep: bonnes }); assert.equal(r.statut, 403);
r = await appel("/pat/envoyer", { ...moi, annee: 1994, envoi: "1795800000000", rep: bonnes }); assert.equal(r.statut, 400);
r = await appel("/pat/envoyer", { ...moi, annee: 2026, envoi: "x", rep: bonnes }); assert.equal(r.statut, 400);

// 12 / 18 (67 %) : enregistré, pas sur le mur ; les patterns attendus ne sont pas renvoyés
const rep1 = { ...bonnes }; ["1", "2", "3", "4", "5", "6"].forEach(n => { rep1[n] = mauvais(n); });
r = await appel("/pat/envoyer", { ...moi, annee: 2026, envoi: "1795800000001", rep: rep1 });
assert.equal(r.statut, 200); assert.equal(r.corps.essai.justes, 12); assert.equal(r.corps.essai.total, 18);
assert.deepEqual(r.corps.essai.faux, ["1", "2", "3", "4", "5", "6"]); assert.equal(r.corps.essai.mur, false);
assert.equal(r.corps.prenom, "ZOE");
assert.ok(!JSON.stringify(r.corps).includes("attendus"), "l'élève ne reçoit pas la table");
assert.ok(!JSON.stringify(r.corps).includes(CODE), "le code ZF ne ressort pas");
assert.ok(!kv.get("mur:fil"), "rien sur le mur sous 75 %");

// Même envoi renvoyé : pas de doublon
r = await appel("/pat/envoyer", { ...moi, annee: 2026, envoi: "1795800000001", rep: bonnes }); assert.ok(r.corps.deja); assert.equal(r.corps.essai.justes, 12);

// 14 / 18 (78 %), une réponse vide comptée fausse : sur le mur, une seule fois
const rep2 = { ...bonnes }; delete rep2["1"]; ["2", "3", "4"].forEach(n => { rep2[n] = mauvais(n); }); rep2["5"] = 99;
r = await appel("/pat/envoyer", { ...moi, annee: 2026, envoi: "1795800000002", rep: rep2 });
assert.equal(r.corps.essai.justes, 13);   // 5 = 99 : invalide, donc faux
const rep3 = { ...bonnes }; ["1", "2", "3", "4"].forEach(n => { rep3[n] = mauvais(n); });
r = await appel("/pat/envoyer", { ...moi, annee: 2026, envoi: "1795800000003", rep: rep3 });
assert.equal(r.corps.essai.justes, 14); assert.equal(r.corps.essai.pourcent, 78); assert.equal(r.corps.essai.mur, true);
let fil = JSON.parse(kv.get("mur:fil"));
assert.equal(fil.length, 1); assert.equal(fil[0].prenom, "ZOE"); assert.equal(fil[0].site, "mathsite");
assert.match(fil[0].texte, /\[\[14\/18\]\] patterns au quiz FFJM 2026/);
r = await appel("/pat/envoyer", { ...moi, annee: 2026, envoi: "1795800000004", rep: bonnes });
assert.equal(r.corps.essai.justes, 18); assert.equal(r.corps.essai.mur, false, "déjà sur le mur pour 2026");
assert.equal(JSON.parse(kv.get("mur:fil")).length, 1);

// Autre année : nouvelle réussite possible
const b87 = Object.fromEntries(Object.entries(PAT_CLES["1987"]).map(([n, v]) => [n, v[v.length - 1]]));
r = await appel("/pat/envoyer", { ...moi, annee: "1987", envoi: "1795800000005", rep: b87 });
assert.equal(r.corps.essai.justes, r.corps.essai.total, "un pattern secondaire est accepté"); assert.equal(r.corps.essai.mur, true);

// Mes résultats
r = await appel("/pat/etat", moi);
assert.equal(r.statut, 200); assert.equal(r.corps.essais.length, 5); assert.equal(r.corps.prenom, "ZOE");
assert.ok(!JSON.stringify(r.corps).includes("attendus"));

// Espace enseignant : mot de passe, prénom, attendus, jamais le code
r = await appel("/admin/pat", { motdepasse: "faux" }); assert.notEqual(r.statut, 200);
r = await appel("/admin/pat", { motdepasse: "secret-test" });
assert.equal(r.statut, 200); assert.equal(r.corps.essais.length, 5);
assert.equal(r.corps.essais[0].prenom, "ZOE"); assert.ok(r.corps.essais[0].attendus["1"]);
assert.ok(!JSON.stringify(r.corps).includes(CODE) && !JSON.stringify(r.corps).includes('"code"'), "ni code ZF ni champ code");
const cle = r.corps.essais[0].cle;
r = await appel("/admin/pat/supprimer", { motdepasse: "secret-test", cle: "pat:abc" }); assert.equal(r.statut, 400);
r = await appel("/admin/pat/supprimer", { motdepasse: "secret-test", cle }); assert.equal(r.corps.supprimes, 1);
r = await appel("/pat/etat", moi); assert.equal(r.corps.essais.length, 4);

console.log("patterns : tous les tests passent");
