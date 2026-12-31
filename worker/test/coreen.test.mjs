// Tests de la routine « Parler, lire et écrire le coréen » : cours, sons, mesures et notes de la page, puis routes du Worker (GitHub simulé).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import worker from "../src/index.js";
import { epreuvesDuJour, KO_TOTAL } from "../src/coreen.js";

// ---------- Cours et sons ----------
const racine = new URL("../../", import.meta.url), lire = f => readFileSync(new URL(f, racine), "utf8");
const { COURS_KO, KO } = vm.runInNewContext(lire("coreen/jours.js") + "\n" + lire("coreen/mesures.js") + "\n;({ COURS_KO, KO })");
const J = COURS_KO.jours, vues = new Set(), HANGEUL = /^[가-힣 ?!.,~…]+$/;
assert.equal(J.length, KO_TOTAL); assert.equal(COURS_KO.modules.length, 11); assert.equal(Object.keys(COURS_KO.lettres).length, 40);
J.forEach((j, i) => {
  assert.equal(j.n, i + 1);
  assert.deepEqual([...KO.epreuves(j)], epreuvesDuJour(j.n), `jour ${j.n} : mêmes épreuves dans la page et dans le Worker`);
  assert.equal(KO.phrases(j).length, 4, `jour ${j.n} : 4 phrases à dire`); assert.equal(j.d.length, 4, `jour ${j.n} : 4 mots en dictée`);
  assert.ok(j.c ? !j.e : j.e.length === 4, `jour ${j.n} : 4 éléments à dire, ou une conversation`);
  const sons = JSON.parse(lire(`coreen/sons/jour-${String(j.n).padStart(2, "0")}.json`));
  const ids = [...j.l.map(x => x[3]), ...[...j.m, ...j.x, ...j.d].map(x => x[2]), ...(j.a || []).map(x => x[1]), ...(j.k || []).flat().map(x => x[1]), ...(j.c || []).map(x => x[2]), ...j.r.map(([d, k]) => J[d - 1].l[k][3])];
  ids.forEach(id => assert.ok(typeof sons[id] === "string" && sons[id].length > 1000, `jour ${j.n} : son ${id}`));
  for (const x of [...j.l.map(x => x[1]), ...[...j.m, ...j.x, ...j.d].map(x => x[0]), ...(j.c || []).map(x => x[0])]) assert.match(x, HANGEUL, `jour ${j.n} : « ${x} »`);
  // Chaque lettre à tracer a son aide et son tracé ; aucune lettre n'est demandée en dictée avant d'avoir été vue
  (j.a || []).forEach(([l]) => { vues.add(l); assert.ok(COURS_KO.lettres[l], l); });
  for (const [m] of [...j.x, ...j.d]) for (const c of m) if (KO.estSyllabe(c)) { const l = KO.lettres(c); assert.ok(vues.has(l[0]) && vues.has(l[1]), `jour ${j.n} : ${c} avant ses lettres`); assert.ok(KO.traits(c).length > 0); }
  j.l.forEach(l => assert.equal(KO.partEntendue(l[1], l[1]), 1));
  for (const m of [...(j.e || []).map(x => x[1]), ...(j.c || []).map(x => x[3])]) for (const alt of m.split("|")) assert.ok(KO.contient(alt, alt.replace(/…/g, "마르크")), `jour ${j.n} : motif ${alt}`);
});
assert.equal(vues.size, 40, "les 40 lettres sont enseignées");

// ---------- Reconnaissance vocale : chiffres écrits en chiffres, sons qui se confondent ----------
assert.equal(KO.partEntendue("열다섯 살이에요", "15살이에요"), 1); assert.equal(KO.partEntendue("여덟 시 반이에요", "8:30이에요"), 1); assert.equal(KO.chiffresEnMots("15,000원"), "만오천원"); assert.equal(KO.chiffresEnMots("6월"), "유월");
assert.ok(KO.partEntendue("안녕하세요", "감사합니다") < .6);

// ---------- Tracé ----------
for (const c of [...KO.INI, ...KO.VOY, ..."한국빵꽃의왜읽"]) assert.equal(KO.jugerSyllabe(c, KO.traits(c)).ok, 1, `modèle de ${c}`);
const han = KO.traits("한");
assert.equal(KO.jugerSyllabe("한", [han[1], han[0], ...han.slice(2)]).ok, .5, "deux traits échangés"); assert.equal(KO.jugerSyllabe("한", han.map((t, i) => i === 3 ? [...t].reverse() : t)).ok, .5, "trait à l'envers");
assert.equal(KO.jugerSyllabe("한", KO.traits("안")).ok, 0, "autre syllabe"); assert.equal(KO.jugerSyllabe("한", []).ok, 0);
const code = KO.coder([han, KO.traits("국")]); assert.match(code, /^[\d ,;|]*$/); assert.equal(KO.jugerMot("한국", KO.decoder(code)).ok, 1, "le dessin gardé se relit comme l'original");

// ---------- Notes : 4 parties sur 10 ; la note de l'enseignant remplace celle de la page ----------
const oui = { le: 1, ok: 1, auto: true };
let t = KO.notes(J[5], { reps: { quiz: { ok: .8 }, e1: oui, e2: oui, e3: { ok: .5 }, e4: { ok: 0 }, p1: oui, p2: { ok: .5 }, p3: { ok: null }, p4: { ok: 0 }, parler: { ok: .75 } }, notes: { p4: 1 } });
assert.deepEqual([t.quiz, t.ecrit, t.phrases, t.parole, t.somme, t.max, t.complet, t.aNoter], [8, 6.25, 6.25, 7.5, 28, 40, true, 1]);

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
const emp = "654d4fa909495b0710821b8082beebf52b06171c7f472707a81d0cef502248ee", CLE = `coreen:${emp}:6:${seance}`;
const rep = (le = 1, plus = {}) => ({ le, ok: 1, auto: true, texte: "안녕", essais: 1, ...plus });

let r = await appel("/coreen/enregistrer", { ...base, code: "FAUX", reps: { quiz: rep() } }); assert.equal(r.statut, 403);
r = await appel("/coreen/enregistrer", { ...base, jour: 53, reps: { quiz: rep() } }); assert.equal(r.statut, 400, "52 jours, bonus compris");
r = await appel("/coreen/enregistrer", { ...base, reps: { t1: rep(), c1: rep(), zz: rep() } }); assert.equal(r.statut, 400, "épreuves d'un autre jour : refusées");
r = await appel("/coreen/enregistrer", { ...base, reps: { quiz: rep(1, { ok: 7 }), p1: rep(), p2: rep(1, { ok: null, auto: false }), p3: rep(), p4: rep(), e1: rep(1, { trace: "1,2 3,4;5,6 7,8|9,9 1,1", audio: `${seance}-e1-20261231T120000.webm` }), e2: rep(1, { trace: "<b>" }), e3: rep(1, { trace: "1".repeat(6001) }), e4: rep() } }); assert.deepEqual(r.corps, { ok: true, complet: false });
r = await appel("/valider", { ...EL, routine: "coreen", jour: 6 }); assert.equal(r.statut, 400, "le jour ne se valide pas sans les épreuves");
for (const x of ["quiz", "e1"]) { r = await appel("/coreen/audio", { ...base, rep: x, mime: "audio/webm", audio: "A".repeat(200) }); assert.equal(r.statut, 400); }
r = await appel("/coreen/audio", { ...base, rep: "parler", mime: "audio/webm;codecs=opus", audio: "A".repeat(200) }); assert.equal(r.statut, 200); assert.match(r.corps.fichier, /^1798712400000-parler-\d{8}T\d{6}\.webm$/);
const fichier = r.corps.fichier; assert.ok(github.some(([m, u]) => m === "PUT" && u.includes("/contents/coreen/5e/ESSAIC/jour-006/" + fichier)));
r = await appel("/coreen/enregistrer", { ...base, reps: { parler: rep(1, { ok: .75, detail: [true, 1, 0, 1], audio: fichier }) } }); assert.deepEqual(r.corps, { ok: true, complet: true });
r = await appel("/etat", EL); assert.deepEqual(r.corps.jours.coreen, [6]);
r = await appel("/coreen/etat", EL); let s = r.corps.seances[0];
assert.equal(s.code, undefined); assert.equal(s.complet, true); assert.equal(s.reps.quiz.ok, 1, "note bornée"); assert.equal(s.reps.p2.ok, null); assert.deepEqual(s.reps.parler.detail, [1, 1, 0, 1]); assert.equal(s.reps.parler.audio, fichier);
assert.equal(s.reps.e1.trace, "1,2 3,4;5,6 7,8|9,9 1,1", "le dessin est gardé"); assert.equal(s.reps.e1.audio, undefined); assert.equal(s.reps.e2.trace, undefined, "dessin invalide : ignoré"); assert.equal(s.reps.e3.trace, undefined, "dessin trop long : ignoré");
// Bonus : gardé, mais hors des 50 jours
const bonus = { ...base, jour: 51, reps: Object.fromEntries(epreuvesDuJour(51).map(id => [id, rep()])) };
r = await appel("/coreen/enregistrer", bonus); assert.deepEqual(r.corps, { ok: true, complet: true }); r = await appel("/etat", EL); assert.deepEqual(r.corps.jours.coreen, [6]);

r = await appel("/admin/coreen", { motdepasse: "faux" }); assert.equal(r.statut, 401);
r = await appel("/admin/coreen/noter", { ...PWD, cle: CLE, notes: { p2: .5, quiz: 0, p1: null, constructor: 1 }, retour: "Bravo" }); assert.deepEqual(r.corps.notes, { p2: .5 });
await appel("/coreen/enregistrer", { ...base, reps: { p2: rep(1), p1: rep(0, { texte: "ancien" }) } });
s = JSON.parse(kv.get(CLE)); assert.equal(s.notes.p2, .5, "même épreuve renvoyée : la note de l'enseignant reste"); assert.equal(s.reps.p1.texte, "안녕", "une version plus ancienne n'écrase rien");
await appel("/coreen/enregistrer", { ...base, reps: { p2: rep(2) } }); s = JSON.parse(kv.get(CLE)); assert.equal(s.notes.p2, undefined, "épreuve refaite : nouvelle note"); assert.equal(s.retour, "Bravo");
const son = await brut("/admin/parole/audio", { ...PWD, chemin: `coreen/5e/ESSAIC/jour-006/${fichier}` }); assert.equal(son.status, 200);
for (const id of ["probabilites", "chinois"]) assert.equal([...kv.keys()].filter(k => k.startsWith(id + ":")).length, 0);
r = await appel("/admin/reinitialiser", { ...PWD, empreinte: emp, routine: "coreen", jour: 6 }); assert.equal(r.statut, 400);
r = await appel("/admin/coreen/reinitialiser", { ...PWD, empreinte: emp, jour: 6 }); assert.deepEqual(r.corps, { ok: true, supprimes: 1, seances: 1 });
r = await appel("/etat", EL); assert.deepEqual(r.corps.jours.coreen, []); assert.equal([...kv.keys()].filter(k => k.startsWith("coreen:")).length, 1, "le bonus reste");
reponsePut = 422; r = await appel("/coreen/audio", { ...base, rep: "p1", mime: "audio/webm", audio: "A".repeat(200) }); assert.equal(r.statut, 502);
console.log("coreen : tous les tests passent");
