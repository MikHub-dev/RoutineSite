// Routine « Virelangues et articulation » : grille, mesures et notes, sans accès à la page (testables avec Node).
// Partagées par articulation.html (élève) et espace-enseignant.html. Nécessite parole-mesures.js (analyserAudio, tramesEnregistrement, SEUIL_MIN).
// Même principe que l'exercice 1 de « Fluidité verbale » : chaque répétition est notée sur 50 avec quatre critères de 15, 15, 10 et 10 points.
const PHRASES_ART = [["v1", "Virelangue 1"], ["v2", "Virelangue 2"], ["a1", "Articulation 1"], ["a2", "Articulation 2"]];
// min / max : débit visé, en syllabes par seconde (pauses comprises, sans le silence avant et après) ; vise : débit du guide
const VITESSES = [
  { n: 1, nom: "Très lentement", min: 0, max: 2.4, vise: 1.8, voix: 0.5 },
  { n: 2, nom: "Moyennement lentement", min: 2.2, max: 3.8, vise: 3, voix: 0.75 },
  { n: 3, nom: "Normalement", min: 3.6, max: 6.5, vise: 4.6, voix: 1 }
];
const REPS_ART = PHRASES_ART.flatMap(([p]) => VITESSES.map(v => `${p}-${v.n}`));      // v1-1, v1-2, v1-3, v2-1…
const TOTAL_REP = 50, TOTAL_JOUR_ART = TOTAL_REP * REPS_ART.length;
const GRILLE_ART = [
  { id: "rythme", nom: "Rythme", max: 15, regle: "vitesse demandée respectée, en syllabes par seconde : très lentement jusqu'à 2,4 ; moyennement lentement de 2,2 à 3,8 ; normalement de 3,6 à 6,5 → 15 ; écart jusqu'à 0,5 → 12 ; jusqu'à 1 → 9 ; jusqu'à 1,5 → 7 ; jusqu'à 2,5 → 4 ; au-delà → 2" },
  { id: "continuite", nom: "Continuité", max: 15, regle: "départ à 15 ; pauses de 0,7 à 2 s au milieu de la phrase : −1 chacune en vitesse moyenne, −2 en vitesse normale, aucune en version très lente (sont permises une pause par signe de ponctuation et une respiration toutes les 20 syllabes) ; −3 par blanc de 2 s ou plus ; −2 si délai avant de parler > 3 s" },
  { id: "exactitude", nom: "Exactitude des mots", max: 10, regle: "part des mots de la phrase bien reconnus : ≥ 95 % → 10 ; ≥ 85 % → 8 ; ≥ 70 % → 6 ; ≥ 50 % → 4 ; en dessous → 2 ; −2 si beaucoup de mots en trop ou répétés" },
  { id: "articulation", nom: "Articulation des sons à soigner", max: 10, regle: "part des sons à soigner (indiqués sous chaque phrase, par exemple S et CH) entendus à leur place : ≥ 95 % → 10 ; ≥ 85 % → 8 ; ≥ 70 % → 6 ; ≥ 50 % → 4 ; en dessous → 2" }
];

// ---------- Du texte aux sons ----------
// Écriture simplifiée des sons du français : homophones identiques (« ces », « ses », « c'est »), e muet ignoré. La même
// conversion sert pour la phrase attendue et pour le texte entendu : seule leur différence compte.
const VOYELLES_SONS = "aEiouU2AOI";
const SONS_MOTS = Object.fromEntries(("est:E es:E et:E les:lE des:dE mes:mE tes:tE ses:sE ces:sE sais:sE sait:sE femme:fam monsieur:msY2 six:sis dix:dis huit:Wit sept:sEt neuf:n2f cinq:sIk vingt:vI cent:sA cents:sA " +
  "mille:mil ville:vil villes:vil tranquille:trAkil lille:lil gilles:Jil fils:fis sens:sAs ours:urs tous:tus plus:plU hier:YEr mer:mEr cher:SEr fer:fEr hiver:ivEr ver:vEr vers:vEr verre:vEr vert:vEr eu:U eut:U eût:U vincent:vIsA millions:milYO million:milYO chris:kris cuillers:kWiYEr cuiller:kWiYEr alix:aliks escroc:Eskro patience:pasYAs " +
  "gentil:JAti fusil:fUzi œufs:2 oeufs:2 œuf:2f oeuf:2f archi:arSi christine:kristin choeur:k2r chœur:k2r oui:Wi louis:lWi ouest:WEst solennel:solanEl second:s2gO seconde:s2gOd " +
  "examen:EgzamI fisc:fisk exact:Egzakt tramway:tramwE thé:tE un:I une:Un en:A y:i à:a a:a où:u ou:u coq:kok coqs:kok clé:klE pied:pYE nez:nE chez:SE rez:rE parc:park sac:sak avec:avEk donc:dOk truc:trUk lac:lak choc:Sok bec:bEk banc:bA blanc:blA tabac:taba " +
  "gars:ga pie:pi pies:pi pays:pEi août:ut os:os as:a maïs:mais exquis:Ekski exquise:Ekskiz exquises:Ekskiz champ:SA champs:SA temps:tA longtemps:lOtA corps:kor sous:su soûl:su doux:du long:lO rond:rO rang:rA sang:sA poing:pwI bourg:bur " +
  "piano:pYano pianos:pYano scie:si scies:si client:kliA oncle:Okl hein:I ah:a oh:o momo:momo sud:sUd net:nEt but:bUt bus:bUs jus:JU cactus:kaktUs tennis:tEnis gaz:gaz ananas:anana benoît:b2nwa aux:o eaux:o eau:o quentin:kAtI cerf:sEr clef:klE poêle:pwal").split(" ").map(x => x.split(":")));
// Mots en -ent où la fin se prononce (noms, adjectifs, adverbes) ; ailleurs, -ent est une fin de verbe muette.
const FIN_ENT = /(ment|tient|vient)$|^(vent|dent|argent|souvent|content|accent|serpent|talent|parent|moment|patient|urgent|lent|cent|présent|absent|différent|évident|accident|client|attent|innocent|excellent|récent|couvent|agent)s?$/;
const UNITES = "zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf".split(" ");
const DIZAINES = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante", "quatre-vingt", "quatre-vingt"];
function nombreEnMots(n) {
  if (n < 20) return UNITES[n];
  if (n < 100) { const d = Math.floor(n / 10), base = d === 7 || d === 9 ? 10 : 0, u = n % 10 + base; return DIZAINES[d] + (u === 0 ? "" : (u === 1 || u === 11) && d < 8 ? " et " + UNITES[u] : " " + UNITES[u]); }
  if (n < 1000) { const c = Math.floor(n / 100); return (c > 1 ? UNITES[c] + " " : "") + "cent" + (n % 100 ? " " + nombreEnMots(n % 100) : ""); }
  return n === 1000 ? "mille" : String(n).split("").map(x => UNITES[+x]).join(" ");
}
function motsArt(texte) {
  return String(texte || "").toLowerCase().normalize("NFC").replace(/[’`]/g, "'").replace(/(\d+)\s*h(?![a-zà-ÿ])/g, "$1 heures ").replace(/\d+/g, n => ` ${nombreEnMots(Number(n))} `)
    .replace(/[^a-zà-ÿœæ'\s-]/g, " ").replace(/-/g, " ").replace(/'/g, "' ").split(/\s+/).filter(m => /[a-zà-ÿœæ]/.test(m));
}
const REGLES_SONS = (() => {
  const V = "aeiouyàâäéèêëîïôöùûüœ°", nn = `(?![${V}nmh])`;
  return [
    ["eaux?", "o"], ["aux?|ô|o(?![iuynmœûù])", "o"], ["œu|oeu|eû|eu", "2"],
    ["ouill", "uY"], ["euill|euil$", "2Y"], ["eill|eil$", "EY"], ["aill|ail$", "aY"], ["(?<=[ueo])il$", "Y"],
    ["oin" + nn, "WI"], ["ien$", "YI"], ["oi|oî", "wa"], ["oy", "waY"], ["ay", "EY"], ["où|oû|ou(?![aeiéèêî])", "u"], ["ou", "W"],
    ["(?:ain|aim|ein|în|in|im|yn|ym|un|um)" + nn, "I"], ["(?:an|am|en|em)" + nn, "A"], ["(?:on|om)" + nn, "O"],
    ["ill", "iY"], ["aî|ai|eî|ei|é|è|ê|ë", "E"], ["o", "o"], ["a|à|â|æ", "a"],
    ["qu|q", "k"], ["gu(?=[eiéèêy°])", "g"], ["ge(?=[aouâô])", "J"], ["ui|uî", "Wi"], ["u|û|ù|ü", "U"],
    ["i(?=[aeouéèêoAO])(?!e?$)", "Y"], ["i|î|ï", "i"], [`y(?=[${V}])`, "Y"], ["y", "i"],
    ["ch", "S"], ["ph", "f"], ["th", "t"], ["gn", "N"], ["sc(?=[eiéèêy°])", "s"], ["cc(?=[eiéèê])", "ks"], ["c(?=[eiéèêîy°])", "s"], ["c+", "k"], ["ç", "s"], ["g(?=[eiéèêîy°])", "J"], ["g+", "g"],
    ["ss", "s"], [`(?<=[${V}])s(?=[${V}])`, "z"], ["s", "s"], ["(?<=^e)x(?=[aeiouéèh])", "gz"], ["x(?=c[eié])", "k"], ["x", "ks"], ["z+", "z"],
    ["e(?=(?:ll|tt|ss|nn|mm|rr|ff|pp|cc)|[bcdfglmnprstvx][bcdfgkmnpqstvz]|r[a-z]|[bcdfglrstx]$|x)", "E"], ["[e°]", ""],
    ["b+", "b"], ["d+", "d"], ["f+", "f"], ["j", "J"], ["k", "k"], ["l+", "l"], ["m+", "m"], ["n+", "n"], ["p+", "p"], ["r+", "r"], ["t+", "t"], ["v|w", "v"]
  ].map(([r, s]) => [new RegExp(r, "y"), s]);
})();
const memoSons = new Map();
function sonsDuMot(mot) {
  if (memoSons.has(mot)) return memoSons.get(mot);
  let m = mot, r;
  if (SONS_MOTS[m] !== undefined) r = SONS_MOTS[m];
  else if (/'$/.test(m)) r = { c: "s", ç: "s", qu: "k", j: "J", g: "J" }[m.slice(0, -1)] ?? m.slice(0, -1).replace("qu", "k");      // c', qu', l'… (jusqu' → JUsk plus bas)
  if (r !== undefined && /^(jusk|lorsk|puisk)$/.test(r)) r = { jusk: "JUsk", lorsk: "lorsk", puisk: "pWisk" }[r];
  if (r === undefined) {
    if (m.length <= 2 && /^[bcdfghjklmnpqrstvwxz]e$/.test(m)) r = sonsDuMot(m[0] + "'");                          // le, de, ce, je…
    else if (m === "que") r = "k";
    else {
      m = /ent$/.test(m) && !FIN_ENT.test(m) ? m.replace(/ent$/, "°") : /ents?$/.test(m) ? m.replace(/ents?$/, "an") : m;
      if (/er$/.test(m)) m = m.replace(/er$/, "é");
      m = m.replace(/(?<=.)ez$/, "é").replace(/(?<=.)ets?$/, "è").replace(/(?<=[^e])es$|(?<=.)e$/, "°").replace(/ées$/, "é").replace(/é°$/, "é");
      m = m.replace(/(?<=..)(?:[dtpsxz]|ts|ds|ps|gs|gt)$/, "");
      r = "";
      for (let i = 0; i < m.length;) {
        const regle = REGLES_SONS.find(([re]) => { re.lastIndex = i; return re.test(m); });
        if (!regle) { i++; continue; }
        r += regle[1]; i = Math.max(i + 1, regle[0].lastIndex);
      }
    }
  }
  memoSons.set(mot, r);
  return r;
}
// Mots et sons d'un texte : { mots, sons: [{ s, m }] }, m = rang du mot.
function sonsDuTexte(texte) {
  const mots = motsArt(texte), sons = [];
  mots.forEach((mot, m) => { for (const s of sonsDuMot(mot)) sons.push({ s, m }); });
  return { mots, sons };
}
const syllabesDe = texte => sonsDuTexte(texte).sons.filter(x => VOYELLES_SONS.includes(x.s)).length;

// ---------- Comparaison de la phrase attendue et du texte entendu ----------
// Alignement son à son (distance d'édition), sans tenir compte des coupures entre les mots.
function comparerPhrase(attendu, entendu, sonsJour) {
  const A = sonsDuTexte(attendu), B = sonsDuTexte(entendu), n = A.sons.length, k = B.sons.length;
  const d = Array.from({ length: n + 1 }, (_, i) => { const l = new Array(k + 1).fill(0); l[0] = i; return l; });
  for (let j = 1; j <= k; j++) d[0][j] = j;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= k; j++)
    d[i][j] = Math.min(d[i - 1][j - 1] + (A.sons[i - 1].s === B.sons[j - 1].s ? 0 : 1), d[i - 1][j] + 1, d[i][j - 1] + 1);
  const recu = new Array(n).fill("");       // son entendu à la place de chaque son attendu (vide : son manquant)
  for (let i = n, j = k; i > 0;) {
    if (j > 0 && d[i][j] === d[i - 1][j - 1] + (A.sons[i - 1].s === B.sons[j - 1].s ? 0 : 1)) { recu[i - 1] = B.sons[j - 1].s; i--; j--; }
    else if (d[i][j] === d[i - 1][j] + 1) i--;
    else j--;
  }
  const parMot = A.mots.map(() => ({ n: 0, ok: 0 }));
  A.sons.forEach((x, i) => { parMot[x.m].n++; if (recu[i] === x.s) parMot[x.m].ok++; });
  // un petit mot collé au suivant (l', d', s'…) n'est pas compté seul
  const comptes = A.mots.map((mot, i) => ({ mot, ...parMot[i] })).filter(x => x.n && !/'$/.test(x.mot));
  const dits = comptes.filter(x => x.ok / x.n >= 0.6), jour = A.sons.map((x, i) => [x.s, recu[i]]).filter(([s]) => sonsJour.includes(s));
  const confus = {};
  jour.forEach(([s, r]) => { if (r !== s) confus[s + (sonsJour.includes(r) ? r : "")] = (confus[s + (sonsJour.includes(r) ? r : "")] || 0) + 1; });
  return { part: comptes.length ? dits.length / comptes.length : 0, manquants: comptes.filter(x => !dits.includes(x)).map(x => x.mot),
    partSons: jour.length ? jour.filter(([s, r]) => s === r).length / jour.length : null, confus, enTrop: n ? Math.max(0, k - n) / n : 0, cout: d[n][k] };
}
// Reconnaissance vocale : segments successifs, chacun avec plusieurs écritures. Pour chaque segment, on garde l'écriture qui
// rapproche le plus l'ensemble de la phrase attendue.
function ecrituresPossibles(attendu, segments, sonsJour) {
  const choix = segments.map(s => s[0] || ""), texte = () => choix.join(" ").trim();
  if (!texte()) return [];
  let cout = comparerPhrase(attendu, texte(), sonsJour).cout;
  segments.forEach((s, i) => s.slice(1).forEach(autre => {
    const avant = choix[i]; choix[i] = autre;
    const c = comparerPhrase(attendu, texte(), sonsJour).cout;
    if (c < cout) cout = c; else choix[i] = avant;
  }));
  return [texte()];
}
// La reconnaissance vocale propose plusieurs écritures : on garde la plus proche de la phrase attendue.
function meilleureEcoute(attendu, propositions, sonsJour) {
  return propositions.filter(t => String(t || "").trim()).map(texte => ({ texte: texte.trim(), ...comparerPhrase(attendu, texte, sonsJour) })).sort((a, b) => a.cout - b.cout)[0] || null;
}

// ---------- Voix ----------
// Un court enregistrement contient peu de silence : le seuil vient du silence demandé au début (attente, en s), sans jamais
// dépasser le quart du niveau de la voix (cas d'un élève qui parle pendant ce silence).
function seuilCourt(frames, attente) {
  const q = (l, p) => { const s = l.map(f => f.rms).sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(s.length * p))] || 0; };
  const debut = frames.filter(f => f.t < attente);
  return Math.max(SEUIL_MIN, Math.min(3 * q(debut.length ? debut : frames, 0.9), 0.25 * q(frames, 0.95)));
}
function mesurerVoix(frames, duree, attente) {
  const a = analyserAudio(frames, duree, seuilCourt(frames, attente));
  const parle = a.aParle ? Math.max(0.1, duree - a.delaiInitial - a.silenceFinal) : 0;
  return { aParle: a.aParle, delai: Math.max(0, a.delaiInitial - attente), parle, pauses: a.nbPauses, blancs: a.nbBlancs, plusLongue: a.plusLongue };
}

// ---------- Notes ----------
const palierPart = p => p >= .95 ? 10 : p >= .85 ? 8 : p >= .7 ? 6 : p >= .5 ? 4 : 2;
// Pauses permises dans une phrase : une par signe de ponctuation intérieur, et une respiration toutes les 20 syllabes.
const pausesPermises = phrase => (phrase.replace(/[^a-zà-ÿœ]+$/i, "").match(/[,;:.?!]/g) || []).length + Math.floor(syllabesDe(phrase) / 20);
// m : { aParle, delai, parle, pauses, blancs } ; e : résultat de meilleureEcoute (null si rien n'a été reconnu)
function noterRepetition(phrase, vitesse, m, e) {
  const v = VITESSES[vitesse - 1], syll = syllabesDe(phrase) * (e ? Math.min(1, Math.max(.2, e.part)) : 1);
  const debit = m.parle > 0 ? syll / m.parle : 0;
  const ecart = debit > v.max ? debit - v.max : debit < v.min ? v.min - debit : 0;
  const courtes = Math.max(0, m.pauses - m.blancs - pausesPermises(phrase));
  const auto = {
    rythme: ecart < 1e-9 ? 15 : ecart <= .5 ? 12 : ecart <= 1 ? 9 : ecart <= 1.5 ? 7 : ecart <= 2.5 ? 4 : 2,
    continuite: Math.max(0, 15 - courtes * (vitesse - 1) - 3 * m.blancs - (m.delai > 3 ? 2 : 0)),
    exactitude: e ? Math.max(0, palierPart(e.part) - (e.enTrop > .3 ? 2 : 0)) : null,
    articulation: e ? (e.partSons == null ? palierPart(e.part) : palierPart(e.partSons)) : null
  };
  return { auto, debit: Math.round(debit * 100) / 100 };
}
// Durée à viser, arrondie à la seconde, ou à la demi-seconde pour les phrases courtes.
const secondesVisees = (phrase, vitesse) => { const s = syllabesDe(phrase) / VITESSES[vitesse - 1].vise; return s < 5 ? Math.max(.5, Math.round(s * 2) / 2) : Math.round(s); };

// Notes retenues d'une répétition : celles de l'enseignant, sinon les notes automatiques.
function notesRep(seance, id) {
  const r = (seance.reps || {})[id]; if (!r) return null;
  const n = (seance.notes || {})[id] || {};
  return Object.fromEntries(GRILLE_ART.map(c => [c.id, n[c.id] ?? (r.auto || {})[c.id] ?? null]));
}
function totalRep(seance, id) {
  const n = notesRep(seance, id); if (!n) return null;
  let s = 0;
  for (const c of GRILLE_ART) { if (n[c.id] == null) return null; s += n[c.id]; }
  return s;
}
// Total du jour : { somme, max (50 par répétition notée), faites, notees, complet, pct }
function totalJourArt(seance) {
  const faites = REPS_ART.filter(id => (seance.reps || {})[id]).length, t = REPS_ART.map(id => totalRep(seance, id)).filter(x => x != null);
  const somme = t.reduce((a, b) => a + b, 0), max = t.length * TOTAL_REP;
  return { somme, max, faites, notees: t.length, complet: t.length === REPS_ART.length, pct: max ? somme / max * 100 : null };
}

// ---------- Conseils ----------
const NOMS_SONS = { S: "CH", J: "J", N: "GN", Y: "ILL", W: "UI", U: "U", u: "OU", A: "AN", O: "ON", I: "IN", k: "C dur", g: "G dur", "2": "EU" };
const nomSon = s => NOMS_SONS[s] || s.toUpperCase();
function conseilsRep(phrase, vitesse, r) {
  const l = [], v = VITESSES[vitesse - 1], vise = String(secondesVisees(phrase, vitesse)).replace(".", ","), dit = String(Math.round(r.parle * 10) / 10).replace(".", ",");
  if (r.auto.rythme < 15) l.push(r.debit > v.max ? `Trop rapide : ${dit} s, vise environ ${vise} s.` : `Trop lent : ${dit} s, vise environ ${vise} s.`);
  if (r.auto.continuite < 13) l.push(r.blancs ? "Évite les arrêts de 2 secondes ou plus au milieu de la phrase." : r.delai > 3 ? "Commence à parler plus vite après le signal." : "Enchaîne les mots sans t'arrêter.");
  const mq = r.manquants || [];
  if (mq.length) l.push(`Mots mal reconnus : ${mq.slice(0, 6).join(", ")}${mq.length > 6 ? "…" : ""}.`);
  const c = Object.entries(r.confus || {}).filter(([s]) => s.length === 2).sort((a, b) => b[1] - a[1])[0];
  if (c) l.push(`Le son ${nomSon(c[0][0])} a été entendu ${nomSon(c[0][1])}.`);
  if (r.auto.exactitude == null) l.push("Rien n'a été reconnu : recommence en parlant plus près du micro, ou laisse ton enseignant écouter.");
  return l.length ? l : ["Très bien : vitesse, continuité et sons sont là."];
}
// Bilan du jour, à partir des notes retenues : une à quatre phrases.
function bilanJour(jour, seance) {
  const t = totalJourArt(seance); if (!t.complet) return [];
  const moy = l => l.reduce((a, b) => a + b, 0) / l.length, un = x => String(Math.round(x * 10) / 10).replace(".", ",");
  const parV = VITESSES.map(v => ({ nom: v.nom.toLowerCase(), m: moy(PHRASES_ART.map(([p]) => totalRep(seance, `${p}-${v.n}`))) }));
  const parC = GRILLE_ART.map(c => ({ c, m: moy(REPS_ART.map(id => notesRep(seance, id)[c.id])) / c.max })).sort((a, b) => a.m - b.m);
  const parP = PHRASES_ART.map(([p, nom]) => ({ p, nom, m: moy(VITESSES.map(v => totalRep(seance, `${p}-${v.n}`))) })).sort((a, b) => b.m - a.m);
  const L = [`Moyennes sur 50 : ${parV.map(x => `${x.nom} ${un(x.m)}`).join(" ; ")}.`];
  if (parP[0].m > parP[3].m) L.push(`Phrase la mieux dite : ${parP[0].nom} (${un(parP[0].m)}/50). À reprendre : ${parP[3].nom} (${un(parP[3].m)}/50), « ${jour[parP[3].p].texte} »`);
  const moySons = p => moy(VITESSES.map(v => notesRep(seance, `${p}-${v.n}`).articulation)), pire = jour[PHRASES_ART.map(([p]) => p).sort((a, b) => moySons(a) - moySons(b))[0]];
  const conseil = { rythme: "respecte mieux les trois vitesses : suis le guide qui avance sous les mots", continuite: "relie les mots sans t'arrêter au milieu de la phrase",
    exactitude: "va jusqu'au bout de chaque mot, sans en sauter ni en répéter", articulation: `soigne surtout ${pire.nomSons} dans « ${pire.texte.length > 60 ? pire.texte.slice(0, 57).replace(/\s\S*$/, "") + "…" : pire.texte.replace(/[.\s]+$/, "")} »` };
  L.push(parC[0].m >= .95 ? "Tous les critères sont très bons : garde cette netteté demain." : `À travailler demain, ${parC[0].c.nom.toLowerCase()} : ${conseil[parC[0].c.id]}.`);
  return L;
}
function grilleArtHtml() {
  return `<details class="grille-details"><summary>Grille de notation</summary>
    <p class="small">Chaque répétition est notée sur 50, comme l'exercice 1 de la fluidité verbale. Le total du jour additionne les 12 répétitions, sur ${TOTAL_JOUR_ART}, et il est aussi ramené sur 100.</p>
    <table class="notes-tab grille-tab"><thead><tr><th>Critère</th><th>Pts</th><th>Barème</th></tr></thead><tbody>${GRILLE_ART.map(c => `<tr><td>${esc(c.nom)}</td><td>${c.max}</td><td class="small">${esc(c.regle)}</td></tr>`).join("")}</tbody></table>
    <p class="small">Les mots et les sons viennent de la reconnaissance vocale du navigateur, qui peut se tromper : ton enseignant peut écouter chaque répétition et corriger la note.</p></details>`;
}
