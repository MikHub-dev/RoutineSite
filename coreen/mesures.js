// Routine « Parler, lire et écrire le coréen » : tracé des lettres, lecture de la reconnaissance vocale et notes, sans accès à la page
// (testables avec Node). Partagé par coreen.html (élève) et espace-enseignant.html. Nécessite coreen/jours.js (COURS_KO).
const KO = (() => {
const INI = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"], VOY = [..."ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"], FIN = ["", ..."ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ"];
const estSyllabe = c => c >= "가" && c <= "힣";
const lettres = c => { const n = c.charCodeAt(0) - 0xAC00; return [INI[Math.floor(n / 588)], VOY[Math.floor(n % 588 / 28)], FIN[n % 28]]; };
const syllabe = ([i, v, f]) => String.fromCharCode(0xAC00 + INI.indexOf(i) * 588 + VOY.indexOf(v) * 28 + FIN.indexOf(f || ""));

// ---------- Tracé : l'ordre et le sens des traits ----------
// Chaque trait est une suite de points dans un carré de 100 sur 100, du début à la fin du geste.
const ROND = Array.from({ length: 17 }, (_, i) => { const a = -Math.PI / 2 - i / 16 * 2 * Math.PI; return [50 + 40 * Math.cos(a), 50 + 40 * Math.sin(a)]; });
const FORMES = {
  "ㄱ": [[[10, 14], [88, 14], [78, 94]]], "ㄴ": [[[14, 8], [14, 86], [92, 86]]], "ㄷ": [[[12, 12], [90, 12]], [[14, 12], [14, 88], [92, 88]]],
  "ㄹ": [[[12, 10], [88, 10], [88, 50]], [[12, 50], [88, 50]], [[12, 50], [12, 92], [92, 92]]], "ㅁ": [[[14, 12], [14, 88]], [[14, 12], [86, 12], [86, 88]], [[14, 88], [86, 88]]],
  "ㅂ": [[[15, 8], [15, 90]], [[85, 8], [85, 90]], [[15, 48], [85, 48]], [[15, 90], [85, 90]]], "ㅅ": [[[50, 8], [44, 46], [8, 92]], [[48, 42], [92, 92]]], "ㅇ": [ROND],
  "ㅈ": [[[12, 14], [86, 14], [50, 52], [8, 92]], [[50, 52], [92, 92]]], "ㅊ": [[[38, 4], [62, 4]], [[12, 26], [86, 26], [50, 58], [8, 94]], [[50, 58], [92, 94]]],
  "ㅋ": [[[10, 14], [88, 14], [78, 94]], [[10, 52], [84, 52]]], "ㅌ": [[[12, 10], [90, 10]], [[14, 49], [88, 49]], [[14, 10], [14, 90], [92, 90]]],
  "ㅍ": [[[8, 14], [92, 14]], [[32, 14], [32, 86]], [[68, 14], [68, 86]], [[5, 86], [95, 86]]], "ㅎ": [[[34, 4], [66, 4]], [[8, 26], [92, 26]], ROND.map(([x, y]) => [50 + (x - 50) * .75, 68 + (y - 50) * .7])],
  "ㅏ": [[[40, 2], [40, 98]], [[40, 48], [95, 48]]], "ㅑ": [[[40, 2], [40, 98]], [[40, 34], [95, 34]], [[40, 64], [95, 64]]], "ㅓ": [[[5, 48], [60, 48]], [[60, 2], [60, 98]]],
  "ㅕ": [[[5, 34], [60, 34]], [[5, 64], [60, 64]], [[60, 2], [60, 98]]], "ㅣ": [[[50, 2], [50, 98]]], "ㅐ": [[[22, 5], [22, 95]], [[22, 50], [78, 50]], [[78, 2], [78, 98]]],
  "ㅒ": [[[22, 5], [22, 95]], [[22, 35], [78, 35]], [[22, 65], [78, 65]], [[78, 2], [78, 98]]], "ㅔ": [[[2, 48], [42, 48]], [[42, 5], [42, 95]], [[82, 2], [82, 98]]],
  "ㅖ": [[[2, 34], [42, 34]], [[2, 64], [42, 64]], [[42, 5], [42, 95]], [[82, 2], [82, 98]]], "ㅗ": [[[50, 8], [50, 78]], [[3, 78], [97, 78]]], "ㅛ": [[[34, 8], [34, 78]], [[66, 8], [66, 78]], [[3, 78], [97, 78]]],
  "ㅜ": [[[3, 28], [97, 28]], [[50, 28], [50, 96]]], "ㅠ": [[[3, 28], [97, 28]], [[34, 28], [34, 96]], [[66, 28], [66, 96]]], "ㅡ": [[[3, 50], [97, 50]]]
};
// Autre façon admise : ㅈ et ㅊ avec la barre détachée.
const AUTRES = { "ㅈ": [[[12, 14], [88, 14]], [[50, 14], [46, 50], [8, 92]], [[48, 48], [92, 92]]], "ㅊ": [[[38, 4], [62, 4]], [[12, 26], [88, 26]], [[50, 26], [46, 58], [8, 94]], [[48, 56], [92, 94]]] };
const DOUBLES = { "ㄲ": "ㄱㄱ", "ㄸ": "ㄷㄷ", "ㅃ": "ㅂㅂ", "ㅆ": "ㅅㅅ", "ㅉ": "ㅈㅈ", "ㄳ": "ㄱㅅ", "ㄵ": "ㄴㅈ", "ㄶ": "ㄴㅎ", "ㄺ": "ㄹㄱ", "ㄻ": "ㄹㅁ", "ㄼ": "ㄹㅂ", "ㄽ": "ㄹㅅ", "ㄾ": "ㄹㅌ", "ㄿ": "ㄹㅍ", "ㅀ": "ㄹㅎ", "ㅄ": "ㅂㅅ" };
const MIXTES = { "ㅘ": "ㅗㅏ", "ㅙ": "ㅗㅐ", "ㅚ": "ㅗㅣ", "ㅝ": "ㅜㅓ", "ㅞ": "ㅜㅔ", "ㅟ": "ㅜㅣ", "ㅢ": "ㅡㅣ" }, DESSOUS = "ㅗㅛㅜㅠㅡ";
const poser = (formes, [x0, y0, x1, y1]) => formes.map(t => t.map(([x, y]) => [x0 + x / 100 * (x1 - x0), y0 + y / 100 * (y1 - y0)]));
function traitsLettre(l, b, autre) {
  if (DOUBLES[l]) { const [p, q] = DOUBLES[l], m = (b[0] + b[2]) / 2, e = (b[2] - b[0]) * .04; return [...traitsLettre(p, [b[0], b[1], m - e, b[3]], autre), ...traitsLettre(q, [m + e, b[1], b[2], b[3]], autre)]; }
  return poser(autre && AUTRES[l] || FORMES[l], b);
}
// Traits d'une syllabe, ou d'une lettre seule, dans l'ordre d'écriture. rangs : la lettre de chaque trait (0, 1, 2…).
function traits(c, autre) {
  if (!estSyllabe(c)) {
    if (MIXTES[c]) return [...traitsLettre(MIXTES[c][0], [6, 30, 62, 82]), ...traitsLettre(MIXTES[c][1], [66, 6, 96, 94])];
    return traitsLettre(c, DESSOUS.includes(c) ? [8, 22, 92, 80] : VOY.includes(c) ? [28, 8, 76, 92] : DOUBLES[c] ? [8, 24, 92, 78] : [20, 20, 80, 80], autre);
  }
  const [i, v, f] = lettres(c), m = MIXTES[v], bas = DESSOUS.includes(v);
  const b = m ? (f ? [[12, 6, 50, 32], [5, 34, 58, 57], [62, 4, 95, 61], [22, 66, 82, 96]] : [[10, 10, 50, 46], [5, 50, 58, 86], [62, 5, 95, 95]])
    : bas ? (f ? [[25, 5, 75, 32], [6, 35, 94, 59], , [22, 65, 80, 96]] : [[22, 8, 78, 48], [6, 52, 94, 92]]) : f ? [[10, 8, 52, 48], [58, 5, 95, 55], , [20, 62, 84, 96]] : [[8, 18, 52, 82], [58, 8, 95, 92]];
  return [...traitsLettre(i, b[0], autre), ...(m ? [...traitsLettre(m[0], b[1]), ...traitsLettre(m[1], b[2])] : traitsLettre(v, b[1])), ...(f ? traitsLettre(f, b[3], autre) : [])];
}
// ---------- Tracé : comparer celui de l'élève au modèle ----------
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), long = t => t.slice(1).reduce((s, p, i) => s + dist(p, t[i]), 0);
function reduire(t, n) {                                                  // n points régulièrement espacés le long du trait
  const L = long(t); if (!L) return Array.from({ length: n }, () => t[0]);
  const r = [t[0]]; let k = 1, a = t[0], fait = 0;
  while (r.length < n - 1) { const but = L * r.length / (n - 1), d = dist(a, t[k]); if (fait + d >= but) { const u = (but - fait) / (d || 1); r.push([a[0] + (t[k][0] - a[0]) * u, a[1] + (t[k][1] - a[1]) * u]); a = r[r.length - 1]; fait = but; } else { fait += d; a = t[k]; if (k < t.length - 1) k++; else break; } }
  while (r.length < n) r.push(t[t.length - 1]); return r;
}
const cadre = l => { const p = l.flat(), x = p.map(a => a[0]), y = p.map(a => a[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
const borne = (x, a, b) => Math.max(a, Math.min(b, x));
// Ramène le dessin de l'élève à la place et à la taille du modèle (la déformation reste limitée).
function caler(moi, modele) {
  const a = cadre(moi), b = cadre(modele), g = Math.max(b[2] - b[0], b[3] - b[1]) / Math.max(8, a[2] - a[0], a[3] - a[1]), ex = g * borne((b[2] - b[0]) / Math.max(1, (a[2] - a[0]) * g), .7, 1.45), ey = g * borne((b[3] - b[1]) / Math.max(1, (a[3] - a[1]) * g), .7, 1.45);
  return moi.map(t => t.map(([x, y]) => [(x - (a[0] + a[2]) / 2) * ex + (b[0] + b[2]) / 2, (y - (a[1] + a[3]) / 2) * ey + (b[1] + b[3]) / 2]));
}
const NB = 16, ecart = (a, b) => a.reduce((s, p, i) => s + dist(p, b[i]), 0) / a.length;
const ferme = t => long(t) > 20 && dist(t[0], t[t.length - 1]) < long(t) * .28;
// Écart entre un trait et son modèle : [dans le bon sens, dans l'autre sens]. Un rond peut commencer n'importe où.
function deuxSens(m, t) {
  const M = reduire(m, NB), T = reduire(t, NB), R = [...T].reverse();
  if (!ferme(m)) return [ecart(M, T), ecart(M, R)];
  const tour = l => Math.min(...l.map((_, k) => ecart(M, [...l.slice(k), ...l.slice(0, k)]))); return [tour(T), tour(R)];
}
const semer = l => { const total = l.reduce((s, t) => s + long(t), 0) || 1; return l.flatMap(t => reduire(t, Math.max(3, Math.round(40 * long(t) / total)))); };
function ecartForme(modele, moi) {                                        // sans regarder les traits : les points de l'un sont-ils près de l'autre ?
  const a = semer(modele), b = semer(moi), d = [...a.map(p => Math.min(...b.map(q => dist(p, q)))), ...b.map(p => Math.min(...a.map(q => dist(p, q))))].sort((x, y) => x - y);
  return { moyen: d.reduce((x, y) => x + y, 0) / d.length, haut: d[Math.floor(d.length * .95)] };
}
// Même nombre de traits : associe chaque trait du modèle au trait le plus proche. { cout, max, ordre, sens }
function associer(modele, moi) {
  const n = modele.length, E = modele.map(m => moi.map(t => deuxSens(m, t))), ordre = Array(n).fill(-1), pris = new Set();
  const l = E.flatMap((r, i) => r.map((e, j) => [Math.min(...e) + (i === j ? 0 : 4), i, j])).sort((a, b) => a[0] - b[0]);
  l.forEach(([, i, j]) => { if (ordre[i] < 0 && !pris.has(j)) { ordre[i] = j; pris.add(j); } });
  const v = ordre.map((j, i) => Math.min(...E[i][j]));
  return { cout: v.reduce((a, b) => a + b, 0) / n, max: Math.max(...v), ordre, sens: ordre.map((j, i) => E[i][j][0] <= E[i][j][1] * 1.02 + .5) };
}
const cout = (c, moi) => { const f = m => { if (Math.abs(m.length - moi.length) > 2) return 99; const u = caler(moi, m); return m.length === u.length ? associer(m, u).cout : ecartForme(m, u).moyen * 1.6 + 5; }; return Math.min(f(traits(c)), f(traits(c, true))); };
const VOISINES = { i: INI, v: VOY, f: ["", ..."ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅆㄲ"] };
const ORDINAL = n => n === 1 ? "1ᵉʳ" : n + "ᵉ";
// moi : les traits de l'élève dans une case de 100 sur 100. ok : 1 juste ; 0,5 bonne forme mais traits dans le désordre, à l'envers ou en nombre différent ; 0 autre chose.
function jugerSyllabe(c, moi) {
  moi = (moi || []).filter(t => t.length > 1 && long(t) > 4);
  if (!moi.length) return { ok: 0, avis: "Cette case est vide." };
  const modeles = [traits(c), traits(c, true)], essais = modeles.map(m => ({ m, u: caler(moi, m) })), memes = essais.filter(e => e.m.length === e.u.length).map(e => associer(e.m, e.u)).sort((a, b) => a.cout - b.cout), r = memes[0];
  const forme = essais.map(e => ecartForme(e.m, e.u)).sort((a, b) => a.moyen - b.moyen)[0];
  const bonne = r ? r.cout < 13 && r.max < 24 : forme.moyen < 6.5 && forme.haut < 17;
  if (estSyllabe(c)) {                                                    // une autre syllabe lui ressemble-t-elle nettement plus ?
    const [i, v, f] = lettres(c), moiMeme = cout(c, moi); let mieux = [moiMeme * (bonne ? .72 : .85) - .5, ""];
    const voir = x => { if (x !== c) { const k = cout(x, moi); if (k < mieux[0]) mieux = [k, x]; } };
    VOISINES.i.forEach(x => voir(syllabe([x, v, f]))); VOISINES.v.forEach(x => voir(syllabe([i, x, f]))); VOISINES.f.forEach(x => voir(syllabe([i, v, x])));
    if (mieux[1] && mieux[0] < 11) return { ok: 0, avis: `On lit plutôt « ${mieux[1]} ».` };
  }
  if (!bonne) return { ok: 0, avis: "La forme ne correspond pas encore. Regarde le modèle." };
  if (!r) { const n = modeles[0].length; return { ok: .5, avis: `Bien formé, mais en ${moi.length} trait${moi.length > 1 ? "s" : ""} au lieu de ${n}.` }; }
  const faux = r.ordre.findIndex((j, i) => j !== i); if (faux >= 0) return { ok: .5, avis: `Bien formé, mais l'ordre change au ${ORDINAL(faux + 1)} trait.` };
  const envers = r.sens.indexOf(false); if (envers >= 0) { const m = modeles[0].length === r.ordre.length ? modeles[0][envers] : modeles[1][envers]; return { ok: .5, avis: ferme(m) ? "Bien formé, mais le rond se trace en partant du haut, vers la gauche." : `Bien formé, mais le ${ORDINAL(envers + 1)} trait part de l'autre bout.` }; }
  return { ok: 1, avis: "Juste." };
}
// Mot entier : une case par syllabe. 1 si tout est juste, 0,5 si au moins la moitié des points y est.
function jugerMot(mot, cases) {
  const l = [...mot].filter(estSyllabe).map((c, i) => ({ c, ...jugerSyllabe(c, cases[i]) })), m = l.reduce((s, x) => s + x.ok, 0) / l.length;
  return { ok: m > .99 ? 1 : m >= .5 ? .5 : 0, cases: l };
}
// Dessin gardé par le serveur : « x,y x,y ; … | … » (points de 0 à 99, traits séparés par ;, cases par |).
const coder = cases => cases.map(l => l.filter(t => t.length > 1).slice(0, 20).map(t => reduire(t, long(t) < 60 ? 5 : 9).map(p => p.map(v => borne(Math.round(v), 0, 99)).join(",")).join(" ")).join(";")).join("|");
const decoder = t => String(t || "").split("|").map(c => c.split(";").filter(Boolean).map(s => s.split(" ").map(p => p.split(",").map(Number))));

// ---------- Ce que le navigateur a entendu ----------
const CHIFFRES = [..."영일이삼사오육칠팔구"], N1 = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉"], N10 = ["", "열", "스물", "서른", "마흔", "쉰", "예순", "일흔", "여든", "아흔"];
function nombreChinois(n) { let o = ""; [[10000, "만"], [1000, "천"], [100, "백"], [10, "십"]].forEach(([v, m]) => { if (n >= v) { const q = Math.floor(n / v); o += (q > 1 ? nombreChinois(q) : "") + m; n %= v; } }); return o + (n ? CHIFFRES[n] : ""); }
const nombreCoreen = n => n === 20 ? "스무" : N10[Math.floor(n / 10)] + N1[n % 10];
// 8:30, 15살, 2개, 5월 3일, 15,000원… en toutes lettres
const chiffresEnMots = t => t.replace(/(\d),(?=\d{3})/g, "$1").replace(/(\d{1,2}):(\d{2})/g, (_, h, m) => nombreCoreen(+h) + "시" + (m === "30" ? "반" : m === "00" ? "" : nombreChinois(+m) + "분"))
  .replace(/(\d{1,2})\s*(?=시|살|개(?!월)|명|마리|잔|장|번(?!호)|그릇)/g, (_, n) => +n > 0 ? nombreCoreen(+n) : _).replace(/(^|\D)10월/g, "$1시월").replace(/(^|\D)6월/g, "$1유월")
  .replace(/\d+/g, x => (x.length > 1 && x[0] === "0") || (x.length > 4 && !/0{3}$/.test(x)) ? [...x].map(c => CHIFFRES[c]).join("") : nombreChinois(+x) || "영");
// Sons qu'on ne distingue plus à l'oral, et finales qui se disent pareil : la reconnaissance peut écrire l'un pour l'autre.
const VSON = { "ㅔ": "ㅐ", "ㅖ": "ㅐ", "ㅒ": "ㅐ", "ㅞ": "ㅙ", "ㅚ": "ㅙ" }, FSON = { "ㄲ": "ㄱ", "ㅋ": "ㄱ", "ㅅ": "ㄷ", "ㅆ": "ㄷ", "ㅈ": "ㄷ", "ㅊ": "ㄷ", "ㅌ": "ㄷ", "ㅍ": "ㅂ" };
const syllabes = t => [...chiffresEnMots(String(t).normalize("NFC"))].filter(estSyllabe).map(lettres).map(([i, v, f]) => [i, VSON[v] || v, FSON[f] || f]);
const lireSons = t => syllabes(t).map(syllabe).join("");
const suiteLettres = t => syllabes(t).flatMap(([i, v, f]) => [i === "ㅇ" ? "" : i, v, f]).filter(Boolean);
// Part des lettres attendues entendues dans l'ordre (plus longue suite commune). Une réponse bien trop longue est réduite.
function partEntendue(attendu, entendu) {
  const a = suiteLettres(attendu), b = suiteLettres(entendu); let l = new Array(b.length + 1).fill(0);
  a.forEach(x => { const m = [0]; b.forEach((y, j) => m.push(x === y ? l[j] + 1 : Math.max(l[j + 1], m[j]))); l = m; });
  return a.length && b.length ? l[b.length] / a.length * Math.min(1, 1.6 * a.length / b.length) : 0;
}
// motif : écritures possibles séparées par | ; … remplace une ou plusieurs syllabes
function contient(motif, entendu) {
  const e = lireSons(entendu);
  return motif.split("|").some(m => { const r = m.split("…").map(lireSons).join(".+?"); return r.replace(/[.+?]/g, "") !== "" && new RegExp(r).test(e + (m.endsWith("…") ? "" : " ")); });
}

// ---------- Épreuves et notes ----------
// Épreuves d'un jour (même liste que epreuvesDuJour dans worker/src/coreen.js) : quiz ; e1 à e4 (mots à écrire) ; p1 à p4 (phrases à dire) ;
// c1, c2… (conversation des jours bilans) ou parler.
const suite = (l, n) => Array.from({ length: n }, (_, i) => l + (i + 1));
const epreuves = j => ["quiz", ...suite("e", 4), ...suite("p", 4), ...(j.c ? suite("c", j.c.length) : ["parler"])];
const phrases = j => j.l.map((l, i) => i).filter(i => j.l[i][4]).slice(0, 4);          // lignes du dialogue à redire (p1 à p4)
// s = { reps, notes } ; la note de l'enseignant remplace celle de la page. Écoute et lecture, écriture, phrases et parole : 10 points chacune.
function notes(j, s) {
  const reps = s.reps || {}, val = id => (s.notes || {})[id] ?? (reps[id] ? reps[id].ok ?? null : null), ids = epreuves(j);
  const sur10 = l => l.some(id => reps[id]) ? l.reduce((t, id) => t + (val(id) || 0), 0) / l.length * 10 : null;
  const quiz = sur10(["quiz"]), ecrit = sur10(suite("e", 4)), ph = sur10(suite("p", 4)), parole = sur10(j.c ? suite("c", j.c.length) : ["parler"]);
  return { quiz, ecrit, phrases: ph, parole, somme: [quiz, ecrit, ph, parole].reduce((a, b) => a + (b || 0), 0), max: 40, faites: ids.filter(id => reps[id]).length, total: ids.length,
    complet: ids.every(id => reps[id]), aNoter: ids.filter(id => reps[id] && val(id) == null).length };
}
return { INI, VOY, FIN, estSyllabe, lettres, syllabe, traits, jugerSyllabe, jugerMot, coder, decoder, chiffresEnMots, lireSons, partEntendue, contient, epreuves, phrases, notes };
})();
