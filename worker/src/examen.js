// Version : 1.1 (05/12/2026 : /admin/examen/sujets, sujets et corrigés pour l'espace enseignant)
// ---------- Examen FFJM chronométré (MathSite > DM > Pratiquer > Préparations aux concours) ----------
// 21 sujets par classe (5e, seconde), ouverts deux par jour à minuit (heure de Paris) en partant du n°21,
// 20 minutes chronométrées par le serveur, verdict immédiat par comparaison de la réponse, puis explication et
// profil de raisonnement rédigés par Claude (GitHub Action du dépôt privé, comme les réponses écrites).
//
// Les sujets, les réponses et les méthodes (Claude, Gemini, Copilot) sont dans le dépôt PRIVÉ (AUDIO_REPO),
// fichiers examen-ffjm/<classe>.json : jamais dans un dépôt public. Le navigateur ne reçoit un énoncé qu'au
// début du chrono, et les méthodes qu'après un Bravo ; la bonne réponse ne lui est jamais envoyée.
//
// KV :  exam:<empreinte>:<n>  ->  { classe, code, n, statut: "a_faire"|"bravo", essais: [...] }
//       examen:donnees:<classe>  ->  copie des sujets (1 heure)
// Dépôt privé :  examen/copies/<classe>/<CODE>/n-XX/essai-K.json   (déposé par le Worker, lance la correction)
//                examen/retours/<classe>/<CODE>/n-XX/essai-K.json  (écrit par l'Action, lu par le Worker)

export const EXAMEN = {
  debut: "2026-11-28",                                   // jour 0 : n°21 et n°20
  fin: { "5e": "2026-12-15", seconde: "2026-12-16" },    // dernier jour (inclus, jusqu'à 23 h 59 heure de Paris)
  nb: 21,
  dureeMs: 20 * 60 * 1000,
  margeMs: 30 * 1000,                                    // délai réseau toléré après les 20 minutes
  attenteVerifMs: 15000,
  maxTexte: 4000
};
const CLASSES_EXAMEN = ["5e", "seconde"];
const CLE_EXAMEN = /^exam:[0-9a-f]{64}:\d{1,2}$/;

// ----- Dates (heure de Paris) -----
const jourParis = d => new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
const decaler = (jour, n) => { const d = new Date(jour + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const ecart = (a, b) => Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 864e5);
export const ouverture = n => decaler(EXAMEN.debut, Math.floor((EXAMEN.nb - n) / 2));
// Instant UTC de la fin d'un jour de Paris (23:59:59,999), en tenant compte de l'heure d'hiver ou d'été.
function finDuJourParis(jour) {
  const midi = new Date(jour + "T12:00:00Z");
  const h = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", hour: "2-digit", hourCycle: "h23" }).format(midi));
  const decalage = h - 12;                                // +1 en hiver, +2 en été
  return Date.parse(jour + "T23:59:59.999Z") - decalage * 3600e3;
}
export const finExamen = classe => finDuJourParis(EXAMEN.fin[classe]);

// ----- Vérification de la réponse (côté serveur seulement) -----
export function normaliserReponse(s) {
  return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[   ]/g, " ").replace(/\s+/g, " ").trim();
}
export function nombresDe(s) {
  const t = normaliserReponse(s).replace(/(\d) (?=\d{3}(\D|$))/g, "$1");   // 102 692 -> 102692
  return (t.match(/\d+(?:[.,]\d+)?/g) || []).map(x => parseFloat(x.replace(",", ".")));
}
// Juste si le premier ou le dernier nombre écrit est le nombre attendu (« 4 vols », « SOLEIL = 102 692 »,
// « 5 valeurs : 17, 19… »), ou si la réponse est l'une des formes acceptées. Règles spéciales : mots, ordre.
export function reponseJuste(p, reponse) {
  const t = normaliserReponse(reponse);
  if (!t) return false;
  if ((p.formes || []).some(f => t.replace(/\s/g, "") === normaliserReponse(f).replace(/\s/g, ""))) return true;
  const a = p.attendu;
  if (typeof a === "number") {
    const nb = nombresDe(t);
    return nb.length > 0 && (nb[0] === a || nb[nb.length - 1] === a);
  }
  if (a && Array.isArray(a.mots)) {
    const mots = t.split(/[^a-z]+/);
    return a.mots.some(m => mots.some(x => x === m || x === m + "s")) && !(a.interdits || []).some(m => mots.some(x => x === m || x === m + "s"));
  }
  if (a && Array.isArray(a.ordre)) {
    const pos = a.ordre.map(nom => t.search(new RegExp("\\b" + nom + "\\b")));
    return pos.every(x => x >= 0) && pos.every((x, i) => i === 0 || x > pos[i - 1]);
  }
  return false;
}
// Formes écrites de la réponse qu'une piste ne doit jamais contenir (nombres de 2 chiffres ou plus).
function formesInterdites(p) {
  const a = p.attendu;
  if (typeof a !== "number" || a < 10) return [];
  const s = String(a), espace = s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return [...new Set([s, espace, espace.replace(/ /g, " "), espace.replace(/ /g, " ")])];
}
function contientReponse(texte, interdites) {
  const t = String(texte || "");
  return interdites.some(f => new RegExp("(^|[^\\d])" + f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^\\d])").test(t));
}

// ----- Profil de raisonnement -----
// Notes de ressemblance 0 à 10 (Claude) -> pourcentages sur les méthodes disponibles pour l'exercice.
export function profilEnPourcents(notes, dispo) {
  const cles = ["claude", "gemini", "copilot"].filter(k => dispo[k]);
  const v = cles.map(k => Math.max(0, Math.min(10, Number(notes && notes[k]) || 0)));
  const somme = v.reduce((s, x) => s + x, 0);
  if (!cles.length) return null;
  const base = somme > 0 ? v.map(x => x / somme * 100) : v.map(() => 100 / cles.length);
  const res = {};
  cles.forEach((k, i) => { res[k] = base[i]; });
  return arrondir100(res);
}
// Profil global : moyenne, méthode par méthode, sur les exercices où elle existe, puis ramenée à 100 %.
export function profilGlobal(profils) {
  const somme = { claude: 0, gemini: 0, copilot: 0 }, nb = { claude: 0, gemini: 0, copilot: 0 };
  profils.forEach(p => Object.keys(somme).forEach(k => { if (p && typeof p[k] === "number") { somme[k] += p[k]; nb[k]++; } }));
  const moy = {};
  Object.keys(somme).forEach(k => { if (nb[k]) moy[k] = somme[k] / nb[k]; });
  const total = Object.values(moy).reduce((s, x) => s + x, 0);
  if (!total) return null;
  Object.keys(moy).forEach(k => { moy[k] = moy[k] / total * 100; });
  return arrondir100(moy);
}
function arrondir100(o) {
  const cles = Object.keys(o);
  const r = {}; let reste = 100;
  const tri = cles.map(k => ({ k, e: Math.floor(o[k]), f: o[k] - Math.floor(o[k]) }));
  tri.forEach(x => { r[x.k] = x.e; reste -= x.e; });
  tri.sort((a, b) => b.f - a.f).slice(0, reste).forEach(x => { r[x.k]++; });
  return r;
}

// ----- Routes -----
export async function routeExamen(chemin, env, ctx, request, c, cors, h) {
  const R = {
    "/examen/etat": examenEtat, "/examen/commencer": examenCommencer, "/examen/brouillon": examenBrouillon,
    "/examen/rendre": examenRendre, "/examen/resultat": examenResultat,
    "/admin/examen": adminExamen, "/admin/examen/relancer": adminExamenRelancer, "/admin/examen/valider": adminExamenValider,
    "/admin/examen/sujets": adminExamenSujets
  };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}

async function eleveExamen(env, c, h) {
  if (!CLASSES_EXAMEN.includes(c.classe)) return null;
  return await h.identifier(env, c.classe, c.code);
}

// Sujets de la classe, lus dans le dépôt privé (gardés une heure dans le KV).
async function donnees(env, classe, h) {
  const cle = `examen:donnees:${classe}`;
  const memo = await env.SUIVI.get(cle);
  if (memo) { try { return JSON.parse(memo); } catch (e) { /* relu ci-dessous */ } }
  const a = await h.archiveUtilisable(env, {});
  if (a.refus) return null;
  const r = await h.appelGitHub(env, "GET", `/repos/${a.depot}/contents/examen-ffjm/${classe}.json${h.parametreBranche(env)}`, null, "application/vnd.github.raw+json");
  if (!r.ok) return null;
  const texte = await r.text();
  let d;
  try { d = JSON.parse(texte); } catch (e) { return null; }
  if (!d || !Array.isArray(d.problemes) || d.problemes.length !== EXAMEN.nb) return null;
  await env.SUIVI.put(cle, texte, { expirationTtl: 3600 });
  return d;
}
const probleme = (d, n) => d.problemes.find(p => p.n === n);
const numero = x => { const n = Number(x); return Number.isInteger(n) && n >= 1 && n <= EXAMEN.nb ? n : null; };
const etatVide = (eleve, classe, n) => ({ classe, code: eleve.code, n, statut: "a_faire", essais: [] });
async function lireEtat(env, empreinte, n) { return JSON.parse((await env.SUIVI.get(`exam:${empreinte}:${n}`)) || "null"); }
async function ecrireEtat(env, empreinte, v) { await env.SUIVI.put(`exam:${empreinte}:${v.n}`, JSON.stringify(v)); }
const dernier = v => (v && v.essais.length ? v.essais[v.essais.length - 1] : null);
const enCours = e => !!(e && !e.fin);

// Clôt un essai : verdict, dépôt pour Claude, mur si Bravo.
async function cloreEssai(env, h, eleve, v, e, p, reponse, raisonnement, auto) {
  e.fin = new Date().toISOString();
  e.reponse = h.texteBorne(String(reponse || ""), 300).trim();
  e.raisonnement = h.texteBorne(String(raisonnement || ""), EXAMEN.maxTexte).trim();
  e.auto = !!auto;
  e.verdict = reponseJuste(p, e.reponse) ? "bravo" : "a_refaire";
  e.retour = { statut: "en_cours", depuis: e.fin };
  if (e.verdict === "bravo") v.statut = "bravo";
  const d = await deposerCopie(env, h, eleve, v, e, p, 0);
  if (!d.ok) e.retour = { statut: d.statut === "non_configure" ? "non_configure" : "echec", erreur: d.erreur || "" };
  if (e.verdict === "bravo") {
    try {
      await h.murAjouter(env, eleve.empreinte, v.classe, eleve.code, "mathsite", `examen-ffjm:${v.n}`,
        `a réussi « ${p.titre} » à l'examen FFJM`, "Examen FFJM · Préparations aux concours", false);
    } catch (err) { /* le mur ne bloque jamais l'examen */ }
  }
}

const cheminCopie = (v, e) => `examen/copies/${v.classe}/${v.code}/n-${String(v.n).padStart(2, "0")}/essai-${e.essai}.json`;
const cheminRetour = (v, e) => "examen/retours/" + cheminCopie(v, e).slice("examen/copies/".length);

async function deposerCopie(env, h, eleve, v, e, p, relance) {
  const a = await h.archiveUtilisable(env, {});
  if (a.refus) return { ok: false, statut: "non_configure" };
  const chemin = cheminCopie(v, e);
  const precedents = v.essais.filter(x => x !== e && x.fin).map(x => ({ essai: x.essai, reponse: x.reponse, raisonnement: x.raisonnement, verdict: x.verdict }));
  const contenu = JSON.stringify({
    classe: v.classe, prenom: await h.prenomDe(env, v.classe, v.code), n: v.n, titre: p.titre, essai: e.essai,
    verdict: e.verdict, auto: e.auto, reponse: e.reponse, raisonnement: e.raisonnement, precedents, relance, date: e.fin
  }, null, 2);
  let sha;
  if (relance) {
    const r0 = await h.appelGitHub(env, "GET", `/repos/${a.depot}/contents/${chemin}${h.parametreBranche(env)}`);
    if (r0.ok) sha = (await r0.json().catch(() => ({}))).sha;
  }
  const r = await h.appelGitHub(env, "PUT", `/repos/${a.depot}/contents/${chemin}`, {
    message: `Examen FFJM ${await h.nomAffiche(env, v.classe, v.code)} n°${v.n} essai ${e.essai}${relance ? ` (relance ${relance})` : ""}`,
    content: h.versBase64(contenu), ...(sha ? { sha } : {}), ...(env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {})
  });
  if (r.ok || (r.status === 422 && !relance)) { e.relance = relance; return { ok: true }; }
  return { ok: false, statut: "echec", erreur: `GitHub ${r.status}` };
}

// Retour de Claude : lu dans le dépôt privé quand il est prêt ; pistes filtrées (jamais la réponse).
async function recupererRetour(env, h, v, e, p, force) {
  if (!e || !e.retour || e.retour.statut !== "en_cours") return false;
  const maintenant = Date.now();
  if (!force && e.retour.verifieLe && maintenant - Date.parse(e.retour.verifieLe) < EXAMEN.attenteVerifMs) return false;
  e.retour.verifieLe = new Date(maintenant).toISOString();
  const a = await h.archiveUtilisable(env, {});
  if (a.refus) return true;
  try {
    const r = await h.appelGitHub(env, "GET", `/repos/${a.depot}/contents/${cheminRetour(v, e)}${h.parametreBranche(env)}`);
    if (r.ok) {
      const d = JSON.parse(h.depuisBase64((await r.json()).content || ""));
      if ((Number(d.relance) || 0) >= (e.relance || 0)) {
        if (d.statut !== "ok" || !d.retour) e.retour = { statut: "echec", erreur: h.texteBorne(d.erreur, 300) };
        else e.retour = { statut: "pret", ...retourValide(d.retour, e, p, h), le: d.date || new Date().toISOString() };
      }
    }
  } catch (err) { /* on réessaiera */ }
  return true;
}

function retourValide(o, e, p, h) {
  const t = (s, max) => h.texteBorne(typeof s === "string" ? s : "", max).trim();
  const liste = (x, n, max) => (Array.isArray(x) ? x : []).slice(0, n).map(s => t(s, max)).filter(Boolean);
  const r = {
    texte: t(o.texte, 6000), erreurs: t(o.erreurs, 3000), pattern: t(o.pattern, 300) || p.pattern,
    methodesPossibles: liste(o.methodesPossibles, 5, 400), pistes: liste(o.pistes, 5, 400), aVerifier: t(o.aVerifier, 600)
  };
  if (e.verdict === "a_refaire") {
    const interdites = formesInterdites(p);
    let retire = false;
    for (const k of ["texte", "erreurs"]) if (contientReponse(r[k], interdites)) { r[k] = ""; retire = true; }
    r.methodesPossibles = r.methodesPossibles.filter(x => !contientReponse(x, interdites) || !(retire = true));
    r.pistes = r.pistes.filter(x => !contientReponse(x, interdites) || !(retire = true));
    if (retire) r.aVerifier = (r.aVerifier ? r.aVerifier + " " : "") + "Une partie du retour donnait la réponse : elle a été retirée.";
  } else {
    const dispo = { claude: !!p.methodes.claude, gemini: !!p.methodes.gemini, copilot: !!p.methodes.copilot };
    r.profil = profilEnPourcents(o.ressemblance || o.profil, dispo);
  }
  return r;
}

// Vue d'un sujet pour l'élève (aucune réponse, aucune méthode).
function vueSujet(v, n, aujourdhui, maintenant, p) {
  const ouvre = ouverture(n);
  const base = { n, ouvre };
  if (aujourdhui < ouvre) return { ...base, statut: "verrouille" };
  base.titre = p ? p.titre : "";
  const e = dernier(v);
  if (!v || !e) return { ...base, statut: "a_faire" };
  base.essais = v.essais.filter(x => x.fin).length;
  if (v.statut === "bravo") return { ...base, statut: "bravo", apresReprise: base.essais > 1 };
  if (enCours(e)) return { ...base, statut: "en_cours", resteMs: Math.max(0, Date.parse(e.debut) + EXAMEN.dureeMs - maintenant) };
  if (e.jour === aujourdhui) return { ...base, statut: "attente", revient: decaler(aujourdhui, 1) };
  return { ...base, statut: "a_refaire" };
}

// Essais commencés dont le temps est écoulé : clos avec le dernier brouillon.
async function cloreLesExpires(env, h, eleve, d, maintenant) {
  for (let n = 1; n <= EXAMEN.nb; n++) {
    const v = await lireEtat(env, eleve.empreinte, n);
    const e = dernier(v);
    if (!enCours(e) || maintenant <= Date.parse(e.debut) + EXAMEN.dureeMs + EXAMEN.margeMs) continue;
    const b = e.brouillon || {};
    await cloreEssai(env, h, eleve, v, e, probleme(d, n), b.reponse, b.raisonnement, true);
    await ecrireEtat(env, eleve.empreinte, v);
  }
}

async function examenEtat(env, c, cors, h) {
  const eleve = await eleveExamen(env, c, h);
  if (!eleve) return h.json({ erreur: "Code inconnu pour l'examen" }, 403, cors);
  const d = await donnees(env, c.classe, h);
  if (!d) return h.json({ erreur: "Examen indisponible pour le moment" }, 503, cors);
  const maintenant = Date.now(), aujourdhui = jourParis(new Date(maintenant));
  await cloreLesExpires(env, h, eleve, d, maintenant);
  const sujets = [], profils = [];
  for (let n = EXAMEN.nb; n >= 1; n--) {
    const v = await lireEtat(env, eleve.empreinte, n);
    const p = probleme(d, n);
    sujets.push(vueSujet(v, n, aujourdhui, maintenant, p));
    const e = dernier(v);
    if (v && v.statut === "bravo" && e && e.retour && e.retour.profil) profils.push(e.retour.profil);
  }
  return h.json({
    ok: true, prenom: await h.prenomDe(env, c.classe, eleve.code), classe: c.classe,
    debut: EXAMEN.debut, fin: new Date(finExamen(c.classe)).toISOString(), maintenant: new Date(maintenant).toISOString(),
    termine: maintenant > finExamen(c.classe), dureeMs: EXAMEN.dureeMs, sujets, profil: profilGlobal(profils), nbProfils: profils.length
  }, 200, cors);
}

async function examenCommencer(env, c, cors, h) {
  const eleve = await eleveExamen(env, c, h);
  if (!eleve) return h.json({ erreur: "Code inconnu pour l'examen" }, 403, cors);
  const n = numero(c.n);
  if (!n) return h.json({ erreur: "Sujet invalide" }, 400, cors);
  const d = await donnees(env, c.classe, h);
  if (!d) return h.json({ erreur: "Examen indisponible pour le moment" }, 503, cors);
  const maintenant = Date.now(), aujourdhui = jourParis(new Date(maintenant));
  if (aujourdhui < ouverture(n)) return h.json({ erreur: "Ce sujet n'est pas encore ouvert" }, 403, cors);
  const p = probleme(d, n);
  const v = (await lireEtat(env, eleve.empreinte, n)) || etatVide(eleve, c.classe, n);
  let e = dernier(v);
  if (v.statut === "bravo") return h.json({ erreur: "Tu as déjà réussi ce sujet" }, 409, cors);
  if (enCours(e) && maintenant > Date.parse(e.debut) + EXAMEN.dureeMs + EXAMEN.margeMs) {
    await cloreEssai(env, h, eleve, v, e, p, (e.brouillon || {}).reponse, (e.brouillon || {}).raisonnement, true);
    await ecrireEtat(env, eleve.empreinte, v);
    return h.json({ erreur: "Le temps de ce sujet est écoulé : ta copie est partie en correction", fini: true }, 409, cors);
  }
  if (!enCours(e)) {
    if (maintenant > finExamen(c.classe)) return h.json({ erreur: "L'examen est terminé" }, 403, cors);
    if (e && e.jour === aujourdhui) return h.json({ erreur: "Ce sujet revient demain : prends le temps de réfléchir aux pistes" }, 409, cors);
    e = { essai: v.essais.length + 1, jour: aujourdhui, debut: new Date(maintenant).toISOString(), fin: null, brouillon: { reponse: "", raisonnement: "" } };
    v.essais.push(e);
    await ecrireEtat(env, eleve.empreinte, v);
  }
  return h.json({
    ok: true, n, titre: p.titre, question: p.question, enonce: p.enonce, regle: n >= 9 ? d.regle : "",
    essai: e.essai, debut: e.debut, finChrono: new Date(Date.parse(e.debut) + EXAMEN.dureeMs).toISOString(),
    maintenant: new Date(maintenant).toISOString(), brouillon: e.brouillon || { reponse: "", raisonnement: "" }
  }, 200, cors);
}

async function examenBrouillon(env, c, cors, h) {
  const eleve = await eleveExamen(env, c, h);
  if (!eleve) return h.json({ erreur: "Code inconnu pour l'examen" }, 403, cors);
  const n = numero(c.n);
  if (!n) return h.json({ erreur: "Sujet invalide" }, 400, cors);
  const v = await lireEtat(env, eleve.empreinte, n);
  const e = dernier(v);
  if (!enCours(e)) return h.json({ erreur: "Aucun chrono en cours pour ce sujet" }, 409, cors);
  if (Date.now() > Date.parse(e.debut) + EXAMEN.dureeMs + EXAMEN.margeMs) return h.json({ erreur: "Temps écoulé" }, 409, cors);
  e.brouillon = { reponse: h.texteBorne(String(c.reponse || ""), 300), raisonnement: h.texteBorne(String(c.raisonnement || ""), EXAMEN.maxTexte), le: new Date().toISOString() };
  await ecrireEtat(env, eleve.empreinte, v);
  return h.json({ ok: true, le: e.brouillon.le }, 200, cors);
}

async function examenRendre(env, c, cors, h) {
  const eleve = await eleveExamen(env, c, h);
  if (!eleve) return h.json({ erreur: "Code inconnu pour l'examen" }, 403, cors);
  const n = numero(c.n);
  if (!n) return h.json({ erreur: "Sujet invalide" }, 400, cors);
  const d = await donnees(env, c.classe, h);
  if (!d) return h.json({ erreur: "Examen indisponible pour le moment" }, 503, cors);
  const v = await lireEtat(env, eleve.empreinte, n);
  const e = dernier(v);
  if (!enCours(e)) {
    if (e && e.fin) return h.json({ ok: true, deja: true, verdict: e.verdict, essai: e.essai }, 200, cors);   // double clic, réseau
    return h.json({ erreur: "Aucun chrono en cours pour ce sujet" }, 409, cors);
  }
  const enRetard = Date.now() > Date.parse(e.debut) + EXAMEN.dureeMs + EXAMEN.margeMs;
  const src = enRetard ? (e.brouillon || {}) : c;
  await cloreEssai(env, h, eleve, v, e, probleme(d, n), src.reponse, src.raisonnement, enRetard);
  await ecrireEtat(env, eleve.empreinte, v);
  return h.json({ ok: true, verdict: e.verdict, essai: e.essai, auto: e.auto, dureeMs: Date.parse(e.fin) - Date.parse(e.debut) }, 200, cors);
}

async function examenResultat(env, c, cors, h) {
  const eleve = await eleveExamen(env, c, h);
  if (!eleve) return h.json({ erreur: "Code inconnu pour l'examen" }, 403, cors);
  const n = numero(c.n);
  if (!n) return h.json({ erreur: "Sujet invalide" }, 400, cors);
  const d = await donnees(env, c.classe, h);
  if (!d) return h.json({ erreur: "Examen indisponible pour le moment" }, 503, cors);
  const v = await lireEtat(env, eleve.empreinte, n);
  const faits = v ? v.essais.filter(x => x.fin) : [];
  if (!faits.length) return h.json({ erreur: "Aucune copie rendue pour ce sujet" }, 404, cors);
  const e = faits[faits.length - 1], p = probleme(d, n);
  if (await recupererRetour(env, h, v, e, p)) await ecrireEtat(env, eleve.empreinte, v);
  const r = e.retour || {};
  const vue = {
    ok: true, n, titre: p.titre, essai: e.essai, verdict: e.verdict, auto: !!e.auto, reponse: e.reponse, raisonnement: e.raisonnement,
    dureeMs: Date.parse(e.fin) - Date.parse(e.debut), aujourdhui: jourParis(new Date()), jourEssai: e.jour,
    retour: { statut: r.statut === "pret" ? "pret" : (r.statut === "en_cours" ? "en_cours" : "indisponible") }
  };
  if (r.statut === "pret") {
    Object.assign(vue.retour, { texte: r.texte, pattern: r.pattern });
    if (e.verdict === "a_refaire") Object.assign(vue.retour, { erreurs: r.erreurs, methodesPossibles: r.methodesPossibles, pistes: r.pistes });
    else vue.retour.profil = r.profil || null;
  }
  if (e.verdict === "a_refaire" && r.statut !== "pret") vue.retour.pattern = p.pattern;   // le pattern n'est pas un indice de réponse
  if (v.statut === "bravo") {
    vue.methodes = { claude: p.methodes.claude, gemini: p.methodes.gemini, copilot: p.methodes.copilot || null };
    vue.titresMethodes = p.titresMethodes || {};
    vue.reponseOfficielle = p.reponse;
  }
  return h.json(vue, 200, cors);
}

// ----- Espace enseignant -----
async function adminExamen(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const liste = [];
  for (const cle of await h.toutesLesCles(env, "exam:")) {
    if (!CLE_EXAMEN.test(cle)) continue;
    const v = JSON.parse((await env.SUIVI.get(cle)) || "null");
    if (!v) continue;
    const prenom = await h.prenomDe(env, v.classe, v.code);
    liste.push({ cle, prenom, classe: v.classe, n: v.n, statut: v.statut,
      essais: v.essais.map(e => ({ essai: e.essai, jour: e.jour, debut: e.debut, fin: e.fin, verdict: e.verdict || null, auto: !!e.auto, reponse: e.reponse || "", raisonnement: e.raisonnement || "", retour: e.retour || null, valideParEnseignant: !!e.valideParEnseignant })) });
  }
  liste.sort((a, b) => String(a.prenom).localeCompare(String(b.prenom)) || b.n - a.n);
  return h.json({ ok: true, examen: liste }, 200, cors);
}

async function adminExamenRelancer(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_EXAMEN.test(c.cle)) return h.json({ erreur: "Copie invalide" }, 400, cors);
  const v = JSON.parse((await env.SUIVI.get(c.cle)) || "null");
  const faits = v ? v.essais.filter(x => x.fin) : [];
  const e = faits[faits.length - 1];
  if (!e) return h.json({ erreur: "Copie introuvable" }, 404, cors);
  const d = await donnees(env, v.classe, h);
  if (!d) return h.json({ erreur: "Examen indisponible" }, 503, cors);
  const relance = (e.relance || 0) + 1;
  const dep = await deposerCopie(env, h, { empreinte: c.cle.split(":")[1], code: v.code }, v, e, probleme(d, v.n), relance);
  if (!dep.ok) return h.json({ erreur: `Dépôt privé : ${dep.erreur || dep.statut}` }, 502, cors);
  e.retour = { statut: "en_cours", depuis: new Date().toISOString() };
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true }, 200, cors);
}

// L'enseignant valide une réponse juste écrite autrement (le dernier essai devient un Bravo).
async function adminExamenValider(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_EXAMEN.test(c.cle)) return h.json({ erreur: "Copie invalide" }, 400, cors);
  const v = JSON.parse((await env.SUIVI.get(c.cle)) || "null");
  const faits = v ? v.essais.filter(x => x.fin) : [];
  const e = faits[faits.length - 1];
  if (!e) return h.json({ erreur: "Copie introuvable" }, 404, cors);
  e.verdict = "bravo"; e.valideParEnseignant = true; v.statut = "bravo";
  const d = await donnees(env, v.classe, h);
  const eleve = { empreinte: c.cle.split(":")[1], code: v.code };
  if (d) {
    const p = probleme(d, v.n);
    const dep = await deposerCopie(env, h, eleve, v, e, p, (e.relance || 0) + 1);
    e.retour = dep.ok ? { statut: "en_cours", depuis: new Date().toISOString() } : { statut: "echec", erreur: dep.erreur || "" };
    try { await h.murAjouter(env, eleve.empreinte, v.classe, v.code, "mathsite", `examen-ffjm:${v.n}`, `a réussi « ${p.titre} » à l'examen FFJM`, "Examen FFJM · Préparations aux concours", false); } catch (err) { /* */ }
  }
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true }, 200, cors);
}

// Sujets et corrigés des deux classes (énoncé, réponse, réponses acceptées, corrigé, méthodes Claude / Gemini / Copilot),
// pour l'onglet « Examen FFJM : sujets et corrigés » de l'espace enseignant. Derrière le mot de passe enseignant :
// les réponses ne doivent jamais être servies sans lui (les pages de RoutineSite sont publiques).
async function adminExamenSujets(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const classes = {};
  for (const classe of CLASSES_EXAMEN) {
    const d = await donnees(env, classe, h);
    classes[classe] = d ? {
      regle: d.regle || "", fin: EXAMEN.fin[classe],
      problemes: d.problemes.map(p => ({
        n: p.n, titre: p.titre, pattern: p.pattern || "", question: p.question || "", enonce: p.enonce || "",
        reponse: p.reponse || "", attendu: p.attendu ?? null, formes: p.formes || [], reference: p.reference || "",
        methodes: p.methodes || {}, titresMethodes: p.titresMethodes || {}, ouverture: ouverture(p.n)
      })).sort((a, b) => a.n - b.n)
    } : null;
  }
  if (!Object.values(classes).some(Boolean)) return h.json({ erreur: "Sujets indisponibles (dépôt privé)" }, 503, cors);
  return h.json({ ok: true, debut: EXAMEN.debut, classes }, 200, cors);
}
