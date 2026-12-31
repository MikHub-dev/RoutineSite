// Version : 1.0
// ---------- Routine « Parler, lire et écrire le coréen en 50 jours » (coreen.html), jours 51 et 52 en bonus ----------
// Chaque jour : un quiz d'écoute, puis 4 mots à écrire, 4 phrases à dire, puis une prise de parole ou une conversation (jours bilans).
// La page corrige elle-même (reconnaissance vocale du navigateur) ; le Worker garde la séance, archive les enregistrements dans
// le dépôt PRIVÉ (AUDIO_REPO), marque le jour « fait » quand toutes les épreuves y sont, et laisse l'enseignant corriger les notes.
// Aucun modèle de langage n'est appelé.
//
// Épreuves : quiz ; e1 à e4 (dictée, dessin gardé dans la séance) ; p1 à p4 (phrases) ; parler ; c1 à c9 (conversation).
// KV :  coreen:<empreinte>:<jour>:<séance>  ->  { code, classe, jour, seance, date, maj, reps: { quiz: {…}, p1: {…} }, notes: { p1: 0,5 }, retour, notesLe }
// Archive : coreen/<classe>/<CODE>/jour-NNN/<séance>-<épreuve>-<horodatage>.<ext>

export const KO_JOURS = 50, KO_TOTAL = 52, KO_QUESTIONS = { 5: 5, 10: 5, 15: 5, 20: 5, 25: 5, 30: 5, 35: 5, 40: 5, 45: 5, 50: 9, 51: 6, 52: 6 };
const suite = (l, n) => Array.from({ length: n }, (_, i) => l + (i + 1));
// Épreuves d'un jour : le jour est fait quand elles sont toutes enregistrées (même liste que KO.epreuves dans coreen/mesures.js).
export const epreuvesDuJour = j => ["quiz", ...suite("e", 4), ...suite("p", 4), ...(KO_QUESTIONS[j] ? suite("c", KO_QUESTIONS[j]) : ["parler"])];
const SANS_AUDIO = /^(?:quiz|e\d)$/;
const MAX_SEANCES = 300, MAX_AUDIO = 4500000;
const CLE = /^coreen:[0-9a-f]{64}:\d{1,2}:\d{10,14}$/, SEANCE = /^\d{10,14}$/, FICHIER = /^\d{10,14}-(?:[pc][1-9]|parler)-\d{8}T\d{6}\.(webm|ogg|m4a|mp3)$/;
const TYPES = { "audio/webm": "webm", "audio/ogg": "ogg", "audio/mp4": "m4a", "audio/mpeg": "mp3" };

export async function routeCoreen(chemin, env, request, c, cors, h) {
  const R = { "/coreen/enregistrer": enregistrer, "/coreen/etat": etat, "/coreen/audio": audio, "/admin/coreen": admin,
    "/admin/coreen/noter": adminNoter, "/admin/coreen/supprimer": adminSupprimer, "/admin/coreen/reinitialiser": adminReinitialiser };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}

const jourDe = x => { const n = Number(x); return Number.isInteger(n) && n >= 1 && n <= KO_TOTAL ? n : null; };
const part = x => (x === null || x === undefined || x === "" || !Number.isFinite(Number(x))) ? null : Math.min(1, Math.max(0, Math.round(Number(x) * 1000) / 1000));
const lire = async (env, cle) => JSON.parse((await env.SUIVI.get(cle)) || "null");
const complete = v => epreuvesDuJour(v.jour).every(id => v.reps[id]);

function repValide(r, id, seance, h) {
  if (!r || typeof r !== "object") return null;
  const s = { le: Number(r.le) > 0 ? Math.floor(Number(r.le)) : 0, essais: Math.min(99, Math.max(1, Math.floor(Number(r.essais) || 1))), ok: part(r.ok), auto: r.auto === true };
  if (r.texte) s.texte = h.texteBorne(String(r.texte), 600);        // ce que le navigateur a entendu, ou les questions ratées du quiz
  if (r.avis) s.avis = h.texteBorne(String(r.avis), 160);           // conseil donné sur le tracé
  if (Array.isArray(r.detail)) s.detail = r.detail.slice(0, 10).map(x => x ? 1 : 0);   // parler : éléments dits
  if (/^e\d$/.test(id) && typeof r.trace === "string" && r.trace.length <= 6000 && /^[\d ,;|]*$/.test(r.trace)) s.trace = r.trace;   // tracé de l'élève : voir KO.coder
  if (!SANS_AUDIO.test(id) && typeof r.audio === "string" && FICHIER.test(r.audio) && r.audio.startsWith(`${seance}-${id}-`)) s.audio = r.audio;
  return s;
}

// Contrôles communs aux deux routes de l'élève : { eleve, jour } ou { refus }.
async function verifier(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return { refus: h.json({ erreur: "Code inconnu" }, 403, cors) };
  const jour = jourDe(c.jour);
  if (!jour) return { refus: h.json({ erreur: "Jour invalide" }, 400, cors) };
  if (typeof c.seance !== "string" || !SEANCE.test(c.seance)) return { refus: h.json({ erreur: "Séance invalide" }, 400, cors) };
  return { eleve, jour };
}

async function enregistrer(env, c, cors, h) {
  const { eleve, jour, refus } = await verifier(env, c, cors, h); if (refus) return refus;
  const attendues = epreuvesDuJour(jour);
  const recues = Object.entries(c.reps && typeof c.reps === "object" ? c.reps : {}).filter(([id]) => attendues.includes(id)).map(([id, r]) => [id, repValide(r, id, c.seance, h)]).filter(([, r]) => r);
  if (!recues.length) return h.json({ erreur: "Aucune épreuve" }, 400, cors);
  const cle = `coreen:${eleve.empreinte}:${jour}:${c.seance}`, ancien = await lire(env, cle);
  if (!ancien && (await h.toutesLesCles(env, `coreen:${eleve.empreinte}:`)).length >= MAX_SEANCES) return h.json({ erreur: "Trop de séances enregistrées" }, 429, cors);
  const maintenant = new Date().toISOString();
  const v = ancien || { code: eleve.code, classe: c.classe, jour, seance: c.seance, date: maintenant, reps: {}, notes: {}, retour: "" };
  for (const [id, r] of recues) {
    const avant = v.reps[id];
    if (avant && avant.le > r.le) continue;                       // la page envoie toute la séance : la version la plus récente gagne
    if (avant && avant.le === r.le) { if (!r.audio && avant.audio) r.audio = avant.audio; }
    else delete v.notes[id];                                      // épreuve refaite : l'ancienne correction de l'enseignant ne vaut plus
    v.reps[id] = r;
  }
  v.maj = maintenant;
  await env.SUIVI.put(cle, JSON.stringify(v));
  const complet = complete(v);
  if (complet && jour <= KO_JOURS) await h.marquerFait(env, eleve, c.classe, "coreen", jour);   // les bonus ne comptent pas dans les 50 jours
  return h.json({ ok: true, complet }, 200, cors);
}

async function seancesDe(env, prefixe, h) {
  const noms = await h.toutesLesCles(env, prefixe), valeurs = await Promise.all(noms.map(n => env.SUIVI.get(n)));
  return noms.map((n, i) => { const v = JSON.parse(valeurs[i] || "null"); return v ? { cle: n, ...v, complet: complete(v) } : null; }).filter(Boolean).sort((a, b) => String(a.date).localeCompare(String(b.date)));
}
async function etat(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const seances = (await seancesDe(env, `coreen:${eleve.empreinte}:`, h)).map(({ cle, code, ...reste }) => reste);
  return h.json({ ok: true, seances }, 200, cors);
}

async function audio(env, c, cors, h) {
  const { eleve, jour, refus } = await verifier(env, c, cors, h); if (refus) return refus;
  if (typeof c.rep !== "string" || SANS_AUDIO.test(c.rep) || !epreuvesDuJour(jour).includes(c.rep)) return h.json({ erreur: "Épreuve invalide" }, 400, cors);
  const ext = TYPES[String(c.mime || "").split(";")[0].trim().toLowerCase()];
  if (!ext) return h.json({ erreur: "Format audio non accepté" }, 400, cors);
  if (typeof c.audio !== "string" || c.audio.length < 100 || !/^[A-Za-z0-9+/]+={0,2}$/.test(c.audio)) return h.json({ erreur: "Audio invalide" }, 400, cors);
  if (c.audio.length > MAX_AUDIO) return h.json({ erreur: "Enregistrement trop volumineux" }, 413, cors);
  const a = await h.archiveUtilisable(env, cors);
  if (a.refus) return a.refus;
  const fichier = `${c.seance}-${c.rep}-${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}.${ext}`;
  const r = await h.appelGitHub(env, "PUT", `/repos/${a.depot}/contents/coreen/${c.classe}/${eleve.code}/jour-${String(jour).padStart(3, "0")}/${fichier}`, {
    message: `Coréen ${await h.nomAffiche(env, c.classe, eleve.code)} jour ${jour} ${c.rep}`, content: c.audio, ...(env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {})
  });
  if (!r.ok) return h.json({ erreur: `Dépôt d'archive : refus de GitHub (${r.status})` }, 502, cors);
  return h.json({ ok: true, fichier }, 200, cors);                  // la page le joint à l'épreuve et réenregistre la séance
}

// ---------- Enseignant ----------
async function admin(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors); if (refus) return refus;
  return h.json({ ok: true, seances: await h.avecPrenoms(env, await seancesDe(env, "coreen:", h)) }, 200, cors);
}
// notes : seulement les épreuves que l'enseignant a changées (part réussie, de 0 à 1) ; les autres gardent leur note automatique.
async function adminNoter(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors); if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE.test(c.cle)) return h.json({ erreur: "Séance invalide" }, 400, cors);
  const v = await lire(env, c.cle);
  if (!v) return h.json({ erreur: "Séance introuvable" }, 404, cors);
  v.notes = {};
  for (const [id, n] of Object.entries(c.notes && typeof c.notes === "object" ? c.notes : {})) if (id !== "quiz" && Object.hasOwn(v.reps, id) && part(n) !== null) v.notes[id] = part(n);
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
  const faits = (await h.toutesLesCles(env, `fait:${c.empreinte}:coreen:`)).filter(k => tous || k === `fait:${c.empreinte}:coreen:${n}`);
  const seances = await h.toutesLesCles(env, tous ? `coreen:${c.empreinte}:` : `coreen:${c.empreinte}:${n}:`);
  for (const k of [...seances, ...faits]) await env.SUIVI.delete(k);
  return h.json({ ok: true, supprimes: faits.length, seances: seances.length }, 200, cors);
}
