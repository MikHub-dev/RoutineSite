// Version : 1.0
// ---------- Défis de MorphoSite (un « projet personnel » par chapitre du livre « Les Mathématiques des Transformations ») ----------
// L'élève rend un texte et jusqu'à 5 liens (tableur, captures, dessins…) ; le Worker les garde (KV) et les dépose UNE fois dans le
// dépôt PRIVÉ (AUDIO_REPO), fichier defis-morphosite/reponses/<classe>/<CODE>/defi-NN/<envoi>.json, ce qui lance la GitHub Action
// « Corriger les défis MorphoSite » : Claude lit le texte et les liens, commente, propose des pistes et note sur 20, et écrit
// defis-morphosite/corrections/<même chemin>. Le Worker va chercher cette correction quand l'élève ou l'enseignant consulte.
// Même fonctionnement que autres-matieres.js (exercices rédigés), sans les quiz.
//
// KV :  dfx:<empreinte>:<defi>:<envoi>  -> { code, classe, defi, titre, envoi, essai, date, reponse, liens, statut, correction }
//       dfquota:<empreinte>:<jour>      -> nombre de défis rendus ce jour (protège le quota Claude)

export const DF = { nbDefis: 32, maxReponse: 8000, maxLiens: 5, maxLien: 500, maxEnvoisJour: 10, attenteVerifMs: 15000, retardMs: 30 * 60 * 1000 };
const CLE_DFX = /^dfx:[0-9a-f]{64}:\d{1,2}:\d{10,14}$/;
const VERDICTS = ["juste", "partiel", "faux", "vide"];

export async function routeDefis(chemin, env, request, c, cors, h) {
  const R = { "/defi/envoyer": dfEnvoyer, "/defi/etat": dfEtat, "/admin/defi": adminDf, "/admin/defi/modifier": adminDfModifier,
    "/admin/defi/relancer": adminDfRelancer, "/admin/defi/supprimer": adminDfSupprimer };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}

const entier = (x, min, max) => { const n = Number(x); return Number.isInteger(n) && n >= min && n <= max ? n : null; };
export const cheminDf = v => `defis-morphosite/reponses/${v.classe}/${v.code}/defi-${String(v.defi).padStart(2, "0")}/${v.envoi}.json`;
export const cheminCorrectionDf = v => cheminDf(v).replace("defis-morphosite/reponses/", "defis-morphosite/corrections/");

// Liens http(s) seulement, sans identifiants dans l'adresse, 5 au plus.
function liensValides(x) {
  if (!Array.isArray(x)) return [];
  const sortie = [];
  for (const brut of x) {
    try {
      const u = new URL(String(brut || "").trim().slice(0, DF.maxLien));
      if ((u.protocol === "https:" || u.protocol === "http:") && !u.username && !u.password && u.hostname.includes(".") && !sortie.includes(u.href)) sortie.push(u.href);
    } catch (e) { /* lien ignoré */ }
    if (sortie.length >= DF.maxLiens) break;
  }
  return sortie;
}

async function deposer(env, depot, v, h, relance = 0) {
  const chemin = cheminDf(v);
  const contenu = JSON.stringify({ classe: v.classe, code: v.code, prenom: await h.prenomDe(env, v.classe, v.code), defi: v.defi, titre: v.titre, envoi: v.envoi,
    essai: v.essai, date: v.date, relance, reponse: v.reponse, liens: v.liens || [] }, null, 2);
  let sha;
  if (relance) {
    const r0 = await h.appelGitHub(env, "GET", `/repos/${depot}/contents/${chemin}${h.parametreBranche(env)}`);
    if (r0.ok) sha = (await r0.json().catch(() => ({}))).sha;
  }
  const r = await h.appelGitHub(env, "PUT", `/repos/${depot}/contents/${chemin}`, {
    message: `Défi MorphoSite : ${await h.nomAffiche(env, v.classe, v.code)} défi ${v.defi} (envoi ${v.envoi}${relance ? `, relance ${relance}` : ""})`,
    content: h.versBase64(contenu), ...(sha ? { sha } : {}), ...(env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {})
  });
  if (r.ok) return { ok: true, chemin };
  if (r.status === 422 && !relance) return { ok: true, chemin, dejaLa: true };
  return { ok: false, statut: r.status };
}

export function correctionDfValide(o, h) {
  if (!o || typeof o !== "object") return null;
  const criteres = Array.isArray(o.criteres) ? o.criteres.slice(0, 8).map(q => ({
    critere: h.texteBorne(String((q && q.critere) ?? ""), 80),
    points: Math.max(0, Math.min(20, Number(q && q.points) || 0)),
    sur: Math.max(1, Math.min(20, Number(q && q.sur) || 1)),
    verdict: VERDICTS.includes(q && q.verdict) ? q.verdict : "partiel",
    commentaire: h.texteBorne(q && q.commentaire, 500)
  })) : [];
  let note = Number(o.note);
  if (!Number.isFinite(note)) return null;
  note = Math.round(Math.min(20, Math.max(0, note)) * 2) / 2;
  const liste = x => Array.isArray(x) ? x.slice(0, 12).map(s => h.texteBorne(String(s || ""), 500)).filter(Boolean) : [];
  const texte = h.texteBorne(o.texte, 12000);
  if (!texte.trim()) return null;
  return { note, criteres, pointsForts: liste(o.pointsForts), pistes: liste(o.pistes), liensLus: liste(o.liensLus), texte,
    aVerifier: h.texteBorne(o.aVerifier, 1000), modele: h.texteBorne(o.modele, 60) };
}

async function recuperer(env, cle, v, h, force = false) {
  if (v.statut !== "en_cours") return v;
  const maintenant = Date.now();
  if (!force && v.verifieLe && maintenant - Date.parse(v.verifieLe) < DF.attenteVerifMs) return v;
  const depot = env.AUDIO_REPO || "";
  if (!env.GITHUB_TOKEN || !/^[\w.-]+\/[\w.-]+$/.test(depot)) return v;
  v.verifieLe = new Date(maintenant).toISOString();
  try {
    const r = await h.appelGitHub(env, "GET", `/repos/${depot}/contents/${cheminCorrectionDf(v)}${h.parametreBranche(env)}`);
    if (r.ok) {
      const d = JSON.parse(h.depuisBase64((await r.json()).content || ""));
      if ((Number(d.relance) || 0) >= (v.relance || 0)) {
        if (d.statut === "echec") { v.statut = "echec"; v.erreur = h.texteBorne(d.erreur, 300); }
        else {
          const c = correctionDfValide(d.correction, h);
          if (c) {
            v.statut = "corrige"; v.correctionAuto = c; v.corrigeLe = d.date || new Date().toISOString();
            v.correction = { note: c.note, criteres: c.criteres, pointsForts: c.pointsForts, pistes: c.pistes, liensLus: c.liensLus, texte: c.texte };
            try {
              if (c.note >= 16 && h.murAjouter) await h.murAjouter(env, (await h.identifier(env, v.classe, v.code) || {}).empreinte, v.classe, v.code, "morphosite",
                `defi:${v.defi}`, `a eu [[${String(c.note).replace(".", ",")}/20]] au défi ${v.defi} de MorphoSite`, "Défis MorphoSite", c.note >= 19);
            } catch (e) { /* le mur ne bloque jamais le suivi */ }
          } else { v.statut = "echec"; v.erreur = "Correction illisible"; }
        }
      }
    }
  } catch (e) { /* on réessaiera à la prochaine consultation */ }
  await env.SUIVI.put(cle, JSON.stringify(v));
  return v;
}

function vueDefi(v, cle) {
  const enRetard = v.statut === "en_cours" && Date.now() - Date.parse(v.attenteDepuis || v.date) > DF.retardMs;
  return { cle, defi: v.defi, titre: v.titre, envoi: v.envoi, essai: v.essai, date: v.date, reponse: v.reponse, liens: v.liens || [],
    statut: enRetard ? "en_retard" : v.statut, correction: v.statut === "corrige" ? v.correction : null, valide: !!v.valideLe };
}

async function dfEnvoyer(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const defi = entier(c.defi, 1, DF.nbDefis);
  if (!defi) return h.json({ erreur: "Défi invalide" }, 400, cors);
  if (typeof c.envoi !== "string" || !/^\d{10,14}$/.test(c.envoi)) return h.json({ erreur: "Envoi invalide" }, 400, cors);
  const reponse = h.texteBorne(typeof c.reponse === "string" ? c.reponse : "", DF.maxReponse).trim();
  if (reponse.length < 20) return h.json({ erreur: "Décris ton travail avant de le rendre (quelques phrases)" }, 400, cors);
  const liens = liensValides(c.liens);

  const cle = `dfx:${eleve.empreinte}:${defi}:${c.envoi}`;
  const existant = JSON.parse((await env.SUIVI.get(cle)) || "null");
  if (existant) return h.json({ ok: true, deja: true, envoi: vueDefi(existant, cle) }, 200, cors);

  const aujourdhui = new Date().toISOString().slice(0, 10);
  const cleQuota = `dfquota:${eleve.empreinte}:${aujourdhui}`;
  const nb = Number(await env.SUIVI.get(cleQuota)) || 0;
  if (nb >= DF.maxEnvoisJour) return h.json({ erreur: "Tu as rendu beaucoup de défis aujourd'hui : réessaie demain" }, 429, cors);
  await env.SUIVI.put(cleQuota, String(nb + 1), { expirationTtl: 172800 });

  const essai = (await h.toutesLesCles(env, `dfx:${eleve.empreinte}:${defi}:`)).length + 1;
  const v = { code: eleve.code, classe: c.classe, defi, titre: h.texteBorne(c.titre, 160), envoi: c.envoi, essai,
    date: new Date().toISOString(), reponse, liens, statut: "en_cours", relance: 0 };
  const a = await h.archiveUtilisable(env, cors);
  if (a.refus) v.statut = "non_configure";
  else {
    const d = await deposer(env, a.depot, v, h);
    if (d.ok) v.chemin = d.chemin;
    else { v.statut = "echec_depot"; v.erreur = `GitHub ${d.statut}`; }
  }
  await env.SUIVI.put(cle, JSON.stringify(v));
  return h.json({ ok: true, envoi: vueDefi(v, cle) }, 200, cors);
}

async function dfEtat(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const defis = [];
  for (const cle of await h.toutesLesCles(env, `dfx:${eleve.empreinte}:`)) {
    let v = JSON.parse((await env.SUIVI.get(cle)) || "null");
    if (!v) continue;
    v = await recuperer(env, cle, v, h);
    defis.push(vueDefi(v, cle));
  }
  defis.sort((x, y) => String(x.date).localeCompare(String(y.date)));
  return h.json({ ok: true, prenom: await h.prenomDe(env, c.classe, eleve.code), defis }, 200, cors);
}

// ----- Espace enseignant -----
async function adminDf(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const defis = [];
  for (const cle of await h.toutesLesCles(env, "dfx:")) {
    let v = JSON.parse((await env.SUIVI.get(cle)) || "null");
    if (!v) continue;
    v = await recuperer(env, cle, v, h);
    defis.push({ cle, ...v, prenom: await h.prenomDe(env, v.classe, v.code) });
  }
  // Le code ZF ne sort jamais : l'enseignant voit le prénom.
  defis.forEach(x => { delete x.code; delete x.chemin; });
  defis.sort((x, y) => String(x.date).localeCompare(String(y.date)));
  return h.json({ ok: true, defis }, 200, cors);
}

async function lireDefi(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return { refus };
  if (typeof c.cle !== "string" || !CLE_DFX.test(c.cle)) return { refus: h.json({ erreur: "Envoi invalide" }, 400, cors) };
  const v = JSON.parse((await env.SUIVI.get(c.cle)) || "null");
  if (!v) return { refus: h.json({ erreur: "Envoi introuvable" }, 404, cors) };
  return { v };
}

async function adminDfModifier(env, c, cors, h, request) {
  const { refus, v } = await lireDefi(env, c, cors, h, request);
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

async function adminDfRelancer(env, c, cors, h, request) {
  const { refus, v } = await lireDefi(env, c, cors, h, request);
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

async function adminDfSupprimer(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_DFX.test(c.cle)) return h.json({ erreur: "Envoi invalide" }, 400, cors);
  const existe = !!(await env.SUIVI.get(c.cle));
  if (existe) await env.SUIVI.delete(c.cle);
  return h.json({ ok: true, supprimes: existe ? 1 : 0 }, 200, cors);
}
