// Tests du Worker (node worker/test/worker.test.mjs)
import assert from "node:assert/strict";
import worker from "../src/index.js";

const kv = new Map();
const env = {
  ALLOWED_ORIGINS: "https://mikhub-dev.github.io", SEL: "mathsite:", ADMIN_PASSWORD: "secret-test",
  EMPREINTES: '{"5e":["654d4fa909495b0710821b8082beebf52b06171c7f472707a81d0cef502248ee"],"seconde":["94e8298f0ac4d1e3465d9f8681ce4917e8b8cd088f26be28ddbef9bf6a7d4c81"]}',
  SUIVI: {
    async get(k) { return kv.get(k) ?? null; },
    async put(k, v) { kv.set(k, v); },
    async delete(k) { kv.delete(k); },
    async list({ prefix }) { return { keys: [...kv.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }; }
  }
};
const appel = async (chemin, corps, origine = "https://mikhub-dev.github.io") => {
  const r = await worker.fetch(new Request("https://w.example" + chemin, {
    method: "POST", headers: { "Content-Type": "application/json", Origin: origine, "CF-Connecting-IP": "1.2.3.4" }, body: JSON.stringify(corps)
  }), env);
  return { statut: r.status, corps: await r.json() };
};

let r = await appel("/valider", { classe: "5e", code: "essaic", routine: "probabilites", jour: 3 });
assert.equal(r.statut, 200); assert.deepEqual(r.corps.jours.probabilites, [3]);
r = await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "technologie", jour: 12 });
assert.deepEqual(r.corps.jours, { probabilites: [3], technologie: [12], quantique: [], maximum: [], ses: [], parole: [], articulation: [], chinois: [], coreen: [], geopolitique: [], ia: [], "premiere-maths": [], "premiere-pc": [], "premiere-hg": [], "premiere-fr": [], "terminale-maths": [], "terminale-pc": [], "terminale-hg": [], "terminale-philo": [] });
r = await appel("/valider", { classe: "seconde", code: "ESSAIC", routine: "probabilites", jour: 1 });
assert.equal(r.statut, 403, "un code d'une autre classe est refusé");
r = await appel("/valider", { classe: "seconde", code: "ESSAIS", routine: "probabilites", jour: 101 });
assert.equal(r.statut, 400, "jour hors limites");
r = await appel("/valider", { classe: "seconde", code: "ESSAIS", routine: "probabilites", jour: 1 });
assert.equal(r.statut, 200);
r = await appel("/etat", { classe: "5e", code: "ESSAIC" });
assert.deepEqual(r.corps.jours, { probabilites: [3], technologie: [12], quantique: [], maximum: [], ses: [], parole: [], articulation: [], chinois: [], coreen: [], geopolitique: [], ia: [], "premiere-maths": [], "premiere-pc": [], "premiere-hg": [], "premiere-fr": [], "terminale-maths": [], "terminale-pc": [], "terminale-hg": [], "terminale-philo": [] });
r = await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "probabilites", jour: 3 }, "https://autre.example");
assert.equal(r.statut, 403, "origine non autorisée");

r = await appel("/admin/etat", { motdepasse: "faux" }); assert.equal(r.statut, 401);
r = await appel("/admin/etat", { motdepasse: "secret-test" });
assert.equal(r.statut, 200); assert.equal(r.corps.eleves.length, 2);
const essaic = r.corps.eleves.find(e => e.code === "ESSAIC");
assert.equal(essaic.classe, "5e"); assert.deepEqual(essaic.jours.probabilites.map(j => j.n), [3]);
assert.ok(!JSON.stringify(r.corps).includes("secret-test"));

// Routine « maximum » : la première note du jour est gardée pour l'enseignant ; une note mal écrite est ignorée.
r = await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "maximum", jour: 50, quiz: "5/6" });
assert.equal(r.statut, 200); assert.deepEqual(r.corps.jours.maximum, [50]);
await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "maximum", jour: 50, quiz: "6/6" });
await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "maximum", jour: 2, quiz: "<b>" });
r = await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "maximum", jour: 51 }); assert.equal(r.statut, 400);
r = await appel("/admin/etat", { motdepasse: "secret-test" });
assert.deepEqual(r.corps.eleves.find(e => e.code === "ESSAIC").jours.maximum.map(j => [j.n, j.quiz]), [[2, undefined], [50, "5/6"]]);
r = await appel("/admin/reinitialiser", { motdepasse: "secret-test", empreinte: essaic.empreinte, routine: "maximum", jour: "tous" });
assert.equal(r.corps.supprimes, 2);

r = await appel("/admin/reinitialiser", { motdepasse: "faux", empreinte: essaic.empreinte, routine: "probabilites", jour: 3 });
assert.equal(r.statut, 401, "sans mot de passe, pas de remise à zéro");
r = await appel("/admin/reinitialiser", { motdepasse: "secret-test", empreinte: essaic.empreinte, routine: "probabilites", jour: 3 });
assert.deepEqual(r.corps, { ok: true, supprimes: 1 });
r = await appel("/etat", { classe: "5e", code: "ESSAIC" });
assert.deepEqual(r.corps.jours, { probabilites: [], technologie: [12], quantique: [], maximum: [], ses: [], parole: [], articulation: [], chinois: [], coreen: [], geopolitique: [], ia: [], "premiere-maths": [], "premiere-pc": [], "premiere-hg": [], "premiere-fr": [], "terminale-maths": [], "terminale-pc": [], "terminale-hg": [], "terminale-philo": [] }, "le jour est de nouveau « non fait »");
r = await appel("/admin/reinitialiser", { motdepasse: "secret-test", empreinte: essaic.empreinte, routine: "technologie", jour: "tous" });
assert.equal(r.corps.supprimes, 1);

// ---------- Fluidité verbale ----------
const ex1 = { texte: "lanterne rouge soleil", aParle: true, reconnue: true, duree: 60, mots: 31, differents: 29, delai: 2, silenceFinal: 1.7, pauses: 23, blancs: 7, plusLongue: 5.6, totalPauses: 44.1, remplissage: 0, auto: { rythme: 12, continuite: 6, richesse: 10, liens: null } };
r = await appel("/parole/enregistrer", { classe: "seconde", code: "ESSAIS", jour: 1, seance: "1763211000000", bilan: "BILAN JOUR 1", ex1 });
assert.equal(r.statut, 200, "séance enregistrée");
r = await appel("/parole/enregistrer", { classe: "seconde", code: "ESSAIC", jour: 1, seance: "1763211000000", ex1 });
assert.equal(r.statut, 403, "code d'une autre classe refusé");
r = await appel("/parole/enregistrer", { classe: "seconde", code: "ESSAIS", jour: 0, seance: "1763211000000", ex1 });
assert.equal(r.statut, 400, "jour invalide");
r = await appel("/parole/enregistrer", { classe: "seconde", code: "ESSAIS", jour: 1, seance: "abc", ex1 });
assert.equal(r.statut, 400, "séance invalide");
r = await appel("/parole/enregistrer", { classe: "seconde", code: "ESSAIS", jour: 1, seance: "1763211000000", bilan: "BILAN JOUR 1 (mis à jour)", ex1, ex2: { texte: "une horloge", aParle: true, duree: 120, mots: 250, differents: 150, auto: { continuite: 10 } } });
assert.equal(r.statut, 200, "la même séance est mise à jour, pas dupliquée");
r = await appel("/parole/etat", { classe: "seconde", code: "essais" });
assert.equal(r.corps.seances.length, 1); assert.equal(r.corps.seances[0].ex1.blancs, 7); assert.equal(r.corps.seances[0].ex2.mots, 250);
assert.ok(!("bilan" in r.corps.seances[0]), "le texte complet du bilan n'est pas renvoyé à l'élève");
r = await appel("/parole/etat", { classe: "5e", code: "ESSAIC" });
assert.equal(r.corps.seances.length, 0, "chaque élève ne voit que ses séances");
r = await appel("/valider", { classe: "seconde", code: "ESSAIS", routine: "parole", jour: 1 });
assert.equal(r.statut, 200); assert.deepEqual(r.corps.jours.parole, [1]);

r = await appel("/admin/parole", { motdepasse: "faux" }); assert.equal(r.statut, 401);
r = await appel("/admin/parole", { motdepasse: "secret-test" });
assert.equal(r.statut, 200); assert.equal(r.corps.seances.length, 1);
const cleSeance = r.corps.seances[0].cle;
assert.match(r.corps.seances[0].bilan, /mis à jour/);
r = await appel("/admin/parole/noter", { motdepasse: "secret-test", cle: "parole:x", notes: {} }); assert.equal(r.statut, 400);
r = await appel("/admin/parole/noter", { motdepasse: "faux", cle: cleSeance, notes: {} }); assert.equal(r.statut, 401);
r = await appel("/admin/parole/noter", { motdepasse: "secret-test", cle: cleSeance, retour: "Bon début.",
  notes: { ex1: { rythme: 9, continuite: 6, richesse: 10, liens: 99 }, ex2: { continuite: 10, debit: "x", structure: 12, voix: 7 } } });
assert.equal(r.statut, 200);
assert.equal(r.corps.notes.ex1.liens, 10, "une note est bornée à son maximum");
assert.equal(r.corps.notes.ex2.debit, null, "une valeur non numérique devient « non noté »");
r = await appel("/parole/etat", { classe: "seconde", code: "ESSAIS" });
assert.equal(r.corps.seances[0].notes.ex1.rythme, 9); assert.equal(r.corps.seances[0].retour, "Bon début.");
r = await appel("/parole/enregistrer", { classe: "seconde", code: "ESSAIS", jour: 1, seance: "1763211000000", bilan: "BILAN encore mis à jour", ex1 });
r = await appel("/parole/etat", { classe: "seconde", code: "ESSAIS" });
assert.equal(r.corps.seances[0].notes.ex1.rythme, 9, "réenregistrer une séance ne perd pas les notes");
r = await appel("/admin/parole/supprimer", { motdepasse: "secret-test", cle: cleSeance });
assert.deepEqual(r.corps, { ok: true, supprimees: 1 });
r = await appel("/parole/etat", { classe: "seconde", code: "ESSAIS" }); assert.equal(r.corps.seances.length, 0);

// ---------- Archivage audio (dépôt GitHub privé) ----------
const appelsGitHub = []; let depotEstPrive = true; let reponsePut = 201;
globalThis.fetch = async (url, opt = {}) => {
  appelsGitHub.push({ url: String(url), methode: opt.method, corps: opt.body ? JSON.parse(opt.body) : null, auth: opt.headers && opt.headers.Authorization });
  if (opt.method === "GET") return new Response(JSON.stringify({ private: depotEstPrive }), { status: 200 });
  return new Response(JSON.stringify({ content: {} }), { status: reponsePut });
};
const audioB64 = Buffer.from("x".repeat(3000)).toString("base64");
const enreg = { classe: "seconde", code: "ESSAIS", jour: 1, seance: "1763299000000", bilan: "B", ex1 };
const audio = (extra = {}) => ({ classe: "seconde", code: "ESSAIS", jour: 1, seance: "1763299000000", exo: "ex1", mime: "audio/webm;codecs=opus", duree: 60, audio: audioB64, ...extra });
await appel("/parole/enregistrer", enreg);

r = await appel("/parole/audio", audio());
assert.equal(r.statut, 503, "archivage non configuré : refusé proprement");
env.GITHUB_TOKEN = "ghp_test"; env.AUDIO_REPO = "MikHub-dev/RoutineSite-audio";
r = await appel("/parole/audio", audio({ code: "ESSAIC" })); assert.equal(r.statut, 403, "code d'une autre classe refusé");
r = await appel("/parole/audio", audio({ mime: "text/html" })); assert.equal(r.statut, 400, "format non audio refusé");
r = await appel("/parole/audio", audio({ exo: "ex9" })); assert.equal(r.statut, 400, "exercice invalide");
r = await appel("/parole/audio", audio({ audio: "pas du base64 !!" })); assert.equal(r.statut, 400);
r = await appel("/parole/audio", audio({ audio: "A".repeat(4600000) })); assert.equal(r.statut, 413, "fichier trop gros");
assert.equal(appelsGitHub.length, 0, "aucun appel GitHub tant que la demande est invalide");

depotEstPrive = false;
r = await appel("/parole/audio", audio());
assert.equal(r.statut, 503, "dépôt PUBLIC : l'archivage est refusé");
assert.ok(!appelsGitHub.some(a => a.methode === "PUT"), "rien n'est écrit dans un dépôt public");

depotEstPrive = true;
r = await appel("/parole/audio", audio());
assert.equal(r.statut, 200);
const put = appelsGitHub.find(a => a.methode === "PUT");
assert.match(put.url, /api\.github\.com\/repos\/MikHub-dev\/RoutineSite-audio\/contents\/audio\/seconde\/ESSAIS\/jour-001\/1763299000000-ex1-\d{8}T\d{6}\.webm$/);
assert.equal(put.corps.content, audioB64); assert.equal(put.auth, "Bearer ghp_test");
r = await appel("/parole/etat", { classe: "seconde", code: "ESSAIS" });
assert.ok(!JSON.stringify(r.corps).includes("RoutineSite-audio"), "l'élève ne voit pas l'emplacement de l'archive");
r = await appel("/admin/parole", { motdepasse: "secret-test" });
const sa = r.corps.seances.find(s => s.seance === "1763299000000");
assert.equal(sa.audios.length, 1); assert.equal(sa.audios[0].depot, "MikHub-dev/RoutineSite-audio"); assert.equal(sa.audios[0].exo, "ex1");
await appel("/parole/enregistrer", { ...enreg, bilan: "B2" });
r = await appel("/admin/parole", { motdepasse: "secret-test" });
assert.equal(r.corps.seances.find(s => s.seance === "1763299000000").audios.length, 1, "réenregistrer la séance garde les références audio");
reponsePut = 422; r = await appel("/parole/audio", audio()); assert.equal(r.statut, 502, "échec GitHub signalé");
await appel("/admin/parole/supprimer", { motdepasse: "secret-test", cle: sa.cle });

// ---------- Archive protégée et remise à zéro d'un jour ----------
const depotFichiers = new Map(); let sha = 0; let prive = true;
globalThis.fetch = async (url, opt = {}) => {
  const u = new URL(String(url)); const p = decodeURIComponent(u.pathname); const m = opt.method || "GET";
  const rep = (corps, statut = 200) => new Response(typeof corps === "string" || corps instanceof Uint8Array ? corps : JSON.stringify(corps), { status: statut });
  let x;
  if ((x = p.match(/^\/repos\/[^/]+\/[^/]+$/))) return rep({ private: prive });
  if ((x = p.match(/^\/repos\/[^/]+\/[^/]+\/git\/trees\//))) return rep({ tree: [...depotFichiers].map(([path, f]) => ({ path, type: "blob", size: f.octets.length })), truncated: false });
  if ((x = p.match(/^\/repos\/[^/]+\/[^/]+\/contents\/(.+)$/))) {
    const chemin = x[1];
    if (m === "PUT") { const b = JSON.parse(opt.body); depotFichiers.set(chemin, { octets: Buffer.from(b.content, "base64"), sha: "s" + (++sha) }); return rep({ content: {} }, 201); }
    if (m === "DELETE") { const b = JSON.parse(opt.body); const f = depotFichiers.get(chemin); if (!f || f.sha !== b.sha) return rep({}, 409); depotFichiers.delete(chemin); return rep({}); }
    if (depotFichiers.has(chemin)) { const f = depotFichiers.get(chemin); return String(opt.headers.Accept).includes("raw") ? rep(new Uint8Array(f.octets)) : rep({ type: "file", path: chemin, sha: f.sha }); }
    const enfants = new Map();
    for (const [chem, f] of depotFichiers) if (chem.startsWith(chemin + "/")) { const reste = chem.slice(chemin.length + 1).split("/")[0]; enfants.set(reste, chem.slice(chemin.length + 1).includes("/") ? { type: "dir", path: chemin + "/" + reste } : { type: "file", path: chem, sha: f.sha }); }
    return enfants.size ? rep([...enfants.values()]) : rep({}, 404);
  }
  return rep({}, 404);
};
const PWD = { motdepasse: "secret-test" };
const seanceA = "1763400000000", seanceB = "1763400000001";
const audioOctets = "x".repeat(3000);
const audioB = Buffer.from(audioOctets).toString("base64");
const aud = (seance, jour, exo) => ({ classe: "seconde", code: "ESSAIS", jour, seance, exo, mime: "audio/webm", duree: 60, audio: audioB });
for (const [s, j] of [[seanceA, 1], [seanceB, 2]]) await appel("/parole/enregistrer", { classe: "seconde", code: "ESSAIS", jour: j, seance: s, bilan: "B" + j, ex1 });
await appel("/parole/audio", aud(seanceA, 1, "ex1")); await appel("/parole/audio", aud(seanceA, 1, "ex2")); await appel("/parole/audio", aud(seanceB, 2, "ex1"));
await appel("/valider", { classe: "seconde", code: "ESSAIS", routine: "parole", jour: 1 });
await appel("/valider", { classe: "seconde", code: "ESSAIS", routine: "parole", jour: 2 });
assert.equal(depotFichiers.size, 3);
r = await appel("/admin/etat", PWD);
const emp = r.corps.eleves.find(e => e.code === "ESSAIS").empreinte;

// accès à l'archive : mot de passe obligatoire
r = await appel("/admin/parole/archive", { motdepasse: "faux" }); assert.equal(r.statut, 401, "archive : mot de passe obligatoire");
r = await appel("/admin/parole/archive", {}); assert.equal(r.statut, 401);
r = await appel("/admin/parole/archive", PWD);
assert.equal(r.statut, 200); assert.equal(r.corps.fichiers.length, 3);
assert.deepEqual(r.corps.fichiers.map(f => f.jour).sort(), [1, 1, 2]);
const cheminA = r.corps.fichiers.find(f => f.jour === 1).chemin;
const lire = async (corps, origine = "https://mikhub-dev.github.io") => worker.fetch(new Request("https://w.example/admin/parole/audio", { method: "POST", headers: { "Content-Type": "application/json", Origin: origine, "CF-Connecting-IP": "1.2.3.4" }, body: JSON.stringify(corps) }), env);
let resp = await lire({ motdepasse: "faux", chemin: cheminA }); assert.equal(resp.status, 401, "lecture d'un audio : mot de passe obligatoire");
resp = await lire({ chemin: cheminA }); assert.equal(resp.status, 401);
resp = await lire({ motdepasse: "secret-test", chemin: "../../etc/passwd" }); assert.equal(resp.status, 400, "chemin hors archive refusé");
resp = await lire({ motdepasse: "secret-test", chemin: "audio/seconde/ESSAIS/jour-001/../../../x.webm" }); assert.equal(resp.status, 400);
resp = await lire({ motdepasse: "secret-test", chemin: "audio/seconde/ESSAIS/jour-009/inconnu.webm" }); assert.equal(resp.status, 404);
resp = await lire({ motdepasse: "secret-test", chemin: cheminA });
assert.equal(resp.status, 200); assert.equal(resp.headers.get("Content-Type"), "audio/webm"); assert.equal(resp.headers.get("Cache-Control"), "no-store");
assert.equal(Buffer.from(await resp.arrayBuffer()).toString(), audioOctets, "le fichier est servi tel quel");
prive = false; await env.SUIVI.delete("audio:prive:MikHub-dev/RoutineSite-audio");   // le cache d'une minute est vidé
r = await appel("/admin/parole/archive", PWD); assert.equal(r.statut, 503, "dépôt public : archive inaccessible");
resp = await lire({ motdepasse: "secret-test", chemin: cheminA }); assert.equal(resp.status, 503);
prive = true; await env.SUIVI.delete("audio:prive:MikHub-dev/RoutineSite-audio");

// remise à zéro : validations
r = await appel("/admin/parole/reinitialiser", { motdepasse: "faux", empreinte: emp, jour: 1, audios: "garder" }); assert.equal(r.statut, 401);
r = await appel("/admin/parole/reinitialiser", { ...PWD, empreinte: emp, jour: 1 }); assert.equal(r.statut, 400, "le choix garder/supprimer est obligatoire");
r = await appel("/admin/parole/reinitialiser", { ...PWD, empreinte: emp, jour: 1, audios: "peut-etre" }); assert.equal(r.statut, 400);
r = await appel("/admin/parole/reinitialiser", { ...PWD, empreinte: emp, jour: 0, audios: "garder" }); assert.equal(r.statut, 400);
r = await appel("/admin/reinitialiser", { ...PWD, empreinte: emp, routine: "parole", jour: 1 }); assert.equal(r.statut, 400, "la remise à zéro générique ne sert pas pour la parole");

// dépôt devenu public : rien n'est touché
prive = false;
r = await appel("/admin/parole/reinitialiser", { ...PWD, empreinte: emp, jour: 1, audios: "supprimer" });
assert.equal(r.statut, 503); assert.equal(depotFichiers.size, 3, "aucun audio supprimé");
r = await appel("/parole/etat", { classe: "seconde", code: "ESSAIS" }); assert.equal(r.corps.seances.length, 2, "aucune séance effacée");
prive = true; await env.SUIVI.delete("audio:prive:MikHub-dev/RoutineSite-audio");

// jour 1, en GARDANT les audios
r = await appel("/admin/parole/reinitialiser", { ...PWD, empreinte: emp, jour: 1, audios: "garder" });
assert.equal(r.statut, 200); assert.equal(r.corps.seances, 1); assert.equal(r.corps.joursRemis, 1); assert.equal(r.corps.audiosSupprimes, 0); assert.equal(r.corps.audiosConserves, 2);
assert.equal(r.corps.instantanes.length, 1);
const chemins = [...depotFichiers.keys()];
assert.equal(chemins.filter(c => c.includes("jour-001") && c.endsWith(".webm")).length, 2, "les deux audios du jour 1 sont conservés");
const snap = chemins.find(c => /jour-001\/reinitialisation-\d{8}T\d{6}\.json$/.test(c));
assert.ok(snap, "les données de la séance sont sauvegardées avec les audios");
assert.equal(JSON.parse(depotFichiers.get(snap).octets.toString()).seances[0].ex1.mots, 31);
r = await appel("/parole/etat", { classe: "seconde", code: "ESSAIS" });
assert.deepEqual(r.corps.seances.map(s => s.jour), [2], "le jour 2 n'est pas touché");
r = await appel("/etat", { classe: "seconde", code: "ESSAIS" }); assert.deepEqual(r.corps.jours.parole, [2], "le jour 1 est de nouveau « non fait »");
r = await appel("/admin/parole/archive", PWD); assert.equal(r.corps.fichiers.length, 4, "l'archive garde audios et sauvegarde des données");

// jour 2, en SUPPRIMANT les audios
r = await appel("/admin/parole/reinitialiser", { ...PWD, empreinte: emp, jour: 2, audios: "supprimer" });
assert.equal(r.statut, 200); assert.equal(r.corps.audiosSupprimes, 1); assert.equal(r.corps.audiosConserves, 0);
assert.ok(![...depotFichiers.keys()].some(c => c.includes("jour-002")), "l'audio du jour 2 est supprimé de l'archive");
assert.equal([...depotFichiers.keys()].filter(c => c.includes("jour-001")).length, 3, "le jour 1 n'est pas touché");
r = await appel("/parole/etat", { classe: "seconde", code: "ESSAIS" }); assert.equal(r.corps.seances.length, 0);
r = await appel("/etat", { classe: "seconde", code: "ESSAIS" }); assert.deepEqual(r.corps.jours.parole, []);

// échec GitHub en cours de route : le suivi n'est pas effacé
await appel("/parole/enregistrer", { classe: "seconde", code: "ESSAIS", jour: 5, seance: "1763500000000", bilan: "B5", ex1 });
await appel("/parole/audio", aud("1763500000000", 5, "ex1"));
const fetchOk = globalThis.fetch;
globalThis.fetch = async (url, opt = {}) => (opt.method === "DELETE") ? new Response("{}", { status: 500 }) : fetchOk(url, opt);
r = await appel("/admin/parole/reinitialiser", { ...PWD, empreinte: emp, jour: 5, audios: "supprimer" });
assert.equal(r.statut, 502);
globalThis.fetch = fetchOk;
r = await appel("/parole/etat", { classe: "seconde", code: "ESSAIS" }); assert.equal(r.corps.seances.length, 1, "séance conservée si la suppression a échoué");
r = await appel("/admin/parole/reinitialiser", { ...PWD, empreinte: emp, jour: "tous", audios: "supprimer" });
assert.equal(r.statut, 200); assert.ok(![...depotFichiers.keys()].some(c => c.includes("jour-005")), "« tous » supprime aussi les audios restants");
r = await appel("/admin/parole", PWD);   // mot de passe correct : remet le compteur d'échecs à zéro

for (let i = 0; i < 10; i++) await appel("/admin/etat", { motdepasse: "faux" });
r = await appel("/admin/etat", { motdepasse: "secret-test" });
assert.equal(r.statut, 429, "blocage après trop d'échecs");
// ---------- Séance coupée par un rafraîchissement : reprise et réunion des deux parties ----------
{
  kv.delete("echecs:1.2.3.4");
  const ex2r = { texte: "un télescope", aParle: true, duree: 120, mots: 231, differents: 110, auto: { continuite: 10, debit: 10, voix: 10 } };
  // reprise : la page renvoie la même séance avec seulement l'exercice 2 ; l'exercice 1 déjà enregistré est gardé
  await appel("/parole/enregistrer", { classe: "seconde", code: "ESSAIS", jour: 20, seance: "1765900000000", ex1 });
  await appel("/parole/enregistrer", { classe: "seconde", code: "ESSAIS", jour: 20, seance: "1765900000000", ex2: ex2r });
  r = await appel("/parole/etat", { classe: "seconde", code: "ESSAIS" });
  const reprise = r.corps.seances.find(s => s.seance === "1765900000000");
  assert.ok(reprise.ex1 && reprise.ex2, "une séance reprise garde l'exercice déjà fait");
  r = await appel("/admin/parole", { motdepasse: "secret-test" });
  await appel("/admin/parole/supprimer", { motdepasse: "secret-test", cle: r.corps.seances.find(s => s.seance === "1765900000000").cle });

  // deux parties déjà séparées (cas réel : 17:57 exercice 1 seul, 18:00 exercice 2 seul), notées automatiquement
  const vide = { analyse: { statut: "ok", nb: 1, texteAnalyse: "Analyse partie.", axes: ["varier les mots"], consigne: "Consigne.", sources: {}, indices: {} } };
  const kA = "parole:" + "a".repeat(64) + ":20:1765900100000", kB = "parole:" + "a".repeat(64) + ":20:1765900300000";
  kv.set(kA, JSON.stringify({ code: "ESSAIS", classe: "seconde", jour: 20, seance: "1765900100000", date: "2026-12-13T16:57:00.000Z", ex1, ex2: null,
    notesAuto: { ex1: { rythme: 15, continuite: 3, richesse: 10, liens: 7.5 }, ex2: { continuite: null, debit: null, structure: null, voix: null } }, notes: null, retour: "",
    audios: [{ exo: "ex1", chemin: "audio/seconde/ESSAIS/jour-020/1765900100000-ex1.webm", date: "2026-12-13T16:58:00.000Z" }], ...vide }));
  kv.set(kB, JSON.stringify({ code: "ESSAIS", classe: "seconde", jour: 20, seance: "1765900300000", date: "2026-12-13T17:00:00.000Z", ex1: null, ex2: ex2r,
    notesAuto: { ex1: { rythme: null, continuite: null, richesse: null, liens: null }, ex2: { continuite: 10, debit: 10, structure: 10, voix: 10 } }, notes: null, retour: "", audios: [], ...vide }));
  r = await appel("/admin/parole/fusionner", { motdepasse: "faux", cles: [kA, kB] }); assert.equal(r.statut, 401);
  r = await appel("/admin/parole/fusionner", { motdepasse: "secret-test", cles: [kA, kA] }); assert.equal(r.statut, 400);
  r = await appel("/admin/parole/fusionner", { motdepasse: "secret-test", cles: [kA, kB.replace(":20:", ":21:")] }); assert.equal(r.statut, 400, "jours différents refusés");
  r = await appel("/admin/parole/fusionner", { motdepasse: "secret-test", cles: [kB, kA] });
  assert.equal(r.statut, 200); assert.equal(r.corps.cle, kB); assert.equal(r.corps.jourFait, true);
  assert.ok(!kv.has(kA), "la première partie est retirée");
  const f = JSON.parse(kv.get(kB));
  assert.equal(f.date, "2026-12-13T16:57:00.000Z", "la séance réunie garde l'heure de début");
  assert.ok(f.ex1 && f.ex2); assert.equal(f.audios.length, 1, "l'audio de l'exercice 1 est gardé");
  assert.deepEqual(f.notesAuto.ex1, { rythme: 15, continuite: 3, richesse: 10, liens: 7.5 });
  assert.deepEqual(f.notesAuto.ex2, { continuite: 10, debit: 10, structure: 10, voix: 10 });
  assert.equal(f.notes, null, "les notes restent automatiques (aucune partie n'était validée)");
  assert.match(f.analyse.retour, /Total : 75,5\/100/); assert.ok(!/il faut les deux/.test(f.analyse.retour));
  assert.equal(f.analyse.statut, "ok");
  // jour pas marqué (réunion interrompue) : l'enseignant le marque depuis la séance complète
  const cleFait20 = "fait:" + "a".repeat(64) + ":parole:20";
  kv.delete(cleFait20);
  r = await appel("/admin/parole/marquer", { motdepasse: "secret-test", cle: kB });
  assert.equal(r.statut, 200); assert.equal(r.corps.jourFait, true); assert.ok(kv.has(cleFait20));
  r = await appel("/admin/parole/marquer", { motdepasse: "secret-test", cle: kB }); assert.equal(r.corps.jourFait, false, "déjà fait : rien à changer");
  kv.set(kA, JSON.stringify({ code: "ESSAIS", classe: "seconde", jour: 20, seance: "1765900100000", date: "2026-12-13T16:50:00.000Z", ex1, ex2: null, audios: [] }));
  r = await appel("/admin/parole/fusionner", { motdepasse: "secret-test", cles: [kA, kB] }); assert.equal(r.statut, 409, "même exercice des deux côtés : refusé");
  kv.set(kA.replace(":20:", ":21:").replace("1765900100000", "1765990000000"), JSON.stringify({ code: "ESSAIS", classe: "seconde", jour: 21, seance: "1765990000000", date: "2026-12-14T16:50:00.000Z", ex1, ex2: null }));
  r = await appel("/admin/parole/marquer", { motdepasse: "secret-test", cle: kA.replace(":20:", ":21:").replace("1765900100000", "1765990000000") }); assert.equal(r.statut, 409, "séance incomplète : pas de jour fait");
  kv.delete(kA); kv.delete(kB);
}

// ---------- Exercice jamais reçu (coupure réseau) : ajout par l'enseignant à partir de l'audio ----------
{
  kv.delete("echecs:1.2.3.4");
  const emp = "b".repeat(64), k = "parole:" + emp + ":24:1797524966860";
  const ex2c = { texte: "une histoire", aParle: true, duree: 120, mots: 230, differents: 120, auto: { continuite: 7, debit: 10, voix: 10 } };
  kv.set(k, JSON.stringify({ code: "ESSAIS", classe: "seconde", jour: 24, seance: "1797524966860", date: "2026-12-17T16:30:00.000Z", ex1: null, ex2: ex2c,
    notesAuto: { ex1: { rythme: null, continuite: null, richesse: null, liens: null }, ex2: { continuite: 7, debit: 10, structure: 10, voix: 10 } }, notes: null, retour: "", audios: [],
    analyse: { statut: "ok", nb: 1, texteAnalyse: "Belle histoire.", axes: ["moins de pauses"], consigne: "Consigne.", sources: {}, indices: {} } }));
  const ex1c = { texte: "moisson technologie agriculture", aParle: true, reconnue: false, duree: 60, mots: 44, differents: 41, delai: 0.5, silenceFinal: 0.6, blancs: 3, plusLongue: 3.1, auto: { rythme: 15, continuite: 12, richesse: 10, liens: null } };
  const notes1 = { rythme: 15, continuite: 12, richesse: 10, liens: 8 };
  r = await appel("/admin/parole/completer", { motdepasse: "faux", cle: k, exo: "ex1", exercice: ex1c, notes: notes1 }); assert.equal(r.statut, 401);
  r = await appel("/admin/parole/completer", { motdepasse: "secret-test", cle: k, exo: "ex2", exercice: ex1c, notes: notes1 }); assert.equal(r.statut, 409, "exercice déjà présent : refusé");
  r = await appel("/admin/parole/completer", { motdepasse: "secret-test", cle: k, exo: "ex1", exercice: ex1c, notes: { ...notes1, liens: null } }); assert.equal(r.statut, 400, "notes incomplètes refusées");
  r = await appel("/admin/parole/completer", { motdepasse: "secret-test", cle: k, exo: "ex1", exercice: ex1c, notes: notes1 });
  assert.equal(r.statut, 200); assert.equal(r.corps.jourFait, true); assert.ok(kv.has("fait:" + emp + ":parole:24"));
  const c = JSON.parse(kv.get(k));
  assert.ok(c.ex1 && c.ex1.ajoutEnseignant && c.ex2);
  assert.deepEqual(c.notes, { ex1: notes1, ex2: { continuite: 7, debit: 10, structure: 10, voix: 10 } });
  assert.match(c.analyse.retour, /Exercice 1 : 45\/50/); assert.match(c.analyse.retour, /Total : 82\/100/); assert.match(c.analyse.retour, /réécouté/);
  assert.equal(c.analyse.sig, (await import("../src/analyse.js")).signature(c), "pas de nouvelle analyse automatique au prochain envoi identique");
  r = await appel("/admin/parole/completer", { motdepasse: "secret-test", cle: k, exo: "ex1", exercice: ex1c, notes: notes1 }); assert.equal(r.statut, 409, "pas deux fois");
  kv.delete(k); kv.delete("fait:" + emp + ":parole:24");
}

// ---------- Mesures faussées par un micro mal réglé : remplacées à partir de l'enregistrement ----------
{
  kv.delete("echecs:1.2.3.4");
  const emp = "c".repeat(64), k = "parole:" + emp + ":30:1798047029499", route = "/admin/parole/mesures", mdp = "secret-test";
  const faux = { texte: "une histoire", aParle: true, duree: 120, mots: 227, differents: 115, delai: 45.3, silenceFinal: 28.4, pauses: 1, blancs: 1, plusLongue: 42.7, debit: 3675, hauteurSt: null, tendanceDb: null, remplissage: 5, motImpose: true, auto: { continuite: 8, debit: 2, structure: null, voix: 4 } };
  const juste = { ...faux, texte: "autre texte", delai: 0.8, silenceFinal: 0.8, pauses: 31, blancs: 2, plusLongue: 2.1, debit: 162, hauteurSt: 2.6, tendanceDb: 0.8, auto: { continuite: 9, debit: 10, structure: null, voix: 9 } };
  const depart = { code: "ESSAIS", classe: "seconde", jour: 30, seance: "1798047029499", date: "2026-12-23T17:31:00.000Z", ex1: null, ex2: faux, notes: null, retour: "", audios: [],
    notesAuto: { ex1: { rythme: null, continuite: null, richesse: null, liens: null }, ex2: { continuite: 8, debit: 2, structure: 11, voix: 4 } }, analyse: { statut: "ok", nb: 1, texteAnalyse: "Bonne introduction.", axes: [], consigne: "" } };
  kv.set(k, JSON.stringify(depart));
  r = await appel(route, { motdepasse: "faux", cle: k, exo: "ex2", exercice: juste }); assert.equal(r.statut, 401);
  r = await appel(route, { motdepasse: mdp, cle: k, exo: "ex1", exercice: juste }); assert.equal(r.statut, 404, "exercice absent");
  r = await appel(route, { motdepasse: mdp, cle: k, exo: "ex2", exercice: { ...juste, aParle: false } }); assert.equal(r.statut, 400);
  r = await appel(route, { motdepasse: mdp, cle: k, exo: "ex2", exercice: juste }); assert.equal(r.statut, 200);
  let c = JSON.parse(kv.get(k));
  assert.equal(c.ex2.debit, 162); assert.equal(c.ex2.mots, 227); assert.equal(c.ex2.texte, "une histoire", "transcription gardée"); assert.equal(c.ex2.mesuresAvant.debit, 3675);
  assert.deepEqual(c.notesAuto.ex2, { continuite: 9, debit: 10, structure: 11, voix: 9 }); assert.match(c.analyse.retour, /Exercice 2 : 39\/50/);
  assert.equal(c.analyse.sig, (await import("../src/analyse.js")).signature(c));
  kv.set(k, JSON.stringify({ ...depart, analyse: { ...depart.analyse, retour: "Retour d'origine." } }));
  r = await appel(route, { motdepasse: mdp, cle: k, exo: "ex2", exercice: { ...faux, debit: 162 } }); c = JSON.parse(kv.get(k));
  assert.equal(c.ex2.debit, 162); assert.equal(c.analyse.retour, "Retour d'origine.", "note inchangée : retour gardé");
  const validees = { ex1: depart.notesAuto.ex1, ex2: { continuite: 15, debit: 10, structure: 15, voix: 10 } };
  kv.set(k, JSON.stringify({ ...depart, notes: validees, retour: "Mon retour." }));
  r = await appel(route, { motdepasse: mdp, cle: k, exo: "ex2", exercice: juste }); c = JSON.parse(kv.get(k));
  assert.deepEqual(c.notes, validees, "notes validées gardées"); assert.equal(c.retour, "Mon retour."); assert.equal(c.ex2.debit, 162);
  kv.set(k, JSON.stringify({ ...depart, ex2: { ...faux, aParle: false }, notesAuto: { ...depart.notesAuto, ex2: { continuite: 0, debit: 0, structure: 0, voix: 0 } } }));
  r = await appel(route, { motdepasse: mdp, cle: k, exo: "ex2", exercice: juste }); c = JSON.parse(kv.get(k));
  assert.equal(c.notesAuto.ex2.structure, null, "critère jugé à noter, pas 0"); assert.equal(c.notesAuto.ex2.debit, 10);
  kv.delete(k);
}

// Routine « ses » : 50 jours.
r = await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "ses", jour: 50 }); assert.deepEqual(r.corps.jours.ses, [50]);
r = await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "ses", jour: 51 }); assert.equal(r.statut, 400);
// Routine « geopolitique » : 50 jours
r = await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "geopolitique", jour: 51 }); assert.equal(r.statut, 400);
// Routine « ia » : 60 jours
r = await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "ia", jour: 60 }); assert.deepEqual(r.corps.jours.ia, [60]);
r = await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "ia", jour: 61 }); assert.equal(r.statut, 400);
// « Se préparer à la 1ère » : réservée au lycée.
r = await appel("/valider", { classe: "5e", code: "ESSAIC", routine: "premiere-maths", jour: 1 }); assert.equal(r.statut, 403, "routine refusée au collège");
r = await appel("/reponses/envoyer", { classe: "5e", code: "ESSAIC", routine: "premiere-fr", jour: 1, envoi: "1700000000000", reponses: ["a", "b", "c"] }); assert.equal(r.statut, 403);
r = await appel("/valider", { classe: "seconde", code: "ESSAIS", routine: "premiere-maths", jour: 60 }); assert.deepEqual(r.corps.jours["premiere-maths"], [60]);
r = await appel("/valider", { classe: "seconde", code: "ESSAIS", routine: "premiere-maths", jour: 61 }); assert.equal(r.statut, 400);
// « Se préparer à la Terminale » : réservée au lycée aussi.
r = await appel("/reponses/envoyer", { classe: "5e", code: "ESSAIC", routine: "terminale-philo", jour: 1, envoi: "1700000000000", reponses: ["a", "b", "c"] }); assert.equal(r.statut, 403);
r = await appel("/valider", { classe: "seconde", code: "ESSAIS", routine: "terminale-philo", jour: 60 }); assert.deepEqual(r.corps.jours["terminale-philo"], [60]);
r = await appel("/valider", { classe: "seconde", code: "ESSAIS", routine: "terminale-philo", jour: 61 }); assert.equal(r.statut, 400);

console.log("Worker : tous les tests passent");
