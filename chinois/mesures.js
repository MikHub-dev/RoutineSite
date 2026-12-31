// Routine « Parler chinois » : courbe de la voix, conseils sur les tons, lecture de la reconnaissance vocale et notes, sans accès à la page
// (testables avec Node). Partagé par chinois.html (élève) et espace-enseignant.html. Nécessite chinois/jours.js (COURS_ZH).
// La hauteur de la voix se mesure par autocorrélation, comme detectPitch (parole-mesures.js), jusqu'à 500 Hz pour les voix d'enfants.
const ZH = (() => {
const FMIN = 70, FMAX = 500, PAS = 0.01, FENETRE = 0.036;
const enDemiTons = f => 12 * Math.log2(f / 100);
const moyenneDe = l => l.reduce((a, b) => a + b, 0) / (l.length || 1);
const medianeDe = l => { const s = [...l].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; };

function hauteurFenetre(x, d, n, sr) {
  const lmin = Math.floor(sr / FMAX), lmax = Math.min(Math.ceil(sr / FMIN), n - 2);
  let m = 0; for (let i = 0; i < n; i++) m += x[d + i]; m /= n;
  let e = 0; for (let i = 0; i < n; i++) { const v = x[d + i] - m; e += v * v; }
  if (e < 1e-6) return null;
  const c = new Float32Array(lmax + 2); let max = 0;
  for (let l = lmin; l <= lmax; l++) {
    let s = 0, a = 0, b = 0;
    for (let i = 0; i < n - l; i++) { const u = x[d + i] - m, v = x[d + i + l] - m; s += u * v; a += u * u; b += v * v; }
    c[l] = s / Math.sqrt(a * b + 1e-12); if (c[l] > max) max = c[l];
  }
  if (max < 0.5) return null;
  for (let l = lmin + 1; l < lmax; l++) if (c[l] >= max * 0.9 && c[l] >= c[l - 1] && c[l] >= c[l + 1]) {
    const k = c[l - 1] - 2 * c[l] + c[l + 1];
    return sr / (l + (k ? 0.5 * (c[l - 1] - c[l + 1]) / k : 0));
  }
  return null;
}
// Son -> [[position de 0 à 1, demi-tons ou null], …], ou null si aucune voix. une = true : une seule syllabe attendue.
function courbeVoix(x, sr, une) {
  const n = Math.round(FENETRE * sr), h = Math.round(PAS * sr), t = [];
  for (let d = 0; d + n < x.length; d += h) { let s = 0; for (let i = 0; i < n; i++) s += x[d + i] * x[d + i]; t.push({ d, rms: Math.sqrt(s / n) }); }
  const fort = Math.max(0, ...t.map(a => a.rms));
  if (fort < 0.004) return null;
  let st = t.map(a => { if (a.rms < fort * 0.1) return null; const f = hauteurFenetre(x, a.d, n, sr); return f ? enDemiTons(f) : null; });
  const lisse = i => { const v = st.slice(Math.max(0, i - 2), i + 3).filter(a => a != null); return st[i] == null ? null : medianeDe(v); };
  st = st.map((_, i) => lisse(i));
  const med = medianeDe(st.filter(a => a != null));
  st = st.map(a => a == null || Math.abs(a - med) > 14 ? null : a);
  // morceaux voisés d'au moins 50 ms ; un saut de plus de 5 demi-tons coupe le morceau
  const morceaux = []; let deb = -1;
  for (let i = 0; i <= st.length; i++) {
    const coupe = i === st.length || st[i] == null || (deb >= 0 && i > deb && Math.abs(st[i] - st[i - 1]) > 5);
    if (coupe) { if (deb >= 0 && i - deb >= 5) morceaux.push([deb, i - 1]); deb = i < st.length && st[i] != null ? i : -1; }
    else if (deb < 0) deb = i;
  }
  if (!morceaux.length) return null;
  // une seule syllabe : on garde le groupe le plus long, un blanc de 120 ms au plus (voix qui craque) ne le coupe pas
  const groupes = []; morceaux.forEach(m => { const g = groupes[groupes.length - 1]; if (g && m[0] - g[g.length - 1][1] <= 12) g.push(m); else groupes.push([m]); });
  const poids = g => g.reduce((s, [p, q]) => s + q - p, 0);
  const garde = une ? groupes.reduce((a, b) => poids(b) > poids(a) ? b : a) : morceaux;
  const a = garde[0][0], b = garde[garde.length - 1][1];
  if (b - a < 8) return null;
  return Array.from({ length: b - a + 1 }, (_, i) => [i / (b - a), garde.some(([p, q]) => a + i >= p && a + i <= q) ? st[a + i] : null]);
}
const niveauDe = c => moyenneDe(c.filter(p => p[1] != null).map(p => p[1]));
// Conseil indicatif sur un ton isolé. haut : niveau moyen du 1er ton du même élève, s'il est connu.
function avisTon(ton, courbe, haut) {
  const v = courbe.filter(p => p[1] != null).map(p => p[1]), u = v.slice(Math.floor(v.length * 0.12), Math.ceil(v.length * 0.94)), k = Math.max(1, Math.round(u.length / 5));
  const a = moyenneDe(u.slice(0, k)), b = moyenneDe(u.slice(-k)), min = Math.min(...u), max = Math.max(...u), pmin = u.indexOf(min) / u.length, pmax = u.indexOf(max) / u.length, d = b - a;
  if (ton === 1) return Math.abs(d) <= 1.8 && max - min <= 3 ? [true, "Bien plat : c'est le 1ᵉʳ ton."] : [false, d < 0 ? "Ta voix descend. Tiens la même note jusqu'au bout." : "Ta voix monte. Tiens la même note jusqu'au bout."];
  if (ton === 2) return b - min >= 2.5 && d >= 1.8 ? [true, "Ta voix monte bien : c'est le 2ᵉ ton."] : [false, "Monte plus nettement, comme quand tu demandes « Hein ? »."];
  if (ton === 4) return max - b >= 3 && pmax < 0.5 ? [true, "Chute nette : c'est le 4ᵉ ton."] : [false, "Pars plus haut et descends d'un coup, comme un « Non ! » sec."];
  const m = medianeDe(u);
  if (haut != null && m > haut - 2) return [false, "Trop haut : descends dans le grave de ta voix."];
  return d < 3.5 && ((a - min >= 1 && pmin > 0.25) || (haut != null && m <= haut - 3 && max - min < 4)) ? [true, "Bien bas : c'est le 3ᵉ ton."] : [false, d >= 3.5 ? "Ça ressemble au 2ᵉ ton. Reste en bas, ne remonte qu'à la toute fin." : "Descends d'abord dans le grave et restes-y un instant."];
}
// Mot ou phrase entière : écart moyen (en demi-tons) entre deux courbes, hauteurs de voix et petites différences de rythme mises à part.
function ecartCourbes(modele, moi) {
  const N = 60, points = c => { const v = c.filter(p => p[1] != null), m = medianeDe(v.map(p => p[1])); return Array.from({ length: N }, (_, i) => { const x = i / (N - 1), p = v.reduce((a, b) => Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a); return p[1] - m; }); };
  const a = points(modele), b = points(moi), L = 9, d = Array.from({ length: N + 1 }, () => new Array(N + 1).fill(Infinity)), n = Array.from({ length: N + 1 }, () => new Array(N + 1).fill(0));
  d[0][0] = 0;
  for (let i = 1; i <= N; i++) for (let j = Math.max(1, i - L); j <= Math.min(N, i + L); j++) {
    const [v, p] = [[d[i - 1][j - 1], n[i - 1][j - 1]], [d[i - 1][j] + .4, n[i - 1][j]], [d[i][j - 1] + .4, n[i][j - 1]]].reduce((x, y) => y[0] < x[0] ? y : x);
    d[i][j] = v + Math.abs(a[i - 1] - b[j - 1]); n[i][j] = p + 1;
  }
  return d[N][N] / n[N][N];
}
const avisCourbe = e => e < 1.3 ? [true, "Mélodie très proche du modèle."] : e < 1.7 ? [true, "Mélodie assez proche du modèle."] : [false, "La mélodie s'écarte du modèle : réécoute, puis exagère les tons."];

// ---------- Ce que le navigateur a entendu ----------
const CHINOIS = "零一二三四五六七八九";
function nombreChinois(n) {
  if (n < 10) return CHINOIS[n];
  if (n < 100) return (n < 20 ? "" : CHINOIS[Math.floor(n / 10)]) + "十" + (n % 10 ? CHINOIS[n % 10] : "");
  if (n < 1000) return CHINOIS[Math.floor(n / 100)] + "百" + (n % 100 ? (n % 100 < 10 ? "零" : n % 100 < 20 ? "一" : "") + nombreChinois(n % 100) : "");
  return String(n).split("").map(c => CHINOIS[c]).join("");
}
// 8:30, 15岁, 2点, 2011年… en toutes lettres
const chiffresEnMots = t => t.replace(/(\d{1,2})[:：](\d{2})/g, (_, h, m) => h + "点" + (m === "30" ? "半" : m === "00" ? "" : +m + "分"))
  .replace(/(\d{4})(?=年)/g, x => [...x].map(c => CHINOIS[c]).join("")).replace(/(^|[^\d])2(?=[点个斤只位杯碗张次])/g, "$1两")
  .replace(/\d+/g, x => x.length > 3 || (x.length > 1 && x[0] === "0") ? [...x].map(c => CHINOIS[c]).join("") : nombreChinois(+x));
// Comparer les sons et non les sinogrammes : la reconnaissance choisit souvent un homophone.
let TABLE = null;
const souple = p => p.replace(/^zh/, "z").replace(/^ch/, "c").replace(/^sh/, "s").replace(/ng$/, "n").replace("v", "u");
function lirePinyin(texte) {
  if (!TABLE) { TABLE = {}; Object.entries(COURS_ZH.lectures).forEach(([p, l]) => { for (const c of l) TABLE[c] = p; }); }
  return (chiffresEnMots(texte).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[\u4e00-\u9fff]|[a-z]+/g) || []).map(c => TABLE[c] || c);
}
const lireSons = texte => lirePinyin(texte).map(souple);
// Part des syllabes attendues entendues dans l'ordre (plus longue suite commune).
function partEntendue(attendu, entendu) {
  const a = lireSons(attendu), b = lireSons(entendu); let l = new Array(b.length + 1).fill(0);
  a.forEach(x => { const m = [0]; b.forEach((y, j) => m.push(x === y ? l[j] + 1 : Math.max(l[j + 1], m[j]))); l = m; });
  return a.length ? l[b.length] / a.length : 0;
}
// motif : écritures possibles séparées par | ; … remplace une ou plusieurs syllabes
function contient(motif, entendu) {
  const e = " " + lireSons(entendu).join(" ") + " ";
  return motif.split("|").some(m => { const r = (m.match(/…|[^…]+/g) || []).map((x, i, t) => x === "…" ? (i === 0 ? "" : "(?: \\S+)+?") : lireSons(x).map(p => " " + p).join("")).join(""); return r && new RegExp(r + "(?= )").test(e); });
}

// ---------- Épreuves et notes ----------
// Épreuves d'un jour (même liste que epreuvesDuJour dans worker/src/chinois.js) : quiz ; t1 à t4 (tons, jours 1 à 4) ou p1 à p4 (phrases) ;
// c1, c2… (conversation des jours bilans) ou parler.
const suite = (l, n) => Array.from({ length: n }, (_, i) => l + (i + 1));
const epreuves = j => ["quiz", ...suite(j.q ? "t" : "p", 4), ...(j.c ? suite("c", j.c.length) : ["parler"])];
const phrases = j => j.l.map((l, i) => i).filter(i => j.l[i][4]).slice(0, 4);          // lignes du dialogue à redire (p1 à p4)
// s = { reps, notes } ; la note de l'enseignant remplace celle de la page. Écoute, phrases et parole : 10 points chacune.
// Les tons (jours 1 à 4) sont enregistrés mais pas notés : ces jours valent 20 points.
function notes(j, s) {
  const reps = s.reps || {}, val = id => (s.notes || {})[id] ?? (reps[id] ? reps[id].ok ?? null : null), ids = epreuves(j);
  const sur10 = l => l.some(id => reps[id]) ? l.reduce((t, id) => t + (val(id) || 0), 0) / l.length * 10 : null;
  const quiz = sur10(["quiz"]), ph = j.q ? null : sur10(suite("p", 4)), parole = sur10(j.c ? suite("c", j.c.length) : ["parler"]), l = [quiz, ph, parole].filter(x => x != null);
  return { quiz, phrases: ph, parole, somme: l.reduce((a, b) => a + b, 0), max: j.q ? 20 : 30, faites: ids.filter(id => reps[id]).length, total: ids.length,
    complet: ids.every(id => reps[id]), aNoter: ids.filter(id => id[0] !== "t" && reps[id] && val(id) == null).length };
}
return { courbeVoix, avisTon, niveauDe, moyenneDe, ecartCourbes, avisCourbe, chiffresEnMots, lireSons, lirePinyin, partEntendue, contient, epreuves, phrases, notes };
})();
