// Version : 1.0
// ---------- Routine « Virelangues et articulation en 25 jours » (articulation.html) ----------
// Chaque jour : 4 phrases (v1, v2, a1, a2) dites 3 fois (1 très lentement, 2 moyennement lentement, 3 normalement), soit 12 répétitions.
// La page mesure et note chaque répétition sur 50 (grille : articulation-mesures.js) ; le Worker garde la séance, archive les
// enregistrements dans le dépôt PRIVÉ (AUDIO_REPO), marque le jour « fait » quand les 12 répétitions y sont, et laisse
// l'enseignant corriger les notes. Aucun modèle de langage n'est appelé.
//
// KV :  articulation:<empreinte>:<jour>:<séance>  ->  { code, classe, jour, seance, date, maj, reps: { "v1-1": {…} }, notes: { "v1-1": {…} }, retour, notesLe }
// Archive : articulation/<classe>/<CODE>/jour-NNN/<séance>-<répétition>-<horodatage>.<ext>

export const ART = { jours: 25, maxSeances: 150, maxAudio: 4500000, criteres: { rythme: 15, continuite: 15, exactitude: 10, articulation: 10 } };
const REP = /^(v1|v2|a1|a2)-[123]$/, NB_REPS = 12;
const CLE = /^articulation:[0-9a-f]{64}:\d{1,2}:\d{10,14}$/, SEANCE = /^\d{10,14}$/;
const FICHIER = /^\d{10,14}-(v1|v2|a1|a2)-[123]-\d{8}T\d{6}\.(webm|ogg|m4a|mp3)$/;
const TYPES = { "audio/webm": "webm", "audio/ogg": "ogg", "audio/mp4": "m4a", "audio/mpeg": "mp3" };

export async function routeArticulation(chemin, env, request, c, cors, h) {
  const R = { "/articulation/enregistrer": enregistrer, "/articulation/etat": etat, "/articulation/audio": audio, "/admin/articulation": admin,
    "/admin/articulation/noter": adminNoter, "/admin/articulation/supprimer": adminSupprimer, "/admin/articulation/reinitialiser": adminReinitialiser };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}

const jourDe = x => { const n = Number(x); return Number.isInteger(n) && n >= 1 && n <= ART.jours ? n : null; };
const nombre = x => (x === null || x === undefined || x === "" || !Number.isFinite(Number(x))) ? null : Math.round(Number(x) * 1000) / 1000;
const notesValides = n => Object.fromEntries(Object.entries(ART.criteres).map(([k, max]) => { const v = nombre(n && n[k]); return [k, v === null ? null : Math.min(max, Math.max(0, v))]; }));
const lire = async (env, cle) => JSON.parse((await env.SUIVI.get(cle)) || "null");

function repValide(r, id, seance, h) {
  if (!r || typeof r !== "object" || r.aParle !== true) return null;        // une répétition sans voix n'est jamais gardée
  const s = { aParle: true, texte: h.texteBorne(r.texte, 3000), le: Number(r.le) > 0 ? Math.floor(Number(r.le)) : 0, essais: Math.min(99, Math.max(1, Math.floor(Number(r.essais) || 1))) };
  for (const k of ["delai", "parle", "pauses", "blancs", "plusLongue", "debit", "part", "partSons"]) s[k] = nombre(r[k]);
  s.manquants = (Array.isArray(r.manquants) ? r.manquants : []).slice(0, 60).map(m => h.texteBorne(String(m), 40));
  s.confus = r.confus && typeof r.confus === "object" ? Object.fromEntries(Object.entries(r.confus).slice(0, 20).map(([k, v]) => [k.slice(0, 2), nombre(v)])) : {};
  s.auto = notesValides(r.auto);
  if (typeof r.audio === "string" && FICHIER.test(r.audio) && r.audio.startsWith(`${seance}-${id}-`)) s.audio = r.audio;
  return s;
}
const nbReps = v => Object.keys(v.reps || {}).length;

async function enregistrer(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const jour = jourDe(c.jour);
  if (!jour) return h.json({ erreur: "Jour invalide" }, 400, cors);
  if (typeof c.seance !== "string" || !SEANCE.test(c.seance)) return h.json({ erreur: "Séance invalide" }, 400, cors);
  const recues = Object.entries(c.reps && typeof c.reps === "object" ? c.reps : {}).filter(([id]) => REP.test(id)).map(([id, r]) => [id, repValide(r, id, c.seance, h)]).filter(([, r]) => r);
  if (!recues.length) return h.json({ erreur: "Aucune répétition" }, 400, cors);
  const cle = `articulation:${eleve.empreinte}:${jour}:${c.seance}`, ancien = await lire(env, cle);
  if (!ancien && (await h.toutesLesCles(env, `articulation:${eleve.empreinte}:`)).length >= ART.maxSeances) return h.json({ erreur: "Trop de séances enregistrées" }, 429, cors);
  const maintenant = new Date().toISOString();
  const v = ancien || { code: eleve.code, classe: c.classe, jour, seance: c.seance, date: maintenant, reps: {}, notes: {}, retour: "" };
  for (const [id, r] of recues) {
    const avant = v.reps[id];
    if (avant && avant.le > r.le) continue;                       // la page envoie toute la séance : la version la plus récente gagne
    if (avant && avant.le === r.le) { if (!r.audio && avant.audio) r.audio = avant.audio; }
    else if (v.notes) delete v.notes[id];                         // répétition refaite : l'ancienne correction de l'enseignant ne vaut plus
    v.reps[id] = r;
  }
  v.maj = maintenant;
  await env.SUIVI.put(cle, JSON.stringify(v));
  const complet = nbReps(v) === NB_REPS;
  if (complet) await h.marquerFait(env, eleve, c.classe, "articulation", jour);
  return h.json({ ok: true, complet }, 200, cors);
}

async function seancesDe(env, prefixe, h) {
  const noms = await h.toutesLesCles(env, prefixe), valeurs = await Promise.all(noms.map(n => env.SUIVI.get(n)));
  return noms.map((n, i) => { const v = JSON.parse(valeurs[i] || "null"); return v ? { cle: n, ...v } : null; }).filter(Boolean).sort((a, b) => String(a.date).localeCompare(String(b.date)));
}
async function etat(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const seances = (await seancesDe(env, `articulation:${eleve.empreinte}:`, h)).map(({ cle, code, ...reste }) => reste);
  return h.json({ ok: true, seances }, 200, cors);
}

async function audio(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const jour = jourDe(c.jour);
  if (!jour) return h.json({ erreur: "Jour invalide" }, 400, cors);
  if (typeof c.seance !== "string" || !SEANCE.test(c.seance)) return h.json({ erreur: "Séance invalide" }, 400, cors);
  if (typeof c.rep !== "string" || !REP.test(c.rep)) return h.json({ erreur: "Répétition invalide" }, 400, cors);
  const ext = TYPES[String(c.mime || "").split(";")[0].trim().toLowerCase()];
  if (!ext) return h.json({ erreur: "Format audio non accepté" }, 400, cors);
  if (typeof c.audio !== "string" || c.audio.length < 100 || !/^[A-Za-z0-9+/]+={0,2}$/.test(c.audio)) return h.json({ erreur: "Audio invalide" }, 400, cors);
  if (c.audio.length > ART.maxAudio) return h.json({ erreur: "Enregistrement trop volumineux" }, 413, cors);
  const a = await h.archiveUtilisable(env, cors);
  if (a.refus) return a.refus;
  const fichier = `${c.seance}-${c.rep}-${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}.${ext}`;
  const r = await h.appelGitHub(env, "PUT", `/repos/${a.depot}/contents/articulation/${c.classe}/${eleve.code}/jour-${String(jour).padStart(3, "0")}/${fichier}`, {
    message: `Articulation ${await h.nomAffiche(env, c.classe, eleve.code)} jour ${jour} ${c.rep}`, content: c.audio, ...(env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {})
  });
  if (!r.ok) return h.json({ erreur: `Dépôt d'archive : refus de GitHub (${r.status})` }, 502, cors);
  return h.json({ ok: true, fichier }, 200, cors);                  // la page le joint à la répétition et réenregistre la séance
}

// ---------- Enseignant ----------
async function admin(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors); if (refus) return refus;
  return h.json({ ok: true, seances: await h.avecPrenoms(env, await seancesDe(env, "articulation:", h)) }, 200, cors);
}
// notes : seulement les répétitions que l'enseignant a changées ; les autres gardent leur note automatique.
async function adminNoter(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors); if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE.test(c.cle)) return h.json({ erreur: "Séance invalide" }, 400, cors);
  const v = await lire(env, c.cle);
  if (!v) return h.json({ erreur: "Séance introuvable" }, 404, cors);
  v.notes = {};
  for (const [id, n] of Object.entries(c.notes && typeof c.notes === "object" ? c.notes : {})) if (REP.test(id) && v.reps[id]) v.notes[id] = notesValides(n);
  v.retour = h.texteBorne(c.retour, 4000);
  v.notesLe = new Date().toISOString();
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true, notes: v.notes }, 200, cors);
}
async function adminSupprimer(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors); if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE.test(c.cle)) return h.json({ erreur: "Séance invalide" }, 400, cors);
  await env.SUIVI.delete(c.cle);
  return h.json({ ok: true }, 200, cors);
}
// Remet un jour (ou tous) à « non fait » : séances et notes effacées du suivi, enregistrements gardés dans l'archive privée.
async function adminReinitialiser(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors); if (refus) return refus;
  if (typeof c.empreinte !== "string" || !/^[0-9a-f]{64}$/.test(c.empreinte)) return h.json({ erreur: "Élève invalide" }, 400, cors);
  const tous = c.jour === "tous", n = jourDe(c.jour);
  if (!tous && !n) return h.json({ erreur: "Jour invalide" }, 400, cors);
  const faits = (await h.toutesLesCles(env, `fait:${c.empreinte}:articulation:`)).filter(k => tous || k === `fait:${c.empreinte}:articulation:${n}`);
  const seances = await h.toutesLesCles(env, tous ? `articulation:${c.empreinte}:` : `articulation:${c.empreinte}:${n}:`);
  for (const k of [...seances, ...faits]) await env.SUIVI.delete(k);
  return h.json({ ok: true, supprimes: faits.length, seances: seances.length }, 200, cors);
}
