// Page de la routine « Parler chinois en 50 jours » (chinois.html) : affichage, exercices, envoi au serveur de suivi.
// Le cours est dans chinois/jours.js, les sons dans chinois/sons/jour-NN.json, les mesures et les notes dans chinois/mesures.js.
{
const { modules: MODULES, jours: JOURS, dit: DIT, banque: BANQUE } = COURS_ZH, { courbeVoix, avisTon, niveauDe, moyenneDe, ecartCourbes, avisCourbe, partEntendue, contient } = ZH;
const el = id => document.getElementById(id), attendre = ms => new Promise(r => setTimeout(r, ms));
const melange = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const fmt = n => String(Math.round(n * 10) / 10).replace(".", ",");
const ETAPES = [["Écouter", 4], ["Mots et tons", 6], ["Répéter", 8], ["Parler", 7], ["Réviser", 5]];
const NOMS = ["", "1ᵉʳ ton", "2ᵉ ton", "3ᵉ ton", "4ᵉ ton"], GESTES = ["", "haut et plat", "monte", "bas, creusé", "tombe"];
const TRUCS = ["", "Tiens une seule note, comme chez le médecin : « Aaaah ».", "Monte comme quand tu demandes « Hein ? ».", "Descends dans le grave et traîne, comme un « Mouais… » peu convaincu.", "Tombe d'un coup, comme un « Non ! » sec."];
// Champs d'un jour J : n numéro, t titre, b but, l dialogue [voix, pinyin, français, son, à savoir dire, sinogrammes], m mots [pinyin, français, son],
// q quatre tons, k groupes de sons, s point de langue, e éléments à dire [consigne, motif], c conversation [pinyin, français, son, motif, aide], r révisions [jour, ligne].
const DERNIER = JOURS.length, nomJour = n => n > 50 ? `Bonus ${n - 50}` : `Jour ${n}`;
let J = JOURS[0], E = null, SONS_J = {}, CHARGE = null, ouvertes = {}, moiMots = {};

// ---------- Séance du jour, gardée aussi sur l'appareil ----------
// E : étape, réponses et courbes (pour l'affichage), et reps : le résultat de chaque épreuve, envoyé au serveur (voir ZH.epreuves).
let SESSION = null, SEANCES = [], SERVEUR = false;
const cle = k => `routinesite:chinois:${normaliser(SESSION.code)}:${k}`;
const lireCle = k => { try { return JSON.parse(localStorage.getItem(cle(k))); } catch (e) { return null; } };
const ecrireCle = (k, v) => { try { localStorage.setItem(cle(k), JSON.stringify(v)); } catch (e) {} };
const vide = () => ({ seance: String(Date.now()), envoye: true, reps: {}, notes: {}, retour: "", etape: 0, faits: [], quiz: null, tons: {}, phr: {}, pres: null, conv: {}, su: {} });
const garder = () => ecrireCle(J.n, E);
const derniereSeance = n => SEANCES.filter(s => s.jour === n).pop() || null;
// Les jours 1 à 50 sont comptés par le serveur (commun.js) ; les bonus, d'après leur séance.
const joursFaits = () => [...new Set([...lireJours("chinois", SESSION.code), ...SEANCES.filter(s => s.jour > 50 && s.complet).map(s => s.jour)])];
const elementsJour = () => J.e || [];
const phrasesJour = () => ZH.phrases(J);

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
// Séance venue d'un autre appareil : les résultats, sans les courbes ni les questions du quiz.
function restaurer(s) {
  const e = { ...vide(), seance: s.seance, reps: s.reps, notes: s.notes || {}, retour: s.retour || "" }, j = JOURS[s.jour - 1], r = s.reps;
  if (r.quiz) e.quiz = { q: [], rep: [], vu: false, fini: Math.round((r.quiz.ok || 0) * 10) };
  if (j.q) j.q.forEach((q, i) => { if (r["t" + (i + 1)]) e.tons[q[3]] = true; }); else ZH.phrases(j).forEach((l, i) => { const x = r["p" + (i + 1)]; if (x) e.phr[l] = { auto: x.auto, ok: x.ok || 0, entendu: x.texte || "" }; });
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
    const r = await appelerSuivi("/chinois/enregistrer", { classe: SESSION.classe, code: SESSION.code, jour: n, seance: s.seance, reps: s.reps }, 15000);
    if (JSON.stringify(s.reps) === envoi) s.envoye = true;
    SEANCES = [...SEANCES.filter(x => !(x.jour === n && x.seance === s.seance)), { jour: n, seance: s.seance, reps: JSON.parse(envoi), notes: s.notes, retour: s.retour, complet: r.complet }];
    const nouveau = r.complet && !joursFaits().includes(n); if (r.complet && n <= 50) ajouterJour("chinois", SESSION.code, n);
    direSauvegarde(true, r.complet ? `✓ Toutes les épreuves sont enregistrées : ${n > 50 ? "ce bonus" : "le jour " + n} est fait.` : "✓ Enregistré sur le site.");
    AUDIOS.splice(0).forEach(a => enFile(() => archiver(...a)));
    if (nouveau || r.complet) remplirChoix(); if (s === E && E.etape === 4 && !el("e5").hidden) dessinerFin();
  } catch (e) { direSauvegarde(false, `⚠ Gardé sur cet appareil, pas encore envoyé (${e.message}). L'envoi reprendra au prochain exercice ou à la prochaine ouverture de la page.`); }
  finally { ecrireCle(n, s); }
}
async function archiver(s, n, id, blob, le) {
  try {
    const b64 = await new Promise((ok, ko) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(",")[1]); fr.onerror = () => ko(new Error("lecture audio")); fr.readAsDataURL(blob); });
    const r = await appelerSuivi("/chinois/audio", { classe: SESSION.classe, code: SESSION.code, jour: n, seance: s.seance, rep: id, mime: blob.type || "audio/webm", audio: b64 }, 60000);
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

// ---------- Dessins ----------
const TRACES = ["M15 11h4", "M4 4h26", "M4 16C14 15 24 9 30 3", "M4 9C9 18 18 19 21 15S27 7 30 6", "M5 3C14 6 23 11 29 17"];
const melodie = t => `<svg viewBox="0 0 34 20" class="t${t}" aria-hidden="true"><path d="${TRACES[t]}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
const decoupe = p => p.split(" ").map(m => m.split("-").map(s => s.match(/^(\D+)(\d)(.*)$/)));
const pinyin = p => `<span class="phrase" lang="zh-Latn">${decoupe(p).map(m => `<span class="mot">${m.map(([, a, t, b]) => `<span class="syl">${melodie(t)}<i class="t${t}">${a}${b}</i></span>`).join("")}</span>`).join("")}</span>`;
const tonsDe = p => decoupe(p).flat().map(x => +x[2]);
const LECTURE = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13l11-6.5z"/></svg>`;
// Astuces : celles des syllabes nouvelles du jour sont affichées, les autres restent à portée de clic.
const cleSon = t => t.normalize("NFD").replace(/u\u0308/g, "v").replace(/[^a-zA-Z]/g, "").toLowerCase();
function astuces(p, tout) {
  const vues = new Set(), ligne = ([, a]) => { const d = DIT[cleSon(a)]; return `<li><b lang="zh-Latn">${a.toLowerCase()}</b> se dit « ${d[0]} » : ${d[1]}</li>`; };
  const l = decoupe(p).flat().filter(([, a]) => { const c = cleSon(a), n = !vues.has(c); vues.add(c); return n; }), neuves = l.filter(([, a]) => tout || DIT[cleSon(a)][2] >= J.n), autres = l.filter(x => !neuves.includes(x));
  return (neuves.length ? `<ul class="astuces">${neuves.map(ligne).join("")}</ul>` : "") + (autres.length ? `<details class="vues"><summary>Se dit « ${l.map(([, a]) => DIT[cleSon(a)][0].toLowerCase()).join(" ")} »${neuves.length ? " : syllabes déjà vues" : " : revoir les astuces"}</summary><ul class="astuces">${autres.map(ligne).join("")}</ul></details>` : "");
}
const courbeModele = id => { const c = (SONS_J[id] || [])[1]; return c ? c.map((v, i) => [i / Math.max(1, c.length - 1), v == null ? null : v / 10]) : null; };
function courbeHtml(id, ton, moi, essais) {
  const m = courbeModele(id); if (!m) return `<svg class="courbe" viewBox="0 0 260 130" role="img" aria-label="Courbe en cours de chargement"></svg>`;
  // Chaque voix a sa hauteur : on décale l'ensemble des essais de l'élève, pas chaque essai séparément, pour garder l'écart entre les tons.
  const l = Object.entries(essais || (moi ? { [id]: moi } : {})).filter(([i]) => courbeModele(i)), dec = l.length ? moyenneDe(l.map(([i, c]) => niveauDe(courbeModele(i)) - niveauDe(c))) : 0;
  const ref = ton ? J.q.flatMap(x => courbeModele(x[2]) || []) : m, v = ref.map(p => p[1]).filter(x => x != null), milieu = (Math.min(...v) + Math.max(...v)) / 2, demi = Math.max(5.5, (Math.max(...v) - Math.min(...v)) / 2 + 1.5), BAS = milieu - demi, HAUT = milieu + demi;
  const trace = (c, d) => { let t = "", leve = true; c.forEach(([x, y]) => { if (y == null) { leve = true; return; } const z = Math.max(BAS, Math.min(HAUT, y + d)); t += `${leve ? "M" : "L"}${(12 + x * 236).toFixed(1)} ${(122 - (z - BAS) / (HAUT - BAS) * 112).toFixed(1)}`; leve = false; }); return t; };
  return `<svg class="courbe" viewBox="0 0 260 130" preserveAspectRatio="none" role="img" aria-label="Courbe du modèle${moi ? " et de ta voix" : ""}"><path d="${trace(m, 0)}" stroke="var(--${ton ? "t" + ton : "bleu"})" stroke-width="7" opacity="${moi ? .55 : 1}" vector-effect="non-scaling-stroke"/>${moi ? `<path class="moi" d="${trace(moi, dec)}" vector-effect="non-scaling-stroke"/>` : ""}</svg>`;
}

// ---------- Sons du jour ----------
const URLS = {};
async function chargerSons(n) {
  const r = await fetch(`chinois/sons/jour-${String(n).padStart(2, "0")}.json`); if (!r.ok) throw new Error(r.status);
  return r.json();
}
async function adresse(id) {
  await CHARGE; if (URLS[id]) return URLS[id]; const s = SONS_J[id]; if (!s) return null;
  return URLS[id] = URL.createObjectURL(new Blob([Uint8Array.from(atob(s[0]), c => c.charCodeAt(0))], { type: "audio/mpeg" }));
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
      reco = new SR(); reco.lang = "zh-CN"; reco.continuous = true; reco.interimResults = true; reco.maxAlternatives = 3;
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
    const brut = await ctx.decodeAudioData(await blob.arrayBuffer()), off = new OfflineAudioContext(1, Math.ceil(brut.duration * 16000), 16000), src = off.createBufferSource();
    src.buffer = brut; src.connect(off.destination); src.start();
    return { blob, url: URL.createObjectURL(blob), x: (await off.startRendering()).getChannelData(0), parle: !!parle, textes: texte.split("\n").filter(t => t.trim()) };
  } catch (e) { dire("L'enregistrement a échoué (" + e.message + "). Recommence."); return null; }
  finally { flux.getTracks().forEach(t => t.stop()); if (ctx) ctx.close(); VOIX = null; }
}
const garderSon = (cle, url) => { if (MOI[cle]) URL.revokeObjectURL(MOI[cle]); MOI[cle] = url; };
const arrondir = c => c && c.map(p => [+p[0].toFixed(3), p[1] == null ? null : +p[1].toFixed(2)]);
const boutonsVoix = b => document.querySelectorAll("[data-dire],[data-phr],[data-conv],#pres,#lancer").forEach(x => { x.disabled = !!b && x !== b; });
const SANS_VOIX = "Je n'ai pas entendu de voix. Rapproche-toi du micro et parle un peu plus fort.";

// ---------- Étape 2 : tons, sons, mots ----------
function carteTon(q, zone) {
  const [py, fr, id, code] = q, ton = +code.slice(-1), ex = zone === "ex2", courbe = c => Array.isArray(E.tons[c]) ? E.tons[c] : null, essais = Object.fromEntries(J.q.filter(x => courbe(x[3])).map(x => [x[2], courbe(x[3])])), moi = ex ? courbe(code) : null, fait = !!E.tons[code], haut = courbe(J.q[0][3]);
  const avis = moi ? avisTon(ton, moi, ton !== 1 && haut ? niveauDe(haut) : null) : null, cle = "t" + code;
  return `<div class="${ex ? "" : "bloc "}carte"><div class="titre"><b class="t${ton}" lang="zh-Latn">${py}</b><span>${fr}</span></div>${courbeHtml(id, ton, moi, essais)}<p class="petit"><b class="t${ton}">${NOMS[ton]}</b> : ${GESTES[ton]}</p><p class="petit doux">${TRUCS[ton]}</p>
    ${ex ? `<p class="avis ${avis ? (avis[0] ? "ok" : "non") : ""}" role="status">${avis ? avis[1] : fait ? "Déjà enregistré." : ""}</p><div class="jauge"><i></i></div>` : ""}
    <div class="ligne"><button data-son="${id}">Écouter</button>${ex ? `<button data-dire="${code}" data-zone="ex2" class="${fait ? "" : "plein"}">${fait ? "Refaire" : "M'enregistrer"}</button>${MOI[cle] ? `<button data-moi="${cle}">Ma voix</button>` : ""}` : ""}</div></div>`;
}
function carteMot(m, i) {
  const [p, fr, id] = m, t = tonsDe(p), moi = moiMots[i], avis = moi && courbeModele(id) ? (t.length === 1 && t[0] ? avisTon(t[0], moi, null) : avisCourbe(ecartCourbes(courbeModele(id), moi))) : null;
  return `<div class="bloc carte"><div>${pinyin(p)}<p class="doux">${fr}</p></div>${courbeHtml(id, 0, moi)}${astuces(p)}${avis ? `<p class="avis ${avis[0] ? "ok" : "non"}" role="status">${avis[1]}</p>` : ""}<div class="jauge"><i></i></div>
    <div class="ligne"><button data-son="${id}">Écouter</button><button data-dire="${i}" data-zone="mots">${moi ? "Refaire" : "M'enregistrer"}</button>${MOI["m" + i] ? `<button data-moi="m${i}">Ma voix</button>` : ""}</div></div>`;
}
const dessinerMots = () => { el("mots").innerHTML = J.m.map(carteMot).join(""); };
function dessinerEtape2() {
  el("blocQuatre").hidden = !J.q; if (J.q) el("tons").innerHTML = J.q.map(q => carteTon(q, "tons")).join("");
  el("blocSons").hidden = !J.k; if (J.k) el("sons").innerHTML = J.k.map(g => `<div class="bloc groupe">${g.map(([p, id, b]) => `<div><button data-son="${id}" lang="zh-Latn">${p}</button><p class="petit doux">« ${DIT[b][0]} » : ${DIT[b][1]}</p></div>`).join("")}</div>`).join("");
  dessinerMots(); el("savoirT").textContent = J.s[0]; el("savoir").innerHTML = J.s[1];
}
async function direTon(b) {
  if (VOIX) { arreterVoix(); return; }
  const mot = b.dataset.zone === "mots", k = b.dataset.dire, carte = b.closest(".carte"), jour = J, une = !mot || tonsDe(J.m[k][0]).length === 1;
  boutonsVoix(b); b.textContent = "Attends…";
  const r = await enregistrer({ max: 5, silence: .7, attente: 5, niveau: carte.querySelector(".jauge i"), pret: () => { b.textContent = "Parle ! (arrêter)"; b.className = "stop"; } });
  boutonsVoix(); if (jour !== J) return;
  let muet = false;
  if (r) { const c = courbeVoix(r.x, 16000, une); if (c) { if (mot) { moiMots[k] = arrondir(c); garderSon("m" + k, r.url); } else { E.tons[k] = arrondir(c); garderSon("t" + k, r.url); const i = J.q.findIndex(q => q[3] === k), h = E.tons[J.q[0][3]], a = avisTon(i + 1, E.tons[k], i && Array.isArray(h) ? niveauDe(h) : null); noter("t" + (i + 1), { ok: a[0] ? 1 : 0, auto: true, avis: a[1] }, r.blob); } } else muet = true; }
  if (mot) dessinerMots(); else dessinerEx2();
  if (muet) dire(SANS_VOIX);
}

// ---------- Exercice 1 : quiz d'écoute ----------
// Une question : { g genre, i son, c choix, j rang du bon choix, … }. Genres : ton (syllabe), mel (mélodie d'un mot), son (syllabes voisines), sens (phrase).
function nouveauQuiz() {
  const tons = nb => { const p = melange([3, 3, 2, 2]).slice(0, 4), banque = J.n === 1 ? BANQUE : [...BANQUE, ...JOURS.slice(1, J.n).flatMap(j => j.q || [])]; return melange([1, 2, 3, 4].flatMap(t => melange(banque.filter(b => b[3].endsWith(t))).slice(0, nb === 10 ? p[t - 1] : 2))).slice(0, nb).map(b => ({ g: "ton", i: b[2], p: b[0], f: b[1], j: +b[3].slice(-1) - 1 })); };
  const mel = nb => melange(J.m.filter(m => tonsDe(m[0]).length > 1)).slice(0, nb).map(m => {
    const bon = tonsDe(m[0]), c = [bon.join("")]; let garde = 0;
    while (c.length < 4 && garde++ < 200) { const x = bon.map(t => t === 0 ? 0 : 1 + Math.floor(Math.random() * 4)); if (x.some((t, k) => t === 3 && x[k + 1] === 3) || c.includes(x.join(""))) continue; c.push(x.join("")); }
    const l = melange(c); return { g: "mel", i: m[2], p: m[0], f: m[1], c: l, j: l.indexOf(c[0]) };
  });
  const sons = nb => melange(J.k || []).slice(0, nb).map(g => { const j = Math.floor(Math.random() * g.length); return { g: "son", i: g[j][1], p: g[j][0], c: g.map(x => x[0]), j }; });
  const sens = nb => { const l = [...J.l, ...J.r.map(([d, i]) => JOURS[d - 1].l[i]), ...(J.c || []).map(c => ["A", c[0], c[1], c[2]])], u = l.filter((x, k) => l.findIndex(y => y[2] === x[2]) === k && l.findIndex(y => y[1] === x[1]) === k);
    return melange(u).slice(0, nb).map(x => { const c = melange([x[2], ...melange(u.filter(y => y !== x).map(y => y[2])).slice(0, 3)]); return { g: "sens", i: x[3], p: x[1], f: x[2], c, j: c.indexOf(x[2]) }; }); };
  let q = J.n === 1 ? tons(10) : J.n < 5 ? [...tons(5), ...sens(5)] : J.k ? [...sons(4), ...mel(2)] : mel(4);
  if (J.n >= 5) q = [...q, ...sens(10 - q.length)];
  E.quiz = { q, rep: [], vu: false }; garder();
}
const quizFini = () => !!E.quiz && (E.quiz.fini != null || (E.quiz.q.length > 0 && E.quiz.rep.length === E.quiz.q.length));
const justes = () => E.quiz && E.quiz.fini != null ? E.quiz.fini : E.quiz ? E.quiz.rep.filter((r, k) => r === E.quiz.q[k].j).length : 0;
function dessinerQuiz() {
  if (!E.quiz) nouveauQuiz();
  const { q, rep, vu, fini } = E.quiz, i = vu ? rep.length - 1 : rep.length, ok = justes(), nb = fini != null ? 10 : q.length;
  el("consigne1").textContent = `${nb} questions. Réécoute autant que tu veux avant de répondre.`;
  if (fini != null || i >= nb) { el("quiz").innerHTML = `<p><b style="font-size:2rem">${ok} / ${nb}</b></p><p>${ok >= 9 ? "Excellente oreille." : ok >= 6 ? "Bon travail. Réécoute à l'étape 2 ce que tu as raté." : "Pas de souci : refais les étapes 1 et 2, puis recommence."}</p><button data-refaire>Refaire avec d'autres questions</button>`; return; }
  const x = q[i], titre = { ton: "Quel ton entends-tu ?", mel: "Quelle mélodie entends-tu ?", son: "Quelle syllabe entends-tu ?", sens: "Que veut dire cette phrase ?" }[x.g];
  const choix = x.g === "ton" ? [1, 2, 3, 4].map(k => `${melodie(k)}<b>${NOMS[k]}</b><span class="petit doux">${GESTES[k]}</span>`) : x.c.map(c => x.g === "mel" ? `<span class="paire">${[...c].map(t => melodie(+t)).join("")}</span>` : x.g === "son" ? `<b lang="zh-Latn" style="font-size:1.2rem">${c}</b>` : c);
  el("quiz").innerHTML = `<div class="ligne"><button class="${vu ? "" : "plein"}" data-son="${x.i}">${LECTURE.replace("<svg", '<svg width="13" height="13" fill="currentColor" style="margin-right:8px"')}Écouter la question ${i + 1} sur ${nb}</button><span>${titre}</span><span class="doux">${ok} juste${ok > 1 ? "s" : ""}</span></div>
    <div class="choix ${x.g === "sens" ? "phrases" : ""}">${choix.map((c, k) => `<button data-rep="${k}" ${vu ? "disabled" : ""} class="${vu ? (k === x.j ? "juste" : k === rep[i] ? "faux" : "") : ""}">${c}</button>`).join("")}</div>
    ${vu ? `<div class="ligne" role="status"><b>${rep[i] === x.j ? "Oui." : "Non."}</b>${/\d/.test(x.p) ? pinyin(x.p) : `<b class="${x.g === "ton" ? "t" + (x.j + 1) : ""}" lang="zh-Latn" style="font-size:1.3rem">${x.p}</b>`}${x.f ? `<span>${x.f}</span>` : ""}<button class="plein" data-suite>${i === nb - 1 ? "Voir ma note" : "Question suivante"}</button></div>${astuces(/\d/.test(x.p) ? x.p : x.p + "1", x.g !== "sens")}` : ""}`;
}

// ---------- Exercice 2 : les 4 tons (jours 1 à 4), puis 4 phrases à dire ----------
function dessinerEx2() {
  if (J.q) { el("titre2").textContent = "Exercice 2 : dis les 4 tons"; el("consigne2").textContent = "Enregistre chaque syllabe. La courbe blanche est ta voix. Le conseil est indicatif et ne compte pas dans la note."; el("ex2").innerHTML = `<div class="quatre">${J.q.map(q => carteTon(q, "ex2")).join("")}</div>`; return; }
  el("titre2").textContent = "Exercice 2 : dis ces phrases en chinois"; el("consigne2").textContent = "Lis le français, dis la phrase en chinois. La note porte sur les mots reconnus ; la mélodie est indicative.";
  el("ex2").innerHTML = `<div class="lignes" style="margin-top:0">${phrasesJour().map(i => {
    const [, p, fr, id] = J.l[i], r = E.phr[i], c = r && r.c && courbeModele(id) ? avisCourbe(ecartCourbes(courbeModele(id), r.c)) : null;
    return `<div class="dit ${r && r.ok === 1 ? "oui" : ""}"><div style="display:grid;gap:6px"><p class="fr">${fr}</p>${r ? pinyin(p) : ""}${r ? `<p class="petit" role="status">${r.auto ? (r.ok === 1 ? "Phrase reconnue." : r.ok ? "Phrase reconnue en partie." : "Phrase non reconnue : réécoute le modèle et recommence.") : "Réécoute-toi, puis juge toi-même."}${r.entendu ? ` Entendu : « ${esc(ZH.lirePinyin(r.entendu).join(" "))} ».` : ""}${c ? ` <span class="doux">${c[1]}</span>` : ""}</p>` : ""}<div class="jauge"><i></i></div></div>
      <div>${r ? courbeHtml(id, 0, r.c) : ""}</div><div class="ligne"><button data-phr="${i}" class="${r ? "" : "plein"}">${r ? "Refaire" : "Dire en chinois"}</button>${r ? `<button data-son="${id}">Modèle</button>` : ""}${MOI["p" + i] ? `<button data-moi="p${i}">Ma voix</button>` : ""}${r && !r.auto ? `<button data-juge="${i}" aria-pressed="${r.ok === 1}">${r.ok === 1 ? "Bien dite" : "Je l'ai bien dite"}</button>` : ""}</div></div>`; }).join("")}</div>`;
}
async function direPhrase(b) {
  if (VOIX) { arreterVoix(); return; }
  const i = b.dataset.phr, jour = J, l = J.l[i]; boutonsVoix(b); b.textContent = "Attends…";
  const r = await enregistrer({ max: 9, silence: 1.2, attente: 6, reconnaitre: true, niveau: b.closest(".dit").querySelector(".jauge i"), pret: () => { b.textContent = "Parle ! (arrêter)"; b.className = "stop"; } });
  boutonsVoix(); if (jour !== J) return;
  if (r && r.parle) { const meilleur = r.textes.map(t => [partEntendue(l[5], t), t]).sort((a, b) => b[0] - a[0])[0] || [0, ""], auto = r.textes.length > 0, ok = meilleur[0] >= .8 ? 1 : meilleur[0] >= .5 ? .5 : 0, c = arrondir(courbeVoix(r.x, 16000)), m = courbeModele(l[3]);
    E.phr[i] = { auto, ok, c, entendu: meilleur[1] }; garderSon("p" + i, r.url); noter("p" + (phrasesJour().indexOf(+i) + 1), { ok: auto ? ok : null, auto, texte: meilleur[1], avis: c && m ? avisCourbe(ecartCourbes(m, c))[1] : "" }, r.blob); }
  dessinerEx2(); if (r && !r.parle) dire(SANS_VOIX);
}
const ex2Faits = () => J.q ? J.q.filter(q => E.tons[q[3]]).length : phrasesJour().filter(i => E.phr[i]).length, ex2Total = () => J.q ? 4 : phrasesJour().length;
const lesNotes = () => ZH.notes(J, E), notePhrases = () => lesNotes().phrases;

// ---------- Exercice 3 : parler seul, ou conversation bilan ----------
const DUREE = () => J.n < 6 ? 15 : J.n < 26 ? 20 : 30;
function dessinerEx3() {
  const conv = !!J.c; el("exParler").hidden = conv; el("exConv").hidden = !conv;
  el("titre3").textContent = conv ? "Exercice 3 : la conversation" : `Exercice 3 : parle ${DUREE()} secondes sans t'arrêter`;
  el("consigne3").textContent = conv ? `Écoute la question, puis réponds à voix haute. ${J.c.length} questions s'enchaînent ; tu peux aussi les faire une par une.` : "Sans regarder le dialogue. Dis ces éléments en chinois, dans l'ordre que tu veux.";
  if (conv) { dessinerConv(); return; }
  const p = E.pres;
  el("elements").innerHTML = elementsJour().map(([n], i) => { const o = p && p.ok[i]; return `<li class="${o ? "oui" : ""}">${n}<small>${!p ? "à dire" : p.auto ? (o ? "reconnu" : "pas reconnu") : `<button data-coche="${i}" aria-pressed="${!!o}">${o ? "Dit" : "Je l'ai dit"}</button>`}</small></li>`; }).join("");
  el("presSon").innerHTML = MOI.pres ? `<audio controls src="${MOI.pres}"></audio>` : "";
  if (!VOIX) { el("pres").textContent = p ? "Recommencer" : "Commencer à parler"; el("pres").className = p ? "" : "plein"; el("presEtat").textContent = !p ? "" : `${fmt(note3() || 0)} / 10${p.auto ? "" : ". Réécoute-toi et coche ce que tu as dit : la reconnaissance vocale n'a rien donné."}`; }
}
const note3 = () => lesNotes().parole;
const partPres = () => ({ ok: E.pres.ok.filter(Boolean).length / elementsJour().length, detail: E.pres.ok.map(Number) });
const ex3Fait = () => J.c ? Object.keys(E.conv).length === J.c.length : !!E.pres;
async function sePresenter() {
  if (VOIX) { arreterVoix(); return; }
  couper(); const b = el("pres"), jour = J, d = DUREE(); boutonsVoix(b); el("presEtat").textContent = "Attends le signal…"; el("presJauge").hidden = false;
  const r = await enregistrer({ max: d, silence: 5, reconnaitre: true, niveau: el("presJauge").firstElementChild, temps: t => { el("presEtat").textContent = `Parle ! Encore ${Math.max(0, Math.ceil(d - t))} s`; }, pret: () => { b.textContent = "J'ai fini"; b.className = "stop"; } });
  boutonsVoix(); el("presJauge").hidden = true; if (jour !== J) { dessinerEx3(); return; }
  if (r && r.parle) { garderSon("pres", r.url); E.pres = { auto: r.textes.length > 0, ok: elementsJour().map(x => r.textes.some(t => contient(x[1], t))) }; noter("parler", { ...partPres(), ...(E.pres.auto ? {} : { ok: null }), auto: E.pres.auto, texte: r.textes[0] || "" }, r.blob); }
  dessinerEx3(); if (r && !r.parle) dire(SANS_VOIX);
}
function dessinerConv() {
  el("conv").innerHTML = J.c.map(([p, fr, id, , aide], i) => { const r = E.conv[i];
    return `<div class="dit ${r && r.ok ? "oui" : ""}" data-q="${i}"><div style="display:grid;gap:4px">${pinyin(p)}<p class="doux">${fr}</p><p class="petit">${aide}</p><div class="jauge"><i></i></div></div><p class="petit" role="status">${!r ? "" : r.auto ? (r.ok ? "Réponse comprise." : "Réponse pas reconnue. Réessaie avec une phrase simple.") + (r.entendu ? ` Entendu : « ${esc(ZH.lirePinyin(r.entendu).join(" "))} ».` : "") : "Réécoute-toi, puis juge toi-même."}</p>
      <div class="ligne"><button data-son="${id}">Question</button><button data-conv="${i}">${r ? "Refaire" : "Répondre"}</button>${MOI["c" + i] ? `<button data-moi="c${i}">Ma voix</button>` : ""}${r && !r.auto ? `<button data-juge3="${i}" aria-pressed="${!!r.ok}">${r.ok ? "Bien répondu" : "J'ai bien répondu"}</button>` : ""}</div></div>`; }).join("");
  if (!ENCHAINE && ex3Fait()) el("convEtat").textContent = `${fmt(note3())} / 10`;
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
  couper(); if (note3() != null) el("convEtat").textContent = `Conversation terminée : ${fmt(note3())} / 10`;
}

// ---------- Étape 5 : révision et bilan ----------
function cartesJour() { return [...J.l.filter(l => l[4]).map(l => [l, J.n]), ...J.r.map(([d, i]) => [JOURS[d - 1].l[i], d])]; }
const jourFini = () => quizFini() && ex2Faits() === ex2Total() && ex3Fait();
function dessinerFin() {
  const l = cartesJour(), retour = [1, 3, 7].map(d => J.n + d).filter(n => n <= 50 && J.n <= 50);
  el("consigne5").textContent = `Parle à voix haute avant d'ouvrir la carte.${J.r.length ? " Les cartes des jours passés reviennent pour ne pas les oublier." : ""}${retour.length ? ` Les premières phrases d'aujourd'hui reviendront ${retour.length > 1 ? "aux jours " + retour.slice(0, -1).join(", ") + " et " + retour[retour.length - 1] : "au jour " + retour[0]}.` : ""}`;
  el("cartes").innerHTML = l.map(([[, p, fr, id], d], i) => `<div class="bloc"><div>${d !== J.n ? `<span class="jour">${nomJour(d)}</span>` : ""}<p class="fr">${fr}</p></div>${ouvertes[i] ? `${pinyin(p)}${astuces(p)}<div class="ligne"><button data-su="${i}" data-v="1" aria-pressed="${E.su[i] === 1}" class="${E.su[i] === 1 ? "plein" : ""}">Je savais</button><button data-su="${i}" data-v="0" aria-pressed="${E.su[i] === 0}" class="${E.su[i] === 0 ? "plein" : ""}">À revoir</button><button class="rond" data-son="${id}" aria-label="Réécouter">${LECTURE}</button></div>` : `<button data-ouvrir="${i}" data-id="${id}">Vérifier</button>`}</div>`).join("");
  const q = quizFini() ? justes() : null, n = note3(), np = notePhrases(), su = Object.values(E.su).filter(v => v === 1).length, note = x => x == null ? "–" : fmt(x);
  el("bilan").innerHTML = `<h2>${J.n > 50 ? nomJour(J.n) : "Ton jour " + J.n}</h2><div class="chiffres"><span><b>${note(q)} / 10</b>écoute</span>${J.q ? `<span><b>${ex2Faits()} / 4</b>tons enregistrés</span>` : `<span><b>${note(np)} / 10</b>phrases dites</span>`}<span><b>${note(n)} / 10</b>${J.c ? "conversation" : "parole"}</span><span><b>${su} / ${l.length}</b>cartes sues</span></div><p>${jourFini() ? `Les 3 exercices sont faits : ${J.n > 50 ? "ce bonus" : "le jour " + J.n} est terminé.` : "Le jour compte quand les 3 exercices de l'étape « Parler » sont faits."}</p>${Object.keys(E.notes).length ? `<p class="doux">Notes revues par ton enseignant.</p>` : ""}${E.retour ? `<p style="white-space:pre-wrap"><b>Mot de ton enseignant :</b> ${esc(E.retour)}</p>` : ""}<div class="ligne">${J.n < DERNIER ? `<button class="${jourFini() ? "plein" : ""}" data-jour="${J.n + 1}">Passer au ${nomJour(J.n + 1).toLowerCase()}</button>` : ""}<button data-zero>Recommencer ce jour</button></div>`;
}

// ---------- Programme et navigation ----------
function remplirChoix() {
  const f = joursFaits(); el("choixJour").innerHTML = MODULES.map((m, k) => `<optgroup label="${k < 10 ? k + 1 + ". " : ""}${esc(m)}">${JOURS.slice(k * 5, k * 5 + 5).map(j => `<option value="${j.n}" ${j === J ? "selected" : ""}>${nomJour(j.n)}${f.includes(j.n) ? " ✓" : ""} : ${esc(j.t)}</option>`).join("")}</optgroup>`).join("");
}
function voirProgramme() {
  couper(); dire(""); const f = joursFaits(), nf = f.filter(n => n <= 50).length; el("programme").hidden = false; ETAPES.forEach((_, k) => { el("e" + (k + 1)).hidden = true; }); el("etapes").hidden = el("bas").hidden = true;
  el("sousTitre").textContent = "30 minutes par jour, à l'oral et en pinyin"; el("avancee").textContent = nf ? `${nf} jour${nf > 1 ? "s" : ""} terminé${nf > 1 ? "s" : ""} sur 50. Le dernier jour de chaque module est une conversation bilan.` : "Fais un jour à la fois, dans l'ordre. Le dernier jour de chaque module est une conversation bilan.";
  el("modules").innerHTML = MODULES.map((m, k) => `<div class="module"><h3>${m}<span>${k < 10 ? `Module ${k + 1}` : "À faire quand tu veux, plutôt après le jour 15"}</span></h3><div class="tuiles">${JOURS.slice(k * 5, k * 5 + 5).map(j => { const s = derniereSeance(j.n), t = s && ZH.notes(j, s); return `<button data-jour="${j.n}" class="${f.includes(j.n) ? "ok" : ""} ${j === J ? "ici" : ""}"><b>${nomJour(j.n)}</b><span class="petit">${j.t}</span>${t ? `<span class="petit doux">${f.includes(j.n) ? "fait, " : ""}${t.complet ? `${fmt(t.somme)} / ${t.max}` : `${t.faites} épreuves sur ${t.total}`}</span>` : f.includes(j.n) ? `<span class="petit doux">fait</span>` : ""}</button>`; }).join("")}</div></div>`).join("");
  history.replaceState(null, "", "?programme"); document.title = "Parler chinois en 50 jours · RoutineSite"; scrollTo(0, 0);
}
function aller(i) {
  couper(); dire(""); E.etape = i; garder(); el("programme").hidden = true; el("etapes").hidden = el("bas").hidden = false;
  ETAPES.forEach((_, k) => { el("e" + (k + 1)).hidden = k !== i; });
  el("etapes").innerHTML = ETAPES.map(([n, m], k) => `<button data-etape="${k}" ${k === i ? 'aria-current="step"' : ""}>${n}<small class="${E.faits.includes(k) ? "fait" : ""}">${E.faits.includes(k) ? "fait" : m + " min"}</small></button>`).join("");
  el("prec").hidden = i === 0; el("suiv").hidden = i === 4;
  if (i === 1) dessinerEtape2(); if (i === 3) { dessinerQuiz(); dessinerEx2(); dessinerEx3(); } if (i === 4) dessinerFin();
}
function ouvrirJour(n) {
  couper(); J = JOURS[n - 1]; E = choisirSeance(n); garder(); ouvertes = {}; moiMots = {}; ecrireCle("dernier", n);
  Object.keys(MOI).forEach(k => { URL.revokeObjectURL(MOI[k]); delete MOI[k]; }); Object.keys(URLS).forEach(k => { URL.revokeObjectURL(URLS[k]); delete URLS[k]; });
  SONS_J = {}; CHARGE = chargerSons(n).then(s => { if (J.n === n) { SONS_J = s; if (E.etape === 1) dessinerEtape2(); if (E.etape === 3 && !VOIX) dessinerEx2(); } }).catch(() => { if (J.n === n) dire("Les sons du jour n'ont pas pu être chargés. Vérifie ta connexion, puis recharge la page."); });
  el("sousTitre").textContent = `${nomJour(n)} : ${J.t}`; el("titreJour").textContent = J.t; el("butJour").textContent = `${J.b} Écoute d'abord le dialogue en suivant le pinyin et la mélodie dessinée au-dessus de chaque syllabe.`;
  el("jPrec").disabled = n === 1; el("jSuiv").disabled = n === DERNIER; remplirChoix();
  el("dialogue").innerHTML = J.l.map(([v, p, fr, id], i) => `<div class="bulle ${v}" data-r="${i}"><span class="qui">${v === "A" ? "Elle" : "Lui"}</span><div>${pinyin(p)}<p class="trad">${fr}</p></div><button class="rond" data-son="${id}" aria-label="Écouter cette phrase">${LECTURE}</button></div>`).join("");
  el("repet").innerHTML = J.l.map(([, p, fr, id], i) => `<div class="bloc replique" data-r="${i}"><div>${pinyin(p)}<p class="trad">${fr}</p></div><div class="ligne"><button data-son="${id}" data-v="0.7">Lent</button><button data-son="${id}">Normal</button></div><div class="astuce">${astuces(p)}</div></div>`).join("");
  history.replaceState(null, "", "?j=" + n); document.title = `${nomJour(n)} · Parler chinois · RoutineSite`; if (!E.envoye) { const s = E; enFile(() => envoyer(s, n)); }
  aller(Math.min(4, Math.max(0, E.etape | 0))); scrollTo(0, 0);
}
el("choixJour").addEventListener("change", e => ouvrirJour(+e.target.value));
document.addEventListener("click", ev => {
  const b = ev.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
  if (d.etape) aller(+d.etape);
  else if (d.jour) ouvrirJour(+d.jour);
  else if (d.son) { couper(); dire(""); jouer(d.son, b, +d.v || 1); }
  else if (d.moi) { couper(); jouer(null, b, 1, MOI[d.moi]); }
  else if (d.dire) { if (!VOIX) couper(); direTon(b); }
  else if (d.phr) { if (!VOIX) couper(); direPhrase(b); }
  else if (d.conv) { if (VOIX) arreterVoix(); else { couper(); repondre(+d.conv, b); } }
  else if (d.rep) { E.quiz.rep.push(+d.rep); E.quiz.vu = true; garder(); dessinerQuiz();
    if (quizFini()) { const { q, rep } = E.quiz; noter("quiz", { ok: justes() / q.length, auto: true, texte: q.filter((x, k) => rep[k] !== x.j).map(x => `${x.p.replace(/(\D)\d/g, "$1").replace(/-/g, "")}${x.f ? ` (${x.f.replace(/<[^>]+>/g, "")})` : ""}`).join(" ; ") }); } }
  else if ("suite" in d) { E.quiz.vu = false; garder(); dessinerQuiz(); if (E.quiz.rep.length < E.quiz.q.length) { couper(); jouer(E.quiz.q[E.quiz.rep.length].i, document.querySelector("#quiz [data-son]")); } }
  else if ("refaire" in d) { nouveauQuiz(); dessinerQuiz(); }
  else if (d.coche) { E.pres.ok[+d.coche] = !E.pres.ok[+d.coche]; rejuger("parler", partPres()); dessinerEx3(); }
  else if (d.juge) { E.phr[d.juge].ok = E.phr[d.juge].ok === 1 ? 0 : 1; rejuger("p" + (phrasesJour().indexOf(+d.juge) + 1), { ok: E.phr[d.juge].ok }); dessinerEx2(); }
  else if (d.juge3) { E.conv[d.juge3].ok = !E.conv[d.juge3].ok; rejuger("c" + (+d.juge3 + 1), { ok: E.conv[d.juge3].ok ? 1 : 0 }); dessinerConv(); }
  else if (d.ouvrir) { ouvertes[d.ouvrir] = true; dessinerFin(); couper(); jouer(d.id); }
  else if (d.su) { E.su[d.su] = +d.v; garder(); dessinerFin(); }
  else if ("zero" in d) { if (confirm("Recommencer ce jour ? Tes notes actuelles restent visibles par ton enseignant.")) { ecrireCle(J.n, vide()); ouvrirJour(J.n); } }
  else if (b.id === "versProg") voirProgramme();
  else if (b.id === "jPrec") ouvrirJour(J.n - 1);
  else if (b.id === "jSuiv") ouvrirJour(J.n + 1);
  else if (b.id === "dlg") { if (b.textContent === "Arrêter") couper(); else jouerDialogue(1); }
  else if (b.id === "dlgLent") jouerDialogue(.7);
  else if (b.id === "guide") { if (b.textContent === "Arrêter") couper(); else tourGuide(); }
  else if (b.id === "lancer") { if (b.textContent === "Arrêter") { couper(); boutonsVoix(); } else conversation(); }
  else if (b.id === "voirPin" || b.id === "voirTrad") { const pin = b.id === "voirPin", cache = el("dialogue").classList.toggle(pin ? "cache" : "sans-trad"); b.setAttribute("aria-pressed", !cache); b.textContent = (cache ? "Afficher " : "Masquer ") + (pin ? "le pinyin" : "la traduction"); }
  else if (b.id === "pres") sePresenter();
  else if (b.id === "suiv") { if (!E.faits.includes(E.etape)) E.faits.push(E.etape); aller(E.etape + 1); scrollTo(0, 0); }
  else if (b.id === "prec") { aller(E.etape - 1); scrollTo(0, 0); }
});
// ---------- Accès : même code ZF que le reste du site ----------
sessionValide().then(async s => {
  if (!s) { location.replace("index.html"); return; }
  SESSION = s;
  const [r] = await Promise.all([appelerSuivi("/chinois/etat", { classe: s.classe, code: s.code }, 12000).catch(() => null), synchroniserJours(s)]);
  SERVEUR = !!r; SEANCES = r ? r.seances : [];
  if (!r) direSauvegarde(false, "Le serveur de suivi n'a pas répondu : tes résultats sont gardés sur cet appareil et seront envoyés plus tard.");
  const q = new URLSearchParams(location.search), n = parseInt(q.get("j"), 10), faits = joursFaits();
  const prochain = Array.from({ length: 50 }, (_, i) => i + 1).find(x => !faits.includes(x)) || 50;
  ouvrirJour(n >= 1 && n <= DERNIER ? n : prochain); if (q.has("programme")) voirProgramme();
  el("contenu").hidden = false;
});
}
