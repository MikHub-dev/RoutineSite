// Tests de la routine « Virelangues et articulation » : mesures et notes de la page, puis routes du Worker (GitHub simulé).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import worker from "../src/index.js";

// ---------- Phrases, sons, notes ----------
const racine = new URL("../../", import.meta.url), lire = f => readFileSync(new URL(f, racine), "utf8");
const X = vm.runInNewContext(["parole-mesures.js", "articulation-mesures.js", "articulation-phrases.js"].map(lire).join("\n") +
  "\n;({ JOURS_ARTICULATION, PHRASES_ART, REPS_ART, VITESSES, GRILLE_ART, sonsDuMot, syllabesDe, secondesVisees, meilleureEcoute, ecrituresPossibles, noterRepetition, mesurerVoix, totalRep, totalJourArt, conseilsRep, bilanJour, nombreEnMots })");
assert.equal(X.JOURS_ARTICULATION.length, 25);
for (const [a, b] of [["v1", "v2"], ["a1", "a2"]]) assert.equal(new Set(X.JOURS_ARTICULATION.flatMap(j => [j[a].no, j[b].no])).size, 50, "les 50 phrases de la fiche servent une fois chacune");
X.JOURS_ARTICULATION.forEach((j, i) => assert.equal(new Set(["v1", "v2", "a1", "a2"].map(p => j[p].texte.toLowerCase())).size, 4, `jour ${i + 1} : 4 phrases différentes`));
for (const [a, b] of [["ces", "c'est"], ["cents", "sang"], ["scient", "scie"], ["seau", "sot"], ["comte", "conte"], ["verts", "ver"], ["archiduchesse", "archiduchesses"]])
  assert.equal(a.split("'").map(X.sonsDuMot).join(""), b.split("'").map((m, i, l) => X.sonsDuMot(i < l.length - 1 ? m + "'" : m)).join(""), `${a} = ${b}`);
assert.equal(X.nombreEnMots(606), "six cent six"); assert.equal(X.nombreEnMots(71), "soixante et onze"); assert.equal(X.nombreEnMots(95), "quatre-vingt quinze");

// Chaque phrase dite parfaitement à la vitesse du guide vaut 50, aux trois vitesses.
X.JOURS_ARTICULATION.forEach(j => X.PHRASES_ART.forEach(([p]) => X.VITESSES.forEach(v => {
  const t = j[p].texte, e = X.meilleureEcoute(t, [t], j[p].sons), m = { aParle: true, delai: .5, parle: X.syllabesDe(t) / v.vise, pauses: 0, blancs: 0, plusLongue: 0 };
  const { auto } = X.noterRepetition(t, v.n, m, e);
  assert.deepEqual({ ...auto }, { rythme: 15, continuite: 15, exactitude: 10, articulation: 10 }, t);
})));
const chasseur = "Cinq chiens chassent six chats.", ch = "sS";
const m0 = { aParle: true, delai: .5, parle: 1.1, pauses: 0, blancs: 0 };
let e = X.meilleureEcoute(chasseur, ["5 chiens chassent 6 chats"], ch); assert.equal(e.part, 1, "les chiffres écrits par la reconnaissance sont compris"); assert.equal(e.partSons, 1);
e = X.meilleureEcoute(chasseur, ["cinq siens sassent six sas"], ch); assert.ok(e.partSons < .7 && e.confus.Ss >= 2, "CH prononcé S est repéré");
assert.ok(X.conseilsRep(chasseur, 3, { ...m0, debit: 4.5, ...X.noterRepetition(chasseur, 3, m0, e), confus: e.confus, manquants: [] }).some(c => c.includes("CH a été entendu S")));
assert.deepEqual([...X.ecrituresPossibles(chasseur, [["saint chien", "cinq chiens"], ["chassent six chats"]], ch)], ["cinq chiens chassent six chats"], "la meilleure écriture de chaque segment");
assert.equal(X.noterRepetition(chasseur, 1, m0, e).auto.rythme < 9, true, "trop rapide pour la version très lente");
let nr = X.noterRepetition(chasseur, 3, { ...m0, pauses: 2, blancs: 1, delai: 4 }, null).auto;
assert.deepEqual([nr.continuite, nr.exactitude, nr.articulation], [15 - 2 - 3 - 2, null, null], "rien de reconnu : mots et sons restent à noter");
// Voix synthétique : 1,2 s de silence, 0,8 s de délai, 2 s de voix, 1 s de pause, 1 s de voix, 1 s de silence.
const trames = Array.from({ length: 140 }, (_, i) => { const t = i * .05, v = (t >= 2 && t < 4) || (t >= 5 && t < 6); return { t, rms: v ? .08 : .002, f0: null }; });
const mv = X.mesurerVoix(trames, 7, 1.2);
assert.ok(mv.aParle && Math.abs(mv.delai - .8) < .06 && Math.abs(mv.parle - 4) < .1 && mv.pauses === 1 && mv.blancs === 0, JSON.stringify(mv));
assert.equal(X.mesurerVoix(trames.map(f => ({ ...f, rms: .002 })), 7, 1.2).aParle, false);

// ---------- Worker ----------
const kv = new Map(), github = []; let reponsePut = 201;
const env = { ALLOWED_ORIGINS: "https://mikhub-dev.github.io", SEL: "mathsite:", ADMIN_PASSWORD: "secret-test", GITHUB_TOKEN: "t", AUDIO_REPO: "MikHub-dev/RoutineSite-audio",
  EMPREINTES: '{"5e":["654d4fa909495b0710821b8082beebf52b06171c7f472707a81d0cef502248ee"]}',
  SUIVI: { async get(k) { return kv.get(k) ?? null; }, async put(k, v) { kv.set(k, v); }, async delete(k) { kv.delete(k); },
    async list({ prefix }) { return { keys: [...kv.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }; } } };
globalThis.fetch = async (url, o = {}) => { github.push([o.method, String(url)]);
  if (o.method === "PUT") return new Response("{}", { status: reponsePut });
  return String(url).includes("/contents/") ? new Response("son") : Response.json({ private: true }); };
const brut = (chemin, corps) => worker.fetch(new Request("https://w.example" + chemin, { method: "POST", headers: { "Content-Type": "application/json", Origin: "https://mikhub-dev.github.io", "CF-Connecting-IP": "1.2.3.4" }, body: JSON.stringify(corps) }), env);
const appel = async (chemin, corps) => { const r = await brut(chemin, corps); return { statut: r.status, corps: await r.json() }; };
const EL = { classe: "5e", code: "ESSAIC" }, PWD = { motdepasse: "secret-test" }, seance = "1798488000000", base = { ...EL, jour: 1, seance };
const rep = (le = 1, plus = {}) => ({ aParle: true, texte: "phrase", le, essais: 1, delai: .5, parle: 3, pauses: 0, blancs: 0, plusLongue: 0, debit: 4, part: 1, partSons: 1, manquants: [], confus: {}, auto: { rythme: 15, continuite: 15, exactitude: 8, articulation: 10 }, ...plus });
const emp = "654d4fa909495b0710821b8082beebf52b06171c7f472707a81d0cef502248ee", cle = `articulation:${emp}:1:${seance}`;

let r = await appel("/articulation/enregistrer", { ...base, code: "FAUX", reps: { "v1-1": rep() } }); assert.equal(r.statut, 403);
r = await appel("/articulation/enregistrer", { ...base, jour: 26, reps: { "v1-1": rep() } }); assert.equal(r.statut, 400, "25 jours seulement");
r = await appel("/articulation/enregistrer", { ...base, reps: { "v1-1": rep(1, { aParle: false }), "v9-1": rep() } }); assert.equal(r.statut, 400, "sans voix ou inconnue : refusée");
const reps = Object.fromEntries(X.REPS_ART.slice(0, 11).map(id => [id, rep()]));
r = await appel("/articulation/enregistrer", { ...base, reps }); assert.deepEqual(r.corps, { ok: true, complet: false });
r = await appel("/valider", { ...EL, routine: "articulation", jour: 1 }); assert.equal(r.statut, 400, "le jour ne se valide pas sans les 12 répétitions");
r = await appel("/articulation/audio", { ...base, rep: "a2-3", mime: "audio/webm;codecs=opus", audio: "A".repeat(200) });
assert.equal(r.statut, 200); assert.match(r.corps.fichier, /^1798488000000-a2-3-\d{8}T\d{6}\.webm$/);
assert.ok(github.some(([m, u]) => m === "PUT" && u.includes("/contents/articulation/5e/ESSAIC/jour-001/" + r.corps.fichier)));
const fichier = r.corps.fichier;
r = await appel("/articulation/enregistrer", { ...base, reps: { "a2-3": rep(1, { audio: fichier, auto: { rythme: 99, continuite: 15, exactitude: null, articulation: null } }) } });
assert.deepEqual(r.corps, { ok: true, complet: true }, "les répétitions déjà reçues sont gardées");
r = await appel("/etat", EL); assert.deepEqual(r.corps.jours.articulation, [1], "12 répétitions : jour fait");
r = await appel("/articulation/etat", EL);
let s = r.corps.seances[0]; assert.equal(s.code, undefined); assert.equal(s.reps["a2-3"].auto.rythme, 15, "note bornée"); assert.equal(s.reps["a2-3"].audio, fichier);
assert.equal(X.totalJourArt(s).complet, false); assert.equal(X.totalJourArt(s).somme, 11 * 48);

r = await appel("/admin/articulation", { motdepasse: "faux" }); assert.equal(r.statut, 401);
r = await appel("/admin/articulation/noter", { ...PWD, cle, notes: { "a2-3": { rythme: 15, continuite: 15, exactitude: 10, articulation: 7 }, "zz": {} }, retour: "Bravo" });
assert.deepEqual(Object.keys(r.corps.notes), ["a2-3"]);
r = await appel("/admin/articulation", PWD); s = r.corps.seances[0];
assert.deepEqual({ ...X.totalJourArt(s) }, { somme: 11 * 48 + 47, max: 600, faites: 12, notees: 12, complet: true, pct: (11 * 48 + 47) / 600 * 100 });
assert.ok(X.bilanJour(X.JOURS_ARTICULATION[0], s).length >= 2);
r = await appel("/articulation/enregistrer", { ...base, reps: { "a2-3": rep(1), "v1-1": rep(0, { texte: "ancienne" }) } });
s = JSON.parse(kv.get(cle)); assert.ok(s.notes["a2-3"], "même répétition renvoyée : la note de l'enseignant reste"); assert.equal(s.reps["a2-3"].audio, fichier); assert.equal(s.reps["v1-1"].texte, "phrase", "une version plus ancienne n'écrase rien");
await appel("/articulation/enregistrer", { ...base, reps: { "a2-3": rep(2, { essais: 2 }) } });
s = JSON.parse(kv.get(cle)); assert.equal(s.notes["a2-3"], undefined, "répétition refaite : nouvelle note"); assert.equal(s.retour, "Bravo");

const son = await brut("/admin/parole/audio", { ...PWD, chemin: `articulation/5e/ESSAIC/jour-001/${fichier}` }); assert.equal(son.status, 200); assert.equal(son.headers.get("Content-Type"), "audio/webm");
r = await appel("/admin/parole/audio", { ...PWD, chemin: "articulation/5e/ESSAIC/../../x.webm" }); assert.equal(r.statut, 400);
r = await appel("/admin/reinitialiser", { ...PWD, empreinte: emp, routine: "articulation", jour: 1 }); assert.equal(r.statut, 400);
r = await appel("/admin/articulation/reinitialiser", { ...PWD, empreinte: emp, jour: 1 }); assert.deepEqual(r.corps, { ok: true, supprimes: 1, seances: 1 });
assert.ok(!kv.has(cle)); r = await appel("/etat", EL); assert.deepEqual(r.corps.jours.articulation, []);
reponsePut = 422; r = await appel("/articulation/audio", { ...base, rep: "v1-1", mime: "audio/webm", audio: "A".repeat(200) }); assert.equal(r.statut, 502);
console.log("articulation : tous les tests passent");
