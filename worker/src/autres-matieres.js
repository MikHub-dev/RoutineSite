// Version : 1.0
// ---------- Préparations aux autres matières (MathSite > DM > Pratiquer > Préparations aux autres matières) ----------
// Quiz (Maths, SVT, Latin) : corrigés tout de suite dans la page ; le Worker enregistre la note pour l'élève et l'enseignant.
// Exercices rédigés : l'élève rend sa réponse ; le Worker la garde (KV) et la dépose UNE fois dans le dépôt PRIVÉ
// (AUDIO_REPO), fichier autres-matieres/reponses/<classe>/<CODE>/<matiere>/exercice-NN/<envoi>.json, ce qui lance la
// GitHub Action « Corriger les autres matières » : Claude note sur 20, liste les manquements et écrit
// autres-matieres/corrections/<même chemin>. Le Worker va chercher cette correction quand l'élève ou l'enseignant consulte.
//
// KV :  amq:<empreinte>:<matiere>:<quiz>:<envoi>      -> { code, classe, matiere, quiz, titre, justes, total, erreurs, date }
//       amx:<empreinte>:<matiere>:<exercice>:<envoi>  -> { code, classe, matiere, exercice, titre, envoi, essai, date, reponse,
//                                                          statut: en_cours|corrige|echec|echec_depot|non_configure, correction }
//       amquota:<empreinte>:<jour>                     -> nombre d'exercices rendus ce jour (protège le quota Claude)

export const AM = {
  matieres: ["maths", "svt", "latin"],
  maxQuiz: 12, maxExercice: 20, maxQuestions: 30,
  maxReponse: 6000, maxEnvoisJour: 30,
  attenteVerifMs: 15000, retardMs: 30 * 60 * 1000
};
const CLE_AMQ = /^amq:[0-9a-f]{64}:(maths|svt|latin):\d{1,2}:\d{10,14}$/;
const CLE_AMX = /^amx:[0-9a-f]{64}:(maths|svt|latin):\d{1,2}:\d{10,14}$/;
const VERDICTS = ["juste", "partiel", "faux", "vide"];

export async function routeAutresMatieres(chemin, env, request, c, cors, h) {
  const R = {
    "/am/quiz": amQuiz, "/am/envoyer": amEnvoyer, "/am/etat": amEtat,
    "/admin/am": adminAm, "/admin/am/modifier": adminAmModifier, "/admin/am/relancer": adminAmRelancer, "/admin/am/supprimer": adminAmSupprimer
  };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}

const entier = (x, min, max) => { const n = Number(x); return Number.isInteger(n) && n >= min && n <= max ? n : null; };
const note20 = (justes, total) => total > 0 ? Math.round(justes / total * 200) / 10 : null;
export const cheminAm = v => `autres-matieres/reponses/${v.classe}/${v.code}/${v.matiere}/exercice-${String(v.exercice).padStart(2, "0")}/${v.envoi}.json`;
export const cheminCorrectionAm = v => cheminAm(v).replace("autres-matieres/reponses/", "autres-matieres/corrections/");

// ----- Quiz : la page a déjà corrigé ; on garde la note -----
async function amQuiz(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  if (!AM.matieres.includes(c.matiere)) return h.json({ erreur: "Matière inconnue" }, 400, cors);
  const quiz = entier(c.quiz, 1, AM.maxQuiz);
  const total = entier(c.total, 1, AM.maxQuestions);
  if (!quiz || !total) return h.json({ erreur: "Quiz invalide" }, 400, cors);
  const justes = entier(c.justes, 0, total);
  if (justes === null) return h.json({ erreur: "Score invalide" }, 400, cors);
  if (typeof c.envoi !== "string" || !/^\d{10,14}$/.test(c.envoi)) return h.json({ erreur: "Envoi invalide" }, 400, cors);
  const erreurs = Array.isArray(c.erreurs) ? c.erreurs.map(x => entier(x, 1, total)).filter(x => x !== null).slice(0, total) : [];
  const cle = `amq:${eleve.empreinte}:${c.matiere}:${quiz}:${c.envoi}`;
  if (await env.SUIVI.get(cle)) return h.json({ ok: true, deja: true }, 200, cors);
  const v = { code: eleve.code, classe: c.classe, matiere: c.matiere, quiz, titre: h.texteBorne(c.titre, 120), justes, total,
    note: note20(justes, total), erreurs, date: new Date().toISOString() };
  await env.SUIVI.put(cle, JSON.stringify(v));
  try {
    if (justes === total && h.murAjouter) await h.murAjouter(env, eleve.empreinte, c.classe, eleve.code, "mathsite", `am:quiz:${c.matiere}:${quiz}`,
      `a fait un sans-faute au quiz ${NOMS[c.matiere]} ${quiz} : [[${justes}/${total}]]`, "Préparations aux autres matières", false);
  } catch (e) { /* le mur ne bloque jamais le suivi */ }
  return h.json({ ok: true, quiz: vueQuiz(v, cle) }, 200, cors);
}
const NOMS = { maths: "Maths", svt: "SVT", latin: "Latin" };
const vueQuiz = (v, cle) => ({ cle, matiere: v.matiere, quiz: v.quiz, titre: v.titre, justes: v.justes, total: v.total, note: v.note, erreurs: v.erreurs, date: v.date });

// ----- Exercices rédigés : corrigés par Claude -----
async function deposer(env, depot, v, h, relance = 0) {
  const chemin = cheminAm(v);
  const contenu = JSON.stringify({ classe: v.classe, code: v.code, prenom: await h.prenomDe(env, v.classe, v.code), matiere: v.matiere, exercice: v.exercice, titre: v.titre, envoi: v.envoi,
    essai: v.essai, date: v.date, relance, reponse: v.reponse }, null, 2);
  let sha;
  if (relance) {
    const r0 = await h.appelGitHub(env, "GET", `/repos/${depot}/contents/${chemin}${h.parametreBranche(env)}`);
    if (r0.ok) sha = (await r0.json().catch(() => ({}))).sha;
  }
  const r = await h.appelGitHub(env, "PUT", `/repos/${depot}/contents/${chemin}`, {
    message: `Autres matières : ${await h.nomAffiche(env, v.classe, v.code)} ${NOMS[v.matiere]} exercice ${v.exercice} (envoi ${v.envoi}${relance ? `, relance ${relance}` : ""})`,
    content: h.versBase64(contenu), ...(sha ? { sha } : {}), ...(env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {})
  });
  if (r.ok) return { ok: true, chemin };
  if (r.status === 422 && !relance) return { ok: true, chemin, dejaLa: true };
  return { ok: false, statut: r.status };
}

export function correctionAmValide(o, h) {
  if (!o || typeof o !== "object") return null;
  const questions = Array.isArray(o.questions) ? o.questions.slice(0, 30).map(q => ({
    question: h.texteBorne(String((q && q.question) ?? ""), 12),
    verdict: VERDICTS.includes(q && q.verdict) ? q.verdict : "faux",
    commentaire: h.texteBorne(q && q.commentaire, 400)
  })) : [];
  let note = Number(o.note);
  if (!Number.isFinite(note)) return null;
  note = Math.round(Math.min(20, Math.max(0, note)) * 2) / 2;
  const liste = x => Array.isArray(x) ? x.slice(0, 12).map(s => h.texteBorne(String(s || ""), 400)).filter(Boolean) : [];
  const texte = h.texteBorne(o.texte, 12000);
  if (!texte.trim()) return null;
  return { note, questions, pointsForts: liste(o.pointsForts), manquements: liste(o.manquements), texte,
    aVerifier: h.texteBorne(o.aVerifier, 1000), modele: h.texteBorne(o.modele, 60) };
}

async function recuperer(env, cle, v, h, force = false) {
  if (v.statut !== "en_cours") return v;
  const maintenant = Date.now();
  if (!force && v.verifieLe && maintenant - Date.parse(v.verifieLe) < AM.attenteVerifMs) return v;
  const depot = env.AUDIO_REPO || "";
  if (!env.GITHUB_TOKEN || !/^[\w.-]+\/[\w.-]+$/.test(depot)) return v;
  v.verifieLe = new Date(maintenant).toISOString();
  try {
    const r = await h.appelGitHub(env, "GET", `/repos/${depot}/contents/${cheminCorrectionAm(v)}${h.parametreBranche(env)}`);
    if (r.ok) {
      const d = JSON.parse(h.depuisBase64((await r.json()).content || ""));
      if ((Number(d.relance) || 0) >= (v.relance || 0)) {
        if (d.statut === "echec") { v.statut = "echec"; v.erreur = h.texteBorne(d.erreur, 300); }
        else {
          const c = correctionAmValide(d.correction, h);
          if (c) {
            v.statut = "corrige"; v.correctionAuto = c; v.corrigeLe = d.date || new Date().toISOString();
            v.correction = { note: c.note, pointsForts: c.pointsForts, manquements: c.manquements, texte: c.texte, questions: c.questions };
            try {
              if (c.note >= 16 && h.murAjouter) await h.murAjouter(env, (await h.identifier(env, v.classe, v.code) || {}).empreinte, v.classe, v.code, "mathsite",
                `am:exo:${v.matiere}:${v.exercice}`, `a eu [[${String(c.note).replace(".", ",")}/20]] à l'exercice ${NOMS[v.matiere]} ${v.exercice}`, "Préparations aux autres matières", c.note >= 19);
            } catch (e) { /* le mur ne bloque jamais le suivi */ }
          } else { v.statut = "echec"; v.erreur = "Correction illisible"; }
        }
      }
    }
  } catch (e) { /* on réessaiera à la prochaine consultation */ }
  await env.SUIVI.put(cle, JSON.stringify(v));
  return v;
}

function vueExercice(v, cle) {
  const enRetard = v.statut === "en_cours" && Date.now() - Date.parse(v.attenteDepuis || v.date) > AM.retardMs;
  return { cle, matiere: v.matiere, exercice: v.exercice, titre: v.titre, envoi: v.envoi, essai: v.essai, date: v.date, reponse: v.reponse,
    statut: enRetard ? "en_retard" : v.statut, correction: v.statut === "corrige" ? v.correction : null, valide: !!v.valideLe };
}

async function amEnvoyer(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  if (!AM.matieres.includes(c.matiere)) return h.json({ erreur: "Matière inconnue" }, 400, cors);
  const exercice = entier(c.exercice, 1, AM.maxExercice);
  if (!exercice) return h.json({ erreur: "Exercice invalide" }, 400, cors);
  if (typeof c.envoi !== "string" || !/^\d{10,14}$/.test(c.envoi)) return h.json({ erreur: "Envoi invalide" }, 400, cors);
  const reponse = h.texteBorne(typeof c.reponse === "string" ? c.reponse : "", AM.maxReponse).trim();
  if (reponse.length < 3) return h.json({ erreur: "Écris ta réponse avant de la rendre" }, 400, cors);

  const cle = `amx:${eleve.empreinte}:${c.matiere}:${exercice}:${c.envoi}`;
  const existant = JSON.parse((await env.SUIVI.get(cle)) || "null");
  if (existant) return h.json({ ok: true, deja: true, envoi: vueExercice(existant, cle) }, 200, cors);

  const aujourdhui = new Date().toISOString().slice(0, 10);
  const cleQuota = `amquota:${eleve.empreinte}:${aujourdhui}`;
  const nb = Number(await env.SUIVI.get(cleQuota)) || 0;
  if (nb >= AM.maxEnvoisJour) return h.json({ erreur: "Tu as rendu beaucoup d'exercices aujourd'hui : réessaie demain" }, 429, cors);
  await env.SUIVI.put(cleQuota, String(nb + 1), { expirationTtl: 172800 });

  const essai = (await h.toutesLesCles(env, `amx:${eleve.empreinte}:${c.matiere}:${exercice}:`)).length + 1;
  const v = { code: eleve.code, classe: c.classe, matiere: c.matiere, exercice, titre: h.texteBorne(c.titre, 160), envoi: c.envoi, essai,
    date: new Date().toISOString(), reponse, statut: "en_cours", relance: 0 };
  const a = await h.archiveUtilisable(env, cors);
  if (a.refus) v.statut = "non_configure";
  else {
    const d = await deposer(env, a.depot, v, h);
    if (d.ok) v.chemin = d.chemin;
    else { v.statut = "echec_depot"; v.erreur = `GitHub ${d.statut}`; }
  }
  await env.SUIVI.put(cle, JSON.stringify(v));
  return h.json({ ok: true, envoi: vueExercice(v, cle) }, 200, cors);
}

async function amEtat(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const quiz = [];
  for (const cle of await h.toutesLesCles(env, `amq:${eleve.empreinte}:`)) {
    const v = JSON.parse((await env.SUIVI.get(cle)) || "null");
    if (v) quiz.push(vueQuiz(v, cle));
  }
  const exercices = [];
  for (const cle of await h.toutesLesCles(env, `amx:${eleve.empreinte}:`)) {
    let v = JSON.parse((await env.SUIVI.get(cle)) || "null");
    if (!v) continue;
    v = await recuperer(env, cle, v, h);
    exercices.push(vueExercice(v, cle));
  }
  const parDate = (x, y) => String(x.date).localeCompare(String(y.date));
  quiz.sort(parDate); exercices.sort(parDate);
  return h.json({ ok: true, prenom: await h.prenomDe(env, c.classe, eleve.code), quiz, exercices }, 200, cors);
}

// ----- Espace enseignant -----
async function adminAm(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const quiz = [], exercices = [];
  for (const cle of await h.toutesLesCles(env, "amq:")) {
    const v = JSON.parse((await env.SUIVI.get(cle)) || "null");
    if (v) quiz.push({ cle, ...v, prenom: await h.prenomDe(env, v.classe, v.code) });
  }
  for (const cle of await h.toutesLesCles(env, "amx:")) {
    let v = JSON.parse((await env.SUIVI.get(cle)) || "null");
    if (!v) continue;
    v = await recuperer(env, cle, v, h);
    exercices.push({ cle, ...v, prenom: await h.prenomDe(env, v.classe, v.code) });
  }
  // Le code ZF ne sort jamais : l'enseignant voit le prénom.
  quiz.forEach(x => { delete x.code; }); exercices.forEach(x => { delete x.code; delete x.chemin; });
  const parDate = (x, y) => String(x.date).localeCompare(String(y.date));
  quiz.sort(parDate); exercices.sort(parDate);
  return h.json({ ok: true, quiz, exercices }, 200, cors);
}

async function lireExercice(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return { refus };
  if (typeof c.cle !== "string" || !CLE_AMX.test(c.cle)) return { refus: h.json({ erreur: "Envoi invalide" }, 400, cors) };
  const v = JSON.parse((await env.SUIVI.get(c.cle)) || "null");
  if (!v) return { refus: h.json({ erreur: "Envoi introuvable" }, 404, cors) };
  return { v };
}

async function adminAmModifier(env, c, cors, h, request) {
  const { refus, v } = await lireExercice(env, c, cors, h, request);
  if (refus) return refus;
  const texte = h.texteBorne(c.texte, 12000).trim();
  if (!texte) return h.json({ erreur: "Le texte de correction est vide" }, 400, cors);
  let note = c.note === "" || c.note === null || c.note === undefined ? NaN : Number(c.note);
  if (!Number.isFinite(note) || note < 0 || note > 20) return h.json({ erreur: "La note doit être entre 0 et 20" }, 400, cors);
  note = Math.round(note * 2) / 2;
  v.correction = { ...(v.correction || {}), texte, note };
  v.statut = "corrige";
  v.valideLe = new Date().toISOString();
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true, correction: v.correction }, 200, cors);
}

async function adminAmRelancer(env, c, cors, h, request) {
  const { refus, v } = await lireExercice(env, c, cors, h, request);
  if (refus) return refus;
  const a = await h.archiveUtilisable(env, cors);
  if (a.refus) return a.refus;
  const relance = (v.relance || 0) + 1;
  const d = await deposer(env, a.depot, v, h, relance);
  if (!d.ok) return h.json({ erreur: `Dépôt privé : refus de GitHub (${d.statut})` }, 502, cors);
  Object.assign(v, { relance, statut: "en_cours", chemin: d.chemin, attenteDepuis: new Date().toISOString() });
  delete v.erreur; delete v.verifieLe;
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true, statut: v.statut }, 200, cors);
}

async function adminAmSupprimer(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !(CLE_AMX.test(c.cle) || CLE_AMQ.test(c.cle))) return h.json({ erreur: "Envoi invalide" }, 400, cors);
  const existe = !!(await env.SUIVI.get(c.cle));
  if (existe) await env.SUIVI.delete(c.cle);
  return h.json({ ok: true, supprimes: existe ? 1 : 0 }, 200, cors);
}
