// Page de la routine « Parler, lire et écrire le coréen en 50 jours » (coreen.html) : affichage, exercices, envoi au serveur de suivi.
// Le cours est dans coreen/jours.js, les sons dans coreen/sons/jour-NN.json, le tracé des lettres et les notes dans coreen/mesures.js.
// Même principe que la routine de chinois (chinois/moteur.js), avec le hangeul et l'écriture à la place des tons.
{
const { modules: MODULES, jours: JOURS, lettres: LETTRES } = COURS_KO, { partEntendue, contient } = KO;
const el = id => document.getElementById(id), attendre = ms => new Promise(r => setTimeout(r, ms));
const melange = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const fmt = n => String(Math.round(n * 10) / 10).replace(".", ",");
const ETAPES = [["Écouter", 4], ["Lire et écrire", 7], ["Mots", 4], ["Répéter", 6], ["S'exercer", 7], ["Réviser", 2]];
// Champs d'un jour J : n numéro, t titre, b but, l dialogue [voix, hangeul, français, son, à savoir dire, latin, écriture française], m mots, x mots à tracer et
// d mots de la dictée [hangeul, français, son, latin, écriture française], a lettres nouvelles, k groupes de sons, h leçon d'écriture, s point de langue,
// e éléments à dire [consigne, motif], c conversation [hangeul, français, son, motif, aide, latin, écriture française], r révisions [jour, ligne].
const DERNIER = JOURS.length, nomJour = n => n > 50 ? `Bonus ${n - 50}` : `Jour ${n}`;
let J = JOURS[0], E = null, SONS_J = {}, CHARGE = null, ouvertes = {};

// ---------- Séance du jour, gardée aussi sur l'appareil ----------
// E : étape, réponses (pour l'affichage), et reps : le résultat de chaque épreuve, envoyé au serveur (voir KO.epreuves).
let SESSION = null, SEANCES = [], SERVEUR = false;
const cle = k => `routinesite:coreen:${normaliser(SESSION.code)}:${k}`;
const lireCle = k => { try { return JSON.parse(localStorage.getItem(cle(k))); } catch (e) { return null; } };
const ecrireCle = (k, v) => { try { localStorage.setItem(cle(k), JSON.stringify(v)); } catch (e) {} };
const vide = () => ({ seance: String(Date.now()), envoye: true, reps: {}, notes: {}, retour: "", etape: 0, faits: [], quiz: null, phr: {}, pres: null, conv: {}, su: {} });
const garder = () => ecrireCle(J.n, E);
const derniereSeance = n => SEANCES.filter(s => s.jour === n).pop() || null;
// Les jours 1 à 50 sont comptés par le serveur (commun.js) ; les bonus, d'après leur séance.
const joursFaits = () => [...new Set([...lireJours("coreen", SESSION.code), ...SEANCES.filter(s => s.jour > 50 && s.complet).map(s => s.jour)])];
const elementsJour = () => J.e || [];
const phrasesJour = () => KO.phrases(J);

// Reprend la séance de l'appareil, ou la dernière du serveur (autre appareil). Une séance déjà envoyée mais absente du serveur
// a été remise à zéro par l'enseignant : on repart de rien.
function choisirSeance(n) {
  const locale = lireCle(n), s = derniereSeance(n);
  if (locale && Object.keys(locale.reps || {}).length) {
    const m = SEANCES.find(x => x.jour === n && x.seance === locale.seance);
    if (m) {
      Object.entries(m.reps).forEach(([id, r]) => { const a = locale.reps[id]; if (!a || a.le < r.le) locale.reps[id] = r; else if (a.le === r.le && r.audio) a.audio = r.audio; });
      return { ...vide(), ...locale, notes: m.notes || {}, retour: m.retour || "" };
    }
    if (!SERVEUR || !locale.envoye) return { ...vide(), ...locale };
    return vide();
  }
  if (locale && locale.seance && (!s || locale.seance > s.seance)) return { ...vide(), ...locale };
  return s ? restaurer(s) : vide();
}
// Séance venue d'un autre appareil : les résultats, sans les questions du quiz.
function restaurer(s) {
  const e = { ...vide(), seance: s.seance, reps: s.reps, notes: s.notes || {}, retour: s.retour || "" }, j = JOURS[s.jour - 1], r = s.reps;
  if (r.quiz) e.quiz = { q: [], rep: [], vu: false, fini: Math.round((r.quiz.ok || 0) * 10) };
  KO.phrases(j).forEach((l, i) => { const x = r["p" + (i + 1)]; if (x) e.phr[l] = { auto: x.auto, ok: x.ok || 0, entendu: x.texte || "" }; });
  if (r.parler) e.pres = { auto: r.parler.auto, ok: (r.parler.detail || []).map(Boolean) };
  (j.c || []).forEach((_, i) => { const x = r["c" + (i + 1)]; if (x) e.conv[i] = { auto: x.auto, ok: !!x.ok, entendu: x.texte || "" }; });
  return e;
}

// ---------- Envoi au serveur ----------
// Envois l'un après l'autre : la séance entière à chaque fois, puis l'enregistrement audio de l'épreuve.
let FILE = Promise.resolve();
const enFile = f => (FILE = FILE.then(f, f)), AUDIOS = [];        // AUDIOS : enregistrements à renvoyer après une coupure
function direSauvegarde(ok, t) { const z = el("sauvegarde"); z.textContent = t; z.className = "petit " + (ok ? "ok" : "ko"); }
async function envoyer(s, n) {
  if (!Object.keys(s.reps).length) return;
  const envoi = JSON.stringify(s.reps);
  try {
    const r = await appelerSuivi("/coreen/enregistrer", { classe: SESSION.classe, code: SESSION.code, jour: n, seance: s.seance, reps: s.reps }, 15000);
    if (JSON.stringify(s.reps) === envoi) s.envoye = true;
    SEANCES = [...SEANCES.filter(x => !(x.jour === n && x.seance === s.seance)), { jour: n, seance: s.seance, reps: JSON.parse(envoi), notes: s.notes, retour: s.retour, complet: r.complet }];
    const nouveau = r.complet && !joursFaits().includes(n); if (r.complet && n <= 50) ajouterJour("coreen", SESSION.code, n);
    direSauvegarde(true, r.complet ? `✓ Toutes les épreuves sont enregistrées : ${n > 50 ? "ce bonus" : "le jour " + n} est fait.` : "✓ Enregistré sur le site.");
    AUDIOS.splice(0).forEach(a => enFile(() => archiver(...a)));
    if (nouveau || r.complet) remplirChoix(); if (s === E && E.etape === 5 && !el("e6").hidden) dessinerFin();
  } catch (e) { direSauvegarde(false, `⚠ Gardé sur cet appareil, pas encore envoyé (${e.message}). L'envoi reprendra au prochain exercice ou à la prochaine ouverture de la page.`); }
  finally { ecrireCle(n, s); }
}
async function archiver(s, n, id, blob, le) {
  try {
    const b64 = await new Promise((ok, ko) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(",")[1]); fr.onerror = () => ko(new Error("lecture audio")); fr.readAsDataURL(blob); });
    const r = await appelerSuivi("/coreen/audio", { classe: SESSION.classe, code: SESSION.code, jour: n, seance: s.seance, rep: id, mime: blob.type || "audio/webm", audio: b64 }, 60000);
    if (!s.reps[id] || s.reps[id].essai !== le) return;                 // refaite entre-temps
    s.reps[id].audio = r.fichier; s.envoye = false; await envoyer(s, n);
  } catch (e) {
    if (!e.statut || e.statut >= 500) AUDIOS.push([s, n, id, blob, le]);
    direSauvegarde(false, `⚠ La note est gardée, mais l'enregistrement audio n'est pas encore archivé (${e.message}). Nouvel essai au prochain exercice, tant que la page reste ouverte.`);
  }
}
// Résultat d'une épreuve : r = { ok de 0 à 1 (null : à noter), auto, texte entendu, avis, detail }.
function noter(id, r, blob) {
  const a = E.reps[id], le = Date.now(); E.reps[id] = { ...r, le, essai: le, essais: a ? (a.essais || 1) + 1 : 1 }; delete E.notes[id]; E.envoye = false; garder();
  const s = E, n = J.n; enFile(() => envoyer(s, n)); if (blob) enFile(() => archiver(s, n, id, blob, le));
}
// L'élève juge lui-même une épreuve que le navigateur n'a pas su entendre : même enregistrement, nouvelle note.
function rejuger(id, plus) { if (!E.reps[id]) return; Object.assign(E.reps[id], plus, { le: Date.now() }); delete E.notes[id]; E.envoye = false; garder(); const s = E, n = J.n; enFile(() => envoyer(s, n)); }

// ---------- Affichage du coréen ----------
const LECTURE = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13l11-6.5z"/></svg>`;
// Le hangeul, mot par mot, avec l'écriture latine en dessous (masquée d'office à partir du jour 21).
const coreen = (h, lat) => { const l = (lat || "").split(" "); return `<span class="phrase">${h.split(" ").map((m, i) => `<span class="mot"><span lang="ko">${m}</span><i class="latin">${(l[i] || "").replace(/[.!?,]/g, "")}</i></span>`).join("")}</span>`; };
const seDit = f => `<p class="sedit">Se dit « ${f} »</p>`;
// Lettres qui demandent une astuce : celles du mot ou de la phrase, à portée de clic.
function astuces(h) {
  const l = [...new Set([...h].filter(KO.estSyllabe).flatMap(c => { const [i, v] = KO.lettres(c); return [i === "ㅇ" ? "" : i, v]; }).filter(Boolean))];
  return `<details class="vues"><summary>Aide : les lettres une par une</summary><ul class="astuces">${l.map(x => `<li><b lang="ko">${x}</b> « ${LETTRES[x][0]} » : ${LETTRES[x][1]}</li>`).join("")}</ul></details>`;
}
const latinVu = () => { const v = lireCle("latin"); return v ? v.oui : J.n <= 20; };
function dessinerLatin() { const v = latinVu(); el("contenu").classList.toggle("sans-latin", !v); el("voirLatin").textContent = v ? "Masquer l'écriture latine" : "Afficher l'écriture latine"; el("voirLatin").setAttribute("aria-pressed", v); }

// ---------- Tracé des lettres ----------
const chemin = t => "M" + t.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L");
const GUIDES = `<path class="guide" d="M50 2V98M2 50H98"/>`;
// Modèle d'une syllabe. rang : nombre de traits montrés (tous par défaut) ; numeros : ordre des traits.
function modeleSvg(c, numeros) {
  const T = KO.traits(c);
  return `<g class="modele">${T.map((t, i) => `<path d="${chemin(t)}" data-trait="${i}"/>`).join("")}</g>${numeros ? T.map((t, i) => { const [x, y] = t[0], [u, v] = t[1], d = Math.hypot(u - x, v - y) || 1; return `<g class="num"><circle cx="${(x - (u - x) / d * 4).toFixed(1)}" cy="${(y - (v - y) / d * 4).toFixed(1)}" r="4.6"/><text x="${(x - (u - x) / d * 4).toFixed(1)}" y="${(y - (v - y) / d * 4 + 2.4).toFixed(1)}">${i + 1}</text></g>`; }).join("") : ""}`;
}
const caseModele = (c, numeros) => `<svg class="case-m" viewBox="-6 -6 112 112" role="img" aria-label="${c}">${GUIDES}${modeleSvg(c, numeros)}</svg>`;
// Joue l'écriture d'un modèle, trait après trait.
let ANIME = 0;
async function animer(zone) {
  const n = ++ANIME, traits = [...zone.querySelectorAll(".modele path")]; if (!traits.length) return;
  traits.forEach(p => { const L = p.getTotalLength(); p.style.transition = "none"; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.classList.add("trace"); });
  for (const p of traits) { const L = p.getTotalLength(), ms = 220 + L * 6; p.getBoundingClientRect(); p.style.transition = `stroke-dashoffset ${ms}ms linear`; p.style.strokeDashoffset = 0; await attendre(ms + 160); if (n !== ANIME) break; }
  traits.forEach(p => { p.style.transition = p.style.strokeDasharray = p.style.strokeDashoffset = ""; p.classList.remove("trace"); });
}
// Cases où l'élève écrit. DESSINS[zone] = une liste de traits par syllabe.
const DESSINS = {}, HISTO = {};
const syllabesDe = m => [...m].filter(KO.estSyllabe);
function cadreEcriture(zone, mot, { guide, avis, corrige } = {}) {
  const D = DESSINS[zone] || (DESSINS[zone] = syllabesDe(mot).map(() => [])); let k = -1;
  return `<div class="cases" data-cases="${zone}">${mot.split(" ").map(m => `<span class="groupe-cases">${[...m].map(c => { k++; const a = avis && avis[k];
    return `<span class="une-case ${a ? (a.ok === 1 ? "oui" : a.ok ? "moitie" : "non") : ""}"><svg class="case" viewBox="0 0 100 100" data-case="${k}" role="img" aria-label="Case ${k + 1} : écris ici">${GUIDES}${guide ? `<g class="pale">${modeleSvg(c, true)}</g>` : ""}${corrige ? `<g class="corrige">${modeleSvg(c)}</g>` : ""}<g class="moi">${D[k].map(t => `<path d="${chemin(t)}"/>`).join("")}</g></svg></span>`; }).join("")}</span>`).join("")}</div>`;
}
let PLUME = null;
const pointDe = (svg, e) => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100].map(v => Math.max(0, Math.min(100, v))); };
document.addEventListener("pointerdown", e => {
  const svg = e.target.closest && e.target.closest(".case"); if (!svg || PLUME || e.button > 0) return;
  const zone = svg.closest("[data-cases]").dataset.cases, k = +svg.dataset.case; e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch (_) {}
  const t = [pointDe(svg, e)], p = document.createElementNS("http://www.w3.org/2000/svg", "path"); svg.querySelector(".moi").append(p); PLUME = { id: e.pointerId, svg, zone, k, t, p }; p.setAttribute("d", chemin([...t, t[0]]));
});
document.addEventListener("pointermove", e => {
  if (!PLUME || e.pointerId !== PLUME.id) return;
  for (const x of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) { const q = pointDe(PLUME.svg, x), a = PLUME.t[PLUME.t.length - 1]; if (Math.hypot(q[0] - a[0], q[1] - a[1]) > .8) PLUME.t.push(q); }
  PLUME.p.setAttribute("d", chemin(PLUME.t.length > 1 ? PLUME.t : [...PLUME.t, PLUME.t[0]]));
});
const leverPlume = e => {
  if (!PLUME || e.pointerId !== PLUME.id) return; const { zone, k, t, p } = PLUME; PLUME = null;
  if (t.length < 2 || !DESSINS[zone]) { p.remove(); return; }
  DESSINS[zone][k].push(t); (HISTO[zone] = HISTO[zone] || []).push(k); if (zone[0] === "e") { const b = document.querySelector(`[data-verifier="${zone}"]`); if (b) b.disabled = false; }
};
document.addEventListener("pointerup", leverPlume); document.addEventListener("pointercancel", leverPlume);
const effacer = zone => { delete DESSINS[zone]; delete HISTO[zone]; };
const annulerTrait = zone => { const k = (HISTO[zone] || []).pop(); if (k == null) return; DESSINS[zone][k].pop(); const g = document.querySelector(`[data-cases="${zone}"] [data-case="${k}"] .moi`); if (g && g.lastChild) g.lastChild.remove(); };

// ---------- Sons du jour ----------
const URLS = {};
async function chargerSons(n) {
  const r = await fetch(`coreen/sons/jour-${String(n).padStart(2, "0")}.json`); if (!r.ok) throw new Error(r.status);
  return r.json();
}
async function adresse(id) {
  await CHARGE; if (URLS[id]) return URLS[id]; const s = SONS_J[id]; if (!s) return null;
  return URLS[id] = URL.createObjectURL(new Blob([Uint8Array.from(atob(s), c => c.charCodeAt(0))], { type: "audio/mpeg" }));
}
const son = new Audio(); let lecture = 0;
async function jouer(id, bouton, vitesse, direct) {
  document.querySelectorAll(".joue").forEach(b => b.classList.remove("joue")); if (bouton) bouton.classList.add("joue");
  const n = lecture, src = direct || await adresse(id);
  if (n !== lecture) return false;
  if (!src) { dire("Les sons du jour n'ont pas pu être chargés. Recharge la page."); if (bouton) bouton.classList.remove("joue"); return false; }
  son.onended = son.onerror = son.onpause = null; son.pause(); son.src = src; son.defaultPlaybackRate = son.playbackRate = vitesse || 1; son.preservesPitch = true;
  return new Promise(ok => { const fin = r => { son.onended = son.onerror = son.onpause = null; if (bouton) bouton.classList.remove("joue"); ok(r); }; son.onended = () => fin(true); son.onpause = () => { if (!son.ended) fin(false); }; son.onerror = () => { dire("Le son n'a pas pu être lu. Recharge la page."); fin(false); }; son.play().catch(() => fin(false)); });
}
const dire = t => { el("alerte").textContent = t || ""; el("alerte").hidden = !t; };
let ENCHAINE = false;
function couper() {
  lecture++; ENCHAINE = false; son.pause(); arreterVoix(); document.querySelectorAll(".actif,.encours").forEach(b => b.classList.remove("actif", "encours")); document.querySelectorAll(".joue").forEach(b => b.classList.remove("joue"));
  el("dlg").textContent = "Écouter le dialogue"; el("guide").textContent = "Lancer un tour guidé"; el("tour").textContent = ""; el("lancer").textContent = "Lancer la conversation"; el("convEtat").textContent = "";
}
async function jouerDialogue(vitesse) {
  couper(); const n = lecture; el("dlg").textContent = "Arrêter";
  for (let i = 0; i < J.l.length; i++) {
    const b = document.querySelector(`#dialogue [data-r="${i}"]`); b.classList.add("actif");
    await jouer(J.l[i][3], null, vitesse); b.classList.remove("actif");
    if (n !== lecture) return; await attendre(400); if (n !== lecture) return;
  }
  couper();
}
async function tourGuide() {
  couper(); const n = lecture; el("guide").textContent = "Arrêter";
  for (let i = 0; i < J.l.length; i++) {
    const b = document.querySelector(`#repet [data-r="${i}"]`); b.classList.add("actif"); b.scrollIntoView({ block: "nearest" });
    for (const [v, texte] of [[.7, "Écoute"], [1, "Écoute à vitesse normale"]]) {
      el("tour").textContent = texte; await jouer(J.l[i][3], null, v); if (n !== lecture) return;
      el("tour").textContent = "À toi, répète !"; await attendre((son.duration || 1.5) / v * 1200 + 900); if (n !== lecture) return;
    }
    b.classList.remove("actif");
  }
  couper(); el("tour").textContent = "Tour terminé.";
}

// ---------- Enregistrement et reconnaissance ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let VOIX = null; const MOI = {};
function arreterVoix() { if (VOIX) VOIX.stop = true; }
async function enregistrer({ max, silence, niveau, temps, pret, reconnaitre, attente }) {
  if (VOIX) return null;
  dire(""); son.pause();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { dire("Ce navigateur ne donne pas accès au micro. Ouvre cette page dans Chrome, sur ordinateur."); return null; }
  const moi = VOIX = { stop: false }; let flux, ctx, reco = null, texte = "", finReco = null;
  try { flux = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } }); }
  catch (e) { VOIX = null; dire(e.name === "NotFoundError" ? "Aucun micro trouvé sur cet appareil." : "Micro inaccessible : autorise le micro dans le navigateur, puis recommence."); return null; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)(); try { await ctx.resume(); } catch (e) {}
    const an = ctx.createAnalyser(); an.fftSize = 2048; ctx.createMediaStreamSource(flux).connect(an);
    const buf = new Float32Array(2048), morceaux = [], rec = (() => { try { return new MediaRecorder(flux, { audioBitsPerSecond: 32000 }); } catch (_) { return new MediaRecorder(flux); } })();
    rec.ondataavailable = e => { if (e.data.size) morceaux.push(e.data); }; rec.start();
    if (reconnaitre && SR) try {
      reco = new SR(); reco.lang = "ko-KR"; reco.continuous = true; reco.interimResults = true; reco.maxAlternatives = 3;
      reco.onresult = e => { texte = [0, 1, 2].map(k => [...e.results].map(x => (x[k] || x[0]).transcript).join("")).join("\n"); };
      finReco = new Promise(ok => { reco.onend = reco.onerror = ok; }); reco.start();
    } catch (e) { reco = null; }
    if (pret) pret();
    const t0 = performance.now(); let parle = 0, dernier = 0;
    while (true) {
      const t = (performance.now() - t0) / 1000; an.getFloatTimeDomainData(buf); const r = Math.sqrt(buf.reduce((s, x) => s + x * x, 0) / 2048);
      if (niveau) niveau.style.width = Math.min(100, r * 500) + "%"; if (temps) temps(t);
      if (r > 0.015) { dernier = t; if (!parle) parle = t; }
      if (moi.stop || t > max || (silence && parle && t - dernier > silence) || (attente && !parle && t > attente)) break;
      await attendre(40);
    }
    if (niveau) niveau.style.width = 0;
    await new Promise(ok => { rec.onstop = ok; rec.stop(); });
    if (reco) { try { reco.stop(); } catch (e) {} await Promise.race([finReco, attendre(2500)]); }
    const blob = new Blob(morceaux, { type: rec.mimeType || "audio/webm" });
    return { blob, url: URL.createObjectURL(blob), parle: !!parle, textes: texte.split("\n").filter(t => t.trim()) };
  } catch (e) { dire("L'enregistrement a échoué (" + e.message + "). Recommence."); return null; }
  finally { flux.getTracks().forEach(t => t.stop()); if (ctx) ctx.close(); VOIX = null; }
}
const garderSon = (cle, url) => { if (MOI[cle]) URL.revokeObjectURL(MOI[cle]); MOI[cle] = url; };
const boutonsVoix = b => document.querySelectorAll("[data-dire],[data-phr],[data-conv],#pres,#lancer").forEach(x => { x.disabled = !!b && x !== b; });
const SANS_VOIX = "Je n'ai pas entendu de voix. Rapproche-toi du micro et parle un peu plus fort.";

// ---------- Étape 2 : lire et écrire ----------
let ENTRAINE = 0, AVIS_X = null;                                          // mot en cours d'entraînement, et l'avis sur le dernier essai
const carteLettre = ([l, id]) => `<div class="bloc lettre"><button class="dessin" data-anime aria-label="Revoir le tracé de ${l}">${caseModele(l, true)}</button><div><p><b lang="ko" class="grande">${l}</b> « ${LETTRES[l][0]} »</p><p class="petit doux">${LETTRES[l][1]}</p><div class="ligne"><button data-son="${id}">Écouter</button><button data-anime>Voir le tracé</button></div></div></div>`;
function dessinerEntrainement() {
  const [h, fr, id, lat, dit] = J.x[ENTRAINE];
  el("entrainement").innerHTML = `<div class="ligne onglets">${J.x.map((x, i) => `<button data-mot="${i}" lang="ko" ${i === ENTRAINE ? 'aria-current="true"' : ""}>${x[0]}</button>`).join("")}</div>
    <div class="ligne"><b lang="ko" class="grande">${h}</b><span>${fr}</span><i class="latin">${lat}</i><span class="doux latin">« ${dit} »</span><button class="rond" data-son="${id}" aria-label="Écouter ce mot">${LECTURE}</button></div>
    ${cadreEcriture("x" + ENTRAINE, h, { guide: true, avis: AVIS_X })}
    ${AVIS_X ? `<p role="status" class="avis">${AVIS_X.every(a => a.ok === 1) ? "Tout est juste : bon ordre et bon sens." : AVIS_X.map((a, k) => a.ok === 1 ? "" : `<b lang="ko">${a.c}</b> : ${a.avis}`).filter(Boolean).join("<br>")}</p>` : ""}
    <div class="ligne"><button data-montre>Voir écrire</button><button data-annule="x${ENTRAINE}">Annuler un trait</button><button data-efface="x${ENTRAINE}">Effacer</button><button class="plein" data-controle>Vérifier</button>${ENTRAINE < J.x.length - 1 ? `<button data-mot="${ENTRAINE + 1}">Mot suivant</button>` : ""}</div>`;
}
function dessinerEtape2() {
  el("leconT").textContent = J.h[0]; el("lecon").innerHTML = J.h[1];
  el("blocLettres").hidden = !J.a; if (J.a) el("lettres").innerHTML = J.a.map(carteLettre).join("");
  dessinerEntrainement();
}

// ---------- Étape 3 : sons et mots ----------
function carteMot(m, i) {
  const [h, fr, id, lat, dit] = m;
  return `<div class="bloc carte">${coreen(h, lat)}<p>${fr}</p>${seDit(dit)}${astuces(h)}<div class="jauge"><i></i></div>
    <div class="ligne"><button data-son="${id}">Écouter</button><button data-dire="${i}">${MOI["m" + i] ? "Refaire" : "M'enregistrer"}</button>${MOI["m" + i] ? `<button data-moi="m${i}">Ma voix</button>` : ""}</div></div>`;
}
const dessinerMots = () => { el("mots").innerHTML = J.m.map(carteMot).join(""); };
function dessinerEtape3() {
  el("blocSons").hidden = !J.k; if (J.k) el("sons").innerHTML = J.k.map(g => `<div class="bloc groupe">${g.map(([h, id, lat, dit]) => `<div><button data-son="${id}" lang="ko">${h}</button><p class="petit doux">« ${dit} »</p></div>`).join("")}</div>`).join("");
  dessinerMots(); el("savoirT").textContent = J.s[0]; el("savoir").innerHTML = J.s[1];
}
async function direMot(b) {
  if (VOIX) { arreterVoix(); return; }
  const k = b.dataset.dire, jour = J; boutonsVoix(b); b.textContent = "Attends…";
  const r = await enregistrer({ max: 5, silence: .7, attente: 5, niveau: b.closest(".carte").querySelector(".jauge i"), pret: () => { b.textContent = "Parle ! (arrêter)"; b.className = "stop"; } });
  boutonsVoix(); if (jour !== J) return;
  if (r && r.parle) garderSon("m" + k, r.url);
  dessinerMots(); if (r && !r.parle) dire(SANS_VOIX); else if (r) jouer(null, null, 1, MOI["m" + k]);
}

// ---------- Exercice 1 : écoute et lecture ----------
// Une question : { g genre, i son, p hangeul, c choix, j rang du bon choix, … }. Genres : son (sons voisins), ecrit (entendre, choisir le hangeul),
// lire (lire le hangeul sans l'entendre), sens (comprendre une phrase).
function nouveauQuiz() {
  const unique = (l, k) => l.filter((x, i) => l.findIndex(y => y[k] === x[k]) === i), mots = unique([...J.m, ...J.x, ...(J.n > 1 ? JOURS[J.n - 2].x : [])], 0).filter(m => m[0].length < 9), uns = unique(mots, 1);
  // tirer : 4 choix ; pour le hangeul, des mots de longueur voisine
  const tirer = (l, bon, k) => { const ecart = v => k === 0 ? Math.abs(v.length - bon[0].length) : 0, c = melange([bon[k], ...melange([...new Set(l.map(x => x[k]).filter(v => v !== bon[k]))]).sort((a, b) => ecart(a) - ecart(b)).slice(0, 3)]); return { c, j: c.indexOf(bon[k]) }; };
  const sons = melange(J.k || []).slice(0, 2).map(g => { const j = Math.floor(Math.random() * g.length); return { g: "son", i: g[j][1], p: g[j][0], d: g[j][3], c: g.map(x => x[0]), j }; });
  const tas = melange(uns), ecrits = tas.slice(0, 2).map(m => ({ g: "ecrit", i: m[2], p: m[0], f: m[1], d: m[4], ...tirer(mots, m, 0) }));
  const lire = tas.slice(2, 5).map(m => J.n <= 20 ? { g: "lire", i: m[2], p: m[0], f: m[1], d: m[4], ...tirer(mots, m, 4) } : { g: "lire", i: m[2], p: m[0], f: m[1], d: m[4], ...tirer(uns, m, 1) });
  const l = [...J.l, ...J.r.map(([d, i]) => JOURS[d - 1].l[i]), ...(J.c || []).map(c => ["A", c[0], c[1], c[2], 0, c[5], c[6]])], u = unique(unique(l, 2), 1);
  const sens = melange(u).slice(0, 10 - sons.length - 5).map(x => ({ g: "sens", i: x[3], p: x[1], f: x[2], d: x[6], ...tirer(u, x, 2) }));
  const q = [...sons, ...ecrits, ...lire, ...sens]; while (q.length < 10) { const m = tas[q.length % tas.length]; q.push({ g: "ecrit", i: m[2], p: m[0], f: m[1], d: m[4], ...tirer(mots, m, 0) }); }
  E.quiz = { q, rep: [], vu: false }; garder();
}
const quizFini = () => !!E.quiz && (E.quiz.fini != null || (E.quiz.q.length > 0 && E.quiz.rep.length === E.quiz.q.length));
const justes = () => E.quiz && E.quiz.fini != null ? E.quiz.fini : E.quiz ? E.quiz.rep.filter((r, k) => r === E.quiz.q[k].j).length : 0;
function dessinerQuiz() {
  if (!E.quiz) nouveauQuiz();
  const { q, rep, vu, fini } = E.quiz, i = vu ? rep.length - 1 : rep.length, ok = justes(), nb = fini != null ? 10 : q.length;
  el("consigne1").textContent = `${nb} questions. Réécoute autant que tu veux avant de répondre.`;
  if (fini != null || i >= nb) { el("quiz").innerHTML = `<p><b style="font-size:2rem">${ok} / ${nb}</b></p><p>${ok >= 9 ? "Excellent." : ok >= 6 ? "Bon travail. Revois ce que tu as raté aux étapes 1 à 3." : "Pas de souci : refais les étapes 1 à 3, puis recommence."}</p><button data-refaire>Refaire avec d'autres questions</button>`; return; }
  const x = q[i], titre = { son: "Quelle syllabe entends-tu ?", ecrit: "Quel mot entends-tu ?", lire: J.n <= 20 ? "Comment se lit ce mot ?" : "Que veut dire ce mot ?", sens: "Que veut dire cette phrase ?" }[x.g], ko = x.g === "son" || x.g === "ecrit";
  el("quiz").innerHTML = `<div class="ligne">${x.g === "lire" ? `<span>Question ${i + 1} sur ${nb}</span><b lang="ko" class="grande">${x.p}</b>` : `<button class="${vu ? "" : "plein"}" data-son="${x.i}">${LECTURE.replace("<svg", '<svg width="13" height="13" fill="currentColor" style="margin-right:8px"')}Écouter la question ${i + 1} sur ${nb}</button>`}<span>${titre}</span><span class="doux">${ok} juste${ok > 1 ? "s" : ""}</span></div>
    <div class="choix ${x.g === "sens" ? "phrases" : ""}">${x.c.map((c, k) => `<button data-rep="${k}" ${vu ? "disabled" : ""} class="${vu ? (k === x.j ? "juste" : k === rep[i] ? "faux" : "") : ""}">${ko ? `<b lang="ko" style="font-size:1.35rem">${c}</b>` : c}</button>`).join("")}</div>
    ${vu ? `<div class="ligne" role="status"><b>${rep[i] === x.j ? "Oui." : "Non."}</b><b lang="ko" style="font-size:1.3rem">${x.p}</b><span class="doux">« ${x.d} »</span>${x.f ? `<span>${x.f}</span>` : ""}${x.g === "lire" ? `<button data-son="${x.i}">Écouter</button>` : ""}<button class="plein" data-suite>${i === nb - 1 ? "Voir ma note" : "Question suivante"}</button></div>` : ""}`;
}

// ---------- Exercice 2 : la dictée, 4 mots à écrire ----------
const MES_ESSAIS = {};                                                    // avis du dernier essai, le temps que la page reste ouverte
function dessinerDictee() {
  el("dictee").innerHTML = J.d.map(([h, fr, id], i) => {
    const z = "e" + (i + 1), r = E.reps[z], enCours = !r || MES_ESSAIS[z] === "refaire"; if (!enCours && !DESSINS[z] && r.trace) DESSINS[z] = KO.decoder(r.trace);
    const n = syllabesDe(h).length; if (DESSINS[z] && DESSINS[z].length !== n) effacer(z);
    const avis = enCours ? null : Array.isArray(MES_ESSAIS[z]) ? MES_ESSAIS[z] : KO.jugerMot(h, DESSINS[z] || []).cases;
    return `<div class="dit mot-dicte ${!enCours && r.ok === 1 ? "oui" : ""}"><div class="ligne"><button data-son="${id}">Écouter</button><span class="fr">${fr}</span>${enCours ? "" : `<b lang="ko" class="grande">${h}</b>`}</div>
      ${cadreEcriture(z, h, { avis, corrige: !enCours })}
      ${enCours ? "" : `<p class="petit" role="status">${r.ok === 1 ? "Tout est juste." : avis.map(a => a.ok === 1 ? "" : `<b lang="ko">${a.c}</b> : ${a.avis}`).filter(Boolean).join("<br>")}</p>`}
      <div class="ligne">${enCours ? `<button data-annule="${z}">Annuler un trait</button><button data-efface="${z}">Effacer</button><button class="plein" data-verifier="${z}" ${DESSINS[z] && DESSINS[z].some(t => t.length) ? "" : "disabled"}>Vérifier</button>` : `<button data-montre>Voir écrire</button><button data-reecrire="${z}">Réécrire</button>`}</div></div>`; }).join("");
}
function verifierDictee(z) {
  const h = J.d[+z.slice(1) - 1][0], D = DESSINS[z] || [], r = KO.jugerMot(h, D); MES_ESSAIS[z] = r.cases;
  noter(z, { ok: r.ok, auto: true, trace: KO.coder(D), avis: r.cases.filter(a => a.ok < 1).map(a => `${a.c} : ${a.avis}`).join(" ").slice(0, 160) }); dessinerDictee();
}
const dicteeFaite = () => J.d.every((_, i) => E.reps["e" + (i + 1)]);

// ---------- Exercice 3 : 4 phrases à dire ----------
function dessinerEx3() {
  el("phrases").innerHTML = `<div class="lignes" style="margin-top:0">${phrasesJour().map(i => {
    const [, h, fr, id, , lat, dit] = J.l[i], r = E.phr[i];
    return `<div class="dit ${r && r.ok === 1 ? "oui" : ""}"><div style="display:grid;gap:6px"><p class="fr">${fr}</p>${r ? coreen(h, lat) + seDit(dit) : ""}${r ? `<p class="petit" role="status">${r.auto ? (r.ok === 1 ? "Phrase reconnue." : r.ok ? "Phrase reconnue en partie." : "Phrase non reconnue : réécoute le modèle et recommence.") : "Réécoute-toi, puis juge toi-même."}${r.entendu ? ` Entendu : « <span lang="ko">${esc(r.entendu)}</span> ».` : ""}</p>` : ""}<div class="jauge"><i></i></div></div>
      <div class="ligne"><button data-phr="${i}" class="${r ? "" : "plein"}">${r ? "Refaire" : "Dire en coréen"}</button>${r ? `<button data-son="${id}">Modèle</button>` : ""}${MOI["p" + i] ? `<button data-moi="p${i}">Ma voix</button>` : ""}${r && !r.auto ? `<button data-juge="${i}" aria-pressed="${r.ok === 1}">${r.ok === 1 ? "Bien dite" : "Je l'ai bien dite"}</button>` : ""}</div></div>`; }).join("")}</div>`;
}
async function direPhrase(b) {
  if (VOIX) { arreterVoix(); return; }
  const i = b.dataset.phr, jour = J, l = J.l[i]; boutonsVoix(b); b.textContent = "Attends…";
  const r = await enregistrer({ max: 10, silence: 1.2, attente: 6, reconnaitre: true, niveau: b.closest(".dit").querySelector(".jauge i"), pret: () => { b.textContent = "Parle ! (arrêter)"; b.className = "stop"; } });
  boutonsVoix(); if (jour !== J) return;
  if (r && r.parle) { const meilleur = r.textes.map(t => [partEntendue(l[1], t), t]).sort((a, b) => b[0] - a[0])[0] || [0, ""], auto = r.textes.length > 0, ok = meilleur[0] >= .88 ? 1 : meilleur[0] >= .65 ? .5 : 0;
    E.phr[i] = { auto, ok, entendu: meilleur[1] }; garderSon("p" + i, r.url); noter("p" + (phrasesJour().indexOf(+i) + 1), { ok: auto ? ok : null, auto, texte: meilleur[1] }, r.blob); }
  dessinerEx3(); if (r && !r.parle) dire(SANS_VOIX);
}
const phrasesFaites = () => phrasesJour().every(i => E.phr[i]);
const lesNotes = () => KO.notes(J, E);

// ---------- Exercice 4 : parler seul, ou conversation bilan ----------
const DUREE = () => J.n < 6 ? 15 : J.n < 26 ? 20 : 30;
function dessinerEx4() {
  const conv = !!J.c; el("exParler").hidden = conv; el("exConv").hidden = !conv;
  el("titre4").textContent = conv ? "Exercice 4 : la conversation" : `Exercice 4 : parle ${DUREE()} secondes sans t'arrêter`;
  el("consigne4").textContent = conv ? `Écoute la question, puis réponds à voix haute. ${J.c.length} questions s'enchaînent ; tu peux aussi les faire une par une.` : "Sans regarder le dialogue. Dis ces éléments en coréen, dans l'ordre que tu veux.";
  if (conv) { dessinerConv(); return; }
  const p = E.pres;
  el("elements").innerHTML = elementsJour().map(([n], i) => { const o = p && p.ok[i]; return `<li class="${o ? "oui" : ""}">${n}<small>${!p ? "à dire" : p.auto ? (o ? "reconnu" : "pas reconnu") : `<button data-coche="${i}" aria-pressed="${!!o}">${o ? "Dit" : "Je l'ai dit"}</button>`}</small></li>`; }).join("");
  el("presSon").innerHTML = MOI.pres ? `<audio controls src="${MOI.pres}"></audio>` : "";
  if (!VOIX) { el("pres").textContent = p ? "Recommencer" : "Commencer à parler"; el("pres").className = p ? "" : "plein"; el("presEtat").textContent = !p ? "" : `${fmt(noteParole() || 0)} / 10${p.auto ? "" : ". Réécoute-toi et coche ce que tu as dit : la reconnaissance vocale n'a rien donné."}`; }
}
const noteParole = () => lesNotes().parole;
const partPres = () => ({ ok: E.pres.ok.filter(Boolean).length / elementsJour().length, detail: E.pres.ok.map(Number) });
const ex4Fait = () => J.c ? Object.keys(E.conv).length === J.c.length : !!E.pres;
async function sePresenter() {
  if (VOIX) { arreterVoix(); return; }
  couper(); const b = el("pres"), jour = J, d = DUREE(); boutonsVoix(b); el("presEtat").textContent = "Attends le signal…"; el("presJauge").hidden = false;
  const r = await enregistrer({ max: d, silence: 5, reconnaitre: true, niveau: el("presJauge").firstElementChild, temps: t => { el("presEtat").textContent = `Parle ! Encore ${Math.max(0, Math.ceil(d - t))} s`; }, pret: () => { b.textContent = "J'ai fini"; b.className = "stop"; } });
  boutonsVoix(); el("presJauge").hidden = true; if (jour !== J) { dessinerEx4(); return; }
  if (r && r.parle) { garderSon("pres", r.url); E.pres = { auto: r.textes.length > 0, ok: elementsJour().map(x => r.textes.some(t => contient(x[1], t))) }; noter("parler", { ...partPres(), ...(E.pres.auto ? {} : { ok: null }), auto: E.pres.auto, texte: r.textes[0] || "" }, r.blob); }
  dessinerEx4(); if (r && !r.parle) dire(SANS_VOIX);
}
function dessinerConv() {
  el("conv").innerHTML = J.c.map(([h, fr, id, , aide, lat], i) => { const r = E.conv[i];
    return `<div class="dit ${r && r.ok ? "oui" : ""}" data-q="${i}"><div style="display:grid;gap:4px">${coreen(h, lat)}<p class="doux">${fr}</p><p class="petit">${aide}</p><div class="jauge"><i></i></div><p class="petit" role="status">${!r ? "" : r.auto ? (r.ok ? "Réponse comprise." : "Réponse pas reconnue. Réessaie avec une phrase simple.") + (r.entendu ? ` Entendu : « <span lang="ko">${esc(r.entendu)}</span> ».` : "") : "Réécoute-toi, puis juge toi-même."}</p></div>
      <div class="ligne"><button data-son="${id}">Question</button><button data-conv="${i}">${r ? "Refaire" : "Répondre"}</button>${MOI["c" + i] ? `<button data-moi="c${i}">Ma voix</button>` : ""}${r && !r.auto ? `<button data-juge3="${i}" aria-pressed="${!!r.ok}">${r.ok ? "Bien répondu" : "J'ai bien répondu"}</button>` : ""}</div></div>`; }).join("");
  if (!ENCHAINE && ex4Fait()) el("convEtat").textContent = `${fmt(noteParole())} / 10`;
}
async function repondre(i, b) {
  const jour = J, max = J.n === 50 ? 20 : 12; if (b) { boutonsVoix(b); b.textContent = "Attends…"; }
  const r = await enregistrer({ max, silence: J.n === 50 ? 2.5 : 1.8, attente: 8, reconnaitre: true, niveau: document.querySelector(`[data-q="${i}"] .jauge i`), pret: () => { if (b) { b.textContent = "Parle ! (arrêter)"; b.className = "stop"; } else el("convEtat").textContent = "Réponds !"; } });
  boutonsVoix(); if (jour !== J) return false;
  if (r && r.parle) { const auto = r.textes.length > 0, bon = r.textes.find(t => contient(J.c[i][3], t)); E.conv[i] = { auto, ok: !!bon, entendu: bon || r.textes[0] || "" }; garderSon("c" + i, r.url); noter("c" + (i + 1), { ok: auto ? (bon ? 1 : 0) : null, auto, texte: E.conv[i].entendu }, r.blob); }
  dessinerConv(); if (r && !r.parle && b) dire(SANS_VOIX);
  return !!r;
}
async function conversation() {
  couper(); const n = lecture; ENCHAINE = true;
  for (let i = 0; i < J.c.length; i++) {
    const z = () => document.querySelector(`[data-q="${i}"]`); z().classList.add("encours"); z().scrollIntoView({ block: "nearest" });
    el("lancer").textContent = "Arrêter"; el("convEtat").textContent = `Question ${i + 1} sur ${J.c.length} : écoute`; await jouer(J.c[i][2]); if (n !== lecture) return;
    const ok = await repondre(i); if (n !== lecture) return; if (!ok) break; await attendre(500); if (n !== lecture) return;
  }
  couper(); if (noteParole() != null) el("convEtat").textContent = `Conversation terminée : ${fmt(noteParole())} / 10`;
}

// ---------- Étape 6 : révision et bilan ----------
function cartesJour() { return [...J.l.filter(l => l[4]).map(l => [l, J.n]), ...J.r.map(([d, i]) => [JOURS[d - 1].l[i], d])]; }
const jourFini = () => lesNotes().complet;
function dessinerFin() {
  const l = cartesJour(), retour = [1, 3, 7].map(d => J.n + d).filter(n => n <= 50 && J.n <= 50);
  el("consigne6").textContent = `Parle à voix haute avant d'ouvrir la carte.${J.r.length ? " Les cartes des jours passés reviennent pour ne pas les oublier." : ""}${retour.length ? ` Les premières phrases d'aujourd'hui reviendront ${retour.length > 1 ? "aux jours " + retour.slice(0, -1).join(", ") + " et " + retour[retour.length - 1] : "au jour " + retour[0]}.` : ""}`;
  el("cartes").innerHTML = l.map(([[, h, fr, id, , lat, dit], d], i) => `<div class="bloc"><div>${d !== J.n ? `<span class="jour">${nomJour(d)}</span>` : ""}<p class="fr">${fr}</p></div>${ouvertes[i] ? `${coreen(h, lat)}${seDit(dit)}<div class="ligne"><button data-su="${i}" data-v="1" aria-pressed="${E.su[i] === 1}" class="${E.su[i] === 1 ? "plein" : ""}">Je savais</button><button data-su="${i}" data-v="0" aria-pressed="${E.su[i] === 0}" class="${E.su[i] === 0 ? "plein" : ""}">À revoir</button><button class="rond" data-son="${id}" aria-label="Réécouter">${LECTURE}</button></div>` : `<button data-ouvrir="${i}" data-id="${id}">Vérifier</button>`}</div>`).join("");
  const t = lesNotes(), su = Object.values(E.su).filter(v => v === 1).length, note = x => x == null ? "–" : fmt(x);
  el("bilan").innerHTML = `<h2>${J.n > 50 ? nomJour(J.n) : "Ton jour " + J.n}</h2><div class="chiffres"><span><b>${note(t.quiz)} / 10</b>écoute et lecture</span><span><b>${note(t.ecrit)} / 10</b>écriture</span><span><b>${note(t.phrases)} / 10</b>phrases dites</span><span><b>${note(t.parole)} / 10</b>${J.c ? "conversation" : "parole"}</span><span><b>${su} / ${l.length}</b>cartes sues</span></div><p>${jourFini() ? `Les 4 exercices sont faits : ${J.n > 50 ? "ce bonus" : "le jour " + J.n} est terminé.` : "Le jour compte quand les 4 exercices de l'étape « S'exercer » sont faits."}</p>${Object.keys(E.notes).length ? `<p class="doux">Notes revues par ton enseignant.</p>` : ""}${E.retour ? `<p style="white-space:pre-wrap"><b>Mot de ton enseignant :</b> ${esc(E.retour)}</p>` : ""}<div class="ligne">${J.n < DERNIER ? `<button class="${jourFini() ? "plein" : ""}" data-jour="${J.n + 1}">Passer au ${nomJour(J.n + 1).toLowerCase()}</button>` : ""}<button data-zero>Recommencer ce jour</button></div>`;
}

// ---------- Programme et navigation ----------
function remplirChoix() {
  const f = joursFaits(); el("choixJour").innerHTML = MODULES.map((m, k) => `<optgroup label="${k < 10 ? k + 1 + ". " : ""}${esc(m)}">${JOURS.slice(k * 5, k * 5 + 5).map(j => `<option value="${j.n}" ${j === J ? "selected" : ""}>${nomJour(j.n)}${f.includes(j.n) ? " ✓" : ""} : ${esc(j.t)}</option>`).join("")}</optgroup>`).join("");
}
function voirProgramme() {
  couper(); dire(""); const f = joursFaits(), nf = f.filter(n => n <= 50).length; el("programme").hidden = false; ETAPES.forEach((_, k) => { el("e" + (k + 1)).hidden = true; }); el("etapes").hidden = el("bas").hidden = el("voirLatin").hidden = true;
  el("sousTitre").textContent = "30 minutes par jour, à l'oral et à l'écrit"; el("avancee").textContent = nf ? `${nf} jour${nf > 1 ? "s" : ""} terminé${nf > 1 ? "s" : ""} sur 50. Le dernier jour de chaque module est une conversation bilan.` : "Fais un jour à la fois, dans l'ordre : l'alphabet s'apprend en 20 jours. Le dernier jour de chaque module est une conversation bilan.";
  el("modules").innerHTML = MODULES.map((m, k) => `<div class="module"><h3>${m}<span>${k < 10 ? `Module ${k + 1}` : "À faire quand tu veux, plutôt après le jour 20"}</span></h3><div class="tuiles">${JOURS.slice(k * 5, k * 5 + 5).map(j => { const s = derniereSeance(j.n), t = s && KO.notes(j, s); return `<button data-jour="${j.n}" class="${f.includes(j.n) ? "ok" : ""} ${j === J ? "ici" : ""}"><b>${nomJour(j.n)}</b><span class="petit">${j.t}</span><span class="petit doux" lang="ko">${j.a ? j.a.map(a => a[0]).join(" ") : j.x[0][0]}</span>${t ? `<span class="petit doux">${f.includes(j.n) ? "fait, " : ""}${t.complet ? `${fmt(t.somme)} / ${t.max}` : `${t.faites} épreuves sur ${t.total}`}</span>` : f.includes(j.n) ? `<span class="petit doux">fait</span>` : ""}</button>`; }).join("")}</div></div>`).join("");
  history.replaceState(null, "", "?programme"); document.title = "Parler, lire et écrire le coréen en 50 jours · RoutineSite"; scrollTo(0, 0);
}
function aller(i) {
  couper(); dire(""); ANIME++; E.etape = i; garder(); el("programme").hidden = true; el("etapes").hidden = el("bas").hidden = el("voirLatin").hidden = false;
  ETAPES.forEach((_, k) => { el("e" + (k + 1)).hidden = k !== i; });
  el("etapes").innerHTML = ETAPES.map(([n, m], k) => `<button data-etape="${k}" ${k === i ? 'aria-current="step"' : ""}>${n}<small class="${E.faits.includes(k) ? "fait" : ""}">${E.faits.includes(k) ? "fait" : m + " min"}</small></button>`).join("");
  el("prec").hidden = i === 0; el("suiv").hidden = i === 5;
  if (i === 1) dessinerEtape2(); if (i === 2) dessinerEtape3(); if (i === 4) { dessinerQuiz(); dessinerDictee(); dessinerEx3(); dessinerEx4(); } if (i === 5) dessinerFin();
}
function ouvrirJour(n) {
  couper(); J = JOURS[n - 1]; E = choisirSeance(n); garder(); ouvertes = {}; ENTRAINE = 0; AVIS_X = null; ecrireCle("dernier", n);
  [DESSINS, HISTO, MES_ESSAIS].forEach(o => Object.keys(o).forEach(k => delete o[k]));
  Object.keys(MOI).forEach(k => { URL.revokeObjectURL(MOI[k]); delete MOI[k]; }); Object.keys(URLS).forEach(k => { URL.revokeObjectURL(URLS[k]); delete URLS[k]; });
  SONS_J = {}; CHARGE = chargerSons(n).then(s => { if (J.n === n) SONS_J = s; }).catch(() => { if (J.n === n) dire("Les sons du jour n'ont pas pu être chargés. Vérifie ta connexion, puis recharge la page."); });
  el("sousTitre").textContent = `${nomJour(n)} : ${J.t}`; el("titreJour").textContent = J.t; el("butJour").textContent = `${J.b} Écoute d'abord le dialogue en suivant le hangeul.`;
  el("jPrec").disabled = n === 1; el("jSuiv").disabled = n === DERNIER; remplirChoix(); dessinerLatin();
  el("dialogue").innerHTML = J.l.map(([v, h, fr, id, , lat], i) => `<div class="bulle ${v}" data-r="${i}"><span class="qui">${v === "A" ? "Elle" : "Lui"}</span><div>${coreen(h, lat)}<p class="trad">${fr}</p></div><button class="rond" data-son="${id}" aria-label="Écouter cette phrase">${LECTURE}</button></div>`).join("");
  el("repet").innerHTML = J.l.map(([, h, fr, id, , lat, dit], i) => `<div class="bloc replique" data-r="${i}"><div>${coreen(h, lat)}<p class="trad">${fr}</p></div><div class="ligne"><button data-son="${id}" data-v="0.7">Lent</button><button data-son="${id}">Normal</button></div><div class="astuce">${seDit(dit)}${astuces(h)}</div></div>`).join("");
  history.replaceState(null, "", "?j=" + n); document.title = `${nomJour(n)} · Coréen · RoutineSite`; if (!E.envoye) { const s = E; enFile(() => envoyer(s, n)); }
  aller(Math.min(5, Math.max(0, E.etape | 0))); scrollTo(0, 0);
}
el("choixJour").addEventListener("change", e => ouvrirJour(+e.target.value));
document.addEventListener("click", ev => {
  const b = ev.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
  if (d.etape) aller(+d.etape);
  else if (d.jour) ouvrirJour(+d.jour);
  else if (d.son) { couper(); dire(""); jouer(d.son, b, +d.v || 1); }
  else if (d.moi) { couper(); jouer(null, b, 1, MOI[d.moi]); }
  else if (d.dire) { if (!VOIX) couper(); direMot(b); }
  else if (d.phr) { if (!VOIX) couper(); direPhrase(b); }
  else if (d.conv) { if (VOIX) arreterVoix(); else { couper(); repondre(+d.conv, b); } }
  else if ("anime" in d) animer(b.closest(".lettre"));
  else if ("montre" in d) animer(b.closest("#entrainement, .mot-dicte"));
  else if (d.mot) { ANIME++; effacer("x" + d.mot); ENTRAINE = +d.mot; AVIS_X = null; dessinerEntrainement(); }
  else if (d.annule) annulerTrait(d.annule);
  else if (d.efface) { ANIME++; effacer(d.efface); if (d.efface[0] === "x") { AVIS_X = null; dessinerEntrainement(); } else dessinerDictee(); }
  else if ("controle" in d) { AVIS_X = KO.jugerMot(J.x[ENTRAINE][0], DESSINS["x" + ENTRAINE] || []).cases; dessinerEntrainement(); }
  else if (d.verifier) verifierDictee(d.verifier);
  else if (d.reecrire) { effacer(d.reecrire); MES_ESSAIS[d.reecrire] = "refaire"; dessinerDictee(); }
  else if (d.rep) { E.quiz.rep.push(+d.rep); E.quiz.vu = true; garder(); dessinerQuiz();
    if (quizFini()) { const { q, rep } = E.quiz; noter("quiz", { ok: justes() / q.length, auto: true, texte: q.filter((x, k) => rep[k] !== x.j).map(x => `${x.p}${x.f ? ` (${x.f.replace(/<[^>]+>/g, "")})` : ""}`).join(" ; ") }); } }
  else if ("suite" in d) { E.quiz.vu = false; garder(); dessinerQuiz(); const x = E.quiz.q[E.quiz.rep.length]; if (x && x.g !== "lire") { couper(); jouer(x.i, document.querySelector("#quiz [data-son]")); } }
  else if ("refaire" in d) { nouveauQuiz(); dessinerQuiz(); }
  else if (d.coche) { E.pres.ok[+d.coche] = !E.pres.ok[+d.coche]; rejuger("parler", partPres()); dessinerEx4(); }
  else if (d.juge) { E.phr[d.juge].ok = E.phr[d.juge].ok === 1 ? 0 : 1; rejuger("p" + (phrasesJour().indexOf(+d.juge) + 1), { ok: E.phr[d.juge].ok }); dessinerEx3(); }
  else if (d.juge3) { E.conv[d.juge3].ok = !E.conv[d.juge3].ok; rejuger("c" + (+d.juge3 + 1), { ok: E.conv[d.juge3].ok ? 1 : 0 }); dessinerConv(); }
  else if (d.ouvrir) { ouvertes[d.ouvrir] = true; dessinerFin(); couper(); jouer(d.id); }
  else if (d.su) { E.su[d.su] = +d.v; garder(); dessinerFin(); }
  else if ("zero" in d) { if (confirm("Recommencer ce jour ? Tes notes actuelles restent visibles par ton enseignant.")) { ecrireCle(J.n, vide()); ouvrirJour(J.n); } }
  else if (b.id === "versProg") voirProgramme();
  else if (b.id === "voirLatin") { ecrireCle("latin", { oui: !latinVu() }); dessinerLatin(); }
  else if (b.id === "jPrec") ouvrirJour(J.n - 1);
  else if (b.id === "jSuiv") ouvrirJour(J.n + 1);
  else if (b.id === "dlg") { if (b.textContent === "Arrêter") couper(); else jouerDialogue(1); }
  else if (b.id === "dlgLent") jouerDialogue(.7);
  else if (b.id === "guide") { if (b.textContent === "Arrêter") couper(); else tourGuide(); }
  else if (b.id === "lancer") { if (b.textContent === "Arrêter") { couper(); boutonsVoix(); } else conversation(); }
  else if (b.id === "voirTrad") { const cache = el("dialogue").classList.toggle("sans-trad"); b.setAttribute("aria-pressed", !cache); b.textContent = (cache ? "Afficher " : "Masquer ") + "la traduction"; }
  else if (b.id === "pres") sePresenter();
  else if (b.id === "suiv") { if (!E.faits.includes(E.etape)) E.faits.push(E.etape); aller(E.etape + 1); scrollTo(0, 0); }
  else if (b.id === "prec") { aller(E.etape - 1); scrollTo(0, 0); }
});
// ---------- Accès : même code ZF que le reste du site ----------
sessionValide().then(async s => {
  if (!s) { location.replace("index.html"); return; }
  SESSION = s;
  const [r] = await Promise.all([appelerSuivi("/coreen/etat", { classe: s.classe, code: s.code }, 12000).catch(() => null), synchroniserJours(s)]);
  SERVEUR = !!r; SEANCES = r ? r.seances : [];
  if (!r) direSauvegarde(false, "Le serveur de suivi n'a pas répondu : tes résultats sont gardés sur cet appareil et seront envoyés plus tard.");
  const q = new URLSearchParams(location.search), n = parseInt(q.get("j"), 10), faits = joursFaits();
  const prochain = Array.from({ length: 50 }, (_, i) => i + 1).find(x => !faits.includes(x)) || 50;
  ouvrirJour(n >= 1 && n <= DERNIER ? n : prochain); if (q.has("programme")) voirProgramme();
  el("contenu").hidden = false;
});
}
