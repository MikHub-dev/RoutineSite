/* espace-enseignant.js — espace enseignant de FamZakSites, en arborescence : élève > site > activité.
   Version : 1.11 (01/01/2027 : routine « Créer une IA de zéro en 60 jours », réponses corrigées par Claude ; 1.10 : 31/12/2026 : « Exercices et corrigés » liste aussi les quatre routines orales : Fluidité verbale, Virelangues et articulation, Parler chinois, Parler, lire et écrire le coréen ; 1.9 : 31/12/2026 : routine « Géopolitique en 50 jours », réponses corrigées par Claude ; 1.8 : 31/12/2026 : routine « Parler, lire et écrire le coréen », voir coreen/enseignant.js ; 1.7 : 31/12/2026 : routine « Parler chinois », voir chinois/enseignant.js ; 1.6 : 28/12/2026 : routine « Virelangues et articulation », voir articulation-enseignant.js ; 1.5 : 28/12/2026 : routine « SES, finance et économie » ; 1.4 : 27/12/2026 : routine « Le maximum avec le minimum » : jours faits, notes, corrigés ; 1.3 : 05/12/2026 : outil « Examen FFJM : sujets et corrigés » ; 1.2 : MathSite > Concours · Quiz des patterns, route /admin/pat ; 1.1 : outil des évaluations MathSite intégré). Remplace l'ancienne page enseignant.html de RoutineSite (qui renvoie ici).
   Un seul lien y mène : « Espace enseignant » dans le menu du portail https://famzak.github.io/.

   Données (toutes derrière le mot de passe enseignant, sauf les notes publiques de MathSite) :
   - Worker « routinesite-suivi » : /admin/etat (jours faits), /admin/reponses (Probabilités et Technologie corrigés
     par Claude), /admin/parole (Fluidité verbale), /admin/articulation (Virelangues et articulation), /admin/chinois (Parler chinois), /admin/coreen (Parler, lire et écrire le coréen), /admin/am (MathSite, autres matières), /admin/examen (examen FFJM), /admin/pat (quiz des patterns FFJM),
     /admin/progres (jeux des autres sites, gardés sous le code ZF), /admin/examen/sujets (sujets et corrigés de l'examen
     FFJM, lus dans le dépôt privé : chargés seulement quand on ouvre l'outil).
   - MathSite/evaluations-data.js : notes des évaluations (même empreinte que RoutineSite).
   - worker/src/mur-titres.js : titres des quiz, fiches et projets (clé de stockage -> titre).
   Le code ZF n'est jamais affiché : on montre le prénom. */

const CLE_ADMIN = "routinesite:admin";
const NOMS = { probabilites: "Probabilités en 100 jours", technologie: "Technologie numérique en 50 jours", quantique: "La quantique en 20 jours", maximum: "Le maximum avec le minimum en 50 jours", ses: "SES, finance et économie en 50 jours", geopolitique: "Géopolitique en 50 jours", ia: "Créer une IA de zéro en 60 jours" };
MATIERES_PARCOURS.forEach(m => { NOMS[m.cle] = `${m.parcours.nom} · ${m.nom}`; });
const NOMS_ALL = { ...NOMS, parole: "Fluidité verbale en 100 jours", articulation: "Virelangues et articulation en 25 jours", chinois: "Parler chinois en 50 jours", coreen: "Parler, lire et écrire le coréen en 50 jours" };
const FICHIERS = { probabilites: "data/probabilites.json", technologie: "data/technologie.json", quantique: "data/quantique.json", maximum: "data/maximum.json", ses: "data/ses.json", geopolitique: "data/geopolitique.json", ia: "data/ia.json" };
MATIERES_PARCOURS.forEach(m => { FICHIERS[m.cle] = `data/${m.cle}.json`; });
const ORDRE_ELEVES = ["MARC", "MIKAEL", "PAPA", "VIKA", "MAXIME"];
const COULEURS_ELEVES = { MARC: "#7fe0c0", MIKAEL: "#7aa2ff", PAPA: "#6fd6ee", VIKA: "#ff8fb8", MAXIME: "#ffb26b" };
const MATHSITE_DONNEES = "../MathSite/evaluations-data.js";
const MATHSITE_URL = "https://mikhub-dev.github.io/MathSite/";
const TITRES_URL = "worker/src/mur-titres.js";

// Les 6 sites du portail, dans l'ordre du portail, avec leurs activités (sous-branches).
const SITES = [
  { id: "routinesite", nom: "RoutineSite", couleur: "#ffb26b", signe: "30'", activites: [
    { id: "probabilites", nom: "Routine · Probabilités", ico: "◷" },
    { id: "technologie", nom: "Routine · Technologie numérique", ico: "◷" },
    { id: "quantique", nom: "Routine · Quantique", ico: "◷" },
    { id: "maximum", nom: "Routine · Maximum avec le minimum", ico: "◷" },
    { id: "ses", nom: "Routine · SES, finance et économie", ico: "◷" },
    { id: "geopolitique", nom: "Routine · Géopolitique", ico: "◷" },
    { id: "ia", nom: "Routine · Créer une IA", ico: "◷" },
    ...MATIERES_PARCOURS.map(m => ({ id: m.cle, nom: `${m.parcours.court} · ${m.court}`, ico: "◷" })),
    { id: "parole", nom: "Routine · Fluidité verbale", ico: "◷" },
    { id: "articulation", nom: "Routine · Virelangues et articulation", ico: "◷" },
    { id: "chinois", nom: "Routine · Parler chinois", ico: "◷" },
    { id: "coreen", nom: "Routine · Parler, lire et écrire le coréen", ico: "◷" }
  ] },
  { id: "mathsite", nom: "MathSite", couleur: "#7aa2ff", signe: "Ω", activites: [
    { id: "evaluations", nom: "Évaluations", ico: "✎" },
    { id: "examen", nom: "Concours · Examen FFJM", ico: "⏱" },
    { id: "defis", nom: "Concours · Défis chronométrés", ico: "⏱" },
    { id: "patterns", nom: "Concours · Quiz des patterns", ico: "?" },
    { id: "am-quiz", nom: "Autres matières · Quiz", ico: "?" },
    { id: "am-exos", nom: "Autres matières · Exercices", ico: "✎" }
  ] },
  { id: "culturegsite", nom: "CultureGSite", couleur: "#7fe0c0", signe: "G", activites: [
    { id: "quiz", nom: "Quiz des fiches et des cours", ico: "?" },
    { id: "quiz-videos", nom: "Quiz des vidéos", ico: "?" }
  ] },
  { id: "iasite", nom: "IASite", couleur: "#ff8fb8", signe: "∇", activites: [
    { id: "etapes", nom: "Parcours · Micro-GPT en 15 étapes", ico: "➜" },
    { id: "quiz", nom: "Quiz des chapitres", ico: "?" }
  ] },
  { id: "quantumsite", nom: "QuantumSite", couleur: "#6fd6ee", signe: "ψ", activites: [
    { id: "quiz", nom: "Quiz", ico: "?" },
    { id: "fiches", nom: "Fiches « Je la connais »", ico: "▦" }
  ] },
  { id: "morphosite", nom: "MorphoSite", couleur: "#b79bff", signe: "φ", activites: [
    { id: "projets", nom: "Projets", ico: "◆" },
    { id: "defis-mo", nom: "Défis (corrigés par Claude)", ico: "✎" }
  ] }
];
const OUTILS = [
  { id: "catalogue", nom: "Exercices et corrigés (RoutineSite)", ico: "▤" },
  { id: "grille", nom: "Grille de la fluidité verbale", ico: "▤" },
  { id: "archive", nom: "Archive audio", ico: "♪" },
  { id: "mathsite", nom: "Évaluations MathSite : corriger, créer, imprimer", ico: "✎" },
  { id: "ffjm", nom: "Examen FFJM : sujets et corrigés", ico: "⏱" }
];

const lireMdp = () => { try { return sessionStorage.getItem(CLE_ADMIN) || ""; } catch (e) { return ""; } };
const ecrireMdp = m => { try { m ? sessionStorage.setItem(CLE_ADMIN, m) : sessionStorage.removeItem(CLE_ADMIN); } catch (e) {} };
const dateFr = iso => { const d = new Date(iso); return isNaN(d) ? String(iso || "") : d.toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }); };
const jourFr = iso => { if (!iso) return ""; const d = new Date(String(iso).length <= 10 ? iso + "T12:00:00" : iso); return isNaN(d) ? String(iso) : d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }); };
const virgule = n => String(Math.round(n * 10) / 10).replace(".", ",");
const pluriel = (n, mot, motP) => `${n} ${n > 1 ? (motP || mot + "s") : mot}`;
const empDe = x => (x && (x.empreinte || (typeof x.cle === "string" && x.cle.split(":")[1]))) || "";

// ---------- État ----------
let D = null;                  // données chargées
let ELEVES = [];               // élèves construits (voir construire)
let CHOIX = "";                // nœud affiché : "accueil", "e/<eleve>", "s/<eleve>/<site>", "a/<eleve>/<site>/<activite>", "o/<outil>"
const OUVERTS = new Set();     // branches dépliées
let ENVOIS = {}, SEANCES = {};

// Nom affiché d'un élève : son prénom (renvoyé par le serveur), jamais son code ZF.
function nomEleve(x) {
  if (x && x.prenom) return x.prenom;
  const emp = empDe(x);
  return emp ? `Élève ${emp.slice(0, 6)}` : "Élève";
}

// ---------- Connexion ----------
function pageConnexion(erreur) {
  document.getElementById("quitter").hidden = true;
  document.getElementById("actualiser").hidden = true;
  document.getElementById("contenu").innerHTML = `
    <h1 class="titre">Espace enseignant</h1>
    <p class="sous-titre">Résultats de chaque élève sur les 6 sites FamZakSites, et vos actions. Même mot de passe que l'espace enseignant de MathSite.</p>
    <section class="vignette" style="max-width:520px">
      <label class="code-label" for="mdp">Mot de passe</label>
      <form class="champ-ligne" onsubmit="connecter(); return false;">
        <input class="input" id="mdp" type="password" autocomplete="current-password" style="text-transform:none;letter-spacing:0">
        <button class="btn" type="submit">Entrer</button>
      </form>
      <p class="erreur" id="erreur" role="alert">${esc(erreur || "")}</p>
    </section>`;
  const m = document.getElementById("mdp"); if (m) m.focus();
}
async function connecter() {
  const m = document.getElementById("mdp").value;
  if (!m) return;
  ecrireMdp(m);
  await demarrer();
}
const erreurRoute = (e, route) => e.statut === 404 ? `Le Worker n'a pas encore été mis à jour (route ${route} absente) : republiez-le, voir worker/LISEZMOI.md.` : e.message;

// ---------- Chargement ----------
async function charger() {
  const mdp = lireMdp();
  const etat = await appelerSuivi("/admin/etat", { motdepasse: mdp }, 20000);   // vérifie aussi le mot de passe
  const appel = (route, cle) => appelerSuivi(route, { motdepasse: mdp }, 25000).then(r => cle ? r[cle] : r);
  const [rep, am, ex, par, prog, ms, titres, cat, pat, dfi, art, zh, ko] = await Promise.allSettled([
    appel("/admin/reponses", "envois"), appel("/admin/am"), appel("/admin/examen", "examen"), appel("/admin/parole", "seances"),
    appel("/admin/progres", "eleves"), chargerMathSite(), chargerTitres(), chargerCatalogue(), appel("/admin/pat", "essais"), appel("/admin/defi", "defis"), appel("/admin/articulation", "seances"), appel("/admin/chinois", "seances"), appel("/admin/coreen", "seances")
  ]);
  const val = (r, route) => r.status === "fulfilled" ? [r.value, ""] : [null, route ? erreurRoute(r.reason, route) : (r.reason && r.reason.message) || "indisponible"];
  const d = { etat: etat.eleves || [], erreurs: {} };
  [d.envois, d.erreurs.envois] = val(rep, "/admin/reponses");
  [d.am, d.erreurs.am] = val(am, "/admin/am");
  [d.examen, d.erreurs.examen] = val(ex, "/admin/examen");
  [d.parole, d.erreurs.parole] = val(par, "/admin/parole");
  [d.progres, d.erreurs.progres] = val(prog, "/admin/progres");
  [d.mathsite, d.erreurs.mathsite] = val(ms);
  [d.pat, d.erreurs.pat] = val(pat, "/admin/pat");
  [d.defisMo, d.erreurs.defisMo] = val(dfi, "/admin/defi");
  [d.articulation, d.erreurs.articulation] = val(art, "/admin/articulation");
  [d.chinois, d.erreurs.chinois] = val(zh, "/admin/chinois");
  [d.coreen, d.erreurs.coreen] = val(ko, "/admin/coreen");
  d.titres = titres.status === "fulfilled" ? titres.value : {};
  d.catalogue = cat.status === "fulfilled" ? cat.value : {};
  return d;
}
// Notes des évaluations MathSite : fichier public du site, lu comme le fait le Worker (mur des réussites).
async function chargerMathSite() {
  if (window.EVALUATIONS && window.EVAL_NOTES) return { EVALUATIONS: window.EVALUATIONS, EVAL_NOTES: window.EVAL_NOTES, EVAL_ELEVES: window.EVAL_ELEVES || {} };
  const r = await fetch(MATHSITE_DONNEES, { cache: "no-cache" });
  if (!r.ok) throw new Error("notes de MathSite introuvables");
  const js = await r.text(), d = {}, re = /^window\.(\w+) = /gm, pos = [];
  let m;
  while ((m = re.exec(js))) pos.push([m[1], re.lastIndex, m.index]);
  pos.forEach(([nom, debut], i) => {
    const fin = i + 1 < pos.length ? pos[i + 1][2] : js.length;
    try { d[nom] = JSON.parse(js.slice(debut, fin).trim().replace(/;$/, "")); } catch (e) {}
  });
  return d;
}
async function chargerTitres() {
  try {
    const t = await (await fetch(TITRES_URL)).text();
    return JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
  } catch (e) { return {}; }
}
// Routines orales : pas de corrigé écrit dans corrige.html. Chaque jour ouvre sa propre séance (adresseJour).
// Chinois et coréen ont un fichier de modules et de titres ; Fluidité verbale et Virelangues n'en ont pas : on affiche les jours.
const ROUTINES_ORALES = ["parole", "articulation", "chinois", "coreen"];
const FICHIERS_ORALES = { chinois: "data/chinois.json", coreen: "data/coreen.json" };
let catalogueMemo = null;
async function chargerCatalogue() {
  if (catalogueMemo) return catalogueMemo;
  const cat = {};
  for (const r of Object.keys(FICHIERS)) {
    try {
      const d = await (await fetch(FICHIERS[r], { cache: "no-cache" })).json();
      if (!Array.isArray(d.modules) || !Array.isArray(d.jours)) throw new Error("format");
      cat[r] = d;
    } catch (e) { cat[r] = null; }
  }
  for (const r of Object.keys(FICHIERS_ORALES)) {
    try {
      const d = await (await fetch(FICHIERS_ORALES[r], { cache: "no-cache" })).json();
      cat[r] = Array.isArray(d.modules) && Array.isArray(d.jours) ? d : null;
    } catch (e) { cat[r] = null; }
  }
  if (Object.keys(FICHIERS).every(r => cat[r])) catalogueMemo = cat;
  return cat;
}

// ---------- Élèves : tout ce qu'on sait d'un élève, rangé par site ----------
function construire(d) {
  const parCle = new Map();
  const eleve = (x, emp) => {
    const prenom = x.prenom || "";
    const cle = prenom || "emp-" + emp.slice(0, 10);
    let e = parCle.get(cle);
    if (!e) {
      e = { cle, prenom, nom: prenom || `Élève ${emp.slice(0, 6)}`, classes: new Set(), empreintes: new Set(),
        etats: [], envois: [], seances: [], articulation: [], chinois: [], coreen: [], amQuiz: [], amExos: [], defisMo: [], examen: [], pat: [], prog: {} };
      parCle.set(cle, e);
    }
    if (emp) e.empreintes.add(emp);
    if (x.classe) e.classes.add(x.classe);
    return e;
  };
  d.etat.forEach(x => eleve(x, x.empreinte).etats.push(x));
  (d.envois || []).forEach(x => eleve(x, empDe(x)).envois.push(x));
  (d.parole || []).forEach(x => eleve(x, empDe(x)).seances.push(x));
  (d.articulation || []).forEach(x => eleve(x, empDe(x)).articulation.push(x));
  (d.chinois || []).forEach(x => eleve(x, empDe(x)).chinois.push(x));
  (d.coreen || []).forEach(x => eleve(x, empDe(x)).coreen.push(x));
  if (d.defisMo) d.defisMo.forEach(x => eleve(x, empDe(x)).defisMo.push(x));
  if (d.am) { d.am.quiz.forEach(x => eleve(x, empDe(x)).amQuiz.push(x)); d.am.exercices.forEach(x => eleve(x, empDe(x)).amExos.push(x)); }
  (d.examen || []).forEach(x => eleve(x, empDe(x)).examen.push(x));
  (d.pat || []).forEach(x => eleve(x, empDe(x)).pat.push(x));
  (d.progres || []).forEach(x => {
    const e = eleve(x, x.empreinte);
    for (const [site, v] of Object.entries(x.sites || {})) {
      const p = e.prog[site] || (e.prog[site] = { maj: "", valeurs: {} });
      Object.assign(p.valeurs, v.valeurs || {});
      if (String(v.maj || "") > p.maj) p.maj = v.maj || "";
    }
  });
  ENVOIS = Object.fromEntries((d.envois || []).map(e => [e.cle, e]));
  SEANCES = Object.fromEntries((d.parole || []).map(s => [s.cle, s]));
  const rang = e => { const i = ORDRE_ELEVES.indexOf(e.prenom); return i < 0 ? 99 : i; };
  return [...parCle.values()].sort((a, b) => rang(a) - rang(b) || a.nom.localeCompare(b.nom));
}

// Évaluations MathSite d'un élève (par ses empreintes), de la plus récente à la plus ancienne.
function evaluationsDe(e) {
  const m = D.mathsite;
  if (!m) return [];
  const E = m.EVALUATIONS || {}, N = m.EVAL_NOTES || {}, EL = m.EVAL_ELEVES || {}, liste = [];
  for (const annee of Object.keys(E)) for (const classe of Object.keys(E[annee] || {})) {
    const inscrits = (EL[annee] || {})[classe] || [];
    const emp = [...e.empreintes].find(x => inscrits.includes(x));
    if (!emp) continue;
    for (const ev of E[annee][classe] || []) {
      const n = (((N[annee] || {})[classe] || {})[ev.id] || {});
      const note = n.notes && n.notes[emp];
      liste.push({ annee, classe, ev, emp, note: note || null, publieLe: n.publieLe || "",
        sur20: note && ev.total ? Math.round((note.note * 20 / ev.total + (note.bonus && typeof note.bonus.points === "number" ? note.bonus.points : 0)) * 10) / 10 : null });
    }
  }
  return liste.sort((a, b) => String(b.ev.date || "").localeCompare(String(a.ev.date || "")));
}

// Valeurs de progression d'un site, filtrées par préfixe de clé.
const valeursDe = (e, site, filtre) => Object.entries((e.prog[site] || {}).valeurs || {}).filter(([k, v]) => v != null && filtre(k, v));
const estQuiz = v => v && typeof v === "object" && Number.isFinite(v.score) && Number.isFinite(v.total);
function quizDe(e, site, quel) {
  return valeursDe(e, site, (k, v) => estQuiz(v) && quel(k)).map(([k, v]) => ({ cle: k, titre: titreDe(k), ...v }))
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")) || a.titre.localeCompare(b.titre));
}
function titreDe(k) {
  const t = D.titres[k];
  if (t && t.titre) return t.titre;
  const bout = String(k).split(":").filter(Boolean).pop().replace(/^qflash-/, "").replace(/-v\d+$/, "").replace(/[-_]+/g, " ");
  return bout.charAt(0).toUpperCase() + bout.slice(1);
}
const QUIZ_FILTRES = {
  "culturegsite/quiz": k => !/^famzak:quiz:culturegsite:video:/.test(k),
  "culturegsite/quiz-videos": k => /^famzak:quiz:culturegsite:video:/.test(k),
  "iasite/quiz": k => /^famzak:quiz:iasite:/.test(k),
  "quantumsite/quiz": k => /^famzak:quiz:quantum:/.test(k)
};
const fichesDe = e => valeursDe(e, "quantumsite", (k, v) => /^qflash-/.test(k) && typeof v === "object")
  .map(([k, v]) => { const t = D.titres[k] || {}; const ok = Object.values(v).filter(x => x === "ok").length; return { cle: k, titre: titreDe(k), n: t.n || Object.keys(v).length, ok, vues: Object.keys(v).length }; })
  .sort((a, b) => a.titre.localeCompare(b.titre));
const etapesDe = e => { const v = ((e.prog.iasite || {}).valeurs || {})["famzak:iasite:etapes-vues"]; return Array.isArray(v) ? v : []; };
const projetsDe = e => valeursDe(e, "morphosite", (k, v) => /^famzak:morpho:/.test(k) && k !== "famzak:morpho:mode-devine" && typeof v === "object")
  .map(([k, v]) => { const dv = Object.values(v.devine || {}); return { cle: k, titre: titreDe(k), vues: (v.vues || []).length, fini: !!v.fini, devines: dv.length, justes: dv.filter(Boolean).length }; })
  .sort((a, b) => (b.fini - a.fini) || a.titre.localeCompare(b.titre));
const defisDe = e => { const v = ((e.prog.mathsite || {}).valeurs || {})["famzak:mathsite:ffjm"]; return v && typeof v === "object" ? Object.entries(v).map(([f, r]) => ({ fiche: f, titre: (D.titres["ffjm:" + f] || {}).titre || titreDe(f), ...r })).sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))) : []; };
const copiesRendues = e => e.examen.flatMap(c => c.essais.filter(x => x.fin).map(x => ({ ...x, copie: c }))).sort((a, b) => String(b.fin).localeCompare(String(a.fin)));
const joursDe = (e, routine) => e.etats.reduce((s, x) => s + ((x.jours || {})[routine] || []).length, 0);

// Résumé d'une activité : nombre affiché dans l'arbre, et alertes (rouge : à traiter ; ambre : à relire).
function resume(e, site, act) {
  const r = { n: 0, rouge: 0, ambre: 0, texte: "" };
  const probleme = s => ["echec", "non_configure", "echec_depot", "en_retard"].includes(s);
  if (site === "routinesite") {
    r.n = joursDe(e, act);
    if (act === "parole") {
      r.rouge = e.seances.filter(s => s.analyse && s.analyse.verifier && !s.notes).length;
      r.ambre = e.seances.filter(s => !s.notes && !s.notesAuto).length;
      r.texte = `${r.n}/100 jours · ${pluriel(e.seances.length, "séance")}`;
    } else if (act === "articulation") {
      r.rouge = e.articulation.reduce((n, s) => n + (aNoterArt(s) ? 1 : 0), 0);
      r.texte = `${r.n}/${TOTAUX.articulation} jours · ${pluriel(e.articulation.length, "séance")}`;
    } else if (act === "chinois") {
      r.rouge = e.chinois.filter(s => aNoterZh(s)).length;
      r.texte = `${r.n}/${TOTAUX.chinois} jours · ${pluriel(e.chinois.length, "séance")}`;
    } else if (act === "coreen") {
      r.rouge = e.coreen.filter(s => aNoterKo(s)).length;
      r.texte = `${r.n}/${TOTAUX.coreen} jours · ${pluriel(e.coreen.length, "séance")}`;
    } else if (act === "maximum") {
      const notes = notesMaximum(e);
      r.texte = `${r.n}/${TOTAUX.maximum} jours${notes.length ? ` · ${pluriel(notes.length, "note")}` : ""}`;
    } else {
      const env = e.envois.filter(x => x.routine === act);
      r.rouge = env.filter(x => probleme(x.statut)).length;
      r.ambre = env.filter(x => x.statut === "corrige" && !x.valideLe).length;
      r.texte = `${r.n}/${TOTAUX[act]} jours · ${pluriel(env.length, "envoi")}`;
    }
  } else if (site === "mathsite") {
    if (act === "evaluations") { const l = evaluationsDe(e), notees = l.filter(x => x.note); r.n = notees.length; r.texte = l.length ? `${notees.length} notée${notees.length > 1 ? "s" : ""} sur ${l.length}` : "aucune"; }
    if (act === "examen") { const l = copiesRendues(e); r.n = l.length; r.rouge = l.filter(x => !x.retour || probleme(x.retour.statut)).length; r.texte = pluriel(r.n, "copie"); }
    if (act === "defis") { const l = defisDe(e); r.n = l.filter(x => x.ok).length; r.texte = `${r.n} réussi${r.n > 1 ? "s" : ""}`; }
    if (act === "patterns") { r.n = e.pat.length; const q = new Set(e.pat.map(x => x.annee)).size; r.texte = r.n ? `${pluriel(r.n, "essai")} · ${pluriel(q, "année")}` : "aucun"; }
    if (act === "am-quiz") { r.n = e.amQuiz.length; r.texte = pluriel(r.n, "quiz", "quiz"); }
    if (act === "am-exos") { r.n = e.amExos.length; r.rouge = e.amExos.filter(x => probleme(x.statut)).length; r.ambre = e.amExos.filter(x => x.statut === "corrige" && !x.valideLe).length; r.texte = pluriel(r.n, "exercice"); }
  } else if (QUIZ_FILTRES[site + "/" + act]) {
    r.n = quizDe(e, site, QUIZ_FILTRES[site + "/" + act]).length; r.texte = pluriel(r.n, "quiz", "quiz");
  } else if (act === "fiches") { const l = fichesDe(e); r.n = l.length; r.texte = pluriel(r.n, "paquet"); }
  else if (act === "etapes") { r.n = etapesDe(e).length; r.texte = `${r.n}/15 étapes`; }
  else if (act === "defis-mo") { r.n = e.defisMo.length; r.rouge = e.defisMo.filter(x => probleme(x.statut)).length; r.ambre = e.defisMo.filter(x => x.statut === "corrige" && !x.valideLe).length; r.texte = pluriel(r.n, "défi"); }
  else if (act === "projets") { const l = projetsDe(e); r.n = l.length; const f = l.filter(x => x.fini).length; r.texte = `${f} fini${f > 1 ? "s" : ""} sur ${l.length}`; }
  return r;
}
function cumul(e, site) {
  const sites = site ? SITES.filter(s => s.id === site) : SITES, t = { n: 0, rouge: 0, ambre: 0 };
  sites.forEach(s => s.activites.forEach(a => { const r = resume(e, s.id, a.id); t.n += r.n; t.rouge += r.rouge; t.ambre += r.ambre; }));
  return t;
}
const puces = r => `${r.rouge ? `<span class="puce rouge" title="${pluriel(r.rouge, "élément")} à traiter"></span>` : ""}${r.ambre ? `<span class="puce ambre" title="${pluriel(r.ambre, "élément")} à relire"></span>` : ""}`;
const avatar = e => `<span class="avatar" style="background:${COULEURS_ELEVES[e.prenom] || "#9aa3b2"}">${esc(e.nom.slice(0, 2).replace(/^É/, "E"))}</span>`;
const pastille = s => `<span class="pastille" style="background:${s.couleur}">${esc(s.signe)}</span>`;
const site = id => SITES.find(s => s.id === id);
const activite = (s, id) => s.activites.find(a => a.id === id);
const eleveDe = cle => ELEVES.find(e => e.cle === cle);

// Les parcours « Se préparer à la 1ère » et « à la Terminale » ne sont montrés que pour les élèves de lycée.
const activitesDe = (e, s) => s.activites.filter(a => !parcoursDe(a.id) || [...e.classes].some(accesLycee));

// ---------- Arbre ----------
function noeud(id, niveau, contenu, enfants, ouvert) {
  const aEnfants = !!enfants;
  return `<li class="niv-${niveau}" role="treeitem" aria-selected="${CHOIX === id}"${aEnfants ? ` aria-expanded="${ouvert}"` : ""}>
    <div class="noeud${CHOIX === id ? " choisi" : ""}">
      <button type="button" class="pli${aEnfants ? "" : " vide"}" aria-expanded="${ouvert}" aria-label="Déplier" onclick="plier('${id}')" ${aEnfants ? "" : "tabindex=-1"}>▶</button>
      <button type="button" class="etiq" onclick="choisir('${id}')">${contenu}</button>
    </div>${aEnfants && ouvert ? `<ul role="group">${enfants}</ul>` : ""}</li>`;
}
function arbreHtml() {
  const eleves = ELEVES.map(e => {
    const ide = `e/${e.cle}`, t = cumul(e);
    const sites = SITES.map(s => {
      const ids = `s/${e.cle}/${s.id}`, ts = cumul(e, s.id);
      const acts = activitesDe(e, s).map(a => {
        const r = resume(e, s.id, a.id);
        return noeud(`a/${e.cle}/${s.id}/${a.id}`, "act", `<span class="ico">${a.ico}</span><span class="t">${esc(a.nom)}</span>${puces(r)}<span class="compte">${r.n || ""}</span>`);
      }).join("");
      return noeud(ids, "site", `${pastille(s)}<span class="t">${esc(s.nom)}</span>${puces(ts)}<span class="compte">${ts.n || ""}</span>`, acts, OUVERTS.has(ids));
    }).join("");
    return noeud(ide, "eleve", `${avatar(e)}<span class="t">${esc(e.nom)}</span>${puces(t)}<span class="compte total" title="Total des résultats sur les 6 sites">${t.n}</span>`, sites, OUVERTS.has(ide));
  }).join("");
  const outils = OUTILS.map(o => noeud(`o/${o.id}`, "act", `<span class="ico">${o.ico}</span><span class="t">${esc(o.nom)}</span>`)).join("");
  return `<ul class="arbre" role="tree" aria-label="Élèves, sites et activités">
    ${noeud("accueil", "site", `<span class="pastille" style="background:#e6e6e6">≡</span><span class="t">Tous les élèves</span>`)}
    ${eleves || `<li class="small" style="padding:6px">Aucun élève n'a encore d'activité.</li>`}
    ${noeud("outils", "site", `<span class="pastille" style="background:#9aa3b2">⚙</span><span class="t">Outils de l'enseignant</span>`, outils, OUVERTS.has("outils"))}
  </ul>
  <p class="ee-legende"><span><span class="puce rouge"></span>à traiter</span><span><span class="puce ambre"></span>à relire</span><span>nombre : résultats</span></p>`;
}
function plier(id) {
  if (OUVERTS.has(id)) OUVERTS.delete(id); else OUVERTS.add(id);
  dessinerArbre();
}
// Choisir un nœud : on déplie son chemin, on l'affiche, on retient le choix dans l'adresse.
function choisir(id, garderDefilement) {
  CHOIX = id;
  const p = id.split("/");
  if (p[0] === "e" || p[0] === "s" || p[0] === "a") { OUVERTS.add(`e/${p[1]}`); if (p[2]) OUVERTS.add(`s/${p[1]}/${p[2]}`); if (p[0] !== "a") OUVERTS.add(id); }
  if (p[0] === "o" || id === "outils") OUVERTS.add("outils");
  try { history.replaceState(null, "", "#" + id); } catch (e) {}
  dessinerArbre();
  dessinerPanneau();
  const arbre = document.querySelector(".ee-arbre");
  if (arbre) arbre.classList.toggle("replie", window.matchMedia("(max-width: 860px)").matches && (p[0] === "a" || p[0] === "o"));
  majReplier();
  if (!garderDefilement && window.matchMedia("(max-width: 860px)").matches && p[0] !== "accueil") {
    document.getElementById("panneau").scrollIntoView({ block: "start" });
  } else if (!garderDefilement) window.scrollTo({ top: 0 });
}
function dessinerArbre() {
  const z = document.getElementById("arbre-zone"); if (z) z.innerHTML = arbreHtml();
}
function replierArbre() { const a = document.querySelector(".ee-arbre"); if (a) a.classList.toggle("replie"); majReplier(); }
function majReplier() { const a = document.querySelector(".ee-arbre"), b = document.getElementById("replier"); if (a && b) b.textContent = a.classList.contains("replie") ? "Afficher" : "Masquer"; }

// ---------- Page ----------
async function demarrer() {
  if (!URL_SUIVI) { document.getElementById("contenu").innerHTML = `<h1 class="titre">Espace enseignant</h1><section class="vignette"><p>Le suivi n'est pas encore activé (URL_SUIVI dans commun.js).</p></section>`; return; }
  if (!lireMdp()) return pageConnexion();
  document.getElementById("contenu").innerHTML = `<p class="aide">Chargement des résultats de tous les sites…</p>`;
  try { D = await charger(); }
  catch (e) {
    if (e.statut === 401 || e.statut === 429) { ecrireMdp(""); return pageConnexion(e.message); }
    document.getElementById("contenu").innerHTML = `<p class="erreur">Le serveur de suivi ne répond pas : ${esc(e.message)}. <button class="lien" onclick="demarrer()">Réessayer</button></p>`;
    return;
  }
  ELEVES = construire(D);
  document.getElementById("quitter").hidden = false;
  document.getElementById("actualiser").hidden = false;
  document.getElementById("contenu").innerHTML = `
    <div class="ee">
      <aside class="ee-arbre" aria-label="Arborescence">
        <div class="ee-arbre-tete"><h2>Arborescence</h2><button type="button" class="lien ee-replier" id="replier" onclick="replierArbre()">Masquer</button></div>
        <div id="arbre-zone"></div>
      </aside>
      <section class="ee-panneau" id="panneau" aria-live="polite"></section>
    </div>`;
  let id = decodeURIComponent((location.hash || "").slice(1));
  if (!valide(id)) id = "accueil";
  choisir(id, true);
}
function valide(id) {
  const p = id.split("/");
  if (id === "accueil" || id === "outils") return true;
  if (p[0] === "o") return OUTILS.some(o => o.id === p[1]);
  if (!eleveDe(p[1])) return false;
  if (p[0] === "e") return p.length === 2;
  const s = site(p[2]); if (!s) return false;
  if (p[0] === "s") return p.length === 3;
  return p[0] === "a" && !!activite(s, p[3]);
}
// Après une action : on recharge les données, on garde le nœud affiché et on montre le message.
async function recharger(message, cible) {
  try { D = await charger(); }
  catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    alert("Actualisation impossible : " + e.message); return;
  }
  ELEVES = construire(D);
  if (!valide(CHOIX)) CHOIX = "accueil";
  dessinerArbre(); dessinerPanneau();
  const m = document.getElementById("message"); if (m && message) m.textContent = message;
  const el = cible && document.getElementById(cible); if (el) el.scrollIntoView({ block: "center" });
}
function filAriane(morceaux) {
  return `<nav class="fil-ariane" aria-label="Chemin">${morceaux.map(([t, id], i) => i === morceaux.length - 1 ? `<b>${esc(t)}</b>` : `<button type="button" onclick="choisir('${id}')">${esc(t)}</button> ›`).join(" ")}</nav>
    <p class="message ee-message" id="message" role="status"></p>`;
}
function dessinerPanneau() {
  const z = document.getElementById("panneau"); if (!z) return;
  const p = CHOIX.split("/");
  let h;
  if (CHOIX === "accueil") h = accueilHtml();
  else if (CHOIX === "outils") h = outilsHtml();
  else if (p[0] === "o") h = outilHtml(p[1]);
  else {
    const e = eleveDe(p[1]);
    if (p[0] === "e") h = eleveHtml(e);
    else if (p[0] === "s") h = siteHtml(e, site(p[2]));
    else h = activiteHtml(e, site(p[2]), activite(site(p[2]), p[3]));
  }
  z.innerHTML = h;
  if (p[0] === "a" && p[3] === "parole") Object.keys(SEANCES).forEach(majTotaux);
  if (p[0] === "a" && p[3] === "articulation") (D.articulation || []).forEach(s => majArt(s.cle));
  if (CHOIX === "o/mathsite") ouvrirOutilMathSite();
  if (CHOIX === "o/ffjm") ouvrirSujetsFfjm();
}

// ---------- Vues : tous les élèves, un élève, un site ----------
function erreursHtml() {
  const libelles = { envois: "Probabilités et Technologie", am: "MathSite, autres matières", examen: "Examen FFJM", parole: "Fluidité verbale", articulation: "Virelangues et articulation", chinois: "Parler chinois", coreen: "Parler, lire et écrire le coréen", progres: "Jeux des autres sites", mathsite: "Évaluations MathSite", defisMo: "Défis MorphoSite", pat: "Quiz des patterns" };
  const l = Object.entries(D.erreurs).filter(([, v]) => v);
  return l.length ? `<div class="bloc-ee"><p class="erreur" style="margin:0">Certaines données n'ont pas pu être chargées :</p><ul class="small">${l.map(([k, v]) => `<li><b>${esc(libelles[k] || k)}</b> : ${esc(v)}</li>`).join("")}</ul></div>` : "";
}
function accueilHtml() {
  return `${filAriane([["Tous les élèves", "accueil"]])}
    <h1 class="ee-titre">Tous les élèves</h1>
    <p class="ee-sous">Choisissez un élève dans l'arborescence, puis un site et une activité : vous y trouvez ses résultats et vos actions (relire, corriger, redemander à Claude, remettre un jour à « non fait »…). Une pastille rouge signale ce qui attend une action, une pastille ambre une correction de Claude pas encore relue.</p>
    ${erreursHtml()}
    <div class="cartes">${ELEVES.map(e => {
      const t = cumul(e);
      return `<div class="carte"><h3>${avatar(e)}${esc(e.nom)}<span class="compte">${[...e.classes].map(nomClasse).join(", ")} · <b class="total">${pluriel(t.n, "résultat")}</b></span></h3>
        <ul>${SITES.map(s => { const r = cumul(e, s.id); return `<li><button type="button" onclick="choisir('s/${e.cle}/${s.id}')">${pastille(s)}${esc(s.nom)}${puces(r)}<span class="compte">${r.n ? pluriel(r.n, "résultat") : "—"}</span></button></li>`; }).join("")}</ul>
        ${t.rouge ? `<p class="small" style="color:var(--rouge);margin:8px 0 0">${pluriel(t.rouge, "élément")} à traiter</p>` : ""}</div>`;
    }).join("") || `<p class="aide">Aucun élève n'a encore d'activité.</p>`}</div>`;
}
function eleveHtml(e) {
  return `${filAriane([["Tous les élèves", "accueil"], [e.nom, `e/${e.cle}`]])}
    <h1 class="ee-titre">${avatar(e)}${esc(e.nom)}</h1>
    <p class="ee-sous">${[...e.classes].map(nomClasse).join(", ") || "Classe inconnue"} · <b class="total">${pluriel(cumul(e).n, "résultat")}</b> au total sur les 6 sites du portail.</p>
    <div class="cartes">${SITES.map(s => carteSite(e, s)).join("")}</div>`;
}
function carteSite(e, s) {
  return `<div class="carte"><h3>${pastille(s)}<button type="button" class="lien" style="font-size:16px;font-weight:600" onclick="choisir('s/${e.cle}/${s.id}')">${esc(s.nom)}</button></h3>
    <ul>${activitesDe(e, s).map(a => { const r = resume(e, s.id, a.id); return `<li><button type="button" onclick="choisir('a/${e.cle}/${s.id}/${a.id}')"><span class="ico">${a.ico}</span>${esc(a.nom)}${puces(r)}<span class="compte">${esc(r.texte || "—")}</span></button></li>`; }).join("")}</ul></div>`;
}
function siteHtml(e, s) {
  return `${filAriane([["Tous les élèves", "accueil"], [e.nom, `e/${e.cle}`], [s.nom, `s/${e.cle}/${s.id}`]])}
    <h1 class="ee-titre">${pastille(s)}${esc(s.nom)} · ${esc(e.nom)}</h1>
    <p class="ee-sous">Choisissez une activité.</p>
    <div class="cartes">${carteSite(e, s)}</div>`;
}

// ---------- Vue d'une activité ----------
function activiteHtml(e, s, a) {
  const tete = `${filAriane([["Tous les élèves", "accueil"], [e.nom, `e/${e.cle}`], [s.nom, `s/${e.cle}/${s.id}`], [a.nom, `a/${e.cle}/${s.id}/${a.id}`]])}
    <h1 class="ee-titre">${pastille(s)}${esc(a.nom)}</h1>
    <p class="ee-sous">${esc(e.nom)} · ${esc(s.nom)}${(e.prog[s.id] || {}).maj ? ` · dernière mise à jour ${esc(dateFr(e.prog[s.id].maj))}` : ""}</p>`;
  const cle = s.id + "/" + a.id;
  const vues = {
    "routinesite/probabilites": () => routineHtml(e, "probabilites"),
    "routinesite/technologie": () => routineHtml(e, "technologie"),
    "routinesite/quantique": () => routineHtml(e, "quantique"),
    "routinesite/ses": () => routineHtml(e, "ses"),
    "routinesite/geopolitique": () => routineHtml(e, "geopolitique"),
    "routinesite/ia": () => routineHtml(e, "ia"),
    ...Object.fromEntries(MATIERES_PARCOURS.map(m => ["routinesite/" + m.cle, () => routineHtml(e, m.cle)])),
    "routinesite/maximum": () => maximumHtml(e),
    "routinesite/parole": () => paroleHtml(e),
    "routinesite/articulation": () => articulationHtml(e),
    "routinesite/chinois": () => chinoisHtml(e),
    "routinesite/coreen": () => coreenHtml(e),
    "mathsite/evaluations": () => evaluationsHtml(e),
    "mathsite/examen": () => examenHtml(e),
    "mathsite/defis": () => defisHtml(e),
    "mathsite/patterns": () => patHtml(e),
    "mathsite/am-quiz": () => amQuizHtml(e),
    "mathsite/am-exos": () => amExosHtml(e),
    "iasite/etapes": () => etapesHtml(e),
    "quantumsite/fiches": () => fichesHtml(e),
    "morphosite/projets": () => projetsHtml(e),
    "morphosite/defis-mo": () => defisMoHtml(e)
  };
  return tete + (vues[cle] ? vues[cle]() : quizHtml(e, s.id, QUIZ_FILTRES[cle]));
}
const vide = texte => `<div class="bloc-ee"><p class="aide" style="margin:0">${texte}</p></div>`;
const erreurBloc = cle => D.erreurs[cle] ? `<div class="bloc-ee"><p class="erreur" style="margin:0">${esc(D.erreurs[cle])}</p></div>` : "";
const lecture = `<p class="small">Résultats enregistrés par le site sous le code ZF de l'élève (meilleur score). Pas d'action enseignant pour ces jeux.</p>`;
const classeNote = n20 => n20 >= 14 ? "note-bonne" : n20 >= 10 ? "note-moyenne" : "note-faible";

// RoutineSite : grille des jours + corrections de Claude
const appelRemise = (empreinte, nom, routine, jour) => {
  const j = jour === "tous" ? "'tous'" : jour;
  if (routine === "articulation") return `reinitArt('${empreinte}','${esc(nom)}',${j})`;
  if (routine === "chinois") return `reinitZh('${empreinte}','${esc(nom)}',${j})`;
  if (routine === "coreen") return `reinitKo('${empreinte}','${esc(nom)}',${j})`;
  return routine === "parole" ? `reinitParole('${empreinte}','${esc(nom)}',${j})` : `remettre('${empreinte}','${esc(nom)}','${routine}',${j})`;
};
function grilleJours(e, routine) {
  if (!e.etats.length) return vide("Aucun jour fait pour l'instant.");
  return e.etats.map(x => {
    const faits = new Map(((x.jours || {})[routine] || []).map(j => [j.n, j.date]));
    const nom = nomEleve(x);
    const cases = Array.from({ length: TOTAUX[routine] }, (_, i) => {
      const n = i + 1;
      return faits.has(n)
        ? `<button class="case fait" title="Jour ${n} fait le ${esc(dateFr(faits.get(n)))} — cliquer pour remettre à « non fait »" onclick="${appelRemise(x.empreinte, nom, routine, n)}">${n}</button>`
        : `<button class="case" disabled title="Jour ${n} : non fait">${n}</button>`;
    }).join("");
    return `<div class="bloc-ee"><h2 class="grille-titre"><span>Jours faits : ${faits.size}/${TOTAUX[routine]}${e.etats.length > 1 ? ` <small class="small">(${esc(nomClasse(x.classe))})</small>` : ""}</span>
      <span class="small">${FICHIERS[routine] ? `<button class="lien" onclick="choisir('o/catalogue')">Exercices et corrigés</button>` : ""}${faits.size ? ` · <button class="lien" onclick="${appelRemise(x.empreinte, nom, routine, "tous")}">Tout remettre à « non fait »</button>` : ""}</span></h2>
      <p class="small" style="margin:0 0 8px">Une case verte est un jour fait. Cliquez dessus pour la remettre à « non fait » : l'élève devra refaire ce jour.</p>
      <div class="grille">${cases}</div></div>`;
  }).join("");
}
function routineHtml(e, routine) {
  const env = e.envois.filter(x => x.routine === routine);
  const aRelire = env.filter(x => x.statut === "corrige" && !x.valideLe).length;
  return grilleJours(e, routine) + `<div class="bloc-ee ecrit-ens"><h2>Corrections de Claude</h2>
    <p class="small">Chaque envoi est corrigé automatiquement par Claude d'après le corrigé du jour. Modifiez le texte ou le score puis « Enregistrer » : l'élève voit votre version, marquée « relue par ton enseignant ».</p>
    ${D.erreurs.envois ? `<p class="erreur">${esc(D.erreurs.envois)}</p>` : env.length ? `<p class="aide">${pluriel(env.length, "envoi")} · ${aRelire} correction${aRelire > 1 ? "s" : ""} pas encore relue${aRelire > 1 ? "s" : ""}.</p>${env.slice().reverse().map(envoiHtml).join("")}` : `<p class="aide">Aucun envoi pour l'instant.</p>`}</div>`;
}
// Routine « maximum » : corrigée par la page elle-même. Le serveur garde la première note de chaque jour (« 5/6 » collège, « 8/10 » lycée).
const notesMaximum = e => e.etats.flatMap(x => ((x.jours || {}).maximum || []).filter(j => /^\d+\/\d+$/.test(j.quiz || "")).map(j => ({ ...j, justes: +j.quiz.split("/")[0], total: +j.quiz.split("/")[1] })))
  .sort((a, b) => a.n - b.n);
function maximumHtml(e) {
  const l = notesMaximum(e), titres = ((D.catalogue || {}).maximum || { jours: [] }).jours;
  const moy = l.length ? l.reduce((s, x) => s + 20 * x.justes / x.total, 0) / l.length : null;
  return grilleJours(e, "maximum") + `<div class="bloc-ee"><h2>Notes${moy != null ? ` · moyenne <span class="${classeNote(moy)}">${virgule(moy)} / 20</span>` : ""}</h2>
    <p class="small">Première note obtenue chaque jour, corrigée par la page : sur 6 au niveau collège, sur 10 au niveau lycée. Si l'élève recommence, cette première note reste ; remettez le jour à « non fait » pour en enregistrer une nouvelle.</p>
    ${l.length ? `<div class="defile"><table class="tab-ee"><tr><th>Jour</th><th>Séance</th><th>Note</th><th>Fait le</th><th></th></tr>
    ${l.map(x => `<tr><td>${x.n}</td><td>${esc((titres.find(j => j.n === x.n) || {}).titreTxt || "")}</td><td><span class="${classeNote(20 * x.justes / x.total)}">${x.justes} / ${x.total}</span></td><td>${esc(dateFr(x.date))}</td>
      <td><a class="lien" href="corrige.html?r=maximum&j=${x.n}" target="_blank" rel="noopener">Questions et corrigé</a></td></tr>`).join("")}</table></div>` : `<p class="aide">Aucune note pour l'instant.</p>`}</div>`;
}
async function remettre(empreinte, nom, routine, jour) {
  const quoi = jour === "tous" ? `tous les jours de « ${NOMS_ALL[routine]} »` : `le jour ${jour} de « ${NOMS_ALL[routine]} »`;
  if (!confirm(`Remettre ${quoi} à « non fait » pour ${nom} ?`)) return;
  try { await appelerSuivi("/admin/reinitialiser", { motdepasse: lireMdp(), empreinte, routine, jour }); }
  catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    alert("Échec : " + e.message); return;
  }
  await recharger(`✓ ${nom} : ${quoi} remis à « non fait ».`);
}

// ---------- Probabilités et Technologie : corrections de Claude ----------
const STATUTS = {
  corrige: ["corrige", "corrigé"], en_cours: ["attente", "correction en cours"], echec: ["probleme", "échec de la correction"],
  non_configure: ["probleme", "correction non configurée"], echec_depot: ["probleme", "dépôt privé inaccessible"]
};
const idEnvoi = cle => cle.replace(/[^a-z0-9]/gi, "_");
function envoiHtml(e) {
  const [cls, lib] = STATUTS[e.statut] || ["probleme", e.statut];
  const c = e.correction || {}, auto = e.correctionAuto || {};
  const id = idEnvoi(e.cle);
  return `<div class="seance-p" id="env-${id}">
    <h3>Jour ${e.jour} · essai ${e.essai || 1}<small>${esc(dateFr(e.date))}</small>
      <span class="statut ${cls}">${esc(lib)}${e.valideLe ? " · relue" : ""}</span></h3>
    <p class="small"><a class="lien" href="corrige.html?r=${e.routine}&j=${e.jour}" target="_blank" rel="noopener">Énoncés et corrigé du jour</a>${e.erreur ? ` · ${esc(e.erreur)}` : ""}</p>
    ${auto.aVerifier ? `<p class="alerte">⚠ Claude signale : ${esc(auto.aVerifier)}</p>` : ""}
    ${e.quiz ? `<p class="small">Quiz du jour : <b>${esc(e.quiz)}</b></p>` : ""}
    <h4>Réponses de l'élève</h4>
    ${(e.reponses || []).map((r, i) => `<pre><b>Exercice ${i + 1} :</b> ${esc(r)}</pre>`).join("")}
    <h4>Correction affichée à l'élève</h4>
    ${(c.questions || auto.questions || []).length ? `<p class="small">${(c.questions || auto.questions).map(q => `Ex. ${q.exercice}·${esc(q.question)} : ${esc(q.verdict)}`).join(" · ")}</p>` : ""}
    <p class="score-ligne">Réponses justes : <input type="number" step="0.5" min="0" id="j-${id}" value="${c.justes ?? ""}"> sur <input type="number" min="1" id="t-${id}" value="${c.total ?? ""}"></p>
    <textarea class="texte-corr" id="x-${id}" placeholder="${e.statut === "en_cours" ? "Correction en cours… (vous pouvez aussi l'écrire vous-même)" : "Texte de correction"}">${esc(c.texte || "")}</textarea>
    <div class="barre">
      <button class="btn" onclick="enregistrerEnvoi('${e.cle}')">Enregistrer</button>
      <button class="btn btn--secondaire" onclick="relancerEnvoi('${e.cle}')">Redemander à Claude</button>
      <button class="lien" onclick="supprimerEnvoi('${e.cle}')">Supprimer</button>
    </div></div>`;
}
async function action(route, corps, ok, cible) {
  try { await appelerSuivi(route, { motdepasse: lireMdp(), ...corps }, 20000); }
  catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    alert("Échec : " + e.message); return;
  }
  await recharger(ok, cible);
}
function enregistrerEnvoi(cle) {
  const id = idEnvoi(cle);
  return action("/admin/reponses/modifier", { cle, texte: document.getElementById("x-" + id).value,
    justes: document.getElementById("j-" + id).value, total: document.getElementById("t-" + id).value }, "✓ Correction enregistrée : l'élève voit votre version.", "env-" + id);
}
function relancerEnvoi(cle) {
  if (!confirm("Redemander une correction à Claude pour cet envoi ? La correction actuelle sera remplacée quand la nouvelle arrivera.")) return;
  return action("/admin/reponses/relancer", { cle }, "✓ Correction redemandée à Claude (quelques minutes).", "env-" + idEnvoi(cle));
}
function supprimerEnvoi(cle) {
  if (!confirm("Supprimer cet envoi du suivi ? (Le fichier reste dans le dépôt privé.)")) return;
  return action("/admin/reponses/supprimer", { cle }, "✓ Envoi supprimé.");
}

// ---------- MathSite : évaluations ----------
function evaluationsHtml(e) {
  if (D.erreurs.mathsite) return erreurBloc("mathsite");
  const l = evaluationsDe(e);
  if (!l.length) return vide("Cet élève n'est inscrit dans aucune classe des évaluations MathSite.");
  const notees = l.filter(x => x.sur20 != null);
  const moy = notees.length ? notees.reduce((s, x) => s + x.sur20, 0) / notees.length : null;
  return `<div class="bloc-ee"><h2>Notes${moy != null ? ` · moyenne <span class="${classeNote(moy)}">${virgule(moy)} / 20</span>` : ""}</h2>
    <p class="small">${notees.length} évaluation${notees.length > 1 ? "s" : ""} notée${notees.length > 1 ? "s" : ""} sur ${l.length}. Pour faire corriger les copies reçues : <button class="lien" onclick="choisir('o/mathsite')">Évaluations MathSite : corriger, créer, imprimer</button>.</p>
    <div class="defile"><table class="tab-ee"><tr><th>Date</th><th>Évaluation</th><th>Note</th><th>Commentaire</th><th>Copie</th></tr>
    ${l.map(x => `<tr><td>${esc(jourFr(x.ev.date))}</td><td>${esc(x.ev.titre)}<br><small class="small">${esc(x.ev.chapitre || "")}${x.ev.chapitre ? " · " : ""}${esc(nomClasse(x.classe))}</small></td>
      <td>${x.sur20 != null ? `<span class="${classeNote(x.sur20)}">${virgule(x.sur20)} / 20</span><br><small class="small">${virgule(x.note.note)} / ${x.ev.total}</small>` : `<span class="small">pas de note</span>`}</td>
      <td class="small">${esc((x.note && x.note.commentaire) || "")}</td>
      <td>${x.note ? `<button class="lien" onclick="voirCopie('${x.annee}','${x.classe}','${x.ev.id}','${x.emp}')">Voir</button> · <button class="lien" onclick="imprimerCopie('${x.annee}','${x.classe}','${x.ev.id}','${x.emp}')">Imprimer</button>` : ""}</td></tr>`).join("")}</table></div></div>`;
}

// ---------- MathSite : examen FFJM ----------
const EX_STATUTS = {
  pret: ["corrige", "retour prêt"], en_cours: ["attente", "retour en cours"], echec: ["probleme", "échec du retour de Claude"],
  non_configure: ["probleme", "retour non configuré"]
};
const EX_VERDICTS = { bravo: "Bravo", a_refaire: "À refaire" };
function examenHtml(e) {
  if (D.erreurs.examen) return erreurBloc("examen");
  const l = copiesRendues(e);
  if (!l.length) return examenGrilleHtml(e) + vide("Aucune copie pour l'instant. Elles apparaissent ici dès que l'élève rend un sujet (MathSite > DM > Pratiquer > Préparations aux concours).");
  const bravo = e.examen.filter(c => c.statut === "bravo").length;
  return examenGrilleHtml(e) + `<div class="bloc-ee ecrit-ens"><h2>${pluriel(l.length, "copie rendue", "copies rendues")} · ${bravo} sujet${bravo > 1 ? "s" : ""} réussi${bravo > 1 ? "s" : ""}</h2>
    <p class="small">Énoncés, réponses et méthodes : <button class="lien" onclick="choisir('o/ffjm')">Examen FFJM : sujets et corrigés</button>.</p>
    <p class="small">Le verdict (Bravo / À refaire) est donné tout de suite par le serveur ; Claude rédige ensuite le retour. « Redemander à Claude » relance le retour du dernier essai d'un sujet ; « Valider comme juste » transforme le dernier essai en Bravo (réponse juste écrite autrement).</p>
    ${l.map(examenEssaiHtml).join("")}</div>`;
}
// Grille des 21 sujets de la classe de l'élève : vert = réussi (du premier coup ou refait), orange = encore à refaire,
// sans couleur = pas encore rendu. Titres lus dans les sujets servis par le Worker (même source que l'outil « sujets et corrigés »).
function classeExamen(e) {
  const c = e.examen.find(x => FFJM_NOMS[x.classe]);
  return c ? c.classe : Object.keys(FFJM_NOMS).find(k => e.classes.has(k)) || null;
}
function etatSujet(e, classe, n) {
  const c = e.examen.find(x => x.classe === classe && x.n === n);
  const rendus = c ? c.essais.filter(x => x.fin) : [];
  if (!rendus.length) return { etat: c && c.essais.length ? "en-cours" : "non-fait", rendus, c };
  return { etat: c.statut === "bravo" ? "fait" : "a-refaire", rendus, c };
}
function examenGrilleHtml(e) {
  const classe = classeExamen(e);
  if (!classe) return "";
  const d = SUJETS && SUJETS.classes && SUJETS.classes[classe];
  if (!d) {
    if (!SUJETS) setTimeout(chargerSujetsGrille, 0);
    return `<div class="bloc-ee" id="ex-grille"><p class="aide" style="margin:0">${SUJETS ? `Titres des sujets de ${esc(FFJM_NOMS[classe])} indisponibles.` : "Chargement des sujets…"}</p></div>`;
  }
  const aujourdhui = new Date().toISOString().slice(0, 10);
  const compte = { fait: 0, "a-refaire": 0 };
  const cases = d.problemes.slice().sort((a, b) => a.n - b.n).map(p => {
    const s = etatSujet(e, classe, p.n);
    compte[s.etat] = (compte[s.etat] || 0) + 1;
    const dernier = s.rendus.slice(-1)[0];
    const essais = s.rendus.length > 1 ? ` · ${s.rendus.length} essais` : "";
    const lib = { fait: s.rendus.length > 1 ? "Refait avec succès" : "Réussi", "a-refaire": "À refaire", "en-cours": "Commencé, pas encore rendu",
      "non-fait": p.ouverture > aujourdhui ? `Pas encore ouvert (le ${jourFr(p.ouverture)})` : "Pas encore fait" }[s.etat];
    const info = `n°${p.n} · ${p.titre} — ${lib}${essais}${dernier ? ` · dernier rendu le ${dateFr(dernier.fin)}` : ""}`;
    const corps = `<b>n°${p.n}</b><span>${esc(p.titre)}</span>${s.etat === "fait" || s.etat === "a-refaire" ? `<small>${esc(lib)}${esc(essais)}</small>` : ""}`;
    return dernier
      ? `<button type="button" class="sujet ${s.etat}" title="${esc(info)} — voir la copie" onclick="examenVoirCopie('${s.c.cle}', ${dernier.essai})">${corps}</button>`
      : `<div class="sujet ${s.etat}${p.ouverture > aujourdhui ? " futur" : ""}" title="${esc(info)}">${corps}</div>`;
  }).join("");
  return `<div class="bloc-ee" id="ex-grille"><h2 class="grille-titre"><span>Sujets réussis : ${compte.fait}/${d.problemes.length}${compte["a-refaire"] ? ` · <span class="ex-orange">${compte["a-refaire"]} à refaire</span>` : ""} <small class="small">(${esc(FFJM_NOMS[classe])})</small></span>
      <span class="small"><button class="lien" onclick="choisir('o/ffjm')">Sujets et corrigés</button></span></h2>
    <p class="small" style="margin:0 0 8px"><span class="ex-leg fait"></span> réussi ou refait avec succès · <span class="ex-leg a-refaire"></span> encore à refaire · <span class="ex-leg"></span> pas encore fait. Cliquez un sujet coloré pour voir la dernière copie.</p>
    <div class="grille-sujets">${cases}</div></div>`;
}
async function chargerSujetsGrille() {
  if (SUJETS || CHARGE_SUJETS) return;
  CHARGE_SUJETS = true;
  try { SUJETS = await appelerSuivi("/admin/examen/sujets", { motdepasse: lireMdp() }, 25000); }
  catch (err) {
    if (err.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    const z = document.getElementById("ex-grille");
    if (z) z.innerHTML = `<p class="erreur" style="margin:0">${esc(erreurRoute(err, "/admin/examen/sujets"))} <button class="lien" onclick="CHARGE_SUJETS=false;chargerSujetsGrille()">Réessayer</button></p>`;
    return;
  } finally { CHARGE_SUJETS = false; }
  const p = CHOIX.split("/");
  if (p[0] === "a" && p[3] === "examen") { const y = window.scrollY; dessinerPanneau(); window.scrollTo(0, y); }
}
function examenVoirCopie(cle, essai) {
  const z = document.getElementById(`env-${idEnvoi(cle)}-${essai}`);
  if (z) { z.scrollIntoView({ block: "start", behavior: "smooth" }); z.classList.add("eclair"); setTimeout(() => z.classList.remove("eclair"), 1600); }
}
function examenEssaiHtml(e) {
  const c = e.copie, r = e.retour || {};
  const [cls, lib] = EX_STATUTS[r.statut] || ["probleme", r.statut || "pas de retour"];
  const dernier = c.essais.filter(x => x.fin).slice(-1)[0] === c.essais.find(x => x.essai === e.essai && x.fin);
  const liste = t => (t || []).map(x => `<li>${esc(x)}</li>`).join("");
  return `<div class="seance-p" id="env-${idEnvoi(c.cle)}-${e.essai}">
    <h3>${c.classe === "5e" ? "5e" : "Seconde"} · sujet n°${c.n} · essai ${e.essai}<small>${esc(dateFr(e.fin))}</small>
      <span class="statut ${e.verdict === "bravo" ? "corrige" : "attente"}">${esc(EX_VERDICTS[e.verdict] || e.verdict || "")}${e.valideParEnseignant ? " · validé par vous" : ""}</span>
      <span class="statut ${cls}">${esc(lib)}</span></h3>
    ${e.auto ? `<p class="small">Copie rendue automatiquement à la fin des 20 minutes.</p>` : ""}
    ${r.erreur ? `<p class="small">Erreur : ${esc(r.erreur)}</p>` : ""}
    ${r.aVerifier ? `<p class="alerte">⚠ Claude signale : ${esc(r.aVerifier)}</p>` : ""}
    <h4>Réponse de l'élève</h4><pre>${esc(e.reponse || "(vide)")}</pre>
    <h4>Raisonnement</h4><pre>${esc(e.raisonnement || "(vide)")}</pre>
    ${r.statut === "pret" ? `<h4>Retour affiché à l'élève</h4><pre>${esc(r.texte || "")}</pre>
      ${r.erreurs ? `<p class="small"><b>Erreurs :</b> ${esc(r.erreurs)}</p>` : ""}
      ${(r.pistes || []).length ? `<p class="small"><b>Pistes :</b></p><ul class="small">${liste(r.pistes)}</ul>` : ""}` : ""}
    ${dernier ? `<div class="barre">
      <button class="btn btn--secondaire" onclick="examenRelancer('${c.cle}', ${e.essai})">Redemander à Claude</button>
      ${e.verdict !== "bravo" ? `<button class="lien" onclick="examenValider('${c.cle}', ${e.essai})">Valider comme juste</button>` : ""}
    </div>` : ""}</div>`;
}
function examenRelancer(cle, essai) {
  if (!confirm("Redemander à Claude le retour de cette copie ? Le retour actuel sera remplacé quand le nouveau arrivera (quelques minutes).")) return;
  return action("/admin/examen/relancer", { cle }, "✓ Retour redemandé à Claude (quelques minutes). L'élève le verra en rouvrant le sujet.", `env-${idEnvoi(cle)}-${essai}`);
}
function examenValider(cle, essai) {
  if (!confirm("Valider cette copie comme juste ? Le dernier essai devient un Bravo et Claude rédige un nouveau retour.")) return;
  return action("/admin/examen/valider", { cle }, "✓ Copie validée : Bravo, nouveau retour demandé à Claude.", `env-${idEnvoi(cle)}-${essai}`);
}

// ---------- MathSite : défis chronométrés FFJM (jeu, sur l'appareil puis le serveur) ----------
const duree = sec => { sec = Number(sec) || 0; return sec ? (Math.floor(sec / 60) ? Math.floor(sec / 60) + " min " : "") + (sec % 60) + " s" : "—"; };
function defisHtml(e) {
  if (D.erreurs.progres) return erreurBloc("progres");
  const l = defisDe(e);
  if (!l.length) return vide("Aucun défi chronométré tenté pour l'instant.");
  return `<div class="bloc-ee"><h2>${l.filter(x => x.ok).length} défi(s) réussi(s) sur ${l.length} tenté(s)</h2>${lecture}
    <div class="defile"><table class="tab-ee"><tr><th>Défi</th><th>Résultat</th><th>Temps</th><th>Essais</th><th>Date</th></tr>
    ${l.map(x => `<tr><td>${esc(x.titre)}</td><td>${x.ok ? `<span class="note-bonne">réussi</span>` : `<span class="small">pas encore</span>`}</td><td>${esc(duree(x.sec))}</td><td>${x.essais ?? "—"}</td><td>${esc(jourFr(x.date))}</td></tr>`).join("")}</table></div></div>`;
}

// ---------- MathSite : quiz des patterns FFJM (corrigés par le serveur) ----------
// Noms courts des 26 patterns : mêmes numéros que MathSite concours/quiz-patterns.js et methodes-raisonnement.html.
const PAT_NOMS = ["Maximum ou minimum", "Dénombrer sans oubli ni doublon", "Compter pas à pas", "Écrire et lire les nombres",
  "Les chiffres d'un nombre", "Cryptarithmes", "Divisibilité, premiers, PPCM", "Cycles, restes, calendrier",
  "Répéter ou remonter une transformation", "Équations en nombres entiers", "Sommes remarquables", "Mettre en équation, systèmes",
  "Proportions, pourcentages", "Ce qui ne change pas", "Mouvements, vitesses, horloges", "Logique des énoncés",
  "Grilles et placements", "Parcours et coloriages", "Positions, coups et jeux", "Partages et pavages", "Aires et périmètres",
  "Cercles, tangentes, chemins", "Figures inscrites", "Solides, dés et patrons", "Géométrie du triangle", "Probabilités"];
const patNom = n => n ? `${n}. ${PAT_NOMS[n - 1] || ""}` : "—";
function patHtml(e) {
  if (D.erreurs.pat) return erreurBloc("pat");
  const l = e.pat.slice().reverse();
  if (!l.length) return vide("Aucun quiz des patterns rendu pour l'instant (MathSite > Archives du concours > Quiz des patterns).");
  const meilleurs = {};
  l.forEach(x => { if (!meilleurs[x.annee] || x.pourcent > meilleurs[x.annee].pourcent) meilleurs[x.annee] = x; });
  const reussis = Object.values(meilleurs).filter(x => x.pourcent >= 75).length;
  return `<div class="bloc-ee"><h2>${pluriel(l.length, "essai")} · ${pluriel(Object.keys(meilleurs).length, "année")} · ${reussis} à 75 % ou plus</h2>
    <p class="small">Corrigés par le serveur dès « Terminé ». L'élève voit son score et les problèmes à revoir, jamais les patterns attendus. Le mur des réussites reçoit une ligne par année, dès 75 % de bons patterns.</p>
    <div class="defile"><table class="tab-ee"><tr><th>Date</th><th>Quiz</th><th>Score</th><th>Mur</th><th></th></tr>
    ${l.map(x => `<tr><td>${esc(dateFr(x.date))}</td><td>Quarts de finale ${x.annee}</td>
      <td><span class="${x.pourcent >= 75 ? "note-bonne" : x.pourcent >= 50 ? "note-moyenne" : "note-faible"}">${x.justes} / ${x.total}</span> <small class="small">(${x.pourcent} %)</small></td>
      <td>${x.mur ? "publié" : `<span class="small">—</span>`}</td>
      <td><button class="lien" onclick="patOuvrir('${x.cle}')">Détail</button> · <button class="lien" onclick="patSupprimer('${x.cle}')">Supprimer</button></td></tr>`).join("")}</table></div>
    ${l.map(x => `<details class="seance-p" id="pat-${idEnvoi(x.cle)}"><summary><b>Quarts de finale ${x.annee}</b> · ${x.justes} / ${x.total} <small class="small">${esc(dateFr(x.date))}</small></summary>
      <div class="defile">${patDetailHtml(x)}</div></details>`).join("")}</div>`;
}
function patDetailHtml(x) {
  const nums = Object.keys(x.attendus || {});
  return `<table class="tab-ee"><tr><th>Problème</th><th>Choix de l'élève</th><th>Patterns acceptés</th><th></th></tr>
    ${nums.map(n => { const ok = !(x.faux || []).includes(n); return `<tr><td>${esc(n)} · ${esc((x.titres || {})[n] || "")}</td>
      <td>${esc(patNom((x.rep || {})[n]))}</td><td class="small">${(x.attendus[n] || []).map(p => esc(patNom(p))).join("<br>")}</td>
      <td>${ok ? `<span class="note-bonne">✓</span>` : `<span class="note-faible">✗</span>`}</td></tr>`; }).join("")}</table>`;
}
function patOuvrir(cle) { const z = document.getElementById("pat-" + idEnvoi(cle)); if (z) { z.open = true; z.scrollIntoView({ block: "start" }); } }
function patSupprimer(cle) {
  if (!confirm("Supprimer cet essai du suivi ? (Une réussite déjà publiée reste sur le mur.)")) return;
  return action("/admin/pat/supprimer", { cle }, "✓ Essai supprimé.");
}

// ---------- MathSite : autres matières ----------
const AM_NOMS = { maths: "Maths", svt: "SVT", latin: "Latin" };
const AM_STATUTS = { ...STATUTS, en_retard: ["probleme", "correction en retard"] };
function amQuizHtml(e) {
  if (D.erreurs.am) return erreurBloc("am");
  const qs = e.amQuiz;
  if (!qs.length) return vide("Aucun quiz pour l'instant (MathSite > Pratiquer > Préparations aux autres matières).");
  const moy = qs.reduce((a, q) => a + q.note, 0) / qs.length;
  return `<div class="bloc-ee"><h2>${pluriel(qs.length, "quiz", "quiz")} · moyenne <span class="${classeNote(moy)}">${virgule(moy)} / 20</span></h2>
    <p class="small">Les quiz se corrigent tout seuls ; leur note est gardée ici.</p>
    <div class="defile"><table class="tab-ee"><tr><th>Date</th><th>Quiz</th><th>Score</th><th>Note</th><th>Questions ratées</th><th></th></tr>
    ${qs.slice().reverse().map(q => `<tr><td>${esc(dateFr(q.date))}</td><td>${esc(AM_NOMS[q.matiere] || q.matiere)} ${q.quiz} <small class="small">${esc(q.titre || "")}</small></td>
      <td>${q.justes} / ${q.total}</td><td><span class="${classeNote(q.note)}">${virgule(q.note)} / 20</span></td><td>${q.erreurs && q.erreurs.length ? q.erreurs.join(", ") : "aucune"}</td>
      <td><button class="lien" onclick="amSupprimer('${q.cle}')">Supprimer</button></td></tr>`).join("")}</table></div></div>`;
}
function amExosHtml(e) {
  if (D.erreurs.am) return erreurBloc("am");
  const l = e.amExos;
  if (!l.length) return vide("Aucun exercice rendu pour l'instant.");
  const aRelire = l.filter(x => x.statut === "corrige" && !x.valideLe).length;
  return `<div class="bloc-ee ecrit-ens"><h2>${pluriel(l.length, "exercice rendu", "exercices rendus")} · ${aRelire} correction${aRelire > 1 ? "s" : ""} pas encore relue${aRelire > 1 ? "s" : ""}</h2>
    <p class="small">Chaque exercice est corrigé par Claude (note sur 20, points forts, manquements). Changez la note ou le texte puis « Enregistrer » : l'élève voit votre version, marquée « relue par ton professeur ».</p>
    ${l.slice().reverse().map(amExerciceHtml).join("")}</div>`;
}
function amExerciceHtml(e) {
  const [cls, lib] = AM_STATUTS[e.statut] || ["probleme", e.statut];
  const c = e.correction || {}, auto = e.correctionAuto || {};
  const id = idEnvoi(e.cle);
  const liste = t => (t || []).map(x => `<li>${esc(x)}</li>`).join("");
  return `<div class="seance-p" id="env-${id}">
    <h3>${esc(AM_NOMS[e.matiere] || e.matiere)} · exercice ${e.exercice} · essai ${e.essai || 1}<small>${esc(dateFr(e.date))}</small>
      <span class="statut ${cls}">${esc(lib)}${e.valideLe ? " · relue" : ""}</span></h3>
    <p class="small">${esc(e.titre || "")}${e.erreur ? ` · ${esc(e.erreur)}` : ""}</p>
    ${auto.aVerifier ? `<p class="alerte">⚠ Claude signale : ${esc(auto.aVerifier)}</p>` : ""}
    <h4>Réponse de l'élève</h4><pre>${esc(e.reponse || "")}</pre>
    ${e.statut === "corrige" ? `<h4>Correction affichée à l'élève</h4>
      ${(c.questions || []).length ? `<p class="small">${c.questions.map(q => `Q${esc(q.question)} : ${esc(q.verdict)}`).join(" · ")}</p>` : ""}
      ${(c.pointsForts || []).length ? `<p class="small"><b>Réussi :</b></p><ul class="small">${liste(c.pointsForts)}</ul>` : ""}
      ${(c.manquements || []).length ? `<p class="small"><b>Manque :</b></p><ul class="small">${liste(c.manquements)}</ul>` : ""}` : ""}
    <p class="score-ligne">Note : <input type="number" step="0.5" min="0" max="20" id="n-${id}" value="${c.note ?? ""}"> / 20</p>
    <textarea class="texte-corr" id="x-${id}" placeholder="${e.statut === "en_cours" ? "Correction en cours… (vous pouvez aussi l'écrire vous-même)" : "Texte de correction"}">${esc(c.texte || "")}</textarea>
    <div class="barre">
      <button class="btn" onclick="amEnregistrer('${e.cle}')">Enregistrer</button>
      <button class="btn btn--secondaire" onclick="amRelancer('${e.cle}')">Redemander à Claude</button>
      <button class="lien" onclick="amSupprimer('${e.cle}')">Supprimer</button>
    </div></div>`;
}
function amEnregistrer(cle) {
  const id = idEnvoi(cle);
  return action("/admin/am/modifier", { cle, texte: document.getElementById("x-" + id).value, note: document.getElementById("n-" + id).value },
    "✓ Correction enregistrée : l'élève voit votre version.", "env-" + id);
}
function amRelancer(cle) {
  if (!confirm("Redemander une correction à Claude pour cet exercice ? La correction actuelle sera remplacée quand la nouvelle arrivera.")) return;
  return action("/admin/am/relancer", { cle }, "✓ Correction redemandée à Claude (quelques minutes).", "env-" + idEnvoi(cle));
}
function amSupprimer(cle) {
  if (!confirm("Supprimer cette note du suivi ? (Un exercice reste dans le dépôt privé.)")) return;
  return action("/admin/am/supprimer", { cle }, "✓ Supprimé.");
}

// ---------- MorphoSite : défis corrigés par Claude ----------
function defisMoHtml(e) {
  if (D.erreurs.defisMo) return erreurBloc("defisMo");
  const l = e.defisMo;
  if (!l.length) return vide("Aucun défi rendu pour l'instant (MorphoSite > fin de chaque projet).");
  const aRelire = l.filter(x => x.statut === "corrige" && !x.valideLe).length;
  return `<div class="bloc-ee ecrit-ens"><h2>${pluriel(l.length, "défi rendu", "défis rendus")} · ${aRelire} correction${aRelire > 1 ? "s" : ""} pas encore relue${aRelire > 1 ? "s" : ""}</h2>
    <p class="small">Chaque défi (texte + liens) est corrigé par Claude : note sur 20, critères, pistes. Changez la note ou le texte puis « Enregistrer » : l'élève voit votre version.</p>
    ${l.slice().reverse().map(defiMoHtml).join("")}</div>`;
}
function defiMoHtml(e) {
  const [cls, lib] = AM_STATUTS[e.statut] || ["probleme", e.statut];
  const c = e.correction || {}, auto = e.correctionAuto || {};
  const id = idEnvoi(e.cle);
  const liste = t => (t || []).map(x => `<li>${esc(x)}</li>`).join("");
  return `<div class="seance-p" id="env-${id}">
    <h3>Défi ${e.defi} · essai ${e.essai || 1}<small>${esc(dateFr(e.date))}</small>
      <span class="statut ${cls}">${esc(lib)}${e.valideLe ? " · relu" : ""}</span></h3>
    <p class="small">${esc(e.titre || "")}${e.erreur ? ` · ${esc(e.erreur)}` : ""}</p>
    ${auto.aVerifier ? `<p class="alerte">⚠ Claude signale : ${esc(auto.aVerifier)}</p>` : ""}
    <h4>Travail de l'élève</h4><pre>${esc(e.reponse || "")}</pre>
    ${(e.liens || []).length ? `<p class="small"><b>Liens :</b></p><ul class="small">${(e.liens).map(u => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(u)}</a></li>`).join("")}</ul>` : ""}
    ${e.statut === "corrige" ? `<h4>Correction affichée à l'élève</h4>
      ${(c.criteres || []).length ? `<p class="small">${c.criteres.map(q => `${esc(q.critere)} : ${esc(q.points)}/${esc(q.sur)}`).join(" · ")}</p>` : ""}
      ${(c.pointsForts || []).length ? `<p class="small"><b>Réussi :</b></p><ul class="small">${liste(c.pointsForts)}</ul>` : ""}
      ${(c.pistes || []).length ? `<p class="small"><b>Pistes :</b></p><ul class="small">${liste(c.pistes)}</ul>` : ""}
      ${(c.liensLus || []).length ? `<p class="small"><b>Liens lus par Claude :</b></p><ul class="small">${liste(c.liensLus)}</ul>` : ""}` : ""}
    <p class="score-ligne">Note : <input type="number" step="0.5" min="0" max="20" id="n-${id}" value="${c.note ?? ""}"> / 20</p>
    <textarea class="texte-corr" id="x-${id}" placeholder="${e.statut === "en_cours" ? "Correction en cours… (vous pouvez aussi l'écrire vous-même)" : "Texte de correction"}">${esc(c.texte || "")}</textarea>
    <div class="barre">
      <button class="btn" onclick="defiMoEnregistrer('${e.cle}')">Enregistrer</button>
      <button class="btn btn--secondaire" onclick="defiMoRelancer('${e.cle}')">Redemander à Claude</button>
      <button class="lien" onclick="defiMoSupprimer('${e.cle}')">Supprimer</button>
    </div></div>`;
}
function defiMoEnregistrer(cle) {
  const id = idEnvoi(cle);
  return action("/admin/defi/modifier", { cle, texte: document.getElementById("x-" + id).value, note: document.getElementById("n-" + id).value },
    "✓ Correction enregistrée : l'élève voit votre version.", "env-" + id);
}
function defiMoRelancer(cle) {
  if (!confirm("Redemander une correction à Claude pour ce défi ? La correction actuelle sera remplacée quand la nouvelle arrivera.")) return;
  return action("/admin/defi/relancer", { cle }, "✓ Correction redemandée à Claude (quelques minutes).", "env-" + idEnvoi(cle));
}
function defiMoSupprimer(cle) {
  if (!confirm("Supprimer ce défi du suivi ? (Il reste dans le dépôt privé.)")) return;
  return action("/admin/defi/supprimer", { cle }, "✓ Supprimé.");
}

// ---------- Quiz, fiches, étapes, projets des autres sites (lecture) ----------
function quizHtml(e, siteId, filtre) {
  if (D.erreurs.progres) return erreurBloc("progres");
  const l = quizDe(e, siteId, filtre);
  if (!l.length) return vide("Aucun quiz fait pour l'instant.");
  const sansFaute = l.filter(q => q.score === q.total).length;
  const moy = l.reduce((a, q) => a + (q.total ? q.score / q.total : 0), 0) / l.length * 20;
  return `<div class="bloc-ee"><h2>${pluriel(l.length, "quiz", "quiz")} · ${sansFaute} sans faute · moyenne <span class="${classeNote(moy)}">${virgule(moy)} / 20</span></h2>${lecture}
    <div class="defile"><table class="tab-ee"><tr><th>Quiz</th><th>Meilleur score</th><th>Sur 20</th><th>Date</th></tr>
    ${l.map(q => { const n = q.total ? q.score / q.total * 20 : 0; return `<tr><td>${esc(q.titre)}</td><td><span class="barre-p"><i style="width:${q.total ? Math.round(q.score / q.total * 100) : 0}%"></i></span>${q.score} / ${q.total}</td><td><span class="${classeNote(n)}">${virgule(n)}</span></td><td>${esc(jourFr(q.date))}</td></tr>`; }).join("")}</table></div></div>`;
}
function fichesHtml(e) {
  if (D.erreurs.progres) return erreurBloc("progres");
  const l = fichesDe(e);
  if (!l.length) return vide("Aucune fiche marquée pour l'instant.");
  return `<div class="bloc-ee"><h2>Paquets de fiches</h2>${lecture}
    <div class="defile"><table class="tab-ee"><tr><th>Paquet</th><th>« Je la connais »</th><th>Fiches vues</th></tr>
    ${l.map(x => `<tr><td>${esc(x.titre)}</td><td><span class="barre-p"><i style="width:${x.n ? Math.round(x.ok / x.n * 100) : 0}%"></i></span>${x.ok} / ${x.n}${x.n && x.ok >= x.n ? ` <span class="note-bonne">✓</span>` : ""}</td><td>${x.vues}</td></tr>`).join("")}</table></div></div>`;
}
function etapesHtml(e) {
  if (D.erreurs.progres) return erreurBloc("progres");
  const v = etapesDe(e);
  return `<div class="bloc-ee"><h2>${v.length} étape${v.length > 1 ? "s" : ""} ouverte${v.length > 1 ? "s" : ""} sur 15</h2>${lecture}
    <div class="etapes">${Array.from({ length: 15 }, (_, i) => `<span class="${v.includes(i + 1) ? "ok" : ""}">${i + 1}</span>`).join("")}</div></div>`;
}
function projetsHtml(e) {
  if (D.erreurs.progres) return erreurBloc("progres");
  const l = projetsDe(e);
  if (!l.length) return vide("Aucun projet commencé pour l'instant.");
  return `<div class="bloc-ee"><h2>${l.filter(x => x.fini).length} projet(s) fini(s) sur ${l.length} commencé(s)</h2>${lecture}
    <div class="defile"><table class="tab-ee"><tr><th>Projet</th><th>État</th><th>Étapes vues</th><th>« Devine d'abord »</th></tr>
    ${l.map(x => `<tr><td>${esc(x.titre)}</td><td>${x.fini ? `<span class="note-bonne">terminé</span>` : `<span class="small">en cours</span>`}</td><td>${x.vues}</td><td>${x.devines ? `${x.justes} juste${x.justes > 1 ? "s" : ""} sur ${x.devines}` : "—"}</td></tr>`).join("")}</table></div></div>`;
}

// ---------- Fluidité verbale : séances, notes, grille ----------
const TITRES_EX = { ex1: GRILLE.ex1.titre, ex2: GRILLE.ex2.titre };
function paroleHtml(e) {
  const l = e.seances;
  let corps;
  if (D.erreurs.parole) corps = `<p class="erreur">${esc(D.erreurs.parole)}</p>`;
  else if (!l.length) corps = `<p class="aide">Aucune séance enregistrée pour l'instant.</p>`;
  else {
    const faits = new Set(e.etats.flatMap(x => ((x.jours || {}).parole || []).map(j => Number(j.n))));
    corps = resumeParole(l) + courbeParole(l) + courbeDebit(l) + l.slice().reverse().map((s, i, liste) => seanceHtml(s, i, liste, faits)).join("");
  }
  return grilleJours(e, "parole") + `<div class="bloc-ee parole-ens" id="parole-ens"><h2>Séances et notes</h2>
    <p class="small">Chaque séance est notée et commentée automatiquement (Cloudflare Workers AI) : les notes automatiques comptent tout de suite pour l'élève. Vous pouvez les corriger et les valider. Grille et archive audio : <button class="lien" onclick="choisir('o/grille')">Grille</button> · <button class="lien" onclick="choisir('o/archive')">Archive audio</button>.</p>
    ${corps}</div>`;
}
// Même courbe que celle de l'élève dans parole.html (note ramenée sur 100, séance par séance).
function courbeParole(seances) {
  const points = [];
  seances.slice().sort((a, b) => String(a.date).localeCompare(String(b.date))).forEach(s => {
    const n = noteSur100(s);
    if (n) points.push({ pct: n.pct, etiquette: dateFr(s.date) + (n.complet ? "" : " (un seul exercice noté, ramené sur 100)"),
      court: new Date(s.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }) });
  });
  const svg = courbeSvg(points);
  return svg ? `<div class="courbe-ens" style="margin-bottom:14px"><h3>Courbe de progression</h3><p class="small">La même courbe que celle que voit l'élève dans sa page Fluidité verbale (note sur 100 de chaque séance ; survolez un point pour le détail).</p>${svg}</div>` : "";
}
function courbeDebit(seances) {
  const svg = courbeDebitSvg(seances.slice().sort((a, b) => String(a.date).localeCompare(String(b.date))));
  return svg ? `<div class="courbe-ens" style="margin-bottom:14px"><h3>Débit de parole</h3><p class="small">${esc(LEGENDE_DEBIT)} L'élève voit la même courbe.</p>${svg}</div>` : "";
}
function resumeParole(seances) {
  const aVerifier = seances.filter(s => s.analyse && s.analyse.verifier && !s.notes).length;
  const sansNote = seances.filter(s => !s.notes && !s.notesAuto).length;
  const corriges = seances.filter(s => (s.corrections || []).length).length;
  return `<p class="aide"><b>${pluriel(seances.length, "séance")}</b> · ${aVerifier ? `<span style="color:var(--rouge)">${pluriel(aVerifier, "à vérifier", "à vérifier")}</span>` : "aucune à vérifier"} · ${pluriel(sansNote, "sans note", "sans note")} · ${pluriel(corriges, "corrigée")} par vos soins.</p>`;
}
const SOURCES = { modele: "modèle de langage", estimation: "estimation simple", "aucune voix": "aucune voix détectée" };
function analyseHtml(s) {
  const a = s.analyse;
  if (!a) return `<p class="small">Analyse automatique : pas d'analyse. <button class="lien" type="button" onclick="relancerAnalyse('${esc(s.cle)}')">Lancer l'analyse</button></p>`;
  const couleur = a.statut === "ok" ? "var(--vert)" : a.statut === "en_cours" ? "var(--doux)" : "var(--rouge)";
  const libelle = { ok: "terminée", en_cours: "en cours", estimation: "terminée avec estimations (modèle indisponible)", echec: "en échec", plafond: "non lancée (plafond atteint)" }[a.statut] || a.statut;
  const src = a.sources ? Object.entries(a.sources).map(([c, v]) => `${c === "liens" ? "liens" : "structure"} : ${SOURCES[v] || v}`).join(" · ") : "";
  const i = a.indices || {};
  const liens = i.liens ? `proximité moyenne des mots consécutifs ${nf(i.liens.moyenne, 2)} (médiane ${nf(i.liens.mediane, 2)}), ${i.liens.sauts} saut(s) sur ${i.liens.n} liens, estimation ${nf(i.estimationLiens)}/10` : "indice des liens indisponible";
  const struct = i.structure ? `${i.structure.mots} mots, ${nf(i.structure.partDifferents * 100, 0)} % de mots différents, ${i.structure.connecteurs} connecteurs, estimation ${nf(i.estimationStructure)}/15` : "";
  const corr = (s.corrections || []).length ? `<p class="small">Vos corrections : ${s.corrections.map(c => `${esc(c.ex === "ex1" ? "ex. 1" : "ex. 2")} ${esc(c.critere)} ${nf(c.auto)} → ${nf(c.final)}`).join(" · ")}</p>` : "";
  const just = a.justifications ? [a.justifications.ex1, a.justifications.ex2].filter(Boolean).map(t => `<li>${esc(t)}</li>`).join("") : "";
  return `<details${a.verifier ? " open" : ""}><summary class="small">Analyse automatique : <span style="color:${couleur}">${esc(libelle)}</span>${a.verifier ? ` · <b style="color:var(--rouge)">à vérifier</b>` : ""}${a.modele ? " · " + esc(a.modele.replace("@cf/", "")) : ""}</summary>
    <p class="small">Source des critères jugés : ${esc(src || "—")}.</p>
    ${a.verifier ? `<p class="small" style="color:var(--rouge)">Le jugement du modèle et l'indice de proximité des mots s'écartent d'au moins 3 points sur les liens : vérifiez la transcription.</p>` : ""}
    <p class="small">Indices : ${esc(liens)}${struct ? " · " + esc(struct) : ""}.</p>
    ${just ? `<ul class="small">${just}</ul>` : ""}
    ${a.erreur ? `<p class="small">Erreur du modèle : ${esc(a.erreur)}</p>` : ""}${corr}
    <button class="lien" type="button" onclick="relancerAnalyse('${esc(s.cle)}')">Relancer l'analyse</button></details>`;
}
// Autre partie possible d'une même séance (même jour, l'autre exercice seulement) : cas d'un rafraîchissement de la page.
const partieJumelle = (s, liste) => (liste || []).find(x => x.cle !== s.cle && Number(x.jour) === Number(s.jour)
  && x.cle.split(":")[1] === s.cle.split(":")[1] && (x.ex1 || x.ex2) && (s.ex1 || s.ex2) && !(x.ex1 && s.ex1) && !(x.ex2 && s.ex2));
const heureFr = iso => new Date(iso).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
function seanceHtml(s, _i, liste, faits) {
  const jumelle = partieJumelle(s, liste);
  const notes = s.notes || {}, notesAuto = s.notesAuto || {};
  const exos = ["ex1", "ex2"].filter(ex => s[ex]).map(ex => {
    const m = s[ex], auto = m.auto || {};
    const lignes = GRILLE[ex].criteres.map(c => {
      const na = notesAuto[ex] && notesAuto[ex][c.id] != null ? notesAuto[ex][c.id] : (auto[c.id] != null ? auto[c.id] : null);
      const retenue = notes[ex] && notes[ex][c.id] != null ? notes[ex][c.id] : (na != null ? na : "");
      return `<tr><td>${esc(c.nom)} <span class="small">(${esc(c.type)})</span></td><td>${na != null ? nf(na) : "—"}</td>
        <td><input type="number" min="0" max="${c.max}" step="0.5" data-ex="${ex}" data-c="${c.id}" value="${esc(retenue)}" oninput="majTotaux('${esc(s.cle)}')"> <span class="small">/ ${c.max}</span></td></tr>`;
    }).join("");
    const resumeEx = ex === "ex1"
      ? `${nf(m.mots, 0)} mots (${nf(m.differents, 0)} différents) · ${nf(m.blancs, 0)} blancs ≥ 2 s · plus longue pause ${nf(m.plusLongue)} s · délai ${nf(m.delai)} s · silence final ${nf(m.silenceFinal)} s`
      : `${nf(m.mots, 0)} mots · débit ${nf(m.debit, 0)} mots/min · ${nf(m.pauses, 0)} pauses ≥ 0,7 s dont ${nf(m.blancs, 0)} blancs · hauteur ${nf(m.hauteurSt)} demi-tons · volume ${nf(m.tendanceDb)} dB · mot imposé : ${m.motImpose == null ? "—" : (m.motImpose ? "utilisé" : "absent")}`;
    return `<h4>${esc(TITRES_EX[ex])}</h4>
      <p class="small">${esc(resumeEx)}</p>
      ${mesuresHtml(s, ex)}
      <details><summary class="small">Transcription</summary><pre>${esc(m.texte || "(vide)")}</pre></details>
      <div class="defile"><table class="notes-tab"><thead><tr><th>Critère</th><th>Automatique</th><th>Note retenue</th></tr></thead><tbody>${lignes}</tbody></table></div>
      <p class="total-p" data-total="${ex}"></p>`;
  }).join("");
  const etat = s.notes ? `<span style="color:var(--vert)">✓ validé${s.notesLe ? " le " + esc(dateFr(s.notesLe)) : ""}</span>`
    : s.analyse && s.analyse.statut === "en_cours" ? `<span>analyse en cours</span>`
    : s.notesAuto ? `<span style="color:var(--bleu)">noté automatiquement${s.analyse && s.analyse.verifier ? " · à vérifier" : ""}</span>` : `<span style="color:var(--rouge)">à noter</span>`;
  const idS = s.cle.replace(/:/g, "_");
  return `<div class="seance-p" id="seance-${esc(idS)}" data-cle="${esc(s.cle)}">
    <h3>Jour ${esc(s.jour)}<small>${esc(dateFr(s.date))} · ${etat}</small></h3>
    ${jumelle ? `<p class="aide">Cette séance n'a que ${s.ex1 ? "l'exercice 1" : "l'exercice 2"} ; la séance de ${esc(heureFr(jumelle.date))} du même jour a ${jumelle.ex1 ? "l'exercice 1" : "l'exercice 2"} (page rafraîchie pendant la séance ?).
      <button class="btn" type="button" onclick="fusionnerSeances('${esc(s.cle)}','${esc(jumelle.cle)}')">Réunir les deux parties en une séance</button></p>` : ""}
    ${!jumelle && (s.ex1 || s.ex2) && !(s.ex1 && s.ex2) ? formulaireCompleter(s) : ""}
    ${["ex1", "ex2"].some(ex => s[ex] && s[ex].ajoutEnseignant) ? `<p class="small">${s.ex1 && s.ex1.ajoutEnseignant ? "L'exercice 1" : "L'exercice 2"} a été ajouté par vous le ${esc(dateFr((s.ex1 && s.ex1.ajoutEnseignant) || s.ex2.ajoutEnseignant))}, à partir de l'enregistrement archivé.</p>` : ""}
    ${s.analyse && s.analyse.fusion ? `<p class="small">Séance réunie à partir de deux parties (notes et audios conservés).</p>` : ""}
    ${faits && s.ex1 && s.ex2 && !faits.has(Number(s.jour)) && !liste.some(x => x !== s && Number(x.jour) === Number(s.jour) && x.ex1 && x.ex2 && x.date > s.date)
      ? `<p class="aide">Cette séance a ses deux exercices, mais le jour ${esc(s.jour)} n'est pas marqué « fait » dans la grille.
        <button class="btn" type="button" onclick="marquerJourFait('${esc(s.cle)}')">Marquer le jour ${esc(s.jour)} comme fait</button></p>` : ""}
    ${audiosHtml(s)}
    ${analyseHtml(s)}
    ${exos}
    ${(() => { const n = noteSur100(s); return n && n.complet ? `<p class="total-p">Note de la séance : ${nf(n.somme)} / 100 · ${esc(niveauNote(n.somme))}${n.auto ? " (automatique)" : ""}</p>` : ""; })()}
    <label class="small" for="retour-${esc(idS)}">Retour montré à l'élève (automatique ; vous pouvez le modifier)</label>
    <textarea id="retour-${esc(idS)}" data-retour>${esc(s.retour || (s.analyse && s.analyse.retour) || "")}</textarea>
    <div class="barre"><button class="btn" type="button" onclick="enregistrerNotes('${esc(s.cle)}')">Valider / corriger les notes</button>
      <button class="lien" type="button" onclick="reinitParole('${esc(s.cle.split(":")[1])}','${esc(nomEleve(s))}',${Number(s.jour)})">Remettre ce jour à zéro…</button>
      <button class="lien" type="button" onclick="supprimerSeance('${esc(s.cle)}')">Supprimer cette séance seulement</button>
      <span class="small" data-msg></span></div>
  </div>`;
}
const boutonsArchive = chemin => `<button class="lien" type="button" data-audio="${esc(chemin)}" data-act="ecouter">▶ Écouter</button> · <button class="lien" type="button" data-audio="${esc(chemin)}" data-act="telecharger">Télécharger</button>`;
function audiosHtml(s) {
  const a = s.audios || [];
  if (!a.length) return `<p class="small">Aucun enregistrement audio archivé pour cette séance.</p>`;
  return `<p class="small" style="margin:6px 0 0">Enregistrements archivés (accès protégé par le mot de passe enseignant) :</p>
    <ul class="audios small">${a.map(x => `<li>${x.exo === "ex1" ? "Exercice 1" : "Exercice 2"}${x.duree ? " (" + nf(x.duree, 0) + " s)" : ""} · ${esc(dateFr(x.date))} — ${boutonsArchive(x.chemin)}</li>`).join("")}</ul>`;
}
async function chargerArchive() {
  const msg = document.getElementById("archive-msg"), zone = document.getElementById("archive-liste");
  msg.textContent = "Chargement…";
  let r;
  try { r = await appelerSuivi("/admin/parole/archive", { motdepasse: lireMdp() }, 30000); }
  catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    msg.textContent = "Échec : " + e.message; return;
  }
  msg.textContent = `${r.fichiers.length} fichier${r.fichiers.length > 1 ? "s" : ""}${r.tronque ? " (liste tronquée)" : ""}`;
  const groupes = {};
  r.fichiers.forEach(f => { const g = `${nomEleve(f)}|${f.classe}|${String(f.jour).padStart(3, "0")}`; (groupes[g] = groupes[g] || []).push(f); });
  zone.innerHTML = Object.keys(groupes).sort().map(k => {
    const [nom, classe, jour] = k.split("|");
    return `<div class="archive-groupe"><h4>${esc(nom)} · ${esc(nomClasse(classe))} · jour ${Number(jour)}</h4><ul class="small">${groupes[k].map(f => {
      const donnees = f.nom.endsWith(".json");
      return `<li>${donnees ? "Sauvegarde des données (remise à zéro)" : esc(f.nom)} (${nf(f.taille / 1024, 0)} Ko) — ${donnees ? `<button class="lien" type="button" data-audio="${esc(f.chemin)}" data-act="telecharger">Télécharger</button>` : boutonsArchive(f.chemin)}</li>`;
    }).join("")}</ul></div>`;
  }).join("") || `<p class="aide">L'archive est vide.</p>`;
}
// Lecture / téléchargement d'un fichier de l'archive : demandé au Worker avec le mot de passe (jamais d'adresse publique).
async function recupererArchive(chemin) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 60000);
  try {
    const r = await fetch(URL_SUIVI.replace(/\/+$/, "") + "/admin/parole/audio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ motdepasse: lireMdp(), chemin }), signal: ctl.signal });
    if (!r.ok) { const d = await r.json().catch(() => ({})); const e = new Error(d.erreur || `Erreur ${r.status}`); e.statut = r.status; throw e; }
    return await r.blob();
  } finally { clearTimeout(t); }
}
document.addEventListener("click", async ev => {
  const b = ev.target.closest && ev.target.closest("[data-audio]");
  if (!b) return;
  const chemin = b.dataset.audio, texte = b.textContent;
  b.disabled = true; b.textContent = "Chargement…";
  try {
    const blob = await recupererArchive(chemin), url = URL.createObjectURL(blob);
    if (b.dataset.act === "telecharger") {
      const a = document.createElement("a"); a.href = url; a.download = chemin.split("/").pop(); document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } else {
      const lecteur = document.createElement("audio"); lecteur.controls = true; lecteur.src = url; lecteur.style.display = "block"; lecteur.style.margin = "6px 0";
      b.parentElement.querySelectorAll("audio").forEach(x => x.remove());
      b.insertAdjacentElement("afterend", lecteur); lecteur.play().catch(() => {});
    }
  } catch (e) {
    if (e.statut === 401) { ecrireMdp(""); pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); return; }
    alert("Lecture impossible : " + e.message);
  } finally { b.disabled = false; b.textContent = texte; }
});
// Remise à zéro d'un jour de « Fluidité verbale » : deux modes (garder ou supprimer les audios).
function reinitParole(empreinte, nom, jour) {
  const quoi = jour === "tous" ? "tous les jours" : "le jour " + jour;
  const fond = document.createElement("div");
  fond.className = "ov"; fond.setAttribute("role", "dialog"); fond.setAttribute("aria-modal", "true");
  fond.innerHTML = `<div class="ov-boite"><h3>Remettre à zéro ${esc(quoi)} · ${esc(nom)}</h3>
    <p>Les séances concernées (mesures, transcriptions, notes) et le statut « fait » sont effacés : l'élève devra refaire le jour. Que faire des enregistrements audio ?</p>
    <div class="ov-choix"><button class="btn" type="button" data-mode="garder">Remettre à zéro et GARDER les audios</button>
      <p class="small">Les audios restent dans l'archive privée, avec une sauvegarde des mesures, notes et transcriptions de la séance.</p></div>
    <div class="ov-choix"><button class="btn btn--danger" type="button" data-mode="supprimer">Remettre à zéro et SUPPRIMER les audios</button>
      <p class="small">Les fichiers audio sont retirés de l'archive. Ils restent toutefois récupérables dans l'historique git du dépôt privé tant que celui-ci n'est pas purgé.</p></div>
    <button class="lien" type="button" data-mode="annuler">Annuler</button></div>`;
  document.body.append(fond);
  fond.addEventListener("click", async ev => {
    const mode = ev.target.dataset && ev.target.dataset.mode;
    if (ev.target === fond || mode === "annuler") { fond.remove(); return; }
    if (!mode) return;
    if (mode === "supprimer" && !confirm(`Supprimer les audios de ${quoi} pour ${nom} ? Cette action retire les fichiers de l'archive.`)) return;
    fond.querySelectorAll("button").forEach(b => { b.disabled = true; });
    let r;
    try { r = await appelerSuivi("/admin/parole/reinitialiser", { motdepasse: lireMdp(), empreinte, jour, audios: mode }, 90000); }
    catch (e) {
      fond.remove();
      if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
      alert("Remise à zéro non effectuée : " + e.message); return;
    }
    fond.remove();
    await recharger(mode === "garder"
      ? `✓ ${nom} : ${quoi} remis à zéro. Audios conservés dans l'archive (${r.audiosConserves} fichier${r.audiosConserves > 1 ? "s" : ""}), avec la sauvegarde des données.`
      : `✓ ${nom} : ${quoi} remis à zéro. ${r.audiosSupprimes} audio${r.audiosSupprimes > 1 ? "s" : ""} supprimé${r.audiosSupprimes > 1 ? "s" : ""} de l'archive.`);
  });
}
const blocSeance = cle => document.querySelector(`.seance-p[data-cle="${cle}"]`);
function notesDuFormulaire(cle) {
  const b = blocSeance(cle), notes = { ex1: {}, ex2: {} };
  b.querySelectorAll("input[data-ex]").forEach(i => { notes[i.dataset.ex][i.dataset.c] = i.value === "" ? null : Number(i.value); });
  return notes;
}
function majTotaux(cle) {
  const b = blocSeance(cle); if (!b) return;
  const notes = notesDuFormulaire(cle);
  b.querySelectorAll("[data-total]").forEach(p => {
    const ex = p.dataset.total, t = totalExercice(ex, notes[ex]);
    p.textContent = t != null ? `Total : ${nf(t)} / ${GRILLE[ex].total}` : "Total : en attente des critères jugés";
  });
}
async function enregistrerNotes(cle) {
  const b = blocSeance(cle), msg = b.querySelector("[data-msg]");
  try { await appelerSuivi("/admin/parole/noter", { motdepasse: lireMdp(), cle, notes: notesDuFormulaire(cle), retour: b.querySelector("[data-retour]").value }); }
  catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    msg.textContent = "Échec : " + e.message; return;
  }
  await recharger("✓ Notes enregistrées.", "seance-" + cle.replace(/:/g, "_"));
}
async function fusionnerSeances(cleA, cleB) {
  if (!confirm("Réunir ces deux parties en une seule séance ? Les exercices, les notes retenues et les enregistrements audio sont gardés ; la note sur 100 est recalculée.")) return;
  const b = blocSeance(cleA), msg = b && b.querySelector("[data-msg]");
  let r;
  try { r = await appelerSuivi("/admin/parole/fusionner", { motdepasse: lireMdp(), cles: [cleA, cleB] }, 30000); }
  catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    if (msg) msg.textContent = "Échec : " + e.message; else alert("Réunion impossible : " + e.message);
    return;
  }
  await recharger("✓ Les deux parties sont réunies en une séance." + (r.jourFait ? " Le jour est maintenant marqué « fait »." : ""), "seance-" + r.cle.replace(/:/g, "_"));
}
// ---------- Mesures impossibles (micro mal réglé) : nouvelle mesure à partir de l'enregistrement archivé ----------
// Plus de 300 mots/min hors pauses, ou des mots transcrits alors qu'aucune voix n'est détectée : les mesures sont fausses.
const mesuresImpossibles = m => !!m && m.mots >= 5 && (!m.aParle || m.debit > DEBIT_MAX);
const audioDe = (s, ex) => (s.audios || []).filter(a => a.exo === ex).pop() || null;
function mesuresHtml(s, ex) {
  const m = s[ex];
  if (m.remesure) return `<p class="small">Mesures refaites à partir de l'enregistrement le ${esc(dateFr(m.remesure))}.</p>`;
  if (!mesuresImpossibles(m)) return "";
  return `<p class="aide"><strong>Mesures impossibles</strong> : le micro a sans doute été mal réglé pendant l'exercice. ${audioDe(s, ex)
    ? `<button class="btn" type="button" onclick="remesurer('${esc(s.cle)}','${ex}')">Remesurer à partir de l'enregistrement</button>` : "Aucun enregistrement n'est archivé pour cet exercice."}</p>`;
}
async function remesurer(cle, ex) {
  const b = blocSeance(cle), msg = b && b.querySelector("[data-msg]"), dire = t => { if (msg) msg.textContent = t; };
  const s = (D.parole || []).find(x => x.cle === cle), fichier = s && audioDe(s, ex);
  if (!fichier) return;
  dire("Mesure de l'enregistrement en cours…");
  try {
    const son = await decoderEnregistrement(await (await recupererArchive(fichier.chemin)).arrayBuffer());
    const r = analyserEnregistrement(son.getChannelData(0), son.sampleRate, s[ex].duree);
    const m = { ...s[ex], ...mesuresVoix(r.audio, r.duree, s[ex].mots) };
    if (mesuresImpossibles(m)) return dire("Même à partir de l'enregistrement, les mesures restent impossibles : rien n'a été changé.");
    m.auto = noterAuto(ex, m);
    await appelerSuivi("/admin/parole/mesures", { motdepasse: lireMdp(), cle, exo: ex, exercice: m }, 30000);
  } catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    return dire("Échec : " + e.message);
  }
  await recharger(s.notes ? "✓ Mesures refaites. Vos notes validées sont gardées." : "✓ Mesures et note refaites.", "seance-" + cle.replace(/:/g, "_"));
}
// ---------- Exercice manquant (coupure réseau) : ajout par l'enseignant à partir de l'enregistrement archivé ----------
const MESURES_AJOUT = {
  ex1: [["duree", "Durée de l'exercice (s)", 60], ["delai", "Délai avant de parler (s)", ""], ["silenceFinal", "Silence final (s)", ""], ["blancs", "Blancs de 2 s ou plus", ""], ["plusLongue", "Plus longue pause (s)", ""]],
  ex2: [["duree", "Durée de l'exercice (s)", 120], ["delai", "Délai avant de parler (s)", ""], ["silenceFinal", "Silence final (s)", ""], ["pauses", "Pauses de 0,7 s ou plus", ""], ["blancs", "Blancs de 2 s ou plus", ""], ["plusLongue", "Plus longue pause (s)", ""], ["debit", "Débit (mots/min, hors pauses)", ""], ["hauteurSt", "Variation de hauteur (demi-tons)", ""], ["tendanceDb", "Évolution du volume (dB)", ""], ["remplissage", "Mots de remplissage", ""]]
};
const motsTranscription = t => { const n = String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9'\s-]/g, " ").replace(/\s+/g, " ").trim(); return n ? n.split(" ") : []; };
function formulaireCompleter(s) {
  const ex = s.ex1 ? "ex2" : "ex1", id = "completer-" + s.cle.replace(/:/g, "_");
  const audio = (s.audios || []).some(a => a.exo === ex);
  const champs = MESURES_AJOUT[ex].map(([k, lib, def]) => `<label class="small" style="display:inline-block;margin:4px 12px 4px 0">${esc(lib)}<br><input type="number" step="0.1" data-m="${k}" value="${esc(def)}" oninput="majCompleter('${esc(s.cle)}')" style="width:110px"></label>`).join("");
  const notes = GRILLE[ex].criteres.map(c => `<label class="small" style="display:inline-block;margin:4px 12px 4px 0">${esc(c.nom)} (${esc(c.type)})<br><input type="number" min="0" max="${c.max}" step="0.5" data-n="${c.id}" data-manuel="0" oninput="this.dataset.manuel='1';majCompleter('${esc(s.cle)}')" style="width:80px"> / ${c.max}</label>`).join("");
  return `<details class="aide" id="${esc(id)}" data-exo="${ex}"><summary>Cette séance n'a pas ${ex === "ex1" ? "l'exercice 1" : "l'exercice 2"} : l'ajouter à partir de l'enregistrement${audio ? "" : " (voir l'archive audio)"}</summary>
    <p class="small">À utiliser quand l'élève a fait l'exercice mais que le site ne l'a pas reçu (coupure de connexion). Réécoutez l'enregistrement, puis saisissez ce que l'élève a dit et les mesures. Les points mesurés se calculent avec la grille ; vous pouvez les corriger.</p>
    <label class="small">Transcription (ce que l'élève a dit)</label>
    <textarea data-texte oninput="majCompleter('${esc(s.cle)}')"></textarea>
    <div>${champs}</div>
    <p class="small" data-resume></p>
    <div>${notes}</div>
    <p class="total-p" data-total-ajout></p>
    <div class="barre"><button class="btn" type="button" onclick="completerSeance('${esc(s.cle)}')">Ajouter l'exercice et recalculer la note de la séance</button></div>
  </details>`;
}
function lireCompleter(cle) {
  const z = document.getElementById("completer-" + cle.replace(/:/g, "_")); if (!z) return null;
  const ex = z.dataset.exo, texte = z.querySelector("[data-texte]").value.trim(), mots = motsTranscription(texte);
  const m = { texte, aParle: true, reconnue: false, mots: mots.length, differents: new Set(mots).size };
  z.querySelectorAll("[data-m]").forEach(i => { m[i.dataset.m] = i.value === "" ? null : Number(i.value); });
  m.auto = noterAuto(ex, m);
  return { z, ex, m };
}
function majCompleter(cle) {
  const r = lireCompleter(cle); if (!r) return;
  const { z, ex, m } = r;
  z.querySelector("[data-resume]").textContent = `${m.mots} mots (${m.differents} différents)` + (ex === "ex1" && m.mots ? ` · ${nf(m.duree / m.mots, 2)} s par mot` : "");
  const notes = {};
  z.querySelectorAll("[data-n]").forEach(i => {
    if (i.dataset.manuel !== "1" && m.auto[i.dataset.n] != null && m.texte) i.value = m.auto[i.dataset.n];
    notes[i.dataset.n] = i.value === "" ? null : Number(i.value);
  });
  const t = totalExercice(ex, notes);
  z.querySelector("[data-total-ajout]").textContent = t != null ? `Total de l'exercice : ${nf(t)} / ${GRILLE[ex].total}` : "Total : complétez toutes les notes";
}
async function completerSeance(cle) {
  const r = lireCompleter(cle); if (!r) return;
  const { z, ex, m } = r, notes = {};
  z.querySelectorAll("[data-n]").forEach(i => { notes[i.dataset.n] = i.value === "" ? null : Number(i.value); });
  const b = blocSeance(cle), msg = b && b.querySelector("[data-msg]");
  if (!m.texte) { if (msg) msg.textContent = "Saisissez d'abord la transcription."; return; }
  if (totalExercice(ex, notes) == null) { if (msg) msg.textContent = "Complétez toutes les notes de l'exercice."; return; }
  if (!confirm(`Ajouter ${ex === "ex1" ? "l'exercice 1" : "l'exercice 2"} à cette séance ? Vos notes deviennent les notes validées de la séance et le jour est marqué « fait ».`)) return;
  let rep;
  try { rep = await appelerSuivi("/admin/parole/completer", { motdepasse: lireMdp(), cle, exo: ex, exercice: m, notes }, 30000); }
  catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    if (msg) msg.textContent = "Échec : " + e.message; return;
  }
  await recharger("✓ Exercice ajouté, note de la séance recalculée." + (rep.jourFait ? " Le jour est maintenant marqué « fait »." : ""), "seance-" + cle.replace(/:/g, "_"));
}
async function marquerJourFait(cle) {
  const b = blocSeance(cle), msg = b && b.querySelector("[data-msg]");
  try { await appelerSuivi("/admin/parole/marquer", { motdepasse: lireMdp(), cle }, 20000); }
  catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    if (msg) msg.textContent = "Échec : " + e.message; return;
  }
  await recharger("✓ Le jour est marqué « fait ».", "seance-" + cle.replace(/:/g, "_"));
}
async function relancerAnalyse(cle) {
  const b = blocSeance(cle), msg = b && b.querySelector("[data-msg]");
  try { await appelerSuivi("/admin/parole/analyser", { motdepasse: lireMdp(), cle }); }
  catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    if (msg) msg.textContent = "Relance impossible : " + e.message; return;
  }
  if (msg) msg.textContent = "Analyse relancée : actualisation dans quelques secondes…";
  setTimeout(() => recharger("", "seance-" + cle.replace(/:/g, "_")), 9000);
}
async function supprimerSeance(cle) {
  if (!confirm("Supprimer définitivement cette séance et ses notes ?")) return;
  try { await appelerSuivi("/admin/parole/supprimer", { motdepasse: lireMdp(), cle }); }
  catch (e) { alert("Échec : " + e.message); return; }
  await recharger("✓ Séance supprimée.");
}

// ---------- Outils de l'enseignant (communs à tous les élèves) ----------
function outilsHtml() {
  return `${filAriane([["Outils de l'enseignant", "outils"]])}
    <h1 class="ee-titre">Outils de l'enseignant</h1>
    <p class="ee-sous">Ce qui ne dépend pas d'un élève.</p>
    <div class="cartes"><div class="carte"><ul>${OUTILS.map(o => `<li><button type="button" onclick="choisir('o/${o.id}')"><span class="ico">${o.ico}</span>${esc(o.nom)}</button></li>`).join("")}</ul></div></div>`;
}
function outilHtml(id) {
  const o = OUTILS.find(x => x.id === id);
  const tete = `${filAriane([["Outils de l'enseignant", "outils"], [o.nom, "o/" + id]])}<h1 class="ee-titre">${esc(o.nom)}</h1>`;
  if (id === "catalogue") return tete + `<p class="ee-sous">Cliquez sur un jour pour ouvrir ses exercices avec leurs corrigés. Cette vue ne change rien au suivi des élèves.</p>
    <section class="catalogue">${Object.keys(NOMS_ALL).map(r => routineCatalogueHtml(r, D.catalogue[r])).join("")}</section>`;
  if (id === "grille") return tete + `<div class="bloc-ee">${grilleHtml()}</div>`;
  if (id === "archive") return tete + `<p class="ee-sous">Tous les enregistrements archivés de la fluidité verbale, y compris ceux d'un jour remis à zéro avec conservation des audios. Les fichiers ne sont servis qu'après vérification du mot de passe.</p>
    <div class="bloc-ee"><div class="barre"><button class="btn btn--secondaire" type="button" onclick="chargerArchive()">Charger l'archive</button><span class="small" id="archive-msg"></span></div><div id="archive-liste"></div></div>`;
  if (id === "ffjm") return tete + `<p class="ee-sous">Les 42 problèmes inédits de l'examen chronométré (21 en 5e pour Marc, 21 en Seconde pour Mikaël) : énoncé, réponse attendue, réponses acceptées par le serveur, corrigé et méthodes Claude, Gemini et Copilot. Ces données restent dans le dépôt privé : elles ne s'affichent qu'ici, après le mot de passe. Les annales FFJM d'origine sont publiques : <a href="${MATHSITE_URL}concours.html" target="_blank" rel="noopener">MathSite > Concours</a>.</p>
    <div id="ffjm-zone"><p class="aide">Chargement des sujets…</p></div>`;
  return tete + `<p class="ee-sous">Copies en attente à faire corriger par l'agent, création d'évaluations, derniers passages de l'agent, copies corrigées et impression. (Anciennement le bouton « Espace enseignant » de MathSite.)</p>
    <div id="content" class="ee-mathsite"></div>`;
}
function routineCatalogueHtml(routine, d) {
  if (ROUTINES_ORALES.includes(routine)) return oralCatalogueHtml(routine, d);
  if (!d) return `<details><summary>${esc(NOMS[routine])}</summary><p class="erreur">Impossible de charger les séances (ouvrez le site depuis son adresse en ligne).</p></details>`;
  const modules = d.modules.map(m => {
    const jours = d.jours.filter(j => j.module === m.id);
    return `<div class="module-ens">
      <h3>${esc(m.titre)}<small>${m.niveau ? esc(m.niveau) + " · " : ""}jours ${jours[0].n} à ${jours[jours.length - 1].n}</small></h3>
      <div class="grille-liens">${jours.map(j => `<a class="jour-lien${(d.jours.length === 100 && j.n % 10 === 0) || (routine === "technologie" && j.n % 5 === 0) || j.revision ? " bilan" : ""}" href="corrige.html?r=${routine}&j=${j.n}" title="${esc("Jour " + j.n + " · " + (j.titreTxt || j.titre) + " — exercices et corrigés")}">${j.n}</a>`).join("")}</div>
    </div>`;
  }).join("");
  return `<details open><summary>${esc(NOMS[routine])}<small>${d.jours.length} jours · ${d.jours[0].quiz ? "quiz et " : ""}${d.jours[0].exercices.length} exercices corrigés par jour</small></summary>${modules}</details>`;
}

function oralCatalogueHtml(routine, d) {
  const total = TOTAUX[routine];
  const lien = (n, titre) => `<a class="jour-lien" href="${adresseJour(routine, n)}" title="${esc("Jour " + n + (titre ? " · " + titre : "") + " — ouvrir la séance")}">${n}</a>`;
  let corps;
  if (d) {
    corps = d.modules.map(m => {
      const jours = d.jours.filter(j => j.module === m.id);
      if (!jours.length) return "";
      return `<div class="module-ens">
        <h3>${esc(m.titre)}<small>jours ${jours[0].n} à ${jours[jours.length - 1].n}</small></h3>
        <div class="grille-liens">${jours.map(j => lien(j.n, j.titre)).join("")}</div>
      </div>`;
    }).join("");
  } else {
    corps = `<div class="module-ens"><div class="grille-liens">${Array.from({ length: total }, (_, i) => lien(i + 1, "")).join("")}</div></div>`;
  }
  return `<details open><summary>${esc(NOMS_ALL[routine])}<small>${total} jours · séance orale du jour, à ouvrir</small></summary>${corps}</details>`;
}

// ---------- Évaluations MathSite : l'outil de MathSite (evaluations.js) affiché dans le panneau ----------
// Même mot de passe enseignant : on le passe à MathSite s'il ne l'a pas encore (sessionStorage « mathsite-admin »).
function ouvrirOutilMathSite() {
  if (typeof loadAdministrationPage !== "function") {
    const z = document.getElementById("content");
    if (z) z.innerHTML = `<p class="erreur">L'outil de MathSite n'a pas pu se charger. <a class="lien" href="${MATHSITE_URL}" target="_blank" rel="noopener">Ouvrir MathSite</a></p>`;
    return;
  }
  if (!evalMotDePasseAdmin() && lireMdp()) evalEcrireMotDePasseAdmin(lireMdp());
  loadAdministrationPage();
  const t = document.querySelector("#content .eval-title"); if (t && t.textContent === "Espace enseignant") t.remove();
}
// Dans cette page, « Retour aux évaluations » et la déconnexion de MathSite ramènent à l'outil.
if (typeof loadEvaluationsPage === "function") loadEvaluationsPage = () => { if (CHOIX === "o/mathsite") dessinerPanneau(); else choisir("o/mathsite"); };
function voirCopie(annee, classe, id, emp) {
  choisir("o/mathsite");
  if (typeof openEvaluation === "function") openEvaluation(annee, classe, id, emp);
}
function imprimerCopie(annee, classe, id, emp) {
  if (typeof evalImprimerCopie === "function") evalImprimerCopie(annee, classe, id, emp);
  else alert("L'impression de MathSite n'a pas pu se charger.");
}

document.getElementById("quitter").addEventListener("click", () => { ecrireMdp(""); if (typeof evalEcrireMotDePasseAdmin === "function") evalEcrireMotDePasseAdmin(""); D = null; pageConnexion(); });
document.getElementById("actualiser").addEventListener("click", () => recharger("✓ Actualisé."));
window.addEventListener("hashchange", () => { const id = decodeURIComponent(location.hash.slice(1)); if (D && id !== CHOIX && valide(id)) choisir(id); });
demarrer();

// ---------- Outil : sujets et corrigés de l'examen FFJM ----------
// Servis par le Worker derrière le mot de passe (dépôt privé), jamais par un fichier du site public.
let SUJETS = null, SUJETS_CLASSE = "5e", CHARGE_SUJETS = false;
const FFJM_NOMS = { "5e": "5e", seconde: "Seconde" };
const FFJM_METHODES = [["claude", "Claude", "#e08a63"], ["gemini", "Gemini", "#7fa2ff"], ["copilot", "Copilot", "#4fd1c0"]];
async function ouvrirSujetsFfjm(force) {
  const z = document.getElementById("ffjm-zone"); if (!z) return;
  if (!SUJETS || force) {
    z.innerHTML = `<p class="aide">Chargement des sujets…</p>`;
    try { SUJETS = await appelerSuivi("/admin/examen/sujets", { motdepasse: lireMdp() }, 25000); }
    catch (e) {
      if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
      const zz = document.getElementById("ffjm-zone");
      if (zz) zz.innerHTML = `<div class="bloc-ee"><p class="erreur" style="margin:0">${esc(erreurRoute(e, "/admin/examen/sujets"))} <button class="lien" onclick="ouvrirSujetsFfjm(true)">Réessayer</button></p></div>`;
      return;
    }
  }
  if (CHOIX !== "o/ffjm") return;
  const zz = document.getElementById("ffjm-zone"); if (zz) zz.innerHTML = sujetsFfjmHtml();
}
function ffjmClasse(c) { SUJETS_CLASSE = c; const z = document.getElementById("ffjm-zone"); if (z) z.innerHTML = sujetsFfjmHtml(); }
function ffjmDeplier(ouvrir) { document.querySelectorAll("#ffjm-zone details.ffjm-sujet").forEach(d => { d.open = ouvrir; }); }
function ffjmAller(id) { const d = document.getElementById(id); if (d) { d.open = true; d.scrollIntoView({ block: "start", behavior: "smooth" }); } }
// Ce que le serveur accepte comme juste, en clair.
function ffjmAcceptees(p) {
  const a = p.attendu, l = [];
  if (typeof a === "number") l.push(`le nombre <b>${esc(a.toLocaleString("fr-FR"))}</b>, écrit en premier ou en dernier dans la réponse (« ${esc(p.reponse)} » convient)`);
  else if (a && Array.isArray(a.mots)) l.push(`une réponse qui contient « ${a.mots.map(esc).join(" » ou « ")} »${(a.interdits || []).length ? ` sans « ${a.interdits.map(esc).join(" » ni « ")} »` : ""}`);
  else if (a && Array.isArray(a.ordre)) l.push(`les noms dans cet ordre : ${a.ordre.map(esc).join(", ")}`);
  (p.formes || []).forEach(f => l.push(`« ${esc(f)} »`));
  return l.length ? l.join(" ; ") : "réponse vérifiée par l'enseignant";
}
// Copies rendues sur ce sujet, par élève (prénom seulement).
function ffjmCopies(classe, n) {
  return (Array.isArray(D.examen) ? D.examen : []).filter(c => c.classe === classe && c.n === n && (c.essais || []).some(x => x.fin));
}
function ffjmCopiesHtml(classe, n) {
  const l = ffjmCopies(classe, n);
  if (!l.length) return `<span class="small">—</span>`;
  return l.map(c => {
    const e = ELEVES.find(x => x.nom === c.prenom);
    const lib = `${esc(c.prenom)} ${c.statut === "bravo" ? "✓" : "✗"}`;
    return e ? `<button class="lien ffjm-eleve ${c.statut === "bravo" ? "ok" : "ko"}" onclick="choisir('a/${e.cle}/mathsite/examen')" title="${c.statut === "bravo" ? "Bravo" : "À refaire"}">${lib}</button>` : `<span class="ffjm-eleve ${c.statut === "bravo" ? "ok" : "ko"}">${lib}</span>`;
  }).join(" ");
}
function sujetsFfjmHtml() {
  const classes = (SUJETS && SUJETS.classes) || {};
  const d = classes[SUJETS_CLASSE];
  const aujourdhui = new Date().toISOString().slice(0, 10);
  const onglets = `<div class="ffjm-onglets" role="tablist">${Object.keys(FFJM_NOMS).map(c => `<button type="button" role="tab" aria-selected="${c === SUJETS_CLASSE}" class="${c === SUJETS_CLASSE ? "actif" : ""}" onclick="ffjmClasse('${c}')">${FFJM_NOMS[c]}${classes[c] ? ` <small>${classes[c].problemes.length} sujets</small>` : ""}</button>`).join("")}</div>`;
  if (!d) return onglets + `<div class="bloc-ee"><p class="erreur" style="margin:0">Sujets de ${esc(FFJM_NOMS[SUJETS_CLASSE])} indisponibles (fichier du dépôt privé illisible).</p></div>`;
  const pid = p => `ffjm-${SUJETS_CLASSE}-${p.n}`;
  const recap = `<div class="bloc-ee"><h2>Les ${d.problemes.length} sujets de ${esc(FFJM_NOMS[SUJETS_CLASSE])}</h2>
    <p class="small">Deux sujets ouvrent chaque jour à minuit (heure de Paris), du n°21 au n°1 ; dernier jour : ${esc(jourFr(d.fin))}.${d.regle ? ` Règle affichée aux élèves : « ${esc(d.regle)} »` : ""}</p>
    <div class="defile"><table class="tab-ee ffjm-recap"><tr><th>N°</th><th>Sujet</th><th>Réponse</th><th>Ouvert le</th><th>Copies</th></tr>
    ${d.problemes.map(p => `<tr><td>n°${p.n}</td><td><button class="lien" onclick="ffjmAller('${pid(p)}')">${esc(p.titre)}</button><br><small class="small">${esc(p.pattern)}</small></td>
      <td><b>${esc(p.reponse)}</b></td><td class="small">${esc(jourFr(p.ouverture))}${p.ouverture > aujourdhui ? " · à venir" : ""}</td><td>${ffjmCopiesHtml(SUJETS_CLASSE, p.n)}</td></tr>`).join("")}</table></div></div>`;
  const detail = d.problemes.map(p => `<details class="ffjm-sujet" id="${pid(p)}">
    <summary><span class="ffjm-n">n°${p.n}</span> ${esc(p.titre)}<small>${esc(p.pattern)} · réponse : ${esc(p.reponse)}</small></summary>
    <div class="ffjm-corps">
      <h4>Énoncé</h4><div class="ffjm-enonce">${p.enonce}</div>
      <div class="ffjm-reponse"><p><b>Réponse attendue :</b> ${esc(p.reponse)}</p><p class="small"><b>Acceptée par le serveur :</b> ${ffjmAcceptees(p)}. Une réponse juste écrite autrement se valide dans la copie de l'élève (« Valider comme juste »).</p></div>
      ${p.reference ? `<h4>Corrigé</h4><div class="ffjm-enonce ffjm-ref">${p.reference}</div>` : ""}
      <h4>Méthodes</h4>
      <div class="ffjm-methodes">${FFJM_METHODES.map(([k, nom, c]) => `<details class="ffjm-methode" style="--c:${c}"${k === "claude" ? " open" : ""}><summary>${esc((p.titresMethodes || {})[k] || "Méthode " + nom)}</summary>
        <div class="ffjm-enonce">${(p.methodes || {})[k] || `<p>Copilot est neutre, il est en phase avec Claude et Gémini.</p>`}</div></details>`).join("")}</div>
      <p class="small">Copies : ${ffjmCopiesHtml(SUJETS_CLASSE, p.n)}</p>
    </div></details>`).join("");
  return onglets + recap + `<div class="bloc-ee"><div class="barre" style="margin-bottom:8px"><h2 style="margin:0;font-size:18px;flex:1">Énoncés et corrigés</h2>
    <button class="lien" onclick="ffjmDeplier(true)">Tout déplier</button><button class="lien" onclick="ffjmDeplier(false)">Tout replier</button></div>${detail}</div>`;
}

