// Version : 1.0
/* =====================================================================
   index-famzak.mjs — index de la recherche commune aux 7 sites FamZakSites
   ---------------------------------------------------------------------
   Lit les dépôts des 7 sites (clonés côte à côte) et écrit un petit index par site
   dans recherche/<site>.json. famzak-recherche.js (servi par RoutineSite) lit ces
   fichiers à la première recherche, pour que la barre de recherche de chaque site
   trouve aussi les pages des 6 autres (et le portail, les 7).

   Lancé par l'Action « Index de la recherche commune » (.github/workflows/index-recherche.yml),
   chaque nuit et à la demande. En local :
     npm i linkedom@0.18 && node outils/index-famzak.mjs <dossier-des-depots> recherche

   Chaque entrée : { t: titre, s: rubrique (où se trouve le passage), u: adresse dans le site,
                     x: début du texte (pour l'extrait), m: les autres mots du texte, une fois chacun }.
   Ce qui n'est PAS mis dans l'index, pour ne rien dévoiler : corrigés, « À retenir » et
   explications des quiz, réponses des évaluations, codes ZF (aucun n'est dans les pages lues).
   Chaque site garde sa propre recherche, plus complète, pour ses pages à lui.
   ===================================================================== */
import { readFileSync, existsSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname, normalize as normChemin } from "node:path";
import vm from "node:vm";
import { DOMParser } from "linkedom";

const RACINE = process.argv[2] || "..";
const SORTIE = process.argv[3] || "recherche";
const LONG_EXTRAIT = 320;
// Petits mots trop fréquents pour aider à trouver une page : non gardés dans « m ».
const VIDES = new Set("les des une est sont qui que quoi dont pour par dans avec sans sur sous aux ces ses son sa leur leurs mais donc car pas plus moins tres tout tous toute toutes elle elles ils nous vous lui cette cet ont avait etre fait faire comme aussi entre peut the and".split(" "));

const analyseur = new DOMParser();
const lire = (depot, chemin) => {
  const f = join(RACINE, depot, chemin);
  return existsSync(f) ? readFileSync(f, "utf8") : null;
};
const html = (texte) => analyseur.parseFromString(texte || "<html><body></body></html>", "text/html");
// Morceau de page (pas un document entier) : linkedom veut un document complet.
const morceau = (fragment) => html("<!DOCTYPE html><html><head></head><body>" + (fragment || "") + "</body></html>").body;
const espaces = (s) => String(s || "").replace(/\s+/g, " ").trim();
const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[‘’ʼ´]/g, "'");
function texteDe(noeud) {
  if (!noeud) return "";
  noeud.querySelectorAll("script, style, noscript, template, svg").forEach((n) => n.remove());
  noeud.querySelectorAll("p, li, div, h1, h2, h3, h4, h5, td, th, dt, dd, br, pre, figcaption, blockquote, section, article, span, .lbl").forEach((n) => n.after(" "));
  return espaces(noeud.textContent);
}
const texteHtml = (fragment) => texteDe(morceau(fragment));
// Chemin d'une page liée, relatif à la racine du site (null si autre site, ancre seule, fichier absent).
function cheminLie(href, depuis, depot) {
  if (!href || /^[a-z]+:|^\/\/|^#/i.test(href)) return null;
  const p = normChemin(join(dirname(depuis), href.split("#")[0].split("?")[0])).replace(/\\/g, "/");
  if (p.startsWith("..") || !/\.html?$/i.test(p) || !existsSync(join(RACINE, depot, p))) return null;
  return p;
}

// Une entrée : le début du texte sert d'extrait, le reste n'est gardé que sous forme de mots (une fois chacun).
function entree(t, s, u, texte) {
  t = espaces(t); s = espaces(s); texte = espaces(texte);
  if (!t || !u) return null;
  let x = texte;
  let m = "";
  if (texte.length > LONG_EXTRAIT) {
    let coupe = texte.lastIndexOf(" ", LONG_EXTRAIT);
    if (coupe < LONG_EXTRAIT / 2) coupe = LONG_EXTRAIT;
    x = texte.slice(0, coupe);
    const deja = new Set(norm(t + " " + s + " " + x).split(/[^a-z0-9'@#+-]+/));
    const vus = new Set();
    norm(texte.slice(coupe)).split(/[^a-z0-9'@#+-]+/).forEach((w) => {
      w = w.replace(/^['+-]+|['+-]+$/g, "");
      if ((w.length > 2 || /\d/.test(w)) && !VIDES.has(w) && !deja.has(w) && !vus.has(w)) vus.add(w);
    });
    m = [...vus].join(" ");
  }
  const e = { t, u };
  if (s && s !== t) e.s = s;
  if (x && x !== t) e.x = x;
  if (m) e.m = m;
  return e;
}
const pousser = (liste, e) => { if (e) liste.push(e); };
const interdit = (u) => /corrig|solution|enseignant|_inbox|_source|worker\//i.test(u);

/* ---------- QuantumSite et PCSite : pages du menu, fiches (donnees/*.js), parties, sous-pages ---------- */
function siteAPages(depot, nomSite) {
  const l = [];
  const accueil = html(lire(depot, "index.html"));
  const liens = [...accueil.querySelectorAll(".menu a[href], .menu-lateral a[href]")]
    .map((a) => ({ label: espaces(a.textContent), p: cheminLie(a.getAttribute("href"), "index.html", depot) }))
    .filter((x) => x.label && x.p);
  const vues = new Set();
  const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const titreDe = (doc, defaut) => espaces((doc.querySelector("main h1") || {}).textContent)
    || espaces(doc.title || "").replace(new RegExp("^\\s*" + nomSite + "\\s*[—–-]\\s*|\\s*[—–-]\\s*" + nomSite + "\\s*$", "g"), "").trim() || defaut;

  function parties(doc, p, rubrique) {
    let n = 0;
    doc.querySelectorAll("main [id]").forEach((partie) => {
      const h2 = [...partie.children].find((c) => c.tagName === "H2")
        || [...partie.children].filter((c) => c.tagName === "HEADER").map((h) => h.querySelector("h2")).find(Boolean);
      if (!h2) return;
      const bouts = [];
      partie.querySelectorAll("h3, p, li").forEach((el) => {
        const id = el.closest("[id]");
        if (id !== partie && id !== el) return;
        if (el.classList.contains("postulat-numero")) return;
        bouts.push(espaces(el.textContent));
      });
      pousser(l, entree(h2.textContent, rubrique, p + "#" + partie.id, bouts.join(" ")));
      n++;
    });
    return n;
  }
  function fiches(doc, p, label) {
    doc.querySelectorAll('script[src*="donnees/"]').forEach((s) => {
      const code = lire(depot, normChemin(join(dirname(p), s.getAttribute("src").split("?")[0])));
      if (!code) return;
      const fenetre = {};
      try { vm.runInNewContext(code + "\n;", { window: fenetre, Math, console: { log() {}, warn() {} } }, { timeout: 5000 }); } catch (e) { return; }
      const jeu = fenetre.JEU_DE_FICHES;
      if (!jeu || !Array.isArray(jeu.cartes)) return;
      jeu.cartes.forEach((c) => pousser(l, entree(texteHtml(c.term), label + " · " + c.theme,
        p + "#" + slug(c.theme) + "/" + c.n, texteHtml(c.fx) + " " + texteHtml(c.def))));
    });
  }

  let vague = [];
  liens.forEach(({ label, p }) => {
    if (vues.has(p)) return;
    vues.add(p);
    const doc = html(lire(depot, p));
    const titre = titreDe(doc, label);
    pousser(l, entree(label, "Page du site", p, (doc.querySelector('meta[name="description"]') || { getAttribute: () => "" }).getAttribute("content")));
    fiches(doc, p, label);
    parties(doc, p, titre === label ? label : label + " › " + titre);
    vague.push({ doc, p, label });
  });
  // Sous-pages liées (planches, fiches vidéo…), y compris par les SVG animés : trois vagues, comme la recherche du site.
  for (let tour = 0; tour < 3 && vague.length; tour++) {
    const suivante = [];
    const suivre = (href, depuis, label) => {
      const p = cheminLie(href, depuis, depot);
      if (!p || vues.has(p) || interdit(p) || /quiz/i.test(p)) return;
      vues.add(p);
      suivante.push({ p, label });
    };
    for (const { doc, p, label } of vague) {
      doc.querySelectorAll("a[href]").forEach((a) => suivre(a.getAttribute("href"), p, label));
      doc.querySelectorAll('main object[data*=".svg"]').forEach((o) => {
        const sp = normChemin(join(dirname(p), o.getAttribute("data")));
        const code = lire(depot, sp) || "";
        for (const m of code.matchAll(/href="([^"#]+\.html)[^"]*"/g)) suivre(m[1], sp, label);
      });
    }
    vague = suivante.map(({ p, label }) => {
      const doc = html(lire(depot, p));
      const titre = titreDe(doc, label);
      if (!parties(doc, p, label + " › " + titre)) {
        const main = doc.querySelector("main") || doc.body;
        const svg = [...main.querySelectorAll('object[data*=".svg"], img[src*=".svg"]')].map((o) => {
          const code = lire(depot, normChemin(join(dirname(p), o.getAttribute("data") || o.getAttribute("src")))) || "";
          return [...code.matchAll(/<(text|title|desc)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => texteHtml(m[2])).join(" · ");
        }).join(" ");
        const clone = morceau(main.outerHTML);
        clone.querySelectorAll("nav").forEach((n) => n.remove());
        pousser(l, entree(titre, label, p, texteDe(clone) + " " + svg));
      }
      return { doc: html(lire(depot, p)), p, label };
    });
  }
  return l;
}

/* ---------- CultureGSite : fiches de l'accueil (index.html#id) et fiches des sous-pages ---------- */
function cultureG(depot) {
  const l = [];
  const doc = html(lire(depot, "index.html"));
  const themes = {};
  doc.querySelectorAll(".menu a").forEach((a) => { themes[(a.getAttribute("href") || "").slice(1)] = espaces(a.textContent); });
  Object.keys(themes).forEach((id) => pousser(l, entree(themes[id], "Thème", "#" + id, "")));
  const sousPages = [];
  doc.querySelectorAll(".view a[href]").forEach((a) => {
    const p = cheminLie(a.getAttribute("href"), "index.html", depot);
    if (p && !/(^|\/)index\.html$/i.test(p) && !sousPages.includes(p) && !interdit(p)) sousPages.push(p);
  });
  doc.querySelectorAll(".view .fiche").forEach((f) => {
    const h = f.querySelector("h3");
    if (!h || !f.id) return;
    const vue = f.closest(".view");
    const theme = themes[vue ? vue.id.slice(2) : ""] || "";
    pousser(l, entree(h.textContent, theme, "#" + f.id, texteDe(morceau(f.outerHTML))));
  });
  sousPages.forEach((p) => {
    const d = html(lire(depot, p));
    const page = espaces(d.title || p).split(/\s+[—–-]\s+/)[0].trim();
    const court = page.split(/\s*:\s+/)[0];
    const main = d.querySelector("main") || d.body;
    main.querySelectorAll("script, style, noscript, template, .num").forEach((n) => n.remove());
    const blocs = [];
    [...main.children].forEach((b) => {
      if (/^(h1|h2|nav)$/i.test(b.tagName)) return;
      if (b.id === "quiz-sec" || b.querySelector("#quiz")) return;   // quiz : ni questions ni explications
      const h = b.querySelector("h3, h2");
      const texte = texteDe(morceau(b.outerHTML));
      if (texte) blocs.push({ id: b.id, titre: h ? espaces(h.textContent) : page, texte, fiche: b.matches("article.fiche") });
    });
    if (!blocs.some((b) => b.fiche)) pousser(l, entree(page, court, p, blocs.map((b) => b.texte).join(" ")));
    else blocs.forEach((b) => pousser(l, entree(b.titre, court, p + (b.id ? "#" + b.id : ""), b.texte)));
  });
  return l;
}

/* ---------- MorphoSite : les 32 projets (cartes) et chaque question de leurs parcours ---------- */
function morpho(depot) {
  const l = [];
  const accueil = html(lire(depot, "index.html"));
  accueil.querySelectorAll("a.pcard").forEach((c) => {
    const p = c.getAttribute("href");
    const d = html(lire(depot, p));
    const projet = espaces((d.title || "").split(" · ")[0]) || espaces((c.querySelector("h4") || c).textContent);
    pousser(l, entree(projet, "Projet", p, espaces((c.querySelector("p") || {}).textContent)));
    d.querySelectorAll("article.step[id], section.recap[id]").forEach((b) => {
      const h = b.querySelector("h2");
      const lab = b.querySelector(".qlab");
      pousser(l, entree(h ? h.textContent : projet, projet + (lab ? " · " + espaces(lab.textContent) : ""), p + "#" + b.id, texteDe(morceau(b.outerHTML))));
    });
  });
  return l;
}

/* ---------- IASite : chaque page (#cle), découpée par titres h1-h3 ---------- */
function ia(depot) {
  const l = [];
  const doc = html(lire(depot, "index.html"));
  doc.querySelectorAll("section.page[id]").forEach((pg) => {
    const k = pg.id.slice(2);
    if (k === "dico") return;
    pg.querySelectorAll(".lex, [data-step], script, style, svg").forEach((n) => n.remove());
    const nomPage = espaces((pg.querySelector("h1, h2") || {}).textContent) || k;
    let bloc = null;
    const fin = () => { if (bloc && bloc.txt.trim()) pousser(l, entree(bloc.t, "Page " + nomPage, "#" + k, bloc.txt)); };
    const SEL = "h1,h2,h3,h4,p,li,td,th,dt,dd,figcaption,blockquote,.formula,.note,.kicker";
    pg.querySelectorAll(SEL).forEach((el) => {
      if (el.parentElement && el.parentElement.closest(SEL) && el.parentElement.closest("section.page") === pg) return;
      const txt = espaces(el.textContent);
      if (!txt) return;
      if (/^H[1-3]$/.test(el.tagName)) { fin(); bloc = { t: txt, txt: "" }; return; }
      if (!bloc) bloc = { t: nomPage, txt: "" };
      bloc.txt += " " + txt;
    });
    fin();
  });
  return l;
}

/* ---------- RoutineSite : les 964 séances (sans corrigés ni « À retenir ») ---------- */
function routine(depot) {
  const l = [];
  const ROUTINES = [["probabilites", "Probabilités"], ["technologie", "Technologie numérique"], ["quantique", "Quantique"], ["maximum", "Le maximum avec le minimum"], ["ses", "SES, finance et économie"], ["geopolitique", "Géopolitique"], ["ia", "Créer une IA"], ["chinois", "Parler chinois"], ["coreen", "Parler, lire et écrire le coréen"],
    ["premiere-maths", "1ère · Maths"], ["premiere-pc", "1ère · Physique-chimie"], ["premiere-hg", "1ère · Histoire-géo et EMC"], ["premiere-fr", "1ère · Français"],
    ["terminale-maths", "Terminale · Maths"], ["terminale-pc", "Terminale · Physique-chimie"], ["terminale-hg", "Terminale · Histoire-géo et EMC"], ["terminale-philo", "Terminale · Philosophie"]];
  ROUTINES.forEach(([cle, nom]) => {
    const brut = lire(depot, "data/" + cle + ".json");
    if (!brut) return;
    JSON.parse(brut).jours.forEach((j) => {
      const u = (cle === "maximum" || cle === "chinois" || cle === "coreen" || cle === "geopolitique" || cle === "ia" ? cle + ".html?j=" : "jour.html?r=" + cle + "&j=") + j.n;
      const titre = ((cle === "chinois" || cle === "coreen") && j.n > 50 ? "Bonus " + (j.n - 50) : "Jour " + j.n) + " · " + (j.titreTxt || texteHtml(j.titre));
      pousser(l, entree(titre, nom + " · " + (j.niveau || "Séance"), u, texteHtml(j.objectif)));
      if (j.apprendre) pousser(l, entree(titre, nom + " · Apprendre", u + "#apprendre", texteHtml(j.apprendre)));
      (j.exercices || []).forEach((e, i) => pousser(l, entree(titre, nom + " · Exercice " + (i + 1) + " · " + texteHtml(e.titre), u + "#exercice-" + (i + 1), texteHtml(e.enonce))));
    });
  });
  return l;
}

/* ---------- MathSite : notions et fiches détaillées (ouvertes par la recherche du site), pages et concours ---------- */
function math(depot) {
  const l = [];
  const fenetre = {};
  const charger = (f) => { const c = lire(depot, f); if (c) vm.runInNewContext(c, { window: fenetre }, { timeout: 20000 }); };
  charger("notions-data.js");
  ["college", "lycee", "l1", "l2", "l3", "m1", "m2"].forEach((n) => charger("mathsite-fiches-data-" + n + ".js"));
  const ouvrir = (titre) => "?recherche=" + encodeURIComponent(titre);
  (fenetre.NOTIONS || []).forEach((n) => pousser(l, entree(n.title, "Encyclopédie · " + (n.category || ""), ouvrir(n.title), (n.definition || n.details || ""))));
  const NIVEAUX = { ecole: "Collège", lycee: "Lycée" };
  Object.entries(fenetre.MATHSITE_FICHES || {}).forEach(([cle, f]) => {
    if (!f || !f.title) return;
    const branche = cle.split(":")[0];
    pousser(l, entree(f.title, "Fiche détaillée · " + (NIVEAUX[branche] || branche.toUpperCase()), ouvrir(f.title), String(f.definition || "").slice(0, 300)));
  });
  const pages = JSON.parse(lire(depot, "recherche-pages.json") || "{}");
  (pages.entrees || []).forEach((e) => {
    if (interdit(e.u) || /quiz/i.test(e.u)) return;
    const page = espaces(e.p || "").replace(/\s*[—–-]\s*Alpha Omega Math\s*$/, "");
    pousser(l, entree(e.t, page && page !== e.t ? page : (e.u.startsWith("concours") ? "Concours" : "Page"), e.u, e.x));
  });
  return l;
}

const SITES = [
  ["mathsite", "MathSite", math],
  ["quantumsite", "QuantumSite", (d) => siteAPages(d, "QuantumSite")],
  ["pcsite", "PCSite", (d) => siteAPages(d, "PCSite")],
  ["routinesite", "RoutineSite", routine],
  ["culturegsite", "CultureGSite", cultureG],
  ["iasite", "IASite", ia],
  ["morphosite", "MorphoSite", morpho]
];

mkdirSync(SORTIE, { recursive: true });
const bilan = [];
for (const [cle, depot, f] of SITES) {
  const dossier = readdirSync(RACINE).find((n) => n.toLowerCase() === depot.toLowerCase());
  if (!dossier) { console.error("Dépôt introuvable : " + depot + " (index inchangé)"); continue; }
  let liste;
  try { liste = f(dossier); } catch (e) { console.error(depot + " : " + e.stack); process.exitCode = 1; continue; }
  // Sans doublon (même adresse et même titre).
  const vus = new Set();
  liste = liste.filter((e) => { const k = e.u + "|" + e.t; if (vus.has(k)) return false; vus.add(k); return true; });
  const contenu = JSON.stringify({ site: cle, v: 1, entrees: liste });
  writeFileSync(join(SORTIE, cle + ".json"), contenu);
  bilan.push(depot + " : " + liste.length + " entrées, " + Math.round(contenu.length / 1024) + " Ko");
}
console.log(bilan.join("\n"));
