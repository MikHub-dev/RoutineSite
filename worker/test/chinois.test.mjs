// Tests de la routine « Parler chinois » : cours, sons, mesures et notes de la page, puis routes du Worker (GitHub simulé).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import worker from "../src/index.js";
import { epreuvesDuJour, ZH_TOTAL } from "../src/chinois.js";

// ---------- Cours et sons ----------
const racine = new URL("../../", import.meta.url), lire = f => readFileSync(new URL(f, racine), "utf8");
const { COURS_ZH, ZH } = vm.runInNewContext(lire("chinois/jours.js") + "\n" + lire("chinois/mesures.js") + "\n;({ COURS_ZH, ZH })");
const J = COURS_ZH.jours, cle = t => t.normalize("NFD").replace(/u\u0308/g, "v").replace(/[^a-zA-Z]/g, "").toLowerCase();
assert.equal(J.length, ZH_TOTAL); assert.equal(COURS_ZH.modules.length, 11);
J.forEach((j, i) => {
  assert.equal(j.n, i + 1);
  assert.deepEqual([...ZH.epreuves(j)], epreuvesDuJour(j.n), `jour ${j.n} : mêmes épreuves dans la page et dans le Worker`);
  assert.equal(ZH.phrases(j).length, 4, `jour ${j.n} : 4 phrases à dire`);
  assert.ok(j.c ? !j.e : j.e.length === 4, `jour ${j.n} : 4 éléments à dire, ou une conversation`);
  const sons = JSON.parse(lire(`chinois/sons/jour-${String(j.n).padStart(2, "0")}.json`));
  const ids = [...j.l.map(x => x[3]), ...j.m.map(x => x[2]), ...(j.q || []).map(x => x[2]), ...(j.k || []).flat().map(x => x[1]), ...(j.c || []).map(x => x[2]), ...j.r.map(([d, k]) => J[d - 1].l[k][3]), ...(j.n <= 4 ? COURS_ZH.banque.map(x => x[2]) : [])];
  ids.forEach(id => assert.ok(sons[id] && sons[id][0].length > 1000 && sons[id][1].length > 5, `jour ${j.n} : son ${id}`));
  for (const p of [...j.l.map(x => x[1]), ...j.m.map(x => x[0]), ...(j.c || []).map(x => x[0]), ...(j.k || []).flat().map(x => x[0])]) for (const s of p.split(/[ -]/)) assert.ok(COURS_ZH.dit[cle(s)], `jour ${j.n} : astuce pour ${s}`);
  j.l.forEach(l => assert.equal(ZH.partEntendue(l[5], l[5]), 1));
  for (const m of [...(j.e || []).map(x => x[1]), ...(j.c || []).map(x => x[3])]) for (const alt of m.split("|")) assert.ok(ZH.contient(alt, alt.replace(/…/g, "东西")), `jour ${j.n} : motif ${alt}`);
});
// Homophones, chiffres et heures écrits par la reconnaissance vocale
assert.equal(ZH.partEntendue("我今年十五岁", "我今年15岁"), 1); assert.equal(ZH.partEntendue("现在八点半", "现在8:30"), 1); assert.equal(ZH.partEntendue("这是我妹妹", "这是我美美"), 1);
assert.ok(ZH.contient("我叫…", "你好我叫Marc")); assert.ok(!ZH.contient("我叫…", "你好我叫")); assert.ok(ZH.contient("四十二", "六乘七等于42")); assert.ok(!ZH.contient("再见", "下次见"));
// Notes : une phrase à moitié reconnue vaut la moitié ; la note de l'enseignant remplace celle de la page
const oui = { le: 1, ok: 1, auto: true };
let t = ZH.notes(J[5], { reps: { quiz: { ok: .8 }, p1: oui, p2: { ok: .5 }, p3: { ok: null }, p4: { ok: 0 }, parler: { ok: .75 } }, notes: { p4: 1 } });
assert.deepEqual([t.quiz, t.phrases, t.parole, t.somme, t.max, t.complet, t.aNoter], [8, 6.25, 7.5, 21.75, 30, true, 1]);
t = ZH.notes(J[0], { reps: { quiz: oui, t1: oui } }); assert.deepEqual([t.somme, t.max, t.faites, t.total, t.phrases], [10, 20, 2, 6, null], "les tons ne sont pas notés");
// Courbe de voix : une voix qui descend est un 4e ton, pas un 1er
const sr = 16000, glisse = (a, b) => { let ph = 0; return Float32Array.from({ length: sr * .5 }, (_, i) => { const f = a + (b - a) * i / (sr * .5); ph += 2 * Math.PI * f / sr; return .3 * Math.sin(ph) + .1 * Math.sin(2 * ph); }); };
const haut = ZH.courbeVoix(glisse(220, 220), sr, true), chute = ZH.courbeVoix(glisse(230, 130), sr, true), monte = ZH.courbeVoix(glisse(140, 210), sr, true);
assert.equal(ZH.avisTon(1, haut)[0], true); assert.equal(ZH.avisTon(1, chute)[0], false); assert.equal(ZH.avisTon(4, chute)[0], true); assert.equal(ZH.avisTon(2, monte)[0], true);
assert.ok(ZH.ecartCourbes(chute, chute) < .01 && ZH.ecartCourbes(chute, monte) > 2);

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
const EL = { classe: "5e", code: "ESSAIC" }, PWD = { motdepasse: "secret-test" }, seance = "1798712400000", base = { ...EL, jour: 6, seance };
const emp = "654d4fa909495b0710821b8082beebf52b06171c7f472707a81d0cef502248ee", CLE = `chinois:${emp}:6:${seance}`;
const rep = (le = 1, plus = {}) => ({ le, ok: 1, auto: true, texte: "你好", essais: 1, ...plus });

let r = await appel("/chinois/enregistrer", { ...base, code: "FAUX", reps: { quiz: rep() } }); assert.equal(r.statut, 403);
r = await appel("/chinois/enregistrer", { ...base, jour: 53, reps: { quiz: rep() } }); assert.equal(r.statut, 400, "52 jours, bonus compris");
r = await appel("/chinois/enregistrer", { ...base, reps: { t1: rep(), c1: rep(), zz: rep() } }); assert.equal(r.statut, 400, "épreuves d'un autre jour : refusées");
r = await appel("/chinois/enregistrer", { ...base, reps: { quiz: rep(1, { ok: 7 }), p1: rep(), p2: rep(1, { ok: null, auto: false }), p3: rep(), p4: rep() } }); assert.deepEqual(r.corps, { ok: true, complet: false });
r = await appel("/valider", { ...EL, routine: "chinois", jour: 6 }); assert.equal(r.statut, 400, "le jour ne se valide pas sans les épreuves");
r = await appel("/chinois/audio", { ...base, rep: "quiz", mime: "audio/webm", audio: "A".repeat(200) }); assert.equal(r.statut, 400);
r = await appel("/chinois/audio", { ...base, rep: "parler", mime: "audio/webm;codecs=opus", audio: "A".repeat(200) }); assert.equal(r.statut, 200); assert.match(r.corps.fichier, /^1798712400000-parler-\d{8}T\d{6}\.webm$/);
const fichier = r.corps.fichier; assert.ok(github.some(([m, u]) => m === "PUT" && u.includes("/contents/chinois/5e/ESSAIC/jour-006/" + fichier)));
r = await appel("/chinois/enregistrer", { ...base, reps: { parler: rep(1, { ok: .75, detail: [true, 1, 0, 1], audio: fichier }) } }); assert.deepEqual(r.corps, { ok: true, complet: true });
r = await appel("/etat", EL); assert.deepEqual(r.corps.jours.chinois, [6]);
r = await appel("/chinois/etat", EL); let s = r.corps.seances[0];
assert.equal(s.code, undefined); assert.equal(s.complet, true); assert.equal(s.reps.quiz.ok, 1, "note bornée"); assert.equal(s.reps.p2.ok, null); assert.deepEqual(s.reps.parler.detail, [1, 1, 0, 1]); assert.equal(s.reps.parler.audio, fichier);
// Bonus : gardé, mais hors des 50 jours
const bonus = { ...base, jour: 51, reps: Object.fromEntries(epreuvesDuJour(51).map(id => [id, rep()])) };
r = await appel("/chinois/enregistrer", bonus); assert.deepEqual(r.corps, { ok: true, complet: true }); r = await appel("/etat", EL); assert.deepEqual(r.corps.jours.chinois, [6]);

r = await appel("/admin/chinois", { motdepasse: "faux" }); assert.equal(r.statut, 401);
r = await appel("/admin/chinois/noter", { ...PWD, cle: CLE, notes: { p2: .5, quiz: 0, p1: null, constructor: 1 }, retour: "Bravo" }); assert.deepEqual(r.corps.notes, { p2: .5 });
await appel("/chinois/enregistrer", { ...base, reps: { p2: rep(1), p1: rep(0, { texte: "ancien" }) } });
s = JSON.parse(kv.get(CLE)); assert.equal(s.notes.p2, .5, "même épreuve renvoyée : la note de l'enseignant reste"); assert.equal(s.reps.p1.texte, "你好", "une version plus ancienne n'écrase rien");
await appel("/chinois/enregistrer", { ...base, reps: { p2: rep(2) } }); s = JSON.parse(kv.get(CLE)); assert.equal(s.notes.p2, undefined, "épreuve refaite : nouvelle note"); assert.equal(s.retour, "Bravo");
const son = await brut("/admin/parole/audio", { ...PWD, chemin: `chinois/5e/ESSAIC/jour-006/${fichier}` }); assert.equal(son.status, 200);
r = await appel("/admin/reinitialiser", { ...PWD, empreinte: emp, routine: "chinois", jour: 6 }); assert.equal(r.statut, 400);
r = await appel("/admin/chinois/reinitialiser", { ...PWD, empreinte: emp, jour: 6 }); assert.deepEqual(r.corps, { ok: true, supprimes: 1, seances: 1 });
r = await appel("/etat", EL); assert.deepEqual(r.corps.jours.chinois, []); assert.equal([...kv.keys()].filter(k => k.startsWith("chinois:")).length, 1, "le bonus reste");
reponsePut = 422; r = await appel("/chinois/audio", { ...base, rep: "p1", mime: "audio/webm", audio: "A".repeat(200) }); assert.equal(r.statut, 502);
console.log("chinois : tous les tests passent");
