// Version : 1.0
// ---------- Quiz des patterns FFJM (MathSite concours/ffjm-AAAA-quiz.html) ----------
// L'élève choisit un pattern (1 à 26) pour chaque problème d'une année, puis « Terminé ». Plus d'e-mail :
// la page envoie ses choix ici, le Worker corrige avec la table PAT_CLES (patterns-cles.js, jamais envoyée
// à l'élève), garde l'essai sous le code ZF et renvoie le score et le détail juste / faux.
// Mur des réussites : à partir de 75 % de bons patterns, une seule fois par élève et par année de quiz.
//
// KV :  pat:<empreinte>:<annee>:<envoi>  -> { code, classe, annee, rep: {num: pattern}, justes, total, faux: [num], date }

import { PAT_CLES } from "./patterns-cles.js";
import { PAT_TITRES } from "./patterns-titres.js";

export const PAT = { seuilMur: 0.75, nbPatterns: 26, maxEssaisJour: 60 };
const CLE_PAT = /^pat:[0-9a-f]{64}:\d{4}:\d{10,14}$/;

export async function routePatterns(chemin, env, request, c, cors, h) {
  const R = { "/pat/envoyer": patEnvoyer, "/pat/etat": patEtat, "/admin/pat": adminPat, "/admin/pat/supprimer": adminPatSupprimer };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}

const pourcent = (justes, total) => total > 0 ? Math.round(justes / total * 100) : 0;

// Corrige les choix d'une année. Un problème sans réponse compte faux.
export function corrigerPatterns(annee, rep) {
  const cles = PAT_CLES[String(annee)];
  if (!cles) return null;
  const propre = {}, faux = [];
  let justes = 0;
  for (const [num, acceptes] of Object.entries(cles)) {
    const n = Number(rep && rep[num]);
    const choisi = Number.isInteger(n) && n >= 1 && n <= PAT.nbPatterns ? n : null;
    if (choisi) propre[num] = choisi;
    if (choisi && acceptes.includes(choisi)) justes++;
    else faux.push(num);
  }
  return { rep: propre, justes, total: Object.keys(cles).length, faux };
}

// Ce que voit l'élève : score, problèmes à revoir. Jamais les patterns attendus.
const vueEleve = (v, cle) => ({ cle, annee: v.annee, justes: v.justes, total: v.total, pourcent: pourcent(v.justes, v.total),
  faux: v.faux, rep: v.rep, date: v.date, mur: !!v.mur });

async function patEnvoyer(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const annee = String(c.annee || "");
  if (!/^\d{4}$/.test(annee) || !PAT_CLES[annee]) return h.json({ erreur: "Quiz inconnu" }, 400, cors);
  if (typeof c.envoi !== "string" || !/^\d{10,14}$/.test(c.envoi)) return h.json({ erreur: "Envoi invalide" }, 400, cors);
  if (!c.rep || typeof c.rep !== "object") return h.json({ erreur: "Réponses invalides" }, 400, cors);

  const cle = `pat:${eleve.empreinte}:${annee}:${c.envoi}`;
  const existant = JSON.parse((await env.SUIVI.get(cle)) || "null");
  if (existant) return h.json({ ok: true, deja: true, essai: vueEleve(existant, cle) }, 200, cors);

  const jour = new Date().toISOString().slice(0, 10);
  const cleQuota = `patquota:${eleve.empreinte}:${jour}`;
  const nb = Number(await env.SUIVI.get(cleQuota)) || 0;
  if (nb >= PAT.maxEssaisJour) return h.json({ erreur: "Beaucoup d'essais aujourd'hui : réessaie demain" }, 429, cors);
  await env.SUIVI.put(cleQuota, String(nb + 1), { expirationTtl: 172800 });

  const r = corrigerPatterns(annee, c.rep);
  const v = { code: eleve.code, classe: c.classe, annee: Number(annee), ...r, date: new Date().toISOString() };
  try {
    if (r.total && r.justes / r.total >= PAT.seuilMur && h.murAjouter) {
      const id = await h.murAjouter(env, eleve.empreinte, c.classe, eleve.code, "mathsite", `pat:${annee}`,
        `a reconnu [[${r.justes}/${r.total}]] patterns au quiz FFJM ${annee}`, "Quiz des patterns", r.justes === r.total);
      if (id) v.mur = true;
    }
  } catch (e) { /* le mur ne bloque jamais le suivi */ }
  await env.SUIVI.put(cle, JSON.stringify(v));
  return h.json({ ok: true, essai: vueEleve(v, cle), prenom: await h.prenomDe(env, c.classe, eleve.code) }, 200, cors);
}

async function patEtat(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const essais = [];
  for (const cle of await h.toutesLesCles(env, `pat:${eleve.empreinte}:`)) {
    const v = JSON.parse((await env.SUIVI.get(cle)) || "null");
    if (v) essais.push(vueEleve(v, cle));
  }
  essais.sort((x, y) => String(x.date).localeCompare(String(y.date)));
  return h.json({ ok: true, prenom: await h.prenomDe(env, c.classe, eleve.code), seuil: PAT.seuilMur, essais }, 200, cors);
}

// ----- Espace enseignant : tous les essais, avec les patterns attendus -----
async function adminPat(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const essais = [];
  for (const cle of await h.toutesLesCles(env, "pat:")) {
    const v = JSON.parse((await env.SUIVI.get(cle)) || "null");
    if (!v) continue;
    const attendus = PAT_CLES[String(v.annee)] || {};
    const prenom = await h.prenomDe(env, v.classe, v.code);
    // Le code ZF ne sort jamais : l'enseignant voit le prénom.
    essais.push({ cle, prenom, classe: v.classe, annee: v.annee, justes: v.justes, total: v.total, pourcent: pourcent(v.justes, v.total),
      faux: v.faux, rep: v.rep, attendus, titres: PAT_TITRES[String(v.annee)] || {}, date: v.date, mur: !!v.mur });
  }
  essais.sort((x, y) => String(x.date).localeCompare(String(y.date)));
  return h.json({ ok: true, seuil: PAT.seuilMur, essais }, 200, cors);
}

async function adminPatSupprimer(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_PAT.test(c.cle)) return h.json({ erreur: "Essai invalide" }, 400, cors);
  const existe = !!(await env.SUIVI.get(c.cle));
  if (existe) await env.SUIVI.delete(c.cle);
  return h.json({ ok: true, supprimes: existe ? 1 : 0 }, 200, cors);
}
