// Code partagé par les pages du site : empreintes des codes, session, adresse de réception.
// Empreintes SHA-256 des codes, calculées comme dans MathSite : sel + classe + ":" + code.
// Les codes eux-mêmes ne figurent nulle part (ce sont les mêmes que sur MathSite).
const SEL = "mathsite:";
const CLASSES = [
  { key: "5e", nom: "5e", niveau: "Collège" },
  { key: "seconde", nom: "Seconde", niveau: "Lycée" },
  { key: "famille", nom: "Famille", niveau: "Tous niveaux" }
];
const EMPREINTES = {
  "5e": ["489c1aecd78964bf6e285c1425430f40b6a14f6cc4ba1f9ffd2bc2f48b203a24"],
  "seconde": ["8f29042f5b26a90537a0cec56715742c14a0e793fd534ed7b5478796565bc56f"],
  "famille": ["d407849a1cdcd66d153dede7d147896ded5bab84e54ae1d9e1fe6962234505fb", "d91d5de7dffd23db09ceeb90d067be821556434b0e5715de302ec7c76b00c5a1", "3d59bb698ab0002a131b50fabda888d0a1ff1ede656436267ce636bf2d78f8de"]
};
const STOCKAGE = "routinesite:code";
// Adresse qui reçoit les réponses des élèves (assemblée ici pour ne pas figurer d'un bloc dans le code).
const ADRESSE_ENSEIGNANT = ["az.autres", "gmail.com"].join("@");

const normaliser = s => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function sha256(message) { // SHA-256 en JavaScript pur, si crypto.subtle est indisponible (file://)
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const H = [], K = [];
  const frac = x => ((x - Math.floor(x)) * 4294967296) >>> 0;
  const premier = p => { for (let d = 2; d * d <= p; d++) if (p % d === 0) return false; return true; };
  for (let n = 2, i = 0; i < 64; n++) {
    if (!premier(n)) continue;
    if (i < 8) H[i] = frac(Math.pow(n, 1 / 2));
    K[i++] = frac(Math.pow(n, 1 / 3));
  }
  const o = Array.from(new TextEncoder().encode(message));
  const bits = o.length * 8;
  o.push(0x80);
  while (o.length % 64 !== 56) o.push(0);
  const haut = Math.floor(bits / 4294967296), bas = bits >>> 0;
  for (let i = 3; i >= 0; i--) o.push((haut >>> (i * 8)) & 255);
  for (let i = 3; i >= 0; i--) o.push((bas >>> (i * 8)) & 255);
  for (let off = 0; off < o.length; off += 64) {
    const w = new Array(64);
    for (let i = 0; i < 16; i++) { const j = off + 4 * i; w[i] = ((o[j] << 24) | (o[j + 1] << 16) | (o[j + 2] << 8) | o[j + 3]) >>> 0; }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) >>> 0;
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    [a, b, c, d, e, f, g, h].forEach((v, i) => { H[i] = (H[i] + v) >>> 0; });
  }
  return H.map(x => x.toString(16).padStart(8, "0")).join("");
}
async function empreinte(code, classe) {
  const texte = `${SEL}${classe}:${normaliser(code)}`;
  if (window.crypto && crypto.subtle) {
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texte));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    } catch (e) { /* repli ci-dessous */ }
  }
  return sha256(texte);
}
async function codeValable(classe, code) {
  return (EMPREINTES[classe] || []).includes(await empreinte(code, classe));
}
async function classeDuCode(code) {
  for (const k of CLASSES) if (await codeValable(k.key, code)) return k.key;
  return null;
}
const nomClasse = key => (CLASSES.find(k => k.key === key) || {}).nom || key;

// Nombre de séances de chaque routine.
const TOTAUX = { probabilites: 100, technologie: 50, quantique: 20, maximum: 50, ses: 50, parole: 100, articulation: 25, chinois: 50, coreen: 50, geopolitique: 50, ia: 60,
  premiere: 60, "premiere-maths": 60, "premiere-pc": 60, "premiere-hg": 60, "premiere-fr": 60,
  terminale: 60, "terminale-maths": 60, "terminale-pc": 60, "terminale-hg": 60, "terminale-philo": 60 };
// Routine « Se préparer à la 1ère » : une page par jour (premiere.html) et 4 matières de 30 minutes, à faire quand on veut
// dans la journée. Chaque matière est suivie à part par le Worker ; le jour est terminé quand les 4 matières sont faites.
const MATIERES_PREMIERE = [
  { cle: "premiere-maths", nom: "Spécialité mathématiques", court: "Maths", signe: "∑", couleur: "#7aa2ff" },
  { cle: "premiere-pc", nom: "Spécialité physique-chimie", court: "Physique-chimie", signe: "⚗", couleur: "#5fc98a" },
  { cle: "premiere-hg", nom: "Histoire-géographie et EMC", court: "Histoire-géo et EMC", signe: "◍", couleur: "#ff9f5a" },
  { cle: "premiere-fr", nom: "Français", court: "Français", signe: "✒", couleur: "#ff8fb8" }
];
// Routine « Se préparer à la Terminale » : même fonctionnement (terminale.html), la philosophie remplace le français.
const MATIERES_TERMINALE = [
  { cle: "terminale-maths", nom: "Spécialité mathématiques", court: "Maths", signe: "∫", couleur: "#7aa2ff" },
  { cle: "terminale-pc", nom: "Spécialité physique-chimie", court: "Physique-chimie", signe: "λ", couleur: "#5fc98a" },
  { cle: "terminale-hg", nom: "Histoire-géographie et EMC", court: "Histoire-géo et EMC", signe: "◍", couleur: "#ff9f5a" },
  { cle: "terminale-philo", nom: "Philosophie", court: "Philosophie", signe: "Φ", couleur: "#b58cff" }
];
// Les deux parcours « 4 matières par jour ».
const PARCOURS = [
  { cle: "premiere", nom: "Se préparer à la 1ère", court: "1ère", matieres: MATIERES_PREMIERE },
  { cle: "terminale", nom: "Se préparer à la Terminale", court: "Terminale", matieres: MATIERES_TERMINALE }
];
const MATIERES_PARCOURS = PARCOURS.flatMap(p => p.matieres.map(m => ({ ...m, parcours: p })));
// Réservés au lycée : ni carte, ni page, ni enregistrement pour une classe de collège.
const accesLycee = classe => (CLASSES.find(c => c.key === classe) || {}).niveau !== "Collège";
// Parcours auquel appartient une matière, ou undefined pour une autre routine.
const parcoursDe = routine => PARCOURS.find(p => p.matieres.some(m => m.cle === routine));
// Adresse de la séance d'un jour : « parole », « articulation », « chinois », « coreen », « maximum », « geopolitique », « ia », « premiere » et « terminale » ont leur propre page.
const adresseJour = (routine, n) => ["parole", "articulation", "chinois", "coreen", "maximum", "geopolitique", "ia", "premiere", "terminale"].includes(routine) ? `${routine}.html?j=${n}` : `jour.html?r=${routine}&j=${n}`;

// Figures animées des cours (routine « quantique ») : les dégradés communs sont ajoutés une fois à la page,
// un appui sur une figure la met en pause, et elles démarrent en pause si l'appareil demande moins de mouvement.
function animerFigures(racine, defs) {
  if (defs && !document.getElementById("defs-figures")) {
    const d = document.createElement("div");
    d.id = "defs-figures";
    d.innerHTML = defs;
    document.body.appendChild(d);
  }
  const calme = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  racine.querySelectorAll("svg.ill").forEach(f => {
    if (f.dataset.pret) return;
    f.dataset.pret = "1";
    if (calme) { f.setCurrentTime(1); f.pauseAnimations(); }
    f.addEventListener("click", () => f.animationsPaused() ? f.unpauseAnimations() : f.pauseAnimations());
  });
}

// Jours de révision (routine « ses ») : questions à se poser, réponse cachée, avec le lien vers le jour du cours.
const cartesHtml = jour => jour.cartes.map(c => `<details class="carte"><summary><small>Jour ${c.n}</small>${c.q}</summary><p>${c.r}</p></details>`).join("");

// Figures de la routine « technologie », rangées à part (un fichier par jour) : « p1 », « p2 »… pour les parties,
// « e1 », « e2 »… pour les encadrés « Exemple ». La figure d'une partie se place après son texte d'introduction,
// avant le premier encadré d'exemple, de méthode, d'attention, d'histoire ou « Pour aller plus loin ».
function insererFigures(racine, figures) {
  racine.querySelectorAll("h3.partie").forEach((titre, k) => {
    const svg = figures["p" + (k + 1)];
    if (!svg) return;
    let avant = titre.nextElementSibling;
    while (avant && !avant.matches("h3.partie, .box-info, .box-exemple, .box-attention, .box-histoire, .box-methode")) avant = avant.nextElementSibling;
    const modele = document.createElement("template");
    modele.innerHTML = svg;
    titre.parentNode.insertBefore(modele.content, avant);
  });
  racine.querySelectorAll(".box-exemple").forEach((boite, k) => {
    if (figures["e" + (k + 1)]) boite.insertAdjacentHTML("beforeend", figures["e" + (k + 1)]);
  });
}

// Une seule session mémorisée : { classe, code }.
function lireSession() {
  // Le code n'est gardé que pour l'onglet ouvert (sessionStorage) : fermer la page oblige à le ressaisir.
  try { localStorage.removeItem(STOCKAGE); } catch (e) {}   // efface un ancien code mémorisé durablement
  try { return JSON.parse(sessionStorage.getItem(STOCKAGE)) || null; } catch (e) { return null; }
}
function ecrireSession(s) {
  try { s ? sessionStorage.setItem(STOCKAGE, JSON.stringify(s)) : sessionStorage.removeItem(STOCKAGE); } catch (e) {}
}
// Session valide (code toujours reconnu) ou null.
async function sessionValide() {
  const s = lireSession();
  if (s && !(await codeValable(s.classe, s.code))) { ecrireSession(null); return null; }
  return s;
}

// Jours terminés : mémorisés sur l'appareil, par code et par routine.
function cleJours(routine, code) { return `routinesite:jours:${routine}:${normaliser(code)}`; }
function lireJours(routine, code) {
  const parcours = PARCOURS.find(p => p.cle === routine);
  if (parcours) {   // jours où les 4 matières sont faites
    const [a, ...autres] = parcours.matieres.map(m => lireJours(m.cle, code));
    return a.filter(n => autres.every(l => l.includes(n)));
  }
  try { return JSON.parse(localStorage.getItem(cleJours(routine, code))) || []; } catch (e) { return []; }
}
function ajouterJour(routine, code, n) {
  const j = lireJours(routine, code);
  if (!j.includes(n)) j.push(n);
  noterActivite(code);
  try { localStorage.setItem(cleJours(routine, code), JSON.stringify(j.sort((a, b) => a - b))); } catch (e) {}
}

// ---------- Jours d'affilée et badges ----------
// Les dates d'activité (un jour de routine fait, quelle que soit la routine) sont gardées sur l'appareil,
// à part des jours faits : la synchronisation avec le Worker ne les touche pas.
function cleDates(code) { return `routinesite:dates:${normaliser(code)}`; }
function dateLocale(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function lireDates(code) { try { return JSON.parse(localStorage.getItem(cleDates(code))) || []; } catch (e) { return []; } }
function noterActivite(code) {
  const d = lireDates(code), auj = dateLocale(new Date());
  if (d.includes(auj)) return;
  d.push(auj);
  try { localStorage.setItem(cleDates(code), JSON.stringify(d.sort().slice(-400))); } catch (e) {}
}
// { actuelle, record, aujourdhui } : la série actuelle compte encore si le dernier jour fait est hier.
function serieJours(code) {
  const ens = new Set(lireDates(code));
  const veille = d => { const x = new Date(d); x.setDate(x.getDate() - 1); return x; };
  let d = new Date(), aujourdhui = ens.has(dateLocale(d));
  if (!aujourdhui) d = veille(d);
  let actuelle = 0;
  while (ens.has(dateLocale(d))) { actuelle++; d = veille(d); }
  let record = 0, cours = 0, prec = null;
  [...ens].sort().forEach(t => {
    const x = new Date(t + "T12:00:00");
    cours = prec && Math.round((x - prec) / 86400000) === 1 ? cours + 1 : 1;
    record = Math.max(record, cours); prec = x;
  });
  return { actuelle, record: Math.max(record, actuelle), aujourdhui };
}
const PALIERS_BADGES = [
  { n: 1, icone: "🌱", nom: "Premier pas" },
  { n: 10, icone: "🥉", nom: "10 jours" },
  { n: 30, icone: "🥈", nom: "30 jours" },
  { n: 50, icone: "🥇", nom: "Mi-parcours" },
  { n: 100, icone: "🏆", nom: "100 jours" }
];
// Parcours court (quantique, 20 jours) : paliers ramenés à sa longueur.
const PALIERS_BADGES_COURTS = [
  { n: 1, icone: "🌱", nom: "Premier pas" },
  { n: 5, icone: "🥉", nom: "5 jours" },
  { n: 10, icone: "🥈", nom: "Mi-parcours" },
  { n: 20, icone: "🏆", nom: "20 jours" }
];
const PALIERS_SERIE = [{ n: 3, icone: "🔥", nom: "3 jours d'affilée" }, { n: 7, icone: "⚡", nom: "7 jours d'affilée" }, { n: 30, icone: "💎", nom: "30 jours d'affilée" }];
// Parcours de 50 jours (technologie, maximum, ses, chinois, coreen, géopolitique).
const PALIERS_BADGES_50 = [
  { n: 1, icone: "🌱", nom: "Premier pas" },
  { n: 5, icone: "🥉", nom: "5 jours" },
  { n: 15, icone: "🥈", nom: "15 jours" },
  { n: 25, icone: "🥇", nom: "Mi-parcours" },
  { n: 50, icone: "🏆", nom: "50 jours" }
];
// Parcours de 25 jours (articulation).
const PALIERS_BADGES_25 = [
  { n: 1, icone: "🌱", nom: "Premier pas" },
  { n: 5, icone: "🥉", nom: "5 jours" },
  { n: 12, icone: "🥈", nom: "Mi-parcours" },
  { n: 25, icone: "🏆", nom: "25 jours" }
];
// Parcours de 60 jours (se préparer à la 1ère ou à la Terminale, créer une IA).
const PALIERS_BADGES_60 = [
  { n: 1, icone: "🌱", nom: "Premier pas" },
  { n: 10, icone: "🥉", nom: "10 jours" },
  { n: 30, icone: "🥇", nom: "Mi-parcours" },
  { n: 60, icone: "🏆", nom: "60 jours" }
];
// Badges d'une routine (nombre de jours faits), gagnés ou à venir.
function badgesHtml(nbFaits, total = 100) {
  return `<div class="badges" aria-label="Badges">${(total === 20 ? PALIERS_BADGES_COURTS : total === 25 ? PALIERS_BADGES_25 : total === 50 ? PALIERS_BADGES_50 : total === 60 ? PALIERS_BADGES_60 : PALIERS_BADGES).map(b => {
    const ok = nbFaits >= b.n;
    return `<span class="badge${ok ? " badge--ok" : ""}" title="${esc(b.nom)}${ok ? " : gagné" : ` : encore ${b.n - nbFaits} jour${b.n - nbFaits > 1 ? "s" : ""}`}"><i>${b.icone}</i>${esc(b.nom)}</span>`;
  }).join("")}</div>`;
}
// Bandeau de la série de jours d'affilée (toutes routines confondues).
function serieHtml(code) {
  const s = serieJours(code);
  const prochain = PALIERS_SERIE.find(p => s.record < p.n);
  const msg = s.actuelle === 0 ? "Fais une séance aujourd'hui pour lancer ta série."
    : s.aujourdhui ? "Séance du jour faite : bravo, reviens demain pour continuer."
    : "Fais une séance aujourd'hui pour ne pas casser ta série.";
  return `<div class="serie">
    <div class="serie-flamme${s.actuelle ? "" : " serie-flamme--eteinte"}"><b>${s.actuelle}</b><span>jour${s.actuelle > 1 ? "s" : ""} d'affilée</span></div>
    <div class="serie-texte"><p>${esc(msg)}</p><p class="serie-record">Record : ${s.record} jour${s.record > 1 ? "s" : ""}${prochain ? ` · prochain badge à ${prochain.n} jours d'affilée` : ""}</p>
    <div class="badges">${PALIERS_SERIE.map(p => `<span class="badge${s.record >= p.n ? " badge--ok" : ""}" title="${esc(p.nom)}"><i>${p.icone}</i>${esc(p.nom)}</span>`).join("")}</div></div>
  </div>`;
}

// ---------- Suivi des jours (Worker « routinesite-suivi ») ----------
// Adresse du Worker, à renseigner après son déploiement (voir worker/LISEZMOI.md),
// par exemple "https://routinesite-suivi.mon-compte.workers.dev". Vide : suivi local seulement.
const URL_SUIVI = "https://routinesite-suivi.mikhub-dev.workers.dev";
const CLE_ATTENTE = "routinesite:attente";

async function appelerSuivi(chemin, corps, delai = 6000) {
  if (!URL_SUIVI) throw new Error("suivi non configuré");
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), delai);
  try {
    const r = await fetch(URL_SUIVI.replace(/\/+$/, "") + chemin, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps), signal: ctl.signal
    });
    const donnees = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(donnees.erreur || `Erreur ${r.status}`); e.statut = r.status; throw e; }
    return donnees;
  } finally { clearTimeout(t); }
}

function lireAttente() { try { return JSON.parse(localStorage.getItem(CLE_ATTENTE)) || []; } catch (e) { return []; } }
function ecrireAttente(l) { try { localStorage.setItem(CLE_ATTENTE, JSON.stringify(l)); } catch (e) {} }

// Enregistre un jour fait auprès du Worker ; si le Worker est injoignable, le jour reste en attente.
// quiz (facultatif) : note du jour, « 5/6 », gardée pour l'enseignant (routine « maximum »).
async function enregistrerJour(session, routine, n, quiz) {
  ajouterJour(routine, session.code, n);
  if (!URL_SUIVI) return;
  try {
    await appelerSuivi("/valider", { classe: session.classe, code: session.code, routine, jour: n, quiz });
  } catch (e) {
    if (e.statut) return; // refus du serveur (code, jour) : inutile de réessayer
    const l = lireAttente();
    if (!l.some(x => x.routine === routine && x.n === n && x.code === session.code)) l.push({ classe: session.classe, code: session.code, routine, n, quiz });
    ecrireAttente(l);
  }
}

// Aligne les jours de l'appareil sur ceux du Worker (la remise à « non fait » par l'enseignant s'y applique).
async function synchroniserJours(session) {
  if (!URL_SUIVI) return false;
  try {
    const attente = lireAttente();
    for (const x of attente) { try { await appelerSuivi("/valider", { classe: x.classe, code: x.code, routine: x.routine, jour: x.n, quiz: x.quiz }); } catch (e) { if (!e.statut) throw e; } }
    if (attente.length) ecrireAttente([]);
    const { jours } = await appelerSuivi("/etat", { classe: session.classe, code: session.code });
    for (const routine of Object.keys(jours)) {
      try { localStorage.setItem(cleJours(routine, session.code), JSON.stringify(jours[routine])); } catch (e) {}
    }
    // Dates des jours faits enregistrées par le serveur : la série de jours d'affilée suit l'élève sur tous ses appareils.
    try {
      const { dates } = await appelerSuivi("/progres/lire", { classe: session.classe, code: session.code });
      if (Array.isArray(dates) && dates.length) {
        const ens = new Set(lireDates(session.code));
        dates.forEach(iso => { const d = new Date(iso); if (!isNaN(d)) ens.add(dateLocale(d)); });
        localStorage.setItem(cleDates(session.code), JSON.stringify([...ens].sort().slice(-400)));
      }
    } catch (e) { /* serveur pas encore à jour : série gardée sur l'appareil */ }
    return true;
  } catch (e) { return false; }
}
