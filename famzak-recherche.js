/* famzak-recherche.js — recherche commune aux 7 sites FamZakSites (v1.0), servie par RoutineSite.
   ---------------------------------------------------------------------
   La barre de recherche de chaque site cherche d'abord dans son propre site, comme avant. Ce script
   ajoute à la fin de ses résultats un bloc « Dans les autres sites FamZakSites » : les passages trouvés
   dans les 6 autres sites, regroupés par site (sur le portail : dans les 7 sites).

   - Index : recherche/<site>.json (RoutineSite), écrit chaque nuit par l'Action « Index de la recherche
     commune » (outils/index-famzak.mjs). Lu à la première recherche seulement, puis gardé en mémoire.
     Il ne contient ni corrigés, ni « À retenir », ni réponses de quiz, ni code ZF.
   - Mots : sans accents ni majuscules ; TOUS les mots tapés doivent être dans le passage (« + » = espace).
   - Utilisation par un site, à la fin de l'affichage de ses résultats :
       window.FamZakRecherche && FamZakRecherche.completer(zoneDesResultats, texteTape);
     Le bloc se met à jour tout seul quand l'index arrive ; une nouvelle frappe le remplace.
   - Adresse « ?recherche=mots » : le site s'ouvre avec sa recherche déjà lancée sur ces mots
     (lien « Tout voir dans … » et fiches de MathSite).
   - Les liens vers un autre site restent dans le même onglet ; depuis le portail, famzak-verrou.js
     y joint le jeton de 5 minutes au clic (rien à faire ici).
*/
(function () {
  "use strict";
  if (window.FamZakRecherche) return;

  var moi = document.currentScript;
  var SOURCE = moi && moi.src ? moi.src : "https://mikhub-dev.github.io/RoutineSite/famzak-recherche.js";
  var DOSSIER_INDEX = SOURCE.replace(/[^/]*$/, "") + "recherche/";
  var BASE = SOURCE.replace(/RoutineSite\/[^/]*$/, "");          // https://mikhub-dev.github.io/
  var VERSION_INDEX = "1";

  var SITES = [
    { cle: "mathsite", nom: "MathSite", dossier: "MathSite", symbole: "Ω", couleur: "#7aa2ff" },
    { cle: "quantumsite", nom: "QuantumSite", dossier: "QuantumSite", symbole: "ψ", couleur: "#5fd4ff" },
    { cle: "pcsite", nom: "PCSite", dossier: "PCSite", symbole: "PC", couleur: "#f2b84b" },
    { cle: "routinesite", nom: "RoutineSite", dossier: "RoutineSite", symbole: "30'", couleur: "#ffb86b" },
    { cle: "culturegsite", nom: "CultureGSite", dossier: "CultureGSite", symbole: "G", couleur: "#7ee0c3" },
    { cle: "iasite", nom: "IASite", dossier: "IASite", symbole: "∇", couleur: "#ff6b8b" },
    { cle: "morphosite", nom: "MorphoSite", dossier: "MorphoSite", symbole: "φ", couleur: "#a78bfa" }
  ];
  var premier = (location.pathname.split("/")[1] || "").toLowerCase();
  var ICI = SITES.some(function (s) { return s.cle === premier; }) ? premier : "portail";
  var AUTRES = SITES.filter(function (s) { return s.cle !== ICI; });
  var PAR_SITE = 3;          // résultats montrés d'abord pour chaque site
  var PLUS = 10;             // ajoutés par « Afficher plus »

  /* ---------- Texte ---------- */
  function norm(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[‘’ʼ´]/g, "'");
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function mots(requete) {
    return norm(requete).split(/[\s+]+/).map(function (m) { return m.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, ""); })
      .filter(function (m) { return m.length > 1 || /\d/.test(m); });
  }
  // Surligne les mots dans un texte (la normalisation garde la longueur lettre à lettre, sinon pas de surlignage).
  function surligne(texte, ms) {
    var n = norm(texte);
    if (n.length !== texte.length) return esc(texte);
    var r = [];
    ms.forEach(function (m) { var k = 0; while ((k = n.indexOf(m, k)) > -1) { r.push([k, k + m.length]); k += m.length; } });
    r.sort(function (a, b) { return a[0] - b[0]; });
    var out = "", pos = 0;
    r.forEach(function (x) { if (x[0] < pos) return; out += esc(texte.slice(pos, x[0])) + "<mark>" + esc(texte.slice(x[0], x[1])) + "</mark>"; pos = x[1]; });
    return out + esc(texte.slice(pos));
  }
  function extrait(e, ms) {
    var x = e.x || "";
    if (!x) return "";
    var n = norm(x), i = -1;
    for (var k = 0; k < ms.length && i < 0; k++) i = n.indexOf(ms[k]);
    if (i < 0) i = 0;
    var a = Math.max(0, i - 60), b = Math.min(x.length, i + 120);
    if (a > 0) { var sp = x.indexOf(" ", a); if (sp > -1 && sp < i) a = sp + 1; }
    return (a > 0 ? "…" : "") + surligne(x.slice(a, b), ms) + (b < x.length || e.m ? "…" : "");
  }

  /* ---------- Index (un fichier par site, lu une fois) ---------- */
  var index = {};
  function charger(site) {
    if (!index[site.cle]) {
      index[site.cle] = fetch(DOSSIER_INDEX + site.cle + ".json?v=" + VERSION_INDEX)
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (d) {
          return (d.entrees || []).map(function (e) {
            e.nt = norm(e.t); e.ns = norm(e.s); e.nx = norm(e.x) + " " + (e.m || "");
            return e;
          });
        })
        .catch(function () { index[site.cle] = null; return null; });   // réessayé à la recherche suivante
    }
    return index[site.cle];
  }
  function chercherDans(liste, ms) {
    var res = [];
    liste.forEach(function (e) {
      var sc = 0;
      for (var k = 0; k < ms.length; k++) {
        var m = ms[k], t = e.nt.indexOf(m) > -1, s = e.ns.indexOf(m) > -1, x = e.nx.indexOf(m) > -1;
        if (!t && !s && !x) return;
        sc += (t ? 10 : 0) + (s ? 3 : 0) + (x ? 1 : 0) + (e.nt.indexOf(m) === 0 ? 3 : 0);
      }
      res.push({ e: e, sc: sc });
    });
    res.sort(function (a, b) { return b.sc - a.sc; });
    return res;
  }
  function adresse(site, u) { return BASE + site.dossier + "/" + u; }

  /* ---------- Bloc des résultats ---------- */
  function styles() {
    if (document.getElementById("fzr-style")) return;
    var st = document.createElement("style");
    st.id = "fzr-style";
    st.textContent =
      ".fzr{all:initial;display:block;box-sizing:border-box;margin:1.2em 0 .4em;padding:.9em 0 0;border-top:1px dashed color-mix(in srgb,currentColor 30%,transparent);font:inherit;color:inherit;text-align:left;list-style:none}" +
      ".fzr.fzr *{box-sizing:border-box}" +
      ".fzr.fzr .fzr-tete{display:flex;flex-wrap:wrap;align-items:baseline;gap:.2em .6em;margin:0 0 .5em;font-weight:600;font-size:1.02em}" +
      ".fzr.fzr .fzr-tete small{font-weight:400;font-size:.82em;opacity:.7}" +
      ".fzr.fzr .fzr-etat{margin:.2em 0 .6em;font-size:.88em;opacity:.75}" +
      ".fzr.fzr .fzr-site{margin:0 0 .8em;padding:.1em 0 .1em .75em;border-left:3px solid var(--fzr-c)}" +
      ".fzr.fzr .fzr-site-tete{display:flex;flex-wrap:wrap;align-items:center;gap:.5em;margin:.15em 0 .3em;font-weight:600;font-size:.95em}" +
      ".fzr.fzr .fzr-pastille{display:inline-grid;place-items:center;min-width:1.75em;height:1.75em;padding:0 .3em;border:1.5px solid var(--fzr-c);border-radius:999px;color:var(--fzr-c);font-size:.78em;font-weight:600;line-height:1}" +
      ".fzr.fzr .fzr-nom{color:var(--fzr-c)}" +
      ".fzr.fzr .fzr-n{white-space:nowrap;font-weight:400;font-size:.85em;opacity:.7}" +
      ".fzr.fzr .fzr-tout{margin-left:auto;font-weight:500;font-size:.82em;color:var(--fzr-c);text-decoration:none;white-space:nowrap}" +
      ".fzr.fzr .fzr-tout:hover{text-decoration:underline}" +
      ".fzr.fzr a.fzr-r{display:block;margin:0 0 .15em;padding:.4em .55em;border-radius:8px;color:inherit;text-decoration:none;line-height:1.35}" +
      ".fzr.fzr a.fzr-r:hover,.fzr.fzr a.fzr-r:focus-visible{background:color-mix(in srgb,var(--fzr-c) 14%,transparent);outline:none}" +
      ".fzr.fzr .fzr-r b{display:block;font-weight:600;font-size:.95em}" +
      ".fzr.fzr .fzr-r small{display:block;font-size:.8em;opacity:.7;margin-top:.1em}" +
      ".fzr.fzr .fzr-r span{display:block;font-size:.84em;opacity:.88;margin-top:.15em}" +
      ".fzr.fzr mark{background:color-mix(in srgb,var(--fzr-c,#ffd54a) 38%,transparent);color:inherit;border-radius:2px;padding:0 1px}" +
      ".fzr.fzr .fzr-plus{margin:.1em 0 0 .55em;padding:.25em .7em;border:1px solid color-mix(in srgb,var(--fzr-c) 60%,transparent);border-radius:999px;background:none;color:var(--fzr-c);font:inherit;font-size:.82em;cursor:pointer}" +
      ".fzr.fzr .fzr-plus:hover{background:color-mix(in srgb,var(--fzr-c) 14%,transparent)}" +
      ".fzr.fzr .fzr-rien{margin:.2em 0 0;font-size:.82em;opacity:.65}";
    document.head.appendChild(st);
  }

  function ligne(site, e, ms) {
    var x = extrait(e, ms);
    return '<a class="fzr-r" href="' + esc(adresse(site, e.u)) + '"><b>' + surligne(e.t, ms) + "</b>" +
      (e.s ? "<small>" + esc(e.s) + "</small>" : "") + (x ? "<span>" + x + "</span>" : "") + "</a>";
  }
  function blocSite(site, res, ms, requete) {
    var vus = res.slice(0, PAR_SITE);
    return '<div class="fzr-site" data-site="' + site.cle + '" style="--fzr-c:' + site.couleur + '">' +
      '<div class="fzr-site-tete"><span class="fzr-pastille" aria-hidden="true">' + esc(site.symbole) + '</span>' +
      '<span class="fzr-nom">' + esc(site.nom) + '</span><span class="fzr-n">' + res.length + (res.length > 1 ? " résultats" : " résultat") + "</span>" +
      '<a class="fzr-tout" href="' + esc(adresse(site, "?recherche=" + encodeURIComponent(requete))) + '">Chercher dans ' + esc(site.nom) + " →</a></div>" +
      '<div class="fzr-liste">' + vus.map(function (r) { return ligne(site, r.e, ms); }).join("") + "</div>" +
      (res.length > vus.length ? '<button type="button" class="fzr-plus" data-fzr-plus="' + site.cle + '">Afficher plus (' + (res.length - vus.length) + ")</button>" : "") +
      "</div>";
  }

  var dernier = null;   // { requete, ms, res: { cle: [...] }, montres: { cle: n } }

  function dessiner(bloc, etat) {
    var ms = etat.ms, avec = [], sans = [], attente = 0;
    AUTRES.forEach(function (s) {
      var r = etat.res[s.cle];
      if (r === undefined) attente++;
      else if (r && r.length) avec.push(s);
      else sans.push(s);
    });
    avec.sort(function (a, b) { return etat.res[b.cle][0].sc - etat.res[a.cle][0].sc || etat.res[b.cle].length - etat.res[a.cle].length; });
    var total = avec.reduce(function (n, s) { return n + etat.res[s.cle].length; }, 0);
    var titre = ICI === "portail" ? "Dans les 7 sites FamZakSites" : "Dans les autres sites FamZakSites";
    bloc.innerHTML =
      '<div class="fzr-tete">' + titre + (total ? " <small>" + total + (total > 1 ? " résultats" : " résultat") + "</small>" : "") + "</div>" +
      (attente ? '<p class="fzr-etat">Recherche dans ' + (attente > 1 ? "les " + attente + " sites" : "1 site") + "…</p>" : "") +
      avec.map(function (s) { return blocSite(s, etat.res[s.cle], ms, etat.requete); }).join("") +
      (!attente && !avec.length ? '<p class="fzr-etat">Aucun résultat pour « ' + esc(etat.requete) + " ».</p>" : "") +
      (sans.length && avec.length ? '<p class="fzr-rien">Rien dans : ' + sans.map(function (s) { return esc(s.nom); }).join(", ") + ".</p>" : "");
    // « Afficher plus » déjà ouvert : on le garde.
    Object.keys(etat.montres).forEach(function (cle) { afficherPlus(bloc, cle, etat.montres[cle]); });
  }
  function afficherPlus(bloc, cle, jusqua) {
    var etat = dernier, site = AUTRES.filter(function (s) { return s.cle === cle; })[0];
    var zone = bloc.querySelector('.fzr-site[data-site="' + cle + '"]');
    if (!etat || !site || !zone) return;
    var res = etat.res[cle] || [], liste = zone.querySelector(".fzr-liste"), deja = liste.children.length;
    var fin = Math.min(res.length, jusqua);
    liste.insertAdjacentHTML("beforeend", res.slice(deja, fin).map(function (r) { return ligne(site, r.e, etat.ms); }).join(""));
    etat.montres[cle] = fin;
    var b = zone.querySelector(".fzr-plus");
    if (b) { if (fin >= res.length) b.remove(); else b.textContent = "Afficher plus (" + (res.length - fin) + ")"; }
  }

  // Ajoute (ou met à jour) le bloc à la fin de la zone des résultats du site.
  function completer(zone, requete) {
    if (!zone) return;
    var ancien = zone.querySelector(":scope > .fzr, :scope > li > .fzr");
    var ms = mots(requete);
    if (!ms.length) { if (ancien) (ancien.parentNode.tagName === "LI" ? ancien.parentNode : ancien).remove(); return; }
    styles();
    var bloc = ancien;
    if (!bloc) {
      bloc = document.createElement("section");
      bloc.className = "fzr";
      bloc.setAttribute("aria-label", "Résultats dans les autres sites FamZakSites");
      bloc.addEventListener("click", function (ev) {
        var p = ev.target.closest("[data-fzr-plus]");
        if (p) { ev.preventDefault(); ev.stopPropagation(); afficherPlus(bloc, p.getAttribute("data-fzr-plus"), (dernier.montres[p.getAttribute("data-fzr-plus")] || PAR_SITE) + PLUS); }
      });
      bloc.addEventListener("mousedown", function (ev) { if (ev.target.closest("[data-fzr-plus]")) ev.preventDefault(); });   // garde le focus dans le champ
      if (/^(UL|OL)$/.test(zone.tagName)) { var li = document.createElement("li"); li.setAttribute("role", "presentation"); li.className = "fzr-li"; li.appendChild(bloc); zone.appendChild(li); }
      else zone.appendChild(bloc);
    }
    var cle = ms.join(" ");
    if (!dernier || dernier.cle !== cle) dernier = { cle: cle, requete: String(requete).trim(), ms: ms, res: {}, montres: {} };
    var etat = dernier;
    bloc.setAttribute("data-requete", cle);
    dessiner(bloc, etat);
    AUTRES.forEach(function (s) {
      if (etat.res[s.cle] !== undefined) return;
      Promise.resolve(charger(s)).then(function (liste) {
        if (etat.res[s.cle] !== undefined) return;
        etat.res[s.cle] = liste ? chercherDans(liste, ms) : null;
        // Le site a peut-être déjà réaffiché ses résultats (nouvelle frappe) : on ne touche qu'au bloc encore affiché pour ces mots.
        document.querySelectorAll('.fzr[data-requete="' + cle.replace(/"/g, '\\"') + '"]').forEach(function (b) { if (dernier === etat) dessiner(b, etat); });
      });
    });
  }

  // Index chargé en avance (champ touché) pour que les résultats arrivent vite.
  function prechauffer() { AUTRES.forEach(charger); }

  /* ---------- « ?recherche=mots » : ouvrir le site avec sa recherche lancée ---------- */
  var CHAMPS = {
    mathsite: { champ: "#global-search", avant: function () { if (typeof window.setSearchBarOpen === "function") window.setSearchBarOpen(true); } },
    quantumsite: { champ: "#global-search", avant: function () { var z = document.querySelector(".nav-search"); if (z) z.classList.add("ouverte"); } },
    pcsite: { champ: "#global-search", avant: function () { var z = document.querySelector(".nav-search"); if (z) z.classList.add("ouverte"); } },
    routinesite: { champ: "#recherche" },
    culturegsite: { champ: "#q" },
    iasite: { champ: "#sq", avant: function () { var b = document.getElementById("openSearch"); if (b) b.click(); }, attendre: 80 },
    morphosite: { champ: "input.search" },
    portail: { champ: "#fz-q" }
  };
  function lancerDepuisAdresse() {
    var p = new URLSearchParams(location.search), q = p.get("recherche");
    var conf = CHAMPS[ICI];
    if (!q || !conf) return;
    p.delete("recherche");
    try { history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : "") + location.hash); } catch (e) {}
    var essais = 0;
    (function essayer() {
      var champ = document.querySelector(conf.champ);
      if (!champ) { if (++essais < 40) setTimeout(essayer, 150); return; }    // RoutineSite : champ dessiné après le code ZF
      if (conf.avant) conf.avant();
      setTimeout(function () {
        champ.value = q;
        champ.dispatchEvent(new Event("input", { bubbles: true }));
        try { champ.focus({ preventScroll: true }); } catch (e) {}
      }, conf.attendre || 0);
    })();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(lancerDepuisAdresse, 50); });
  else setTimeout(lancerDepuisAdresse, 50);

  window.FamZakRecherche = { completer: completer, prechauffer: prechauffer, version: "1.0" };
})();
