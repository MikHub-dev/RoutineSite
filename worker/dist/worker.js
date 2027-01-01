// src/analyse.js
var MODELE_DEFAUT = "@cf/mistralai/mistral-small-3.1-24b-instruct";
var MODELE_EMBED_DEFAUT = "@cf/baai/bge-m3";
var DELAI_MS = 25e3;
var CRITERES = {
  ex1: { rythme: 15, continuite: 15, richesse: 10, liens: 10 },
  ex2: { continuite: 15, debit: 10, structure: 15, voix: 10 }
};
var NIVEAUX = [[0, "\xE0 construire"], [40, "en progr\xE8s"], [60, "solide"], [80, "tr\xE8s fluide"]];
var niveau = (t) => NIVEAUX.filter((n) => t >= n[0]).pop()[1];
var SEUIL_SAUT = 0.42;
var SIM_BASSE = 0.35;
var SIM_HAUTE = 0.65;
var ECART_A_VERIFIER = 3;
var borne = (x, min, max) => Math.min(max, Math.max(min, x));
var demi = (x) => Math.round(x * 2) / 2;
var nombre = (x) => x === null || x === void 0 || x === "" || !Number.isFinite(Number(x)) ? null : Number(x);
var nf = (x, d = 1) => x == null ? "\u2014" : String(Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).replace(".", ",");
var MOTS_OUTILS = new Set("le la les un une des du de d l et ou \xE0 au aux en dans sur sous par pour avec sans ce cet cette ces se sa son ses mon ma mes ton ta tes qui que quoi dont o\xF9 est sont a ont \xE9t\xE9 \xEAtre avoir fait il elle on ils elles je tu nous vous y ne pas plus tr\xE8s bien aussi puis alors donc mais euh heu ben bon voil\xE0".split(/\s+/));
function motsAssociation(texte, motDepart) {
  const brut = String(texte || "").toLowerCase().replace(/[’']/g, " ").split(/[^a-zà-ÿœæ-]+/).map((w) => w.replace(/^-+|-+$/g, "")).filter(Boolean);
  const liste = [String(motDepart || "").toLowerCase().trim(), ...brut.filter((w) => w.length >= 3 && !MOTS_OUTILS.has(w))].filter(Boolean);
  return liste.filter((w, i) => i === 0 || w !== liste[i - 1]).slice(0, 70);
}
var CONNECTEURS = ["alors", "puis", "ensuite", "enfin", "finalement", "soudain", "un jour", "il \xE9tait une fois", "apr\xE8s", "pendant", "mais", "donc", "parce que", "quand", "pourtant", "depuis", "avant", "d'abord", "tout \xE0 coup"];
function indicesStructure(texte, motImpose) {
  const t = String(texte || "").toLowerCase().replace(/[’]/g, "'");
  const mots = t.split(/[^a-zà-ÿœæ'-]+/).filter(Boolean);
  const differents = new Set(mots).size;
  let connecteurs = 0;
  CONNECTEURS.forEach((c) => {
    const m = t.match(new RegExp("(^|[^a-z\xE0-\xFF])" + c.replace(/'/g, "'") + "(?![a-z\xE0-\xFF])", "g"));
    if (m) connecteurs += m.length;
  });
  return { mots: mots.length, differents, partDifferents: mots.length ? differents / mots.length : 0, connecteurs, motImpose: motImpose === true };
}
function estimerStructure(ind) {
  const v = (ind.motImpose ? 3 : 0) + (ind.partDifferents >= 0.5 ? 2 : 1) + 5 * Math.min(1, ind.mots / 180) + 5 * Math.min(1, ind.connecteurs / 5);
  return borne(demi(v), 0, 15);
}
function cosinus(a, b) {
  let ab = 0, aa = 0, bb = 0;
  for (let i = 0; i < a.length; i++) {
    ab += a[i] * b[i];
    aa += a[i] * a[i];
    bb += b[i] * b[i];
  }
  return aa && bb ? ab / Math.sqrt(aa * bb) : 0;
}
function indiceLiens(mots, vecteurs) {
  const sims = [];
  for (let i = 1; i < mots.length; i++) if (vecteurs[mots[i - 1]] && vecteurs[mots[i]]) sims.push(cosinus(vecteurs[mots[i - 1]], vecteurs[mots[i]]));
  if (sims.length < 3) return null;
  const tri = sims.slice().sort((x, y) => x - y);
  const moyenne = sims.reduce((s, x) => s + x, 0) / sims.length;
  const sauts = sims.filter((x) => x < SEUIL_SAUT).length;
  return { n: sims.length, moyenne: Math.round(moyenne * 1e3) / 1e3, mediane: Math.round(tri[Math.floor(tri.length / 2)] * 1e3) / 1e3, sauts, partSauts: Math.round(sauts / sims.length * 100) / 100 };
}
function estimerLiens(indice) {
  if (!indice) return null;
  return borne(demi(1 + 9 * borne((indice.moyenne - SIM_BASSE) / (SIM_HAUTE - SIM_BASSE), 0, 1)), 0, 10);
}
function signature(s) {
  const e = (x) => x ? [x.texte, x.aParle, x.mots, x.differents, x.blancs, x.motImpose, x.motCle, x.auto] : null;
  const t = JSON.stringify([e(s.ex1), e(s.ex2)]);
  let h = 2166136261;
  for (let i = 0; i < t.length; i++) {
    h ^= t.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(16);
}
function totalExercice(ex, notesEx) {
  if (!notesEx) return null;
  let s = 0;
  for (const c of Object.keys(CRITERES[ex])) {
    const v = notesEx[c];
    if (v == null) return null;
    s += v;
  }
  return s;
}
var notesEffectives = (s) => s.notes || s.notesAuto || null;
function notesVides() {
  return { ex1: Object.fromEntries(Object.keys(CRITERES.ex1).map((c) => [c, null])), ex2: Object.fromEntries(Object.keys(CRITERES.ex2).map((c) => [c, null])) };
}
function resumeHistorique(historique) {
  const lignes = [];
  historique.slice(-7).forEach((s) => {
    const n = notesEffectives(s) || {};
    const t1 = totalExercice("ex1", n.ex1), t2 = totalExercice("ex2", n.ex2);
    lignes.push(`jour ${s.jour} (${String(s.date).slice(0, 10)}) : exercice 1 ${t1 == null ? s.ex1 ? "non not\xE9" : "non fait" : t1 + "/50"}, exercice 2 ${t2 == null ? s.ex2 ? "non not\xE9" : "non fait" : t2 + "/50"}`);
  });
  return lignes;
}
function comparaison(seance, notes, historique) {
  const phrases = [];
  ["ex1", "ex2"].forEach((ex) => {
    const t = totalExercice(ex, notes[ex]);
    if (t == null) return;
    const avant = historique.map((s) => totalExercice(ex, (notesEffectives(s) || {})[ex])).filter((v) => v != null);
    const nom = ex === "ex1" ? "Exercice 1" : "Exercice 2";
    if (!avant.length) {
      phrases.push(`${nom} : ${nf(t)}/50, c'est ta premi\xE8re note, elle sert de base de d\xE9part.`);
      return;
    }
    const prec = avant[avant.length - 1], d = t - prec;
    let f = `${nom} : ${nf(t)}/50 (pr\xE9c\xE9dent : ${nf(prec)}/50, ${d >= 0 ? "+" : ""}${nf(d)})`;
    if (avant.length >= 2) {
      const rec = avant.slice(-7);
      f += `, moyenne des ${rec.length} derniers : ${nf(rec.reduce((s, x) => s + x, 0) / rec.length)}/50`;
    }
    phrases.push(f + ".");
  });
  return phrases;
}
var SYSTEME = `Tu es le correcteur d'une routine quotidienne de fluidit\xE9 verbale (100 jours) pour un \xE9l\xE8ve francophone, dans le site de suivi de son enseignant. Tu notes avec une grille fixe, de fa\xE7on constante d'un jour \xE0 l'autre, puis tu \xE9cris un retour bref, bienveillant et pr\xE9cis, en fran\xE7ais, en tutoyant l'\xE9l\xE8ve.

Tu juges seulement les crit\xE8res suivants (les autres sont mesur\xE9s par la page) :
- Exercice 1, \xAB liens \xBB (0 \xE0 10, demi-points autoris\xE9s) : pertinence des liens entre mots cons\xE9cutifs. 10 : chaque mot est li\xE9 naturellement au pr\xE9c\xE9dent ; 7 : bons liens avec quelques sauts ; 4 : liens souvent faibles ou seulement th\xE9matiques ; 1 : mots sans rapport. Seule la cha\xEEne de mots compte (ignore les avant-propos et commentaires). C'est une association de mots isol\xE9s, pas un exercice de phrases : deux mots seuls bien li\xE9s (par exemple \xAB lanterne \xBB puis \xAB feu \xBB) valent la note maximale ; ne p\xE9nalise jamais l'absence de phrases et ne r\xE9compense pas les phrases.
- Exercice 2, structure et coh\xE9rence : \xAB debut \xBB (0 \xE0 5) : d\xE9but, milieu et fin rep\xE9rables ; \xAB fil \xBB (0 \xE0 5) : fil conducteur coh\xE9rent ; \xAB developpement \xBB (0 \xE0 2) : id\xE9es d\xE9velopp\xE9es plut\xF4t que r\xE9p\xE9t\xE9es. Le mot impos\xE9 est v\xE9rifi\xE9 ailleurs : ne le note pas.

R\xE8gles : la transcription vient d'une reconnaissance vocale automatique, des mots peuvent \xEAtre faux ou manquer : ne p\xE9nalise jamais ces erreurs ni les h\xE9sitations (elles sont mesur\xE9es ailleurs). Ne t'appuie que sur la transcription et sur les chiffres fournis, sans rien inventer ; appuie-toi sur un ou deux mots ou passages courts de la transcription. Reste coh\xE9rent : une prestation de m\xEAme qualit\xE9 re\xE7oit la m\xEAme note. Dans le retour, ne r\xE9p\xE8te pas les chiffres d\xE9j\xE0 donn\xE9s ailleurs ; explique ce qui s'est pass\xE9 et comment progresser. Pour l'exercice 1, ne conseille jamais de faire des phrases ni d'expliquer les liens : la consigne est de dire un mot, puis le suivant, sans s'arr\xEAter ; tes conseils portent sur la rapidit\xE9, la vari\xE9t\xE9 des mots et la force du lien entre deux mots cons\xE9cutifs.

R\xE9ponds UNIQUEMENT par un objet JSON valide (sans texte autour, sans balises) de cette forme, en omettant le bloc d'un exercice non fait :
{"ex1":{"liens":0,"justification":"une phrase"},"ex2":{"debut":0,"fil":0,"developpement":0,"justification":"une phrase"},"analyse":"3 \xE0 5 phrases : points forts puis points \xE0 travailler","axes":["axe 1 concret","axe 2","axe 3"],"consigne":"une consigne pr\xE9cise et r\xE9alisable pour la prochaine s\xE9ance"}
Les axes sont au nombre de 3 au maximum, courts et concrets.`;
function ligneMesures(ex, m) {
  if (!m) return "non fait";
  if (!m.aParle) return "aucune voix d\xE9tect\xE9e";
  const p = [`${nf(m.mots, 0)} mots (${nf(m.differents, 0)} diff\xE9rents)`, `${nf(m.blancs, 0)} blancs de 2 s ou plus`, `plus longue pause ${nf(m.plusLongue)} s`, `d\xE9lai avant de parler ${nf(m.delai)} s`, `silence final ${nf(m.silenceFinal)} s`];
  if (ex === "ex2") p.push(`d\xE9bit ${nf(m.debit, 0)} mots/min`, `variation de hauteur ${nf(m.hauteurSt)} demi-tons`, `mots de remplissage ${nf(m.remplissage, 0)}`);
  return p.join(" ; ");
}
function construirePrompt(seance, historique) {
  const L = [`Jour ${seance.jour} sur 100.`];
  if (seance.ex1 && seance.ex1.motCle) L.push(`Mot de d\xE9part de l'association : \xAB ${seance.ex1.motCle} \xBB.`);
  if (seance.ex2 && seance.ex2.motCle) L.push(`Mot impos\xE9 pour l'histoire : \xAB ${seance.ex2.motCle} \xBB (${seance.ex2.motImpose === true ? "utilis\xE9" : seance.ex2.motImpose === false ? "absent" : "inconnu"}).`);
  [["ex1", "Exercice 1 (association, 60 s)"], ["ex2", "Exercice 2 (discours improvis\xE9, 2 min)"]].forEach(([ex, titre]) => {
    const m = seance[ex];
    L.push("", `${titre} \u2014 mesures : ${ligneMesures(ex, m)}`);
    if (m && m.aParle) L.push(`Transcription : ${String(m.texte || "(vide)").slice(0, 3500)}`);
  });
  const h = resumeHistorique(historique);
  L.push("", h.length ? "S\xE9ances pr\xE9c\xE9dentes :\n" + h.join("\n") : "C'est la premi\xE8re s\xE9ance de l'\xE9l\xE8ve.");
  const dernier2 = historique.slice().reverse().find((s) => s.analyse && Array.isArray(s.analyse.axes) && s.analyse.axes.length);
  if (dernier2) L.push("", "Axes donn\xE9s la derni\xE8re fois (dis si c'est am\xE9lior\xE9) : " + dernier2.analyse.axes.join(" | "));
  return [{ role: "system", content: SYSTEME }, { role: "user", content: L.join("\n") }];
}
function texteDeSortie(s) {
  if (!s) return "";
  if (typeof s === "string") return s;
  if (typeof s.response === "string") return s.response;
  if (s.response && typeof s.response === "object") return JSON.stringify(s.response);
  const c = s.choices && s.choices[0];
  if (c) {
    const m = c.message && c.message.content;
    if (typeof m === "string") return m;
    if (typeof c.text === "string") return c.text;
  }
  return "";
}
function lireJson(texte) {
  let t = String(texte || "").replace(/```(?:json)?/gi, "");
  const a = t.indexOf("{"), b = t.lastIndexOf("}");
  if (a < 0 || b <= a) return null;
  try {
    const o = JSON.parse(t.slice(a, b + 1));
    return o && typeof o === "object" ? o : null;
  } catch (e) {
    return null;
  }
}
var chaine = (x, max) => typeof x === "string" ? x.replace(/\s+/g, " ").trim().slice(0, max) : "";
var noteBornee = (x, max) => {
  const v = nombre(x);
  return v === null ? null : borne(demi(v), 0, max);
};
function validerReponse(o) {
  if (!o) return null;
  const ex1 = o.ex1 || {}, ex2 = o.ex2 || {};
  const parts = [noteBornee(ex2.debut, 5), noteBornee(ex2.fil, 5), noteBornee(ex2.developpement, 2)];
  return {
    liens: noteBornee(ex1.liens, 10),
    structurePartielle: parts.every((v) => v !== null) ? parts[0] + parts[1] + parts[2] : null,
    detail: parts.every((v) => v !== null) ? { debut: parts[0], fil: parts[1], developpement: parts[2] } : null,
    justifications: { ex1: chaine(ex1.justification, 300), ex2: chaine(ex2.justification, 300) },
    analyse: chaine(o.analyse, 1200),
    axes: (Array.isArray(o.axes) ? o.axes : []).map((a) => chaine(a, 260)).filter(Boolean).slice(0, 3),
    consigne: chaine(o.consigne, 400)
  };
}
var avecDelai = (promesse, ms) => Promise.race([promesse, new Promise((_, ko) => setTimeout(() => ko(new Error("d\xE9lai d\xE9pass\xE9")), ms))]);
async function vecteursDe(env, mots) {
  const uniques = [...new Set(mots)];
  const sortie = await avecDelai(env.AI.run(env.AI_EMBED_MODEL || MODELE_EMBED_DEFAUT, { text: uniques }), DELAI_MS);
  const data = sortie && (sortie.data || sortie.result && sortie.result.data);
  if (!Array.isArray(data) || data.length !== uniques.length) throw new Error("embeddings inattendus");
  return Object.fromEntries(uniques.map((m, i) => [m, data[i]]));
}
async function jugementModele(env, seance, historique) {
  const modele = env.AI_MODEL || MODELE_DEFAUT;
  const sortie = await avecDelai(env.AI.run(modele, { messages: construirePrompt(seance, historique), temperature: 0, max_tokens: 900 }), DELAI_MS);
  const rep = validerReponse(lireJson(texteDeSortie(sortie)));
  if (!rep) throw new Error("r\xE9ponse du mod\xE8le illisible");
  return { rep, modele };
}
function composerRetour(seance, notes, jug, historique, source) {
  const L = [`Retour du jour \u2014 jour ${seance.jour} sur 100`, ""];
  const noms = { rythme: "rythme", continuite: "continuit\xE9", richesse: "richesse", liens: "liens", debit: "d\xE9bit", structure: "structure", voix: "voix" };
  ["ex1", "ex2"].forEach((ex) => {
    if (!seance[ex]) return;
    const n = notes[ex], t = totalExercice(ex, n);
    const detail = Object.keys(CRITERES[ex]).map((c) => `${noms[c]} ${n[c] == null ? "\u2014" : nf(n[c])}/${CRITERES[ex][c]}`).join(" \xB7 ");
    L.push(`${ex === "ex1" ? "Exercice 1" : "Exercice 2"} : ${t == null ? "note incompl\xE8te" : nf(t) + "/50"} (${detail})`);
  });
  const t1 = seance.ex1 ? totalExercice("ex1", notes.ex1) : 0, t2 = seance.ex2 ? totalExercice("ex2", notes.ex2) : 0;
  if (seance.ex1 && seance.ex2 && t1 != null && t2 != null) L.push(`Total : ${nf(t1 + t2)}/100 \u2014 niveau \xAB ${niveau(t1 + t2)} \xBB`);
  else L.push("Total sur 100 : il faut les deux exercices.");
  const cmp = comparaison(seance, notes, historique);
  if (cmp.length) L.push("", "\xC9volution : " + cmp.join(" "));
  if (source === "estimation") L.push("", "Le retour d\xE9taill\xE9 n'a pas pu \xEAtre r\xE9dig\xE9 aujourd'hui : les notes des crit\xE8res jug\xE9s (liens, structure) sont des estimations automatiques, que l'enseignant peut corriger.");
  else {
    if (jug.analyse) L.push("", "Analyse : " + jug.analyse);
    if (jug.axes.length) L.push("", "\xC0 travailler :", ...jug.axes.map((a, i) => `${i + 1}. ${a}`));
    if (jug.consigne) L.push("", "Consigne pour la prochaine s\xE9ance : " + jug.consigne);
  }
  return L.join("\n");
}
function retourFusion(seance, notes, analyses, historique) {
  const textes = analyses.map((a) => a && a.texteAnalyse).filter(Boolean);
  const axes = [...new Set(analyses.flatMap((a) => a && Array.isArray(a.axes) ? a.axes : []))].slice(0, 3);
  const consignes = analyses.map((a) => a && a.consigne).filter(Boolean);
  const jug = { analyse: textes.join(" "), axes, consigne: consignes.join(" ") };
  return composerRetour(seance, notes, jug, historique, textes.length || axes.length || consignes.length ? "modele" : "estimation");
}
async function analyserSeance(env, seance, historique) {
  const aParle = (ex) => !!(seance[ex] && seance[ex].aParle);
  const notes = notesVides();
  ["ex1", "ex2"].forEach((ex) => {
    if (seance[ex]) Object.keys(CRITERES[ex]).forEach((c) => {
      const v = nombre(seance[ex].auto && seance[ex].auto[c]);
      notes[ex][c] = v === null ? null : borne(v, 0, CRITERES[ex][c]);
    });
  });
  const analyse = { sources: {}, indices: {}, verifier: false };
  if (!aParle("ex1") && !aParle("ex2")) {
    if (seance.ex1) notes.ex1.liens = 0;
    if (seance.ex2) notes.ex2.structure = 0;
    analyse.statut = "ok";
    analyse.sources = { liens: "aucune voix", structure: "aucune voix" };
    analyse.retour = composerRetour(seance, notes, { analyse: "Aucune voix n'a \xE9t\xE9 d\xE9tect\xE9e : v\xE9rifie le micro et recommence.", axes: [], consigne: "" }, historique, "modele");
    return { analyse, notesAuto: notes };
  }
  let indice = null, erreurEmbed = null;
  const tacheEmbed = (async () => {
    if (!aParle("ex1")) return;
    const mots = motsAssociation(seance.ex1.texte, seance.ex1.motCle);
    if (mots.length < 4) return;
    try {
      indice = indiceLiens(mots, await vecteursDe(env, mots));
    } catch (e) {
      erreurEmbed = e.message;
    }
  })();
  let jug = null, modele = null, erreurModele = null;
  const tacheModele = jugementModele(env, seance, historique).then((r) => {
    jug = r.rep;
    modele = r.modele;
  }).catch((e) => {
    erreurModele = e.message;
  });
  await Promise.all([tacheEmbed, tacheModele]);
  const estLiens = estimerLiens(indice);
  const indS = aParle("ex2") ? indicesStructure(seance.ex2.texte, seance.ex2.motImpose) : null;
  const estStructure = indS ? estimerStructure(indS) : null;
  analyse.indices = { liens: indice, estimationLiens: estLiens, structure: indS, estimationStructure: estStructure };
  if (erreurEmbed) analyse.erreurEmbeddings = erreurEmbed;
  if (seance.ex1) {
    if (!aParle("ex1")) {
      notes.ex1.liens = 0;
      analyse.sources.liens = "aucune voix";
    } else if (jug && jug.liens !== null) {
      notes.ex1.liens = jug.liens;
      analyse.sources.liens = "modele";
    } else if (estLiens !== null) {
      notes.ex1.liens = estLiens;
      analyse.sources.liens = "estimation";
    }
  }
  if (seance.ex2) {
    if (!aParle("ex2")) {
      notes.ex2.structure = 0;
      analyse.sources.structure = "aucune voix";
    } else if (jug && jug.structurePartielle !== null) {
      notes.ex2.structure = borne(jug.structurePartielle + (seance.ex2.motImpose === true ? 3 : 0), 0, 15);
      analyse.sources.structure = "modele";
      analyse.detailStructure = { ...jug.detail, mot: seance.ex2.motImpose === true ? 3 : 0 };
    } else {
      notes.ex2.structure = estStructure;
      analyse.sources.structure = "estimation";
    }
  }
  if (analyse.sources.liens === "modele" && estLiens !== null && Math.abs(notes.ex1.liens - estLiens) >= ECART_A_VERIFIER) analyse.verifier = true;
  const complet = ["ex1", "ex2"].every((ex) => !seance[ex] || totalExercice(ex, notes[ex]) !== null);
  analyse.modele = modele || null;
  if (jug) {
    analyse.justifications = jug.justifications;
    analyse.axes = jug.axes;
    analyse.consigne = jug.consigne;
    analyse.texteAnalyse = jug.analyse;
  }
  if (erreurModele) analyse.erreur = erreurModele;
  if (jug && complet) {
    analyse.statut = "ok";
    analyse.retour = composerRetour(seance, notes, jug, historique, "modele");
  } else if (complet) {
    analyse.statut = "estimation";
    analyse.retour = composerRetour(seance, notes, { analyse: "", axes: [], consigne: "" }, historique, "estimation");
  } else {
    analyse.statut = "echec";
  }
  return { analyse, notesAuto: complet ? notes : null };
}

// src/mur-titres.js
var MUR_TITRES = { "qflash-axiomisation-v1": { "titre": "Axiomisation", "n": 42 }, "famzak:quiz:quantum:qflash-axiomisation-v1:toutes": { "titre": "Quiz \xB7 Axiomisation" }, "famzak:quiz:quantum:qflash-axiomisation-v1:postulats": { "titre": "Quiz \xB7 Postulats (Axiomisation)" }, "famzak:quiz:quantum:qflash-axiomisation-v1:complements": { "titre": "Quiz \xB7 Compl\xE9ments (Axiomisation)" }, "famzak:quiz:quantum:qflash-axiomisation-v1:fondements-logiques": { "titre": "Quiz \xB7 Fondements logiques (Axiomisation)" }, "famzak:quiz:quantum:qflash-axiomisation-v1:espace-de-hilbert": { "titre": "Quiz \xB7 Espace de Hilbert (Axiomisation)" }, "famzak:quiz:quantum:qflash-axiomisation-v1:operateurs": { "titre": "Quiz \xB7 Op\xE9rateurs (Axiomisation)" }, "famzak:quiz:quantum:qflash-axiomisation-v1:theoremes-cles": { "titre": "Quiz \xB7 Th\xE9or\xE8mes cl\xE9s (Axiomisation)" }, "famzak:quiz:quantum:qflash-axiomisation-v1:distributions-et-analyse": { "titre": "Quiz \xB7 Distributions et analyse (Axiomisation)" }, "famzak:quiz:quantum:qflash-axiomisation-v1:debats-et-alternatives": { "titre": "Quiz \xB7 D\xE9bats et alternatives (Axiomisation)" }, "qflash-informatique-v1": { "titre": "Fiches informatiques", "n": 70 }, "famzak:quiz:quantum:qflash-informatique-v1:toutes": { "titre": "Quiz \xB7 Fiches informatiques" }, "famzak:quiz:quantum:qflash-informatique-v1:fondements": { "titre": "Quiz \xB7 Fondements (Fiches informatiques)" }, "famzak:quiz:quantum:qflash-informatique-v1:materiel": { "titre": "Quiz \xB7 Mat\xE9riel (Fiches informatiques)" }, "famzak:quiz:quantum:qflash-informatique-v1:portes-et-circuits": { "titre": "Quiz \xB7 Portes et circuits (Fiches informatiques)" }, "famzak:quiz:quantum:qflash-informatique-v1:correction-d-erreurs": { "titre": "Quiz \xB7 Correction d\u2019erreurs (Fiches informatiques)" }, "famzak:quiz:quantum:qflash-informatique-v1:algorithmes": { "titre": "Quiz \xB7 Algorithmes (Fiches informatiques)" }, "famzak:quiz:quantum:qflash-informatique-v1:complexite": { "titre": "Quiz \xB7 Complexit\xE9 (Fiches informatiques)" }, "famzak:quiz:quantum:qflash-informatique-v1:logiciel-et-cloud": { "titre": "Quiz \xB7 Logiciel et cloud (Fiches informatiques)" }, "famzak:quiz:quantum:qflash-informatique-v1:cryptographie": { "titre": "Quiz \xB7 Cryptographie (Fiches informatiques)" }, "famzak:quiz:quantum:qflash-informatique-v1:infrastructure": { "titre": "Quiz \xB7 Infrastructure (Fiches informatiques)" }, "famzak:quiz:quantum:qflash-informatique-v1:applications": { "titre": "Quiz \xB7 Applications (Fiches informatiques)" }, "qflash-outils-maths-v1": { "titre": "Fiches math\xE9matiques", "n": 100 }, "famzak:quiz:quantum:qflash-outils-maths-v1:toutes": { "titre": "Quiz \xB7 Fiches math\xE9matiques" }, "famzak:quiz:quantum:qflash-outils-maths-v1:complexes": { "titre": "Quiz \xB7 Complexes (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:algebre-lineaire": { "titre": "Quiz \xB7 Alg\xE8bre lin\xE9aire (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:dirac-et-hilbert": { "titre": "Quiz \xB7 Dirac et Hilbert (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:operateurs": { "titre": "Quiz \xB7 Op\xE9rateurs (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:produit-tensoriel": { "titre": "Quiz \xB7 Produit tensoriel (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:mesure-et-probabilites": { "titre": "Quiz \xB7 Mesure et probabilit\xE9s (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:dynamique": { "titre": "Quiz \xB7 Dynamique (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:analyse": { "titre": "Quiz \xB7 Analyse (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:qubits-et-portes": { "titre": "Quiz \xB7 Qubits et portes (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:intrication": { "titre": "Quiz \xB7 Intrication (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:matrice-densite": { "titre": "Quiz \xB7 Matrice densit\xE9 (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:information": { "titre": "Quiz \xB7 Information (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:algorithmes": { "titre": "Quiz \xB7 Algorithmes (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:correction-d-erreurs": { "titre": "Quiz \xB7 Correction d\u2019erreurs (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:groupes-et-symetries": { "titre": "Quiz \xB7 Groupes et sym\xE9tries (Fiches math\xE9matiques)" }, "famzak:quiz:quantum:qflash-outils-maths-v1:constantes": { "titre": "Quiz \xB7 Constantes (Fiches math\xE9matiques)" }, "qflash-quantique-v1": { "titre": "Fiches quantiques", "n": 50 }, "famzak:quiz:quantum:qflash-quantique-v1:toutes": { "titre": "Quiz \xB7 Fiches quantiques" }, "famzak:quiz:quantum:qflash-quantique-v1:fondations": { "titre": "Quiz \xB7 Fondations (Fiches quantiques)" }, "famzak:quiz:quantum:qflash-quantique-v1:formalisme": { "titre": "Quiz \xB7 Formalisme (Fiches quantiques)" }, "famzak:quiz:quantum:qflash-quantique-v1:mesure": { "titre": "Quiz \xB7 Mesure (Fiches quantiques)" }, "famzak:quiz:quantum:qflash-quantique-v1:particules": { "titre": "Quiz \xB7 Particules (Fiches quantiques)" }, "famzak:quiz:quantum:qflash-quantique-v1:intrication": { "titre": "Quiz \xB7 Intrication (Fiches quantiques)" }, "famzak:quiz:quantum:qflash-quantique-v1:technologies": { "titre": "Quiz \xB7 Technologies (Fiches quantiques)" }, "famzak:quiz:quantum:defi-confinement": { "titre": "D\xE9fi : d\xE9montrer le confinement" }, "famzak:quiz:culturegsite:video:aron-crise": { "titre": "Vid\xE9o : \xAB 1974 - Raymond Aron et le concept de crise \xBB" }, "famzak:quiz:culturegsite:video:aron-europe": { "titre": "Vid\xE9o : \xAB Raymond Aron analyse la puissance am\xE9ricaine et l'avenir de l'Europe \xBB" }, "famzak:quiz:culturegsite:video:aron-histoire": { "titre": "Vid\xE9o : \xAB Raymond Aron, cours du cycle Philosophie et Histoire \xE0 la Sorbonne \xBB" }, "famzak:quiz:culturegsite:video:aron-politique": { "titre": "Vid\xE9o : \xAB Raymond Aron, entretien (Parti pris) : la politique est amorale et immorale \xBB" }, "famzak:quiz:culturegsite:video:aron-portrait": { "titre": "Vid\xE9o : \xAB Raymond Aron analyse la crise de 1974, le marxisme et la politique mondiale \xBB" }, "famzak:quiz:culturegsite:video:raufer-securite": { "titre": "Vid\xE9o : \xAB La s\xE9curit\xE9 n'int\xE9resse pas Emmanuel Macron \xBB \u2013 Entretien avec Xavier Raufer" }, "famzak:quiz:culturegsite:video:realisme": { "titre": "Vid\xE9o : \xAB Comprendre le r\xE9alisme g\xE9opolitique \u2013 Jacques Sapir et Pierre-Yves Rougeyron \xBB" }, "famzak:quiz:culturegsite:satellites-quantiques": { "titre": "\u{1F6F0}\uFE0F Internet quantique par satellite" }, "famzak:quiz:culturegsite:analyse-financiere": { "titre": "\u{1F50E} Lire les comptes d'une entreprise" }, "famzak:quiz:culturegsite:economie-marches": { "titre": "\u{1F30D} \xC9conomie et march\xE9s" }, "famzak:quiz:culturegsite:entreprise-entrepreneuriat": { "titre": "\u{1F3ED} Entreprise et entrepreneuriat" }, "famzak:quiz:culturegsite:finance-personnelle": { "titre": "\u{1F4B6} Finance personnelle" }, "famzak:quiz:culturegsite:ses-economie": { "titre": "\u{1F4C8} Science \xE9conomique : produire et \xE9changer" }, "famzak:quiz:culturegsite:ses-science-politique": { "titre": "\u{1F3DB}\uFE0F Science politique : s&#x27;organiser et d\xE9cider collectivement" }, "famzak:quiz:culturegsite:ses-sociologie": { "titre": "\u{1F465} Sociologie : vivre en soci\xE9t\xE9" }, "famzak:quiz:iasite:fondations": { "titre": "Fondations" }, "famzak:quiz:iasite:donnees": { "titre": "Donn\xE9es & tokens" }, "famzak:quiz:iasite:reseau": { "titre": "Le r\xE9seau" }, "famzak:quiz:iasite:apprentissage": { "titre": "Apprentissage" }, "famzak:quiz:iasite:generation": { "titre": "G\xE9n\xE9ration" }, "famzak:quiz:iasite:assistant": { "titre": "Assistant" }, "famzak:quiz:iasite:agents": { "titre": "Agents & MCP" }, "famzak:quiz:iasite:physique": { "titre": "Physique & hasard" }, "famzak:quiz:iasite:echelles": { "titre": "\xC9chelles" }, "famzak:quiz:iasite:attention": { "titre": "Le parcours de l'attention" }, "famzak:morpho:01-thermometre-connecte": { "titre": "Construire un thermom\xE8tre connect\xE9" }, "famzak:morpho:02-suggestions-amis": { "titre": "Construire les suggestions d&#x27;amis d&#x27;un r\xE9seau social" }, "famzak:morpho:03-compilateur": { "titre": "Construire un programme que la machine v\xE9rifie" }, "famzak:morpho:04-moteur-de-recherche": { "titre": "Construire un moteur de recherche" }, "famzak:morpho:05-jeu-video-3d": { "titre": "Faire bouger un personnage de jeu vid\xE9o 3D" }, "famzak:morpho:06-drone": { "titre": "Construire un drone" }, "famzak:morpho:07-reseau-vasculaire": { "titre": "Lire la forme d&#x27;un r\xE9seau de vaisseaux sanguins" }, "famzak:morpho:08-gps": { "titre": "Construire un r\xE9cepteur GPS" }, "famzak:morpho:09-epidemie": { "titre": "Simuler une \xE9pid\xE9mie" }, "famzak:morpho:10-prevision-meteo": { "titre": "Pr\xE9voir la m\xE9t\xE9o" }, "famzak:morpho:11-tournee-livraison": { "titre": "Optimiser une tourn\xE9e de livraison" }, "famzak:morpho:12-ia-qui-apprend": { "titre": "Apprendre \xE0 une IA \xE0 reconna\xEEtre un chiffre" }, "famzak:morpho:13-thermostat": { "titre": "R\xE9gler un thermostat" }, "famzak:morpho:14-assurance-inondation": { "titre": "Fixer le prix d&#x27;une assurance inondation" }, "famzak:morpho:15-risque-boursier": { "titre": "Mesurer le risque d&#x27;une action en bourse" }, "famzak:morpho:16-test-medical": { "titre": "Interpr\xE9ter un test m\xE9dical" }, "famzak:morpho:17-route-braess": { "titre": "Ouvrir une nouvelle route en ville" }, "famzak:morpho:18-qr-code": { "titre": "Cr\xE9er un QR code qui r\xE9siste aux taches" }, "famzak:morpho:19-rsa": { "titre": "\xC9changer un secret devant tout le monde" }, "famzak:morpho:20-compresser-musique": { "titre": "Compresser une chanson en MP3" }, "famzak:morpho:21-satellite": { "titre": "Garder un satellite en orbite sans carburant" }, "famzak:morpho:22-isoler-un-mur": { "titre": "Choisir l&#x27;\xE9paisseur d&#x27;un mur bien isol\xE9" }, "famzak:morpho:23-scanner-medical": { "titre": "Voir l&#x27;int\xE9rieur d&#x27;un corps sans l&#x27;ouvrir" }, "famzak:morpho:24-hasard-quantique": { "titre": "Tirer \xE0 pile ou face avec un qubit" }, "famzak:morpho:25-simuler-une-molecule": { "titre": "Simuler une mol\xE9cule avec des qubits" }, "famzak:morpho:26-menace-quantique": { "titre": "\xC9valuer la menace quantique sur nos codes secrets" }, "famzak:morpho:27-chiffrement-post-quantique": { "titre": "Prot\xE9ger ses messages contre l&#x27;ordinateur quantique" }, "famzak:morpho:28-prouver-sans-reveler": { "titre": "Prouver qu&#x27;on a 18 ans sans dire son \xE2ge" }, "famzak:morpho:29-prix-d-une-option": { "titre": "Calculer le juste prix d&#x27;une option" }, "famzak:morpho:30-ecrire-par-la-pensee": { "titre": "\xC9crire un texte par la pens\xE9e" }, "famzak:morpho:31-voyage-vers-mars": { "titre": "Envoyer une sonde vers Mars" }, "famzak:morpho:32-ia-qui-complete": { "titre": "Comprendre comment une IA compl\xE8te une phrase" }, "ffjm:ffjm-1987-quarts-fiche-C2": { "titre": "Gagner, c\u2019est spormidable" }, "ffjm:ffjm-1987-quarts-fiche-D": { "titre": "L\u2019escalier des diff\xE9rences" }, "ffjm:ffjm-1987-quarts-fiche-L1": { "titre": "Bonne ann\xE9e !" }, "ffjm:ffjm-1987-quarts-fiche-L2": { "titre": "Le motard qui monte au nez\u2026 du peloton" }, "ffjm:ffjm-1987-quarts-fiche-O1": { "titre": "Tirez le premier ?" }, "ffjm:ffjm-1987-quarts-fiche-O2": { "titre": "Des p\u2019tits cubes\u2026" }, "ffjm:ffjm-1987-quarts-fiche-O3": { "titre": "Le cent milli\xE8me ?" }, "ffjm:ffjm-1987-quarts-fiche-O4": { "titre": "Suites logiques" }, "ffjm:ffjm-1987-quarts-fiche-O5": { "titre": "Nombres secrets" }, "ffjm:ffjm-1987-quarts-fiche-O6": { "titre": "Si ou alors ?" }, "ffjm:ffjm-1988-quarts-fiche-C5": { "titre": "L\u2019encyclop\xE9die" }, "ffjm:ffjm-1988-quarts-fiche-C6": { "titre": "Addition tournante" }, "ffjm:ffjm-1988-quarts-fiche-D2": { "titre": "Et toujours un carr\xE9 !" }, "ffjm:ffjm-1988-quarts-fiche-D3": { "titre": "Triangles en tous genres" }, "ffjm:ffjm-1988-quarts-fiche-D4": { "titre": "Le poids des ans" }, "ffjm:ffjm-1988-quarts-fiche-D5": { "titre": "Nombres conjoints" }, "ffjm:ffjm-1988-quarts-fiche-D6": { "titre": "\xC0 la rivi\xE8re !" }, "ffjm:ffjm-1988-quarts-fiche-E1": { "titre": "Les neuf fils du docteur Septembre" }, "ffjm:ffjm-1988-quarts-fiche-E2": { "titre": "La moquette" }, "ffjm:ffjm-1988-quarts-fiche-E5": { "titre": "De quoi avons-nous l\u2019aire ?" }, "ffjm:ffjm-1988-quarts-fiche-E6": { "titre": "Addition" }, "ffjm:ffjm-1988-quarts-fiche-I1": { "titre": "Les trois factorielles" }, "ffjm:ffjm-1988-quarts-fiche-I2": { "titre": "Les diviseurs" }, "ffjm:ffjm-1988-quarts-fiche-I4": { "titre": "Un sac de monnaie" }, "ffjm:ffjm-1988-quarts-fiche-I5": { "titre": "Radio-crochet" }, "ffjm:ffjm-1988-quarts-fiche-I6": { "titre": "Les r\xE9gions" }, "ffjm:ffjm-1988-quarts-fiche-L1": { "titre": "L\u2019ailier de g\xE9nie" }, "ffjm:ffjm-1988-quarts-fiche-L2": { "titre": "Moto-macho" }, "ffjm:ffjm-1988-quarts-fiche-L3": { "titre": "Les boulons" }, "ffjm:ffjm-1988-quarts-fiche-L5": { "titre": "La multiplication" }, "ffjm:ffjm-1988-quarts-fiche-L6": { "titre": "Les deux amis" }, "ffjm:ffjm-1989-quarts-fiche-1": { "titre": "Succession difficile" }, "ffjm:ffjm-1989-quarts-fiche-10": { "titre": "La liste de Maximilien" }, "ffjm:ffjm-1989-quarts-fiche-2": { "titre": "Rectangle \xE0 reconstituer" }, "ffjm:ffjm-1989-quarts-fiche-3": { "titre": "Op\xE9rations crois\xE9es" }, "ffjm:ffjm-1989-quarts-fiche-4": { "titre": "Saute-mouton" }, "ffjm:ffjm-1989-quarts-fiche-5": { "titre": "Les m\xE8tres du myst\xE8re" }, "ffjm:ffjm-1989-quarts-fiche-6": { "titre": "Sans calculatrice" }, "ffjm:ffjm-1989-quarts-fiche-7": { "titre": "Les polygones" }, "ffjm:ffjm-1989-quarts-fiche-8": { "titre": "Les trois cercles" }, "ffjm:ffjm-1989-quarts-fiche-9": { "titre": "Sophie et Germain factorisent" }, "ffjm:ffjm-1990-quarts-fiche-C5": { "titre": "Le matricule" }, "ffjm:ffjm-1990-quarts-fiche-C6": { "titre": "Triangle patriotique" }, "ffjm:ffjm-1990-quarts-fiche-G1": { "titre": "Un bon chr\xE9tien" }, "ffjm:ffjm-1990-quarts-fiche-G3": { "titre": "Le bal des batraciens" }, "ffjm:ffjm-1990-quarts-fiche-G4": { "titre": "Le cadeau cambodgien" }, "ffjm:ffjm-1990-quarts-fiche-G5": { "titre": "Les rouges et les noirs" }, "ffjm:ffjm-1990-quarts-fiche-G6": { "titre": "Il pleut des carr\xE9s" }, "ffjm:ffjm-1990-quarts-fiche-L1": { "titre": "Les allumettes" }, "ffjm:ffjm-1990-quarts-fiche-L3": { "titre": "Rien \xE0 d\xE9clarer ?" }, "ffjm:ffjm-1990-quarts-fiche-L4": { "titre": "Le num\xE9ro manquant" }, "ffjm:ffjm-1990-quarts-fiche-L5": { "titre": "Les derniers seront les premiers" }, "ffjm:ffjm-1990-quarts-fiche-L6": { "titre": "L\u2019\xE9toile noire" }, "ffjm:ffjm-1990-quarts-fiche-LC1": { "titre": "Mon quartier" }, "ffjm:ffjm-1990-quarts-fiche-LC2": { "titre": "L\u2019hexagone magique" }, "ffjm:ffjm-1990-quarts-fiche-LC3": { "titre": "La plan\xE8te Krypton" }, "ffjm:ffjm-1990-quarts-fiche-LC5": { "titre": "Le ravitaillement" }, "ffjm:ffjm-1990-quarts-fiche-LC6": { "titre": "Carr\xE9 de six" }, "ffjm:ffjm-1991-quarts-fiche-4": { "titre": "Les r\xE9gions" }, "ffjm:ffjm-1991-quarts-fiche-5": { "titre": "Le facteur X" }, "ffjm:ffjm-1991-quarts-fiche-6": { "titre": "Le li\xE8vre et la tortue" }, "ffjm:ffjm-1991-quarts-fiche-7": { "titre": "Le pantalon d\u2019Achille" }, "ffjm:ffjm-1991-quarts-fiche-8": { "titre": "Quel punch !" }, "ffjm:ffjm-1992-quarts-fiche-4": { "titre": "La t\xEAte contre les murs" }, "ffjm:ffjm-1992-quarts-fiche-5": { "titre": "Presque carr\xE9ment" }, "ffjm:ffjm-1992-quarts-fiche-6": { "titre": "Le ch\xE2teau de cartes" }, "ffjm:ffjm-1992-quarts-fiche-7": { "titre": "Le pin\u2019s tourneur" }, "ffjm:ffjm-1992-quarts-fiche-8": { "titre": "Que de 8 !" }, "ffjm:ffjm-1992-quarts-fiche-9": { "titre": "Am\xE9d\xE9e c\xE8de ses d\xE9s" }, "ffjm:ffjm-1993-quarts-fiche-10": { "titre": "Cubes en carr\xE9" }, "ffjm:ffjm-1993-quarts-fiche-11": { "titre": "Le code secret" }, "ffjm:ffjm-1993-quarts-fiche-12": { "titre": "Comme la Lune" }, "ffjm:ffjm-1993-quarts-fiche-5": { "titre": "Le jeu du retourne-verre" }, "ffjm:ffjm-1993-quarts-fiche-6": { "titre": "Les couleurs de la discorde" }, "ffjm:ffjm-1993-quarts-fiche-7": { "titre": "\xC9change : le bon proc\xE9d\xE9" }, "ffjm:ffjm-1993-quarts-fiche-8": { "titre": "Sens uniques g\xE9n\xE9ralis\xE9s" }, "ffjm:ffjm-1993-quarts-fiche-9": { "titre": "I.N.S.E.E. ou I.N.S.E.E. pas ?" }, "ffjm:ffjm-1995-quarts-fiche-10": { "titre": "La quadrichromie nette" }, "ffjm:ffjm-1995-quarts-fiche-11": { "titre": "La montre de Nicolas" }, "ffjm:ffjm-1995-quarts-fiche-12": { "titre": "Le num\xE9ro de code" }, "ffjm:ffjm-1995-quarts-fiche-13": { "titre": "Une pile de fractions" }, "ffjm:ffjm-1995-quarts-fiche-14": { "titre": "Une op\xE9ration volcanique" }, "ffjm:ffjm-1995-quarts-fiche-15": { "titre": "Les feux rouges" }, "ffjm:ffjm-1995-quarts-fiche-16": { "titre": "Le th\xE9or\xE8me discret" }, "ffjm:ffjm-1995-quarts-fiche-9": { "titre": "Troncadivisible" }, "ffjm:ffjm-1996-quarts-fiche-10": { "titre": "Le diamant" }, "ffjm:ffjm-1996-quarts-fiche-11": { "titre": "Encyclonum\xE9riste" }, "ffjm:ffjm-1996-quarts-fiche-12": { "titre": "La somme fatidique" }, "ffjm:ffjm-1996-quarts-fiche-13": { "titre": "Tout \xE0 10 F au B.H.B." }, "ffjm:ffjm-1996-quarts-fiche-15": { "titre": "D\xE9flation galopante" }, "ffjm:ffjm-1996-quarts-fiche-9": { "titre": "Quotient = ruesivid" }, "ffjm:ffjm-1997-quarts-fiche-9": { "titre": "Les 7 nombres" }, "ffjm:ffjm-1998-quarts-fiche-10": { "titre": "Curvica triangulaire" }, "ffjm:ffjm-1998-quarts-fiche-11": { "titre": "La pyramide de nombres" }, "ffjm:ffjm-1998-quarts-fiche-12": { "titre": "Mots crois\xE9s" }, "ffjm:ffjm-1998-quarts-fiche-13": { "titre": "Un angle tr\xE8s occup\xE9" }, "ffjm:ffjm-1998-quarts-fiche-14": { "titre": "L\u2019\xE9trange surface" }, "ffjm:ffjm-1998-quarts-fiche-15": { "titre": "Triangle presque \xE9quiangle" }, "ffjm:ffjm-1998-quarts-fiche-16": { "titre": "Passera, passera pas ?" }, "ffjm:ffjm-1998-quarts-fiche-9": { "titre": "Aire maximale" }, "ffjm:ffjm-1999-quarts-fiche-10": { "titre": "Cryptarithme" }, "ffjm:ffjm-1999-quarts-fiche-11": { "titre": "Le champ des six reines" }, "ffjm:ffjm-1999-quarts-fiche-12": { "titre": "Les quadrilat\xE8res" }, "ffjm:ffjm-1999-quarts-fiche-13": { "titre": "Les dominos" }, "ffjm:ffjm-1999-quarts-fiche-14": { "titre": "Le jouet de Francis" }, "ffjm:ffjm-1999-quarts-fiche-15": { "titre": "Les d\xE9s de la FFJM" }, "ffjm:ffjm-1999-quarts-fiche-16": { "titre": "Le fossile de l\u2019ann\xE9e" }, "ffjm:ffjm-1999-quarts-fiche-9": { "titre": "Le pousse-pousse de Francine" }, "ffjm:ffjm-2000-quarts-fiche-10": { "titre": "T\xE9l\xE9phone" }, "ffjm:ffjm-2000-quarts-fiche-11": { "titre": "Le masque inca" }, "ffjm:ffjm-2000-quarts-fiche-12": { "titre": "La fraction" }, "ffjm:ffjm-2000-quarts-fiche-13": { "titre": "Le couple parfait" }, "ffjm:ffjm-2000-quarts-fiche-14": { "titre": "Le carr\xE9 et le rectangle" }, "ffjm:ffjm-2000-quarts-fiche-15": { "titre": "Les briques de Mark Ov" }, "ffjm:ffjm-2000-quarts-fiche-16": { "titre": "Le carr\xE9 dans la petite larme" }, "ffjm:ffjm-2000-quarts-fiche-9": { "titre": "Cha\xEEne de dominos" }, "ffjm:ffjm-2001-quarts-fiche-10": { "titre": "Quelle famille" }, "ffjm:ffjm-2001-quarts-fiche-11": { "titre": "Un ch\xE2teau m\xE9di\xE9val" }, "ffjm:ffjm-2001-quarts-fiche-12": { "titre": "Esprit de suite" }, "ffjm:ffjm-2001-quarts-fiche-13": { "titre": "Mi-carr\xE9, mi-cube" }, "ffjm:ffjm-2001-quarts-fiche-14": { "titre": "La petite grenouille et les pav\xE9s" }, "ffjm:ffjm-2001-quarts-fiche-15": { "titre": "Cadres autor\xE9f\xE9rents" }, "ffjm:ffjm-2001-quarts-fiche-16": { "titre": "Le cerf-volant aux 4 lunules" }, "ffjm:ffjm-2001-quarts-fiche-9": { "titre": "Billes en t\xEAte" }, "ffjm:ffjm-2002-quarts-fiche-11": { "titre": "Bon pour un 421" }, "ffjm:ffjm-2002-quarts-fiche-12": { "titre": "La cible" }, "ffjm:ffjm-2002-quarts-fiche-13": { "titre": "Le parall\xE9logramme" }, "ffjm:ffjm-2002-quarts-fiche-14": { "titre": "Rectangle de hasard" }, "ffjm:ffjm-2002-quarts-fiche-15": { "titre": "Le v\xE9lo sans cha\xEEne" }, "ffjm:ffjm-2002-quarts-fiche-16": { "titre": "Le retour de Pent\u2019X" }, "ffjm:ffjm-2002-quarts-fiche-17": { "titre": "Le polygone myst\xE9rieux" }, "ffjm:ffjm-2002-quarts-fiche-18": { "titre": "Le terrain du p\xE8re C. Cussion" }, "ffjm:ffjm-2003-quarts-fiche-11": { "titre": "Souvenir, souvenir\u2026" }, "ffjm:ffjm-2003-quarts-fiche-12": { "titre": "7 une chance" }, "ffjm:ffjm-2003-quarts-fiche-13": { "titre": "La vieille calculatrice" }, "ffjm:ffjm-2003-quarts-fiche-14": { "titre": "T\xE9l\xE9phone au carr\xE9" }, "ffjm:ffjm-2003-quarts-fiche-15": { "titre": "Bicyclette partag\xE9e" }, "ffjm:ffjm-2003-quarts-fiche-16": { "titre": "Sauvetage dans l\u2019espace" }, "ffjm:ffjm-2003-quarts-fiche-17": { "titre": "Le tapis persan" }, "ffjm:ffjm-2003-quarts-fiche-18": { "titre": "L\u2019\xE9tang d\u2019Ares" }, "ffjm:ffjm-2004-quarts-fiche-11": { "titre": "Triangle d\u2019op\xE9rations" }, "ffjm:ffjm-2004-quarts-fiche-12": { "titre": "Les nombres de l\u2019ann\xE9e" }, "ffjm:ffjm-2004-quarts-fiche-13": { "titre": "Vive la politesse !" }, "ffjm:ffjm-2004-quarts-fiche-14": { "titre": "Le terrain du P\xE8re Oxyde" }, "ffjm:ffjm-2004-quarts-fiche-15": { "titre": "Somme d\u2019impairs cubique" }, "ffjm:ffjm-2004-quarts-fiche-16": { "titre": "Le terrain d\u2019\xC9ric" }, "ffjm:ffjm-2004-quarts-fiche-17": { "titre": "Solitaire \xE0 trois rang\xE9es" }, "ffjm:ffjm-2004-quarts-fiche-18": { "titre": "Multiplication polyglotte" }, "ffjm:ffjm-2005-quarts-fiche-11": { "titre": "Les pions d\u2019Alice" }, "ffjm:ffjm-2005-quarts-fiche-12": { "titre": "Arrosage imparfait" }, "ffjm:ffjm-2005-quarts-fiche-13": { "titre": "Un long circuit" }, "ffjm:ffjm-2005-quarts-fiche-14": { "titre": "Quatre-cent-vingt-et-un" }, "ffjm:ffjm-2005-quarts-fiche-15": { "titre": "T\xE9l\xE9com" }, "ffjm:ffjm-2005-quarts-fiche-16": { "titre": "Le cheval de Trois" }, "ffjm:ffjm-2005-quarts-fiche-17": { "titre": "Les cubes de Rama et Nujean" }, "ffjm:ffjm-2005-quarts-fiche-18": { "titre": "Qui veut gagner un million ?" }, "ffjm:ffjm-2006-quarts-fiche-11": { "titre": "Les r\xE9gions" }, "ffjm:ffjm-2006-quarts-fiche-12": { "titre": "La terrasse" }, "ffjm:ffjm-2006-quarts-fiche-13": { "titre": "Moyennes \xE0 la carte" }, "ffjm:ffjm-2006-quarts-fiche-14": { "titre": "Les deux nombres de l\u2019ann\xE9e" }, "ffjm:ffjm-2006-quarts-fiche-15": { "titre": "D\u2019une ann\xE9e \xE0 l\u2019autre" }, "ffjm:ffjm-2006-quarts-fiche-16": { "titre": "Trois points int\xE9rieurs" }, "ffjm:ffjm-2006-quarts-fiche-17": { "titre": "Quatre figures et c\u2019est tout" }, "ffjm:ffjm-2006-quarts-fiche-18": { "titre": "Les cartes du mage Hic" }, "ffjm:ffjm-2007-quarts-fiche-11": { "titre": "Les momies" }, "ffjm:ffjm-2007-quarts-fiche-12": { "titre": "Les montres" }, "ffjm:ffjm-2007-quarts-fiche-13": { "titre": "Le nombre de Paul" }, "ffjm:ffjm-2007-quarts-fiche-14": { "titre": "De 1 \xE0 16" }, "ffjm:ffjm-2007-quarts-fiche-15": { "titre": "Enl\xE8ve allumettes" }, "ffjm:ffjm-2007-quarts-fiche-16": { "titre": "Auto-commentaire" }, "ffjm:ffjm-2007-quarts-fiche-17": { "titre": "Avec deux lettres" }, "ffjm:ffjm-2007-quarts-fiche-18": { "titre": "Le lotissement du bonheur" }, "ffjm:ffjm-2008-quarts-fiche-11": { "titre": "Jeu de nombres" }, "ffjm:ffjm-2008-quarts-fiche-12": { "titre": "Bateau sur l\u2019eau" }, "ffjm:ffjm-2008-quarts-fiche-13": { "titre": "D\xE9coupage" }, "ffjm:ffjm-2008-quarts-fiche-14": { "titre": "Dans l\u2019ordre" }, "ffjm:ffjm-2008-quarts-fiche-15": { "titre": "Le t\xE9l\xE9si\xE8ge" }, "ffjm:ffjm-2008-quarts-fiche-16": { "titre": "Les nombres premiers" }, "ffjm:ffjm-2008-quarts-fiche-17": { "titre": "Dames chinoises en solitaire" }, "ffjm:ffjm-2008-quarts-fiche-18": { "titre": "Les ruches d\u2019Abella" }, "ffjm:ffjm-2009-quarts-fiche-11": { "titre": "Le 2010e" }, "ffjm:ffjm-2009-quarts-fiche-12": { "titre": "Un sept renversant" }, "ffjm:ffjm-2009-quarts-fiche-13": { "titre": "Les thermom\xE8tres" }, "ffjm:ffjm-2009-quarts-fiche-14": { "titre": "En carr\xE9s" }, "ffjm:ffjm-2009-quarts-fiche-15": { "titre": "La suite de Fibo et de G\xE9o" }, "ffjm:ffjm-2009-quarts-fiche-16": { "titre": "Dans les deux sens" }, "ffjm:ffjm-2009-quarts-fiche-17": { "titre": "Ah les vaches !" }, "ffjm:ffjm-2009-quarts-fiche-18": { "titre": "Les boulets de canon mon\xE9gasques" }, "ffjm:ffjm-2010-quarts-fiche-11": { "titre": "Moiti\xE9s de somme" }, "ffjm:ffjm-2010-quarts-fiche-12": { "titre": "Le quadrilat\xE8re" }, "ffjm:ffjm-2010-quarts-fiche-13": { "titre": "En sept coups de scie" }, "ffjm:ffjm-2010-quarts-fiche-14": { "titre": "L\u2019anagramme sextuple" }, "ffjm:ffjm-2010-quarts-fiche-15": { "titre": "Le grand nombre" }, "ffjm:ffjm-2010-quarts-fiche-16": { "titre": "Les trois carr\xE9s" }, "ffjm:ffjm-2010-quarts-fiche-17": { "titre": "Les nombres de Michel" }, "ffjm:ffjm-2010-quarts-fiche-18": { "titre": "La farce du concierge" }, "ffjm:ffjm-2011-quarts-fiche-11": { "titre": "Les cent multiples" }, "ffjm:ffjm-2011-quarts-fiche-12": { "titre": "Quelle heure est-il ?" }, "ffjm:ffjm-2011-quarts-fiche-13": { "titre": "Bon jeu !" }, "ffjm:ffjm-2011-quarts-fiche-14": { "titre": "Qui perd triple" }, "ffjm:ffjm-2011-quarts-fiche-15": { "titre": "Huit en deux" }, "ffjm:ffjm-2011-quarts-fiche-16": { "titre": "Un homme \xE0 la mer" }, "ffjm:ffjm-2011-quarts-fiche-17": { "titre": "L\u2019\xE2ge de Matt Usalem" }, "ffjm:ffjm-2011-quarts-fiche-18": { "titre": "La for\xEAt de Triena" }, "ffjm:ffjm-2012-quarts-fiche-11": { "titre": "Les carr\xE9s de Mathias" }, "ffjm:ffjm-2012-quarts-fiche-12": { "titre": "Le coll\xE8ge de l\u2019ann\xE9e" }, "ffjm:ffjm-2012-quarts-fiche-13": { "titre": "Carr\xE9ment givr\xE9 !" }, "ffjm:ffjm-2012-quarts-fiche-14": { "titre": "Polygones autor\xE9f\xE9rents" }, "ffjm:ffjm-2012-quarts-fiche-15": { "titre": "Mini-p\xE9ri" }, "ffjm:ffjm-2012-quarts-fiche-16": { "titre": "Multiplication premi\xE8re" }, "ffjm:ffjm-2012-quarts-fiche-17": { "titre": "Les divisions de l\u2019ann\xE9e" }, "ffjm:ffjm-2012-quarts-fiche-18": { "titre": "Une boule dans un t\xE9tra\xE8dre" }, "ffjm:ffjm-2013-quarts-fiche-11": { "titre": "Distance de freinage" }, "ffjm:ffjm-2013-quarts-fiche-12": { "titre": "Le nombre du Mage Hic" }, "ffjm:ffjm-2013-quarts-fiche-13": { "titre": "Le serpent de l\u2019ann\xE9e" }, "ffjm:ffjm-2013-quarts-fiche-14": { "titre": "Recouvrement de triangles" }, "ffjm:ffjm-2013-quarts-fiche-15": { "titre": "La sph\xE8re entre les deux cubes" }, "ffjm:ffjm-2013-quarts-fiche-16": { "titre": "Tourne hexagone" }, "ffjm:ffjm-2013-quarts-fiche-17": { "titre": "Tangram magique" }, "ffjm:ffjm-2013-quarts-fiche-18": { "titre": "Cinq quarts de pizza" }, "ffjm:ffjm-2014-quarts-fiche-11": { "titre": "Les amis" }, "ffjm:ffjm-2014-quarts-fiche-12": { "titre": "En toute transparence" }, "ffjm:ffjm-2014-quarts-fiche-13": { "titre": "La rose des vents" }, "ffjm:ffjm-2014-quarts-fiche-14": { "titre": "Les deux rectangles" }, "ffjm:ffjm-2014-quarts-fiche-15": { "titre": "Les nombres de l\u2019ann\xE9e" }, "ffjm:ffjm-2014-quarts-fiche-16": { "titre": "L\u2019enclos" }, "ffjm:ffjm-2014-quarts-fiche-17": { "titre": "Le panneau routier" }, "ffjm:ffjm-2014-quarts-fiche-18": { "titre": "La monnaie de Maths-Pays" }, "ffjm:ffjm-2015-quarts-fiche-11": { "titre": "La bande de Marius" }, "ffjm:ffjm-2015-quarts-fiche-12": { "titre": "Deux arcs de cercle" }, "ffjm:ffjm-2015-quarts-fiche-13": { "titre": "Le coloriage du bateau" }, "ffjm:ffjm-2015-quarts-fiche-14": { "titre": "Le lima\xE7on magique" }, "ffjm:ffjm-2015-quarts-fiche-15": { "titre": "Les nombres de l\u2019ann\xE9e" }, "ffjm:ffjm-2015-quarts-fiche-16": { "titre": "Moyenne de carr\xE9s" }, "ffjm:ffjm-2015-quarts-fiche-17": { "titre": "Le nombre du bonheur" }, "ffjm:ffjm-2015-quarts-fiche-18": { "titre": "Les polygones de Pytha Gore" }, "ffjm:ffjm-2016-quarts-fiche-11": { "titre": "Les quotients" }, "ffjm:ffjm-2016-quarts-fiche-12": { "titre": "La voyante" }, "ffjm:ffjm-2016-quarts-fiche-13": { "titre": "L\u2019\xE2ge du capitaine" }, "ffjm:ffjm-2016-quarts-fiche-14": { "titre": "Le nombre de Mathias" }, "ffjm:ffjm-2016-quarts-fiche-15": { "titre": "Les deux puces" }, "ffjm:ffjm-2016-quarts-fiche-16": { "titre": "Deux sph\xE8res dans un cube" }, "ffjm:ffjm-2016-quarts-fiche-17": { "titre": "Cubez les chiffres" }, "ffjm:ffjm-2016-quarts-fiche-18": { "titre": "(T\xE9tra et octa)\xE8dres" }, "ffjm:ffjm-2017-quarts-fiche-11": { "titre": "L\u2019anniversaire" }, "ffjm:ffjm-2017-quarts-fiche-12": { "titre": "Devine labyrinthe" }, "ffjm:ffjm-2017-quarts-fiche-13": { "titre": "Devine nombres" }, "ffjm:ffjm-2017-quarts-fiche-14": { "titre": "Les cartes num\xE9rot\xE9es" }, "ffjm:ffjm-2017-quarts-fiche-15": { "titre": "Sommes et produits" }, "ffjm:ffjm-2017-quarts-fiche-16": { "titre": "Entre chien et chat" }, "ffjm:ffjm-2017-quarts-fiche-17": { "titre": "Palindromie carr\xE9e" }, "ffjm:ffjm-2017-quarts-fiche-18": { "titre": "Compte nombres" }, "ffjm:ffjm-2018-quarts-fiche-11": { "titre": "Le bateau" }, "ffjm:ffjm-2018-quarts-fiche-12": { "titre": "Course automobile" }, "ffjm:ffjm-2018-quarts-fiche-13": { "titre": "Un multiple singulier" }, "ffjm:ffjm-2018-quarts-fiche-14": { "titre": "Le petit bois" }, "ffjm:ffjm-2018-quarts-fiche-15": { "titre": "La pyramide de Mick Erinos" }, "ffjm:ffjm-2018-quarts-fiche-16": { "titre": "Le terrain du p\xE8re Fide" }, "ffjm:ffjm-2018-quarts-fiche-17": { "titre": "Successeur et double" }, "ffjm:ffjm-2018-quarts-fiche-18": { "titre": "Somme des cubes" }, "ffjm:ffjm-2019-quarts-fiche-11": { "titre": "Les disques" }, "ffjm:ffjm-2019-quarts-fiche-12": { "titre": "Dissection d\u2019un rectangle" }, "ffjm:ffjm-2019-quarts-fiche-13": { "titre": "L\u2019hexagone" }, "ffjm:ffjm-2019-quarts-fiche-14": { "titre": "Un carr\xE9 qui tourne rond" }, "ffjm:ffjm-2019-quarts-fiche-15": { "titre": "Aidez D\xE9d\xE9" }, "ffjm:ffjm-2019-quarts-fiche-16": { "titre": "Concat\xE9nation" }, "ffjm:ffjm-2019-quarts-fiche-17": { "titre": "Rectangle de carr\xE9s" }, "ffjm:ffjm-2019-quarts-fiche-18": { "titre": "La suite de Mathias" }, "ffjm:ffjm-2020-quarts-fiche-11": { "titre": "Deux fois OOUUI\u2026" }, "ffjm:ffjm-2020-quarts-fiche-12": { "titre": "Deux fois trois" }, "ffjm:ffjm-2020-quarts-fiche-13": { "titre": "Les pions tricolores" }, "ffjm:ffjm-2020-quarts-fiche-14": { "titre": "La roue" }, "ffjm:ffjm-2020-quarts-fiche-15": { "titre": "Aires et p\xE9rim\xE8tres" }, "ffjm:ffjm-2020-quarts-fiche-16": { "titre": "La derni\xE8re carte" }, "ffjm:ffjm-2020-quarts-fiche-17": { "titre": "Un grand verger" }, "ffjm:ffjm-2020-quarts-fiche-18": { "titre": "Les quatre produits serr\xE9s" }, "ffjm:ffjm-2021-quarts-fiche-11": { "titre": "Les rectangles" }, "ffjm:ffjm-2021-quarts-fiche-12": { "titre": "Les fractions" }, "ffjm:ffjm-2021-quarts-fiche-13": { "titre": "Les pi\xE8ces de Picsou" }, "ffjm:ffjm-2021-quarts-fiche-14": { "titre": "Le pr\xE9 du P\xE8re Drau" }, "ffjm:ffjm-2021-quarts-fiche-15": { "titre": "Un rectangle \xE0 reconstituer" }, "ffjm:ffjm-2021-quarts-fiche-16": { "titre": "La somme de l\u2019ann\xE9e" }, "ffjm:ffjm-2021-quarts-fiche-17": { "titre": "Cinq points et des plans" }, "ffjm:ffjm-2021-quarts-fiche-18": { "titre": "Les c\xE8dres de l\u2019arboretum" }, "ffjm:ffjm-2022-quarts-fiche-11": { "titre": "La loterie" }, "ffjm:ffjm-2022-quarts-fiche-12": { "titre": "Que d\u2019\xE9lastiques !" }, "ffjm:ffjm-2022-quarts-fiche-13": { "titre": "Les tuyaux" }, "ffjm:ffjm-2022-quarts-fiche-14": { "titre": "Quatorze nombres effac\xE9s" }, "ffjm:ffjm-2022-quarts-fiche-15": { "titre": "L\u2019\xE2ge de Dominique" }, "ffjm:ffjm-2022-quarts-fiche-16": { "titre": "Il est g\xE9n\xE9reux, Laux !" }, "ffjm:ffjm-2022-quarts-fiche-17": { "titre": "Perdu dans la for\xEAt" }, "ffjm:ffjm-2022-quarts-fiche-18": { "titre": "La rosace de Papy Francis" }, "ffjm:ffjm-2023-quarts-fiche-11": { "titre": "Les dominos" }, "ffjm:ffjm-2023-quarts-fiche-12": { "titre": "Le cube de Cun\xE9gonde" }, "ffjm:ffjm-2023-quarts-fiche-13": { "titre": "\xC9clipse" }, "ffjm:ffjm-2023-quarts-fiche-14": { "titre": "Parall\xE9l\xE9pip\xE8des" }, "ffjm:ffjm-2023-quarts-fiche-15": { "titre": "Le collier" }, "ffjm:ffjm-2023-quarts-fiche-16": { "titre": "Les p\xE9pites d\u2019or" }, "ffjm:ffjm-2023-quarts-fiche-17": { "titre": "Kal\xE9idoscope" }, "ffjm:ffjm-2023-quarts-fiche-18": { "titre": "Le potager du P\xE8re Sil" }, "ffjm:ffjm-2024-quarts-fiche-11": { "titre": "Dr\xF4le de calcul" }, "ffjm:ffjm-2024-quarts-fiche-12": { "titre": "Les trap\xE8zes de l\u2019ann\xE9e" }, "ffjm:ffjm-2024-quarts-fiche-13": { "titre": "Optimisons\u2026" }, "ffjm:ffjm-2024-quarts-fiche-14": { "titre": "Une \xE9galit\xE9 lumineuse" }, "ffjm:ffjm-2024-quarts-fiche-15": { "titre": "Mosa\xEFque" }, "ffjm:ffjm-2024-quarts-fiche-16": { "titre": "Pyramide de cubes" }, "ffjm:ffjm-2024-quarts-fiche-17": { "titre": "Jeu de billes" }, "ffjm:ffjm-2024-quarts-fiche-18": { "titre": "Un nombre bien myst\xE9rieux" }, "ffjm:ffjm-2025-quarts-fiche-11": { "titre": "Les trois carr\xE9s" }, "ffjm:ffjm-2025-quarts-fiche-12": { "titre": "Moyennons" }, "ffjm:ffjm-2025-quarts-fiche-13": { "titre": "Les scores du concours" }, "ffjm:ffjm-2025-quarts-fiche-14": { "titre": "Atteindre 2025" }, "ffjm:ffjm-2025-quarts-fiche-15": { "titre": "Des urnes et des boules" }, "ffjm:ffjm-2025-quarts-fiche-16": { "titre": "Un cube \xE0 Sion" }, "ffjm:ffjm-2025-quarts-fiche-17": { "titre": "Poup\xE9es russes" }, "ffjm:ffjm-2025-quarts-fiche-18": { "titre": "Tic-Tac-Toc" }, "ffjm:ffjm-2026-quarts-fiche-11": { "titre": "Les \xE2ges crois\xE9s" }, "ffjm:ffjm-2026-quarts-fiche-12": { "titre": "L\u2019escalier roulant" }, "ffjm:ffjm-2026-quarts-fiche-13": { "titre": "Jetons \xE0 retourner" }, "ffjm:ffjm-2026-quarts-fiche-14": { "titre": "Rapporteur" }, "ffjm:ffjm-2026-quarts-fiche-15": { "titre": "Sa revue pr\xE9f\xE9r\xE9e" }, "ffjm:ffjm-2026-quarts-fiche-16": { "titre": "Michel astique sa voiture" }, "ffjm:ffjm-2026-quarts-fiche-17": { "titre": "Une dr\xF4le de tablette" }, "ffjm:ffjm-2026-quarts-fiche-18": { "titre": "Le bois du P\xE8re Lucien" } };

// src/examen.js
var EXAMEN = {
  debut: "2026-11-28",
  // jour 0 : n°21 et n°20
  fin: { "5e": "2026-12-15", seconde: "2026-12-16" },
  // dernier jour (inclus, jusqu'à 23 h 59 heure de Paris)
  nb: 21,
  dureeMs: 20 * 60 * 1e3,
  margeMs: 30 * 1e3,
  // délai réseau toléré après les 20 minutes
  attenteVerifMs: 15e3,
  maxTexte: 4e3
};
var CLASSES_EXAMEN = ["5e", "seconde"];
var CLE_EXAMEN = /^exam:[0-9a-f]{64}:\d{1,2}$/;
var jourParis = (d) => new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
var decaler = (jour, n) => {
  const d = /* @__PURE__ */ new Date(jour + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
var ouverture = (n) => decaler(EXAMEN.debut, Math.floor((EXAMEN.nb - n) / 2));
function finDuJourParis(jour) {
  const midi = /* @__PURE__ */ new Date(jour + "T12:00:00Z");
  const h = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", hour: "2-digit", hourCycle: "h23" }).format(midi));
  const decalage = h - 12;
  return Date.parse(jour + "T23:59:59.999Z") - decalage * 36e5;
}
var finExamen = (classe) => finDuJourParis(EXAMEN.fin[classe]);
function normaliserReponse(s) {
  return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[   ]/g, " ").replace(/\s+/g, " ").trim();
}
function nombresDe(s) {
  const t = normaliserReponse(s).replace(/(\d) (?=\d{3}(\D|$))/g, "$1");
  return (t.match(/\d+(?:[.,]\d+)?/g) || []).map((x) => parseFloat(x.replace(",", ".")));
}
function reponseJuste(p, reponse) {
  const t = normaliserReponse(reponse);
  if (!t) return false;
  if ((p.formes || []).some((f) => t.replace(/\s/g, "") === normaliserReponse(f).replace(/\s/g, ""))) return true;
  const a = p.attendu;
  if (typeof a === "number") {
    const nb = nombresDe(t);
    return nb.length > 0 && (nb[0] === a || nb[nb.length - 1] === a);
  }
  if (a && Array.isArray(a.mots)) {
    const mots = t.split(/[^a-z]+/);
    return a.mots.some((m) => mots.some((x) => x === m || x === m + "s")) && !(a.interdits || []).some((m) => mots.some((x) => x === m || x === m + "s"));
  }
  if (a && Array.isArray(a.ordre)) {
    const pos = a.ordre.map((nom) => t.search(new RegExp("\\b" + nom + "\\b")));
    return pos.every((x) => x >= 0) && pos.every((x, i) => i === 0 || x > pos[i - 1]);
  }
  return false;
}
function formesInterdites(p) {
  const a = p.attendu;
  if (typeof a !== "number" || a < 10) return [];
  const s = String(a), espace = s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return [.../* @__PURE__ */ new Set([s, espace, espace.replace(/ /g, "\u202F"), espace.replace(/ /g, "\xA0")])];
}
function contientReponse(texte, interdites) {
  const t = String(texte || "");
  return interdites.some((f) => new RegExp("(^|[^\\d])" + f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^\\d])").test(t));
}
function profilEnPourcents(notes, dispo) {
  const cles = ["claude", "gemini", "copilot"].filter((k) => dispo[k]);
  const v = cles.map((k) => Math.max(0, Math.min(10, Number(notes && notes[k]) || 0)));
  const somme = v.reduce((s, x) => s + x, 0);
  if (!cles.length) return null;
  const base = somme > 0 ? v.map((x) => x / somme * 100) : v.map(() => 100 / cles.length);
  const res = {};
  cles.forEach((k, i) => {
    res[k] = base[i];
  });
  return arrondir100(res);
}
function profilGlobal(profils) {
  const somme = { claude: 0, gemini: 0, copilot: 0 }, nb = { claude: 0, gemini: 0, copilot: 0 };
  profils.forEach((p) => Object.keys(somme).forEach((k) => {
    if (p && typeof p[k] === "number") {
      somme[k] += p[k];
      nb[k]++;
    }
  }));
  const moy = {};
  Object.keys(somme).forEach((k) => {
    if (nb[k]) moy[k] = somme[k] / nb[k];
  });
  const total = Object.values(moy).reduce((s, x) => s + x, 0);
  if (!total) return null;
  Object.keys(moy).forEach((k) => {
    moy[k] = moy[k] / total * 100;
  });
  return arrondir100(moy);
}
function arrondir100(o) {
  const cles = Object.keys(o);
  const r = {};
  let reste = 100;
  const tri = cles.map((k) => ({ k, e: Math.floor(o[k]), f: o[k] - Math.floor(o[k]) }));
  tri.forEach((x) => {
    r[x.k] = x.e;
    reste -= x.e;
  });
  tri.sort((a, b) => b.f - a.f).slice(0, reste).forEach((x) => {
    r[x.k]++;
  });
  return r;
}
async function routeExamen(chemin, env, ctx, request, c, cors, h) {
  const R = {
    "/examen/etat": examenEtat,
    "/examen/commencer": examenCommencer,
    "/examen/brouillon": examenBrouillon,
    "/examen/rendre": examenRendre,
    "/examen/resultat": examenResultat,
    "/admin/examen": adminExamen,
    "/admin/examen/relancer": adminExamenRelancer,
    "/admin/examen/valider": adminExamenValider,
    "/admin/examen/sujets": adminExamenSujets
  };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}
async function eleveExamen(env, c, h) {
  if (!CLASSES_EXAMEN.includes(c.classe)) return null;
  return await h.identifier(env, c.classe, c.code);
}
async function donnees(env, classe, h) {
  const cle = `examen:donnees:${classe}`;
  const memo = await env.SUIVI.get(cle);
  if (memo) {
    try {
      return JSON.parse(memo);
    } catch (e) {
    }
  }
  const a = await h.archiveUtilisable(env, {});
  if (a.refus) return null;
  const r = await h.appelGitHub(env, "GET", `/repos/${a.depot}/contents/examen-ffjm/${classe}.json${h.parametreBranche(env)}`, null, "application/vnd.github.raw+json");
  if (!r.ok) return null;
  const texte = await r.text();
  let d;
  try {
    d = JSON.parse(texte);
  } catch (e) {
    return null;
  }
  if (!d || !Array.isArray(d.problemes) || d.problemes.length !== EXAMEN.nb) return null;
  await env.SUIVI.put(cle, texte, { expirationTtl: 3600 });
  return d;
}
var probleme = (d, n) => d.problemes.find((p) => p.n === n);
var numero = (x) => {
  const n = Number(x);
  return Number.isInteger(n) && n >= 1 && n <= EXAMEN.nb ? n : null;
};
var etatVide = (eleve, classe, n) => ({ classe, code: eleve.code, n, statut: "a_faire", essais: [] });
async function lireEtat(env, empreinte, n) {
  return JSON.parse(await env.SUIVI.get(`exam:${empreinte}:${n}`) || "null");
}
async function ecrireEtat(env, empreinte, v) {
  await env.SUIVI.put(`exam:${empreinte}:${v.n}`, JSON.stringify(v));
}
var dernier = (v) => v && v.essais.length ? v.essais[v.essais.length - 1] : null;
var enCours = (e) => !!(e && !e.fin);
async function cloreEssai(env, h, eleve, v, e, p, reponse, raisonnement, auto) {
  e.fin = (/* @__PURE__ */ new Date()).toISOString();
  e.reponse = h.texteBorne(String(reponse || ""), 300).trim();
  e.raisonnement = h.texteBorne(String(raisonnement || ""), EXAMEN.maxTexte).trim();
  e.auto = !!auto;
  e.verdict = reponseJuste(p, e.reponse) ? "bravo" : "a_refaire";
  e.retour = { statut: "en_cours", depuis: e.fin };
  if (e.verdict === "bravo") v.statut = "bravo";
  const d = await deposerCopie(env, h, eleve, v, e, p, 0);
  if (!d.ok) e.retour = { statut: d.statut === "non_configure" ? "non_configure" : "echec", erreur: d.erreur || "" };
  if (e.verdict === "bravo") {
    try {
      await h.murAjouter(
        env,
        eleve.empreinte,
        v.classe,
        eleve.code,
        "mathsite",
        `examen-ffjm:${v.n}`,
        `a r\xE9ussi \xAB ${p.titre} \xBB \xE0 l'examen FFJM`,
        "Examen FFJM \xB7 Pr\xE9parations aux concours",
        false
      );
    } catch (err) {
    }
  }
}
var cheminCopie = (v, e) => `examen/copies/${v.classe}/${v.code}/n-${String(v.n).padStart(2, "0")}/essai-${e.essai}.json`;
var cheminRetour = (v, e) => "examen/retours/" + cheminCopie(v, e).slice("examen/copies/".length);
async function deposerCopie(env, h, eleve, v, e, p, relance) {
  const a = await h.archiveUtilisable(env, {});
  if (a.refus) return { ok: false, statut: "non_configure" };
  const chemin = cheminCopie(v, e);
  const precedents = v.essais.filter((x) => x !== e && x.fin).map((x) => ({ essai: x.essai, reponse: x.reponse, raisonnement: x.raisonnement, verdict: x.verdict }));
  const contenu = JSON.stringify({
    classe: v.classe,
    prenom: await h.prenomDe(env, v.classe, v.code),
    n: v.n,
    titre: p.titre,
    essai: e.essai,
    verdict: e.verdict,
    auto: e.auto,
    reponse: e.reponse,
    raisonnement: e.raisonnement,
    precedents,
    relance,
    date: e.fin
  }, null, 2);
  let sha;
  if (relance) {
    const r0 = await h.appelGitHub(env, "GET", `/repos/${a.depot}/contents/${chemin}${h.parametreBranche(env)}`);
    if (r0.ok) sha = (await r0.json().catch(() => ({}))).sha;
  }
  const r = await h.appelGitHub(env, "PUT", `/repos/${a.depot}/contents/${chemin}`, {
    message: `Examen FFJM ${await h.nomAffiche(env, v.classe, v.code)} n\xB0${v.n} essai ${e.essai}${relance ? ` (relance ${relance})` : ""}`,
    content: h.versBase64(contenu),
    ...sha ? { sha } : {},
    ...env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {}
  });
  if (r.ok || r.status === 422 && !relance) {
    e.relance = relance;
    return { ok: true };
  }
  return { ok: false, statut: "echec", erreur: `GitHub ${r.status}` };
}
async function recupererRetour(env, h, v, e, p, force) {
  if (!e || !e.retour || e.retour.statut !== "en_cours") return false;
  const maintenant = Date.now();
  if (!force && e.retour.verifieLe && maintenant - Date.parse(e.retour.verifieLe) < EXAMEN.attenteVerifMs) return false;
  e.retour.verifieLe = new Date(maintenant).toISOString();
  const a = await h.archiveUtilisable(env, {});
  if (a.refus) return true;
  try {
    const r = await h.appelGitHub(env, "GET", `/repos/${a.depot}/contents/${cheminRetour(v, e)}${h.parametreBranche(env)}`);
    if (r.ok) {
      const d = JSON.parse(h.depuisBase64((await r.json()).content || ""));
      if ((Number(d.relance) || 0) >= (e.relance || 0)) {
        if (d.statut !== "ok" || !d.retour) e.retour = { statut: "echec", erreur: h.texteBorne(d.erreur, 300) };
        else e.retour = { statut: "pret", ...retourValide(d.retour, e, p, h), le: d.date || (/* @__PURE__ */ new Date()).toISOString() };
      }
    }
  } catch (err) {
  }
  return true;
}
function retourValide(o, e, p, h) {
  const t = (s, max) => h.texteBorne(typeof s === "string" ? s : "", max).trim();
  const liste = (x, n, max) => (Array.isArray(x) ? x : []).slice(0, n).map((s) => t(s, max)).filter(Boolean);
  const r = {
    texte: t(o.texte, 6e3),
    erreurs: t(o.erreurs, 3e3),
    pattern: t(o.pattern, 300) || p.pattern,
    methodesPossibles: liste(o.methodesPossibles, 5, 400),
    pistes: liste(o.pistes, 5, 400),
    aVerifier: t(o.aVerifier, 600)
  };
  if (e.verdict === "a_refaire") {
    const interdites = formesInterdites(p);
    let retire = false;
    for (const k of ["texte", "erreurs"]) if (contientReponse(r[k], interdites)) {
      r[k] = "";
      retire = true;
    }
    r.methodesPossibles = r.methodesPossibles.filter((x) => !contientReponse(x, interdites) || !(retire = true));
    r.pistes = r.pistes.filter((x) => !contientReponse(x, interdites) || !(retire = true));
    if (retire) r.aVerifier = (r.aVerifier ? r.aVerifier + " " : "") + "Une partie du retour donnait la r\xE9ponse : elle a \xE9t\xE9 retir\xE9e.";
  } else {
    const dispo = { claude: !!p.methodes.claude, gemini: !!p.methodes.gemini, copilot: !!p.methodes.copilot };
    r.profil = profilEnPourcents(o.ressemblance || o.profil, dispo);
  }
  return r;
}
function vueSujet(v, n, aujourdhui, maintenant, p) {
  const ouvre = ouverture(n);
  const base = { n, ouvre };
  if (aujourdhui < ouvre) return { ...base, statut: "verrouille" };
  base.titre = p ? p.titre : "";
  const e = dernier(v);
  if (!v || !e) return { ...base, statut: "a_faire" };
  base.essais = v.essais.filter((x) => x.fin).length;
  if (v.statut === "bravo") return { ...base, statut: "bravo", apresReprise: base.essais > 1 };
  if (enCours(e)) return { ...base, statut: "en_cours", resteMs: Math.max(0, Date.parse(e.debut) + EXAMEN.dureeMs - maintenant) };
  if (e.jour === aujourdhui) return { ...base, statut: "attente", revient: decaler(aujourdhui, 1) };
  return { ...base, statut: "a_refaire" };
}
async function cloreLesExpires(env, h, eleve, d, maintenant) {
  for (let n = 1; n <= EXAMEN.nb; n++) {
    const v = await lireEtat(env, eleve.empreinte, n);
    const e = dernier(v);
    if (!enCours(e) || maintenant <= Date.parse(e.debut) + EXAMEN.dureeMs + EXAMEN.margeMs) continue;
    const b = e.brouillon || {};
    await cloreEssai(env, h, eleve, v, e, probleme(d, n), b.reponse, b.raisonnement, true);
    await ecrireEtat(env, eleve.empreinte, v);
  }
}
async function examenEtat(env, c, cors, h) {
  const eleve = await eleveExamen(env, c, h);
  if (!eleve) return h.json({ erreur: "Code inconnu pour l'examen" }, 403, cors);
  const d = await donnees(env, c.classe, h);
  if (!d) return h.json({ erreur: "Examen indisponible pour le moment" }, 503, cors);
  const maintenant = Date.now(), aujourdhui = jourParis(new Date(maintenant));
  await cloreLesExpires(env, h, eleve, d, maintenant);
  const sujets = [], profils = [];
  for (let n = EXAMEN.nb; n >= 1; n--) {
    const v = await lireEtat(env, eleve.empreinte, n);
    const p = probleme(d, n);
    sujets.push(vueSujet(v, n, aujourdhui, maintenant, p));
    const e = dernier(v);
    if (v && v.statut === "bravo" && e && e.retour && e.retour.profil) profils.push(e.retour.profil);
  }
  return h.json({
    ok: true,
    prenom: await h.prenomDe(env, c.classe, eleve.code),
    classe: c.classe,
    debut: EXAMEN.debut,
    fin: new Date(finExamen(c.classe)).toISOString(),
    maintenant: new Date(maintenant).toISOString(),
    termine: maintenant > finExamen(c.classe),
    dureeMs: EXAMEN.dureeMs,
    sujets,
    profil: profilGlobal(profils),
    nbProfils: profils.length
  }, 200, cors);
}
async function examenCommencer(env, c, cors, h) {
  const eleve = await eleveExamen(env, c, h);
  if (!eleve) return h.json({ erreur: "Code inconnu pour l'examen" }, 403, cors);
  const n = numero(c.n);
  if (!n) return h.json({ erreur: "Sujet invalide" }, 400, cors);
  const d = await donnees(env, c.classe, h);
  if (!d) return h.json({ erreur: "Examen indisponible pour le moment" }, 503, cors);
  const maintenant = Date.now(), aujourdhui = jourParis(new Date(maintenant));
  if (aujourdhui < ouverture(n)) return h.json({ erreur: "Ce sujet n'est pas encore ouvert" }, 403, cors);
  const p = probleme(d, n);
  const v = await lireEtat(env, eleve.empreinte, n) || etatVide(eleve, c.classe, n);
  let e = dernier(v);
  if (v.statut === "bravo") return h.json({ erreur: "Tu as d\xE9j\xE0 r\xE9ussi ce sujet" }, 409, cors);
  if (enCours(e) && maintenant > Date.parse(e.debut) + EXAMEN.dureeMs + EXAMEN.margeMs) {
    await cloreEssai(env, h, eleve, v, e, p, (e.brouillon || {}).reponse, (e.brouillon || {}).raisonnement, true);
    await ecrireEtat(env, eleve.empreinte, v);
    return h.json({ erreur: "Le temps de ce sujet est \xE9coul\xE9 : ta copie est partie en correction", fini: true }, 409, cors);
  }
  if (!enCours(e)) {
    if (maintenant > finExamen(c.classe)) return h.json({ erreur: "L'examen est termin\xE9" }, 403, cors);
    if (e && e.jour === aujourdhui) return h.json({ erreur: "Ce sujet revient demain : prends le temps de r\xE9fl\xE9chir aux pistes" }, 409, cors);
    e = { essai: v.essais.length + 1, jour: aujourdhui, debut: new Date(maintenant).toISOString(), fin: null, brouillon: { reponse: "", raisonnement: "" } };
    v.essais.push(e);
    await ecrireEtat(env, eleve.empreinte, v);
  }
  return h.json({
    ok: true,
    n,
    titre: p.titre,
    question: p.question,
    enonce: p.enonce,
    regle: n >= 9 ? d.regle : "",
    essai: e.essai,
    debut: e.debut,
    finChrono: new Date(Date.parse(e.debut) + EXAMEN.dureeMs).toISOString(),
    maintenant: new Date(maintenant).toISOString(),
    brouillon: e.brouillon || { reponse: "", raisonnement: "" }
  }, 200, cors);
}
async function examenBrouillon(env, c, cors, h) {
  const eleve = await eleveExamen(env, c, h);
  if (!eleve) return h.json({ erreur: "Code inconnu pour l'examen" }, 403, cors);
  const n = numero(c.n);
  if (!n) return h.json({ erreur: "Sujet invalide" }, 400, cors);
  const v = await lireEtat(env, eleve.empreinte, n);
  const e = dernier(v);
  if (!enCours(e)) return h.json({ erreur: "Aucun chrono en cours pour ce sujet" }, 409, cors);
  if (Date.now() > Date.parse(e.debut) + EXAMEN.dureeMs + EXAMEN.margeMs) return h.json({ erreur: "Temps \xE9coul\xE9" }, 409, cors);
  e.brouillon = { reponse: h.texteBorne(String(c.reponse || ""), 300), raisonnement: h.texteBorne(String(c.raisonnement || ""), EXAMEN.maxTexte), le: (/* @__PURE__ */ new Date()).toISOString() };
  await ecrireEtat(env, eleve.empreinte, v);
  return h.json({ ok: true, le: e.brouillon.le }, 200, cors);
}
async function examenRendre(env, c, cors, h) {
  const eleve = await eleveExamen(env, c, h);
  if (!eleve) return h.json({ erreur: "Code inconnu pour l'examen" }, 403, cors);
  const n = numero(c.n);
  if (!n) return h.json({ erreur: "Sujet invalide" }, 400, cors);
  const d = await donnees(env, c.classe, h);
  if (!d) return h.json({ erreur: "Examen indisponible pour le moment" }, 503, cors);
  const v = await lireEtat(env, eleve.empreinte, n);
  const e = dernier(v);
  if (!enCours(e)) {
    if (e && e.fin) return h.json({ ok: true, deja: true, verdict: e.verdict, essai: e.essai }, 200, cors);
    return h.json({ erreur: "Aucun chrono en cours pour ce sujet" }, 409, cors);
  }
  const enRetard = Date.now() > Date.parse(e.debut) + EXAMEN.dureeMs + EXAMEN.margeMs;
  const src = enRetard ? e.brouillon || {} : c;
  await cloreEssai(env, h, eleve, v, e, probleme(d, n), src.reponse, src.raisonnement, enRetard);
  await ecrireEtat(env, eleve.empreinte, v);
  return h.json({ ok: true, verdict: e.verdict, essai: e.essai, auto: e.auto, dureeMs: Date.parse(e.fin) - Date.parse(e.debut) }, 200, cors);
}
async function examenResultat(env, c, cors, h) {
  const eleve = await eleveExamen(env, c, h);
  if (!eleve) return h.json({ erreur: "Code inconnu pour l'examen" }, 403, cors);
  const n = numero(c.n);
  if (!n) return h.json({ erreur: "Sujet invalide" }, 400, cors);
  const d = await donnees(env, c.classe, h);
  if (!d) return h.json({ erreur: "Examen indisponible pour le moment" }, 503, cors);
  const v = await lireEtat(env, eleve.empreinte, n);
  const faits = v ? v.essais.filter((x) => x.fin) : [];
  if (!faits.length) return h.json({ erreur: "Aucune copie rendue pour ce sujet" }, 404, cors);
  const e = faits[faits.length - 1], p = probleme(d, n);
  if (await recupererRetour(env, h, v, e, p)) await ecrireEtat(env, eleve.empreinte, v);
  const r = e.retour || {};
  const vue = {
    ok: true,
    n,
    titre: p.titre,
    essai: e.essai,
    verdict: e.verdict,
    auto: !!e.auto,
    reponse: e.reponse,
    raisonnement: e.raisonnement,
    dureeMs: Date.parse(e.fin) - Date.parse(e.debut),
    aujourdhui: jourParis(/* @__PURE__ */ new Date()),
    jourEssai: e.jour,
    retour: { statut: r.statut === "pret" ? "pret" : r.statut === "en_cours" ? "en_cours" : "indisponible" }
  };
  if (r.statut === "pret") {
    Object.assign(vue.retour, { texte: r.texte, pattern: r.pattern });
    if (e.verdict === "a_refaire") Object.assign(vue.retour, { erreurs: r.erreurs, methodesPossibles: r.methodesPossibles, pistes: r.pistes });
    else vue.retour.profil = r.profil || null;
  }
  if (e.verdict === "a_refaire" && r.statut !== "pret") vue.retour.pattern = p.pattern;
  if (v.statut === "bravo") {
    vue.methodes = { claude: p.methodes.claude, gemini: p.methodes.gemini, copilot: p.methodes.copilot || null };
    vue.titresMethodes = p.titresMethodes || {};
    vue.reponseOfficielle = p.reponse;
  }
  return h.json(vue, 200, cors);
}
async function adminExamen(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const liste = [];
  for (const cle of await h.toutesLesCles(env, "exam:")) {
    if (!CLE_EXAMEN.test(cle)) continue;
    const v = JSON.parse(await env.SUIVI.get(cle) || "null");
    if (!v) continue;
    const prenom = await h.prenomDe(env, v.classe, v.code);
    liste.push({
      cle,
      prenom,
      classe: v.classe,
      n: v.n,
      statut: v.statut,
      essais: v.essais.map((e) => ({ essai: e.essai, jour: e.jour, debut: e.debut, fin: e.fin, verdict: e.verdict || null, auto: !!e.auto, reponse: e.reponse || "", raisonnement: e.raisonnement || "", retour: e.retour || null, valideParEnseignant: !!e.valideParEnseignant }))
    });
  }
  liste.sort((a, b) => String(a.prenom).localeCompare(String(b.prenom)) || b.n - a.n);
  return h.json({ ok: true, examen: liste }, 200, cors);
}
async function adminExamenRelancer(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_EXAMEN.test(c.cle)) return h.json({ erreur: "Copie invalide" }, 400, cors);
  const v = JSON.parse(await env.SUIVI.get(c.cle) || "null");
  const faits = v ? v.essais.filter((x) => x.fin) : [];
  const e = faits[faits.length - 1];
  if (!e) return h.json({ erreur: "Copie introuvable" }, 404, cors);
  const d = await donnees(env, v.classe, h);
  if (!d) return h.json({ erreur: "Examen indisponible" }, 503, cors);
  const relance = (e.relance || 0) + 1;
  const dep = await deposerCopie(env, h, { empreinte: c.cle.split(":")[1], code: v.code }, v, e, probleme(d, v.n), relance);
  if (!dep.ok) return h.json({ erreur: `D\xE9p\xF4t priv\xE9 : ${dep.erreur || dep.statut}` }, 502, cors);
  e.retour = { statut: "en_cours", depuis: (/* @__PURE__ */ new Date()).toISOString() };
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true }, 200, cors);
}
async function adminExamenValider(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_EXAMEN.test(c.cle)) return h.json({ erreur: "Copie invalide" }, 400, cors);
  const v = JSON.parse(await env.SUIVI.get(c.cle) || "null");
  const faits = v ? v.essais.filter((x) => x.fin) : [];
  const e = faits[faits.length - 1];
  if (!e) return h.json({ erreur: "Copie introuvable" }, 404, cors);
  e.verdict = "bravo";
  e.valideParEnseignant = true;
  v.statut = "bravo";
  const d = await donnees(env, v.classe, h);
  const eleve = { empreinte: c.cle.split(":")[1], code: v.code };
  if (d) {
    const p = probleme(d, v.n);
    const dep = await deposerCopie(env, h, eleve, v, e, p, (e.relance || 0) + 1);
    e.retour = dep.ok ? { statut: "en_cours", depuis: (/* @__PURE__ */ new Date()).toISOString() } : { statut: "echec", erreur: dep.erreur || "" };
    try {
      await h.murAjouter(env, eleve.empreinte, v.classe, v.code, "mathsite", `examen-ffjm:${v.n}`, `a r\xE9ussi \xAB ${p.titre} \xBB \xE0 l'examen FFJM`, "Examen FFJM \xB7 Pr\xE9parations aux concours", false);
    } catch (err) {
    }
  }
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true }, 200, cors);
}
async function adminExamenSujets(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const classes = {};
  for (const classe of CLASSES_EXAMEN) {
    const d = await donnees(env, classe, h);
    classes[classe] = d ? {
      regle: d.regle || "",
      fin: EXAMEN.fin[classe],
      problemes: d.problemes.map((p) => ({
        n: p.n,
        titre: p.titre,
        pattern: p.pattern || "",
        question: p.question || "",
        enonce: p.enonce || "",
        reponse: p.reponse || "",
        attendu: p.attendu ?? null,
        formes: p.formes || [],
        reference: p.reference || "",
        methodes: p.methodes || {},
        titresMethodes: p.titresMethodes || {},
        ouverture: ouverture(p.n)
      })).sort((a, b) => a.n - b.n)
    } : null;
  }
  if (!Object.values(classes).some(Boolean)) return h.json({ erreur: "Sujets indisponibles (d\xE9p\xF4t priv\xE9)" }, 503, cors);
  return h.json({ ok: true, debut: EXAMEN.debut, classes }, 200, cors);
}

// src/autres-matieres.js
var AM = {
  matieres: ["maths", "svt", "latin"],
  maxQuiz: 12,
  maxExercice: 20,
  maxQuestions: 30,
  maxReponse: 6e3,
  maxEnvoisJour: 30,
  attenteVerifMs: 15e3,
  retardMs: 30 * 60 * 1e3
};
var CLE_AMQ = /^amq:[0-9a-f]{64}:(maths|svt|latin):\d{1,2}:\d{10,14}$/;
var CLE_AMX = /^amx:[0-9a-f]{64}:(maths|svt|latin):\d{1,2}:\d{10,14}$/;
var VERDICTS = ["juste", "partiel", "faux", "vide"];
async function routeAutresMatieres(chemin, env, request, c, cors, h) {
  const R = {
    "/am/quiz": amQuiz,
    "/am/envoyer": amEnvoyer,
    "/am/etat": amEtat,
    "/admin/am": adminAm,
    "/admin/am/modifier": adminAmModifier,
    "/admin/am/relancer": adminAmRelancer,
    "/admin/am/supprimer": adminAmSupprimer
  };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}
var entier = (x, min, max) => {
  const n = Number(x);
  return Number.isInteger(n) && n >= min && n <= max ? n : null;
};
var note20 = (justes, total) => total > 0 ? Math.round(justes / total * 200) / 10 : null;
var cheminAm = (v) => `autres-matieres/reponses/${v.classe}/${v.code}/${v.matiere}/exercice-${String(v.exercice).padStart(2, "0")}/${v.envoi}.json`;
var cheminCorrectionAm = (v) => cheminAm(v).replace("autres-matieres/reponses/", "autres-matieres/corrections/");
async function amQuiz(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  if (!AM.matieres.includes(c.matiere)) return h.json({ erreur: "Mati\xE8re inconnue" }, 400, cors);
  const quiz = entier(c.quiz, 1, AM.maxQuiz);
  const total = entier(c.total, 1, AM.maxQuestions);
  if (!quiz || !total) return h.json({ erreur: "Quiz invalide" }, 400, cors);
  const justes = entier(c.justes, 0, total);
  if (justes === null) return h.json({ erreur: "Score invalide" }, 400, cors);
  if (typeof c.envoi !== "string" || !/^\d{10,14}$/.test(c.envoi)) return h.json({ erreur: "Envoi invalide" }, 400, cors);
  const erreurs = Array.isArray(c.erreurs) ? c.erreurs.map((x) => entier(x, 1, total)).filter((x) => x !== null).slice(0, total) : [];
  const cle = `amq:${eleve.empreinte}:${c.matiere}:${quiz}:${c.envoi}`;
  if (await env.SUIVI.get(cle)) return h.json({ ok: true, deja: true }, 200, cors);
  const v = {
    code: eleve.code,
    classe: c.classe,
    matiere: c.matiere,
    quiz,
    titre: h.texteBorne(c.titre, 120),
    justes,
    total,
    note: note20(justes, total),
    erreurs,
    date: (/* @__PURE__ */ new Date()).toISOString()
  };
  await env.SUIVI.put(cle, JSON.stringify(v));
  try {
    if (justes === total && h.murAjouter) await h.murAjouter(
      env,
      eleve.empreinte,
      c.classe,
      eleve.code,
      "mathsite",
      `am:quiz:${c.matiere}:${quiz}`,
      `a fait un sans-faute au quiz ${NOMS[c.matiere]} ${quiz} : [[${justes}/${total}]]`,
      "Pr\xE9parations aux autres mati\xE8res",
      false
    );
  } catch (e) {
  }
  return h.json({ ok: true, quiz: vueQuiz(v, cle) }, 200, cors);
}
var NOMS = { maths: "Maths", svt: "SVT", latin: "Latin" };
var vueQuiz = (v, cle) => ({ cle, matiere: v.matiere, quiz: v.quiz, titre: v.titre, justes: v.justes, total: v.total, note: v.note, erreurs: v.erreurs, date: v.date });
async function deposer(env, depot, v, h, relance = 0) {
  const chemin = cheminAm(v);
  const contenu = JSON.stringify({
    classe: v.classe,
    code: v.code,
    prenom: await h.prenomDe(env, v.classe, v.code),
    matiere: v.matiere,
    exercice: v.exercice,
    titre: v.titre,
    envoi: v.envoi,
    essai: v.essai,
    date: v.date,
    relance,
    reponse: v.reponse
  }, null, 2);
  let sha;
  if (relance) {
    const r0 = await h.appelGitHub(env, "GET", `/repos/${depot}/contents/${chemin}${h.parametreBranche(env)}`);
    if (r0.ok) sha = (await r0.json().catch(() => ({}))).sha;
  }
  const r = await h.appelGitHub(env, "PUT", `/repos/${depot}/contents/${chemin}`, {
    message: `Autres mati\xE8res : ${await h.nomAffiche(env, v.classe, v.code)} ${NOMS[v.matiere]} exercice ${v.exercice} (envoi ${v.envoi}${relance ? `, relance ${relance}` : ""})`,
    content: h.versBase64(contenu),
    ...sha ? { sha } : {},
    ...env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {}
  });
  if (r.ok) return { ok: true, chemin };
  if (r.status === 422 && !relance) return { ok: true, chemin, dejaLa: true };
  return { ok: false, statut: r.status };
}
function correctionAmValide(o, h) {
  if (!o || typeof o !== "object") return null;
  const questions = Array.isArray(o.questions) ? o.questions.slice(0, 30).map((q) => ({
    question: h.texteBorne(String((q && q.question) ?? ""), 12),
    verdict: VERDICTS.includes(q && q.verdict) ? q.verdict : "faux",
    commentaire: h.texteBorne(q && q.commentaire, 400)
  })) : [];
  let note = Number(o.note);
  if (!Number.isFinite(note)) return null;
  note = Math.round(Math.min(20, Math.max(0, note)) * 2) / 2;
  const liste = (x) => Array.isArray(x) ? x.slice(0, 12).map((s) => h.texteBorne(String(s || ""), 400)).filter(Boolean) : [];
  const texte = h.texteBorne(o.texte, 12e3);
  if (!texte.trim()) return null;
  return {
    note,
    questions,
    pointsForts: liste(o.pointsForts),
    manquements: liste(o.manquements),
    texte,
    aVerifier: h.texteBorne(o.aVerifier, 1e3),
    modele: h.texteBorne(o.modele, 60)
  };
}
async function recuperer(env, cle, v, h, force = false) {
  if (v.statut !== "en_cours") return v;
  const maintenant = Date.now();
  if (!force && v.verifieLe && maintenant - Date.parse(v.verifieLe) < AM.attenteVerifMs) return v;
  const depot = env.AUDIO_REPO || "";
  if (!env.GITHUB_TOKEN || !/^[\w.-]+\/[\w.-]+$/.test(depot)) return v;
  v.verifieLe = new Date(maintenant).toISOString();
  try {
    const r = await h.appelGitHub(env, "GET", `/repos/${depot}/contents/${cheminCorrectionAm(v)}${h.parametreBranche(env)}`);
    if (r.ok) {
      const d = JSON.parse(h.depuisBase64((await r.json()).content || ""));
      if ((Number(d.relance) || 0) >= (v.relance || 0)) {
        if (d.statut === "echec") {
          v.statut = "echec";
          v.erreur = h.texteBorne(d.erreur, 300);
        } else {
          const c = correctionAmValide(d.correction, h);
          if (c) {
            v.statut = "corrige";
            v.correctionAuto = c;
            v.corrigeLe = d.date || (/* @__PURE__ */ new Date()).toISOString();
            v.correction = { note: c.note, pointsForts: c.pointsForts, manquements: c.manquements, texte: c.texte, questions: c.questions };
            try {
              if (c.note >= 16 && h.murAjouter) await h.murAjouter(
                env,
                (await h.identifier(env, v.classe, v.code) || {}).empreinte,
                v.classe,
                v.code,
                "mathsite",
                `am:exo:${v.matiere}:${v.exercice}`,
                `a eu [[${String(c.note).replace(".", ",")}/20]] \xE0 l'exercice ${NOMS[v.matiere]} ${v.exercice}`,
                "Pr\xE9parations aux autres mati\xE8res",
                c.note >= 19
              );
            } catch (e) {
            }
          } else {
            v.statut = "echec";
            v.erreur = "Correction illisible";
          }
        }
      }
    }
  } catch (e) {
  }
  await env.SUIVI.put(cle, JSON.stringify(v));
  return v;
}
function vueExercice(v, cle) {
  const enRetard = v.statut === "en_cours" && Date.now() - Date.parse(v.attenteDepuis || v.date) > AM.retardMs;
  return {
    cle,
    matiere: v.matiere,
    exercice: v.exercice,
    titre: v.titre,
    envoi: v.envoi,
    essai: v.essai,
    date: v.date,
    reponse: v.reponse,
    statut: enRetard ? "en_retard" : v.statut,
    correction: v.statut === "corrige" ? v.correction : null,
    valide: !!v.valideLe
  };
}
async function amEnvoyer(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  if (!AM.matieres.includes(c.matiere)) return h.json({ erreur: "Mati\xE8re inconnue" }, 400, cors);
  const exercice = entier(c.exercice, 1, AM.maxExercice);
  if (!exercice) return h.json({ erreur: "Exercice invalide" }, 400, cors);
  if (typeof c.envoi !== "string" || !/^\d{10,14}$/.test(c.envoi)) return h.json({ erreur: "Envoi invalide" }, 400, cors);
  const reponse = h.texteBorne(typeof c.reponse === "string" ? c.reponse : "", AM.maxReponse).trim();
  if (reponse.length < 3) return h.json({ erreur: "\xC9cris ta r\xE9ponse avant de la rendre" }, 400, cors);
  const cle = `amx:${eleve.empreinte}:${c.matiere}:${exercice}:${c.envoi}`;
  const existant = JSON.parse(await env.SUIVI.get(cle) || "null");
  if (existant) return h.json({ ok: true, deja: true, envoi: vueExercice(existant, cle) }, 200, cors);
  const aujourdhui = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const cleQuota = `amquota:${eleve.empreinte}:${aujourdhui}`;
  const nb = Number(await env.SUIVI.get(cleQuota)) || 0;
  if (nb >= AM.maxEnvoisJour) return h.json({ erreur: "Tu as rendu beaucoup d'exercices aujourd'hui : r\xE9essaie demain" }, 429, cors);
  await env.SUIVI.put(cleQuota, String(nb + 1), { expirationTtl: 172800 });
  const essai = (await h.toutesLesCles(env, `amx:${eleve.empreinte}:${c.matiere}:${exercice}:`)).length + 1;
  const v = {
    code: eleve.code,
    classe: c.classe,
    matiere: c.matiere,
    exercice,
    titre: h.texteBorne(c.titre, 160),
    envoi: c.envoi,
    essai,
    date: (/* @__PURE__ */ new Date()).toISOString(),
    reponse,
    statut: "en_cours",
    relance: 0
  };
  const a = await h.archiveUtilisable(env, cors);
  if (a.refus) v.statut = "non_configure";
  else {
    const d = await deposer(env, a.depot, v, h);
    if (d.ok) v.chemin = d.chemin;
    else {
      v.statut = "echec_depot";
      v.erreur = `GitHub ${d.statut}`;
    }
  }
  await env.SUIVI.put(cle, JSON.stringify(v));
  return h.json({ ok: true, envoi: vueExercice(v, cle) }, 200, cors);
}
async function amEtat(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const quiz = [];
  for (const cle of await h.toutesLesCles(env, `amq:${eleve.empreinte}:`)) {
    const v = JSON.parse(await env.SUIVI.get(cle) || "null");
    if (v) quiz.push(vueQuiz(v, cle));
  }
  const exercices = [];
  for (const cle of await h.toutesLesCles(env, `amx:${eleve.empreinte}:`)) {
    let v = JSON.parse(await env.SUIVI.get(cle) || "null");
    if (!v) continue;
    v = await recuperer(env, cle, v, h);
    exercices.push(vueExercice(v, cle));
  }
  const parDate = (x, y) => String(x.date).localeCompare(String(y.date));
  quiz.sort(parDate);
  exercices.sort(parDate);
  return h.json({ ok: true, prenom: await h.prenomDe(env, c.classe, eleve.code), quiz, exercices }, 200, cors);
}
async function adminAm(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const quiz = [], exercices = [];
  for (const cle of await h.toutesLesCles(env, "amq:")) {
    const v = JSON.parse(await env.SUIVI.get(cle) || "null");
    if (v) quiz.push({ cle, ...v, prenom: await h.prenomDe(env, v.classe, v.code) });
  }
  for (const cle of await h.toutesLesCles(env, "amx:")) {
    let v = JSON.parse(await env.SUIVI.get(cle) || "null");
    if (!v) continue;
    v = await recuperer(env, cle, v, h);
    exercices.push({ cle, ...v, prenom: await h.prenomDe(env, v.classe, v.code) });
  }
  quiz.forEach((x) => {
    delete x.code;
  });
  exercices.forEach((x) => {
    delete x.code;
    delete x.chemin;
  });
  const parDate = (x, y) => String(x.date).localeCompare(String(y.date));
  quiz.sort(parDate);
  exercices.sort(parDate);
  return h.json({ ok: true, quiz, exercices }, 200, cors);
}
async function lireExercice(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return { refus };
  if (typeof c.cle !== "string" || !CLE_AMX.test(c.cle)) return { refus: h.json({ erreur: "Envoi invalide" }, 400, cors) };
  const v = JSON.parse(await env.SUIVI.get(c.cle) || "null");
  if (!v) return { refus: h.json({ erreur: "Envoi introuvable" }, 404, cors) };
  return { v };
}
async function adminAmModifier(env, c, cors, h, request) {
  const { refus, v } = await lireExercice(env, c, cors, h, request);
  if (refus) return refus;
  const texte = h.texteBorne(c.texte, 12e3).trim();
  if (!texte) return h.json({ erreur: "Le texte de correction est vide" }, 400, cors);
  let note = c.note === "" || c.note === null || c.note === void 0 ? NaN : Number(c.note);
  if (!Number.isFinite(note) || note < 0 || note > 20) return h.json({ erreur: "La note doit \xEAtre entre 0 et 20" }, 400, cors);
  note = Math.round(note * 2) / 2;
  v.correction = { ...v.correction || {}, texte, note };
  v.statut = "corrige";
  v.valideLe = (/* @__PURE__ */ new Date()).toISOString();
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true, correction: v.correction }, 200, cors);
}
async function adminAmRelancer(env, c, cors, h, request) {
  const { refus, v } = await lireExercice(env, c, cors, h, request);
  if (refus) return refus;
  const a = await h.archiveUtilisable(env, cors);
  if (a.refus) return a.refus;
  const relance = (v.relance || 0) + 1;
  const d = await deposer(env, a.depot, v, h, relance);
  if (!d.ok) return h.json({ erreur: `D\xE9p\xF4t priv\xE9 : refus de GitHub (${d.statut})` }, 502, cors);
  Object.assign(v, { relance, statut: "en_cours", chemin: d.chemin, attenteDepuis: (/* @__PURE__ */ new Date()).toISOString() });
  delete v.erreur;
  delete v.verifieLe;
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true, statut: v.statut }, 200, cors);
}
async function adminAmSupprimer(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !(CLE_AMX.test(c.cle) || CLE_AMQ.test(c.cle))) return h.json({ erreur: "Envoi invalide" }, 400, cors);
  const existe = !!await env.SUIVI.get(c.cle);
  if (existe) await env.SUIVI.delete(c.cle);
  return h.json({ ok: true, supprimes: existe ? 1 : 0 }, 200, cors);
}

// src/defis.js
var DF = { nbDefis: 32, maxReponse: 8e3, maxLiens: 5, maxLien: 500, maxEnvoisJour: 10, attenteVerifMs: 15e3, retardMs: 30 * 60 * 1e3 };
var CLE_DFX = /^dfx:[0-9a-f]{64}:\d{1,2}:\d{10,14}$/;
var VERDICTS2 = ["juste", "partiel", "faux", "vide"];
async function routeDefis(chemin, env, request, c, cors, h) {
  const R = {
    "/defi/envoyer": dfEnvoyer,
    "/defi/etat": dfEtat,
    "/admin/defi": adminDf,
    "/admin/defi/modifier": adminDfModifier,
    "/admin/defi/relancer": adminDfRelancer,
    "/admin/defi/supprimer": adminDfSupprimer
  };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}
var entier2 = (x, min, max) => {
  const n = Number(x);
  return Number.isInteger(n) && n >= min && n <= max ? n : null;
};
var cheminDf = (v) => `defis-morphosite/reponses/${v.classe}/${v.code}/defi-${String(v.defi).padStart(2, "0")}/${v.envoi}.json`;
var cheminCorrectionDf = (v) => cheminDf(v).replace("defis-morphosite/reponses/", "defis-morphosite/corrections/");
function liensValides(x) {
  if (!Array.isArray(x)) return [];
  const sortie = [];
  for (const brut of x) {
    try {
      const u = new URL(String(brut || "").trim().slice(0, DF.maxLien));
      if ((u.protocol === "https:" || u.protocol === "http:") && !u.username && !u.password && u.hostname.includes(".") && !sortie.includes(u.href)) sortie.push(u.href);
    } catch (e) {
    }
    if (sortie.length >= DF.maxLiens) break;
  }
  return sortie;
}
async function deposer2(env, depot, v, h, relance = 0) {
  const chemin = cheminDf(v);
  const contenu = JSON.stringify({
    classe: v.classe,
    code: v.code,
    prenom: await h.prenomDe(env, v.classe, v.code),
    defi: v.defi,
    titre: v.titre,
    envoi: v.envoi,
    essai: v.essai,
    date: v.date,
    relance,
    reponse: v.reponse,
    liens: v.liens || []
  }, null, 2);
  let sha;
  if (relance) {
    const r0 = await h.appelGitHub(env, "GET", `/repos/${depot}/contents/${chemin}${h.parametreBranche(env)}`);
    if (r0.ok) sha = (await r0.json().catch(() => ({}))).sha;
  }
  const r = await h.appelGitHub(env, "PUT", `/repos/${depot}/contents/${chemin}`, {
    message: `D\xE9fi MorphoSite : ${await h.nomAffiche(env, v.classe, v.code)} d\xE9fi ${v.defi} (envoi ${v.envoi}${relance ? `, relance ${relance}` : ""})`,
    content: h.versBase64(contenu),
    ...sha ? { sha } : {},
    ...env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {}
  });
  if (r.ok) return { ok: true, chemin };
  if (r.status === 422 && !relance) return { ok: true, chemin, dejaLa: true };
  return { ok: false, statut: r.status };
}
function correctionDfValide(o, h) {
  if (!o || typeof o !== "object") return null;
  const criteres = Array.isArray(o.criteres) ? o.criteres.slice(0, 8).map((q) => ({
    critere: h.texteBorne(String((q && q.critere) ?? ""), 80),
    points: Math.max(0, Math.min(20, Number(q && q.points) || 0)),
    sur: Math.max(1, Math.min(20, Number(q && q.sur) || 1)),
    verdict: VERDICTS2.includes(q && q.verdict) ? q.verdict : "partiel",
    commentaire: h.texteBorne(q && q.commentaire, 500)
  })) : [];
  let note = Number(o.note);
  if (!Number.isFinite(note)) return null;
  note = Math.round(Math.min(20, Math.max(0, note)) * 2) / 2;
  const liste = (x) => Array.isArray(x) ? x.slice(0, 12).map((s) => h.texteBorne(String(s || ""), 500)).filter(Boolean) : [];
  const texte = h.texteBorne(o.texte, 12e3);
  if (!texte.trim()) return null;
  return {
    note,
    criteres,
    pointsForts: liste(o.pointsForts),
    pistes: liste(o.pistes),
    liensLus: liste(o.liensLus),
    texte,
    aVerifier: h.texteBorne(o.aVerifier, 1e3),
    modele: h.texteBorne(o.modele, 60)
  };
}
async function recuperer2(env, cle, v, h, force = false) {
  if (v.statut !== "en_cours") return v;
  const maintenant = Date.now();
  if (!force && v.verifieLe && maintenant - Date.parse(v.verifieLe) < DF.attenteVerifMs) return v;
  const depot = env.AUDIO_REPO || "";
  if (!env.GITHUB_TOKEN || !/^[\w.-]+\/[\w.-]+$/.test(depot)) return v;
  v.verifieLe = new Date(maintenant).toISOString();
  try {
    const r = await h.appelGitHub(env, "GET", `/repos/${depot}/contents/${cheminCorrectionDf(v)}${h.parametreBranche(env)}`);
    if (r.ok) {
      const d = JSON.parse(h.depuisBase64((await r.json()).content || ""));
      if ((Number(d.relance) || 0) >= (v.relance || 0)) {
        if (d.statut === "echec") {
          v.statut = "echec";
          v.erreur = h.texteBorne(d.erreur, 300);
        } else {
          const c = correctionDfValide(d.correction, h);
          if (c) {
            v.statut = "corrige";
            v.correctionAuto = c;
            v.corrigeLe = d.date || (/* @__PURE__ */ new Date()).toISOString();
            v.correction = { note: c.note, criteres: c.criteres, pointsForts: c.pointsForts, pistes: c.pistes, liensLus: c.liensLus, texte: c.texte };
            try {
              if (c.note >= 16 && h.murAjouter) await h.murAjouter(
                env,
                (await h.identifier(env, v.classe, v.code) || {}).empreinte,
                v.classe,
                v.code,
                "morphosite",
                `defi:${v.defi}`,
                `a eu [[${String(c.note).replace(".", ",")}/20]] au d\xE9fi ${v.defi} de MorphoSite`,
                "D\xE9fis MorphoSite",
                c.note >= 19
              );
            } catch (e) {
            }
          } else {
            v.statut = "echec";
            v.erreur = "Correction illisible";
          }
        }
      }
    }
  } catch (e) {
  }
  await env.SUIVI.put(cle, JSON.stringify(v));
  return v;
}
function vueDefi(v, cle) {
  const enRetard = v.statut === "en_cours" && Date.now() - Date.parse(v.attenteDepuis || v.date) > DF.retardMs;
  return {
    cle,
    defi: v.defi,
    titre: v.titre,
    envoi: v.envoi,
    essai: v.essai,
    date: v.date,
    reponse: v.reponse,
    liens: v.liens || [],
    statut: enRetard ? "en_retard" : v.statut,
    correction: v.statut === "corrige" ? v.correction : null,
    valide: !!v.valideLe
  };
}
async function dfEnvoyer(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const defi = entier2(c.defi, 1, DF.nbDefis);
  if (!defi) return h.json({ erreur: "D\xE9fi invalide" }, 400, cors);
  if (typeof c.envoi !== "string" || !/^\d{10,14}$/.test(c.envoi)) return h.json({ erreur: "Envoi invalide" }, 400, cors);
  const reponse = h.texteBorne(typeof c.reponse === "string" ? c.reponse : "", DF.maxReponse).trim();
  if (reponse.length < 20) return h.json({ erreur: "D\xE9cris ton travail avant de le rendre (quelques phrases)" }, 400, cors);
  const liens = liensValides(c.liens);
  const cle = `dfx:${eleve.empreinte}:${defi}:${c.envoi}`;
  const existant = JSON.parse(await env.SUIVI.get(cle) || "null");
  if (existant) return h.json({ ok: true, deja: true, envoi: vueDefi(existant, cle) }, 200, cors);
  const aujourdhui = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const cleQuota = `dfquota:${eleve.empreinte}:${aujourdhui}`;
  const nb = Number(await env.SUIVI.get(cleQuota)) || 0;
  if (nb >= DF.maxEnvoisJour) return h.json({ erreur: "Tu as rendu beaucoup de d\xE9fis aujourd'hui : r\xE9essaie demain" }, 429, cors);
  await env.SUIVI.put(cleQuota, String(nb + 1), { expirationTtl: 172800 });
  const essai = (await h.toutesLesCles(env, `dfx:${eleve.empreinte}:${defi}:`)).length + 1;
  const v = {
    code: eleve.code,
    classe: c.classe,
    defi,
    titre: h.texteBorne(c.titre, 160),
    envoi: c.envoi,
    essai,
    date: (/* @__PURE__ */ new Date()).toISOString(),
    reponse,
    liens,
    statut: "en_cours",
    relance: 0
  };
  const a = await h.archiveUtilisable(env, cors);
  if (a.refus) v.statut = "non_configure";
  else {
    const d = await deposer2(env, a.depot, v, h);
    if (d.ok) v.chemin = d.chemin;
    else {
      v.statut = "echec_depot";
      v.erreur = `GitHub ${d.statut}`;
    }
  }
  await env.SUIVI.put(cle, JSON.stringify(v));
  return h.json({ ok: true, envoi: vueDefi(v, cle) }, 200, cors);
}
async function dfEtat(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const defis = [];
  for (const cle of await h.toutesLesCles(env, `dfx:${eleve.empreinte}:`)) {
    let v = JSON.parse(await env.SUIVI.get(cle) || "null");
    if (!v) continue;
    v = await recuperer2(env, cle, v, h);
    defis.push(vueDefi(v, cle));
  }
  defis.sort((x, y) => String(x.date).localeCompare(String(y.date)));
  return h.json({ ok: true, prenom: await h.prenomDe(env, c.classe, eleve.code), defis }, 200, cors);
}
async function adminDf(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const defis = [];
  for (const cle of await h.toutesLesCles(env, "dfx:")) {
    let v = JSON.parse(await env.SUIVI.get(cle) || "null");
    if (!v) continue;
    v = await recuperer2(env, cle, v, h);
    defis.push({ cle, ...v, prenom: await h.prenomDe(env, v.classe, v.code) });
  }
  defis.forEach((x) => {
    delete x.code;
    delete x.chemin;
  });
  defis.sort((x, y) => String(x.date).localeCompare(String(y.date)));
  return h.json({ ok: true, defis }, 200, cors);
}
async function lireDefi(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return { refus };
  if (typeof c.cle !== "string" || !CLE_DFX.test(c.cle)) return { refus: h.json({ erreur: "Envoi invalide" }, 400, cors) };
  const v = JSON.parse(await env.SUIVI.get(c.cle) || "null");
  if (!v) return { refus: h.json({ erreur: "Envoi introuvable" }, 404, cors) };
  return { v };
}
async function adminDfModifier(env, c, cors, h, request) {
  const { refus, v } = await lireDefi(env, c, cors, h, request);
  if (refus) return refus;
  const texte = h.texteBorne(c.texte, 12e3).trim();
  if (!texte) return h.json({ erreur: "Le texte de correction est vide" }, 400, cors);
  let note = c.note === "" || c.note === null || c.note === void 0 ? NaN : Number(c.note);
  if (!Number.isFinite(note) || note < 0 || note > 20) return h.json({ erreur: "La note doit \xEAtre entre 0 et 20" }, 400, cors);
  note = Math.round(note * 2) / 2;
  v.correction = { ...v.correction || {}, texte, note };
  v.statut = "corrige";
  v.valideLe = (/* @__PURE__ */ new Date()).toISOString();
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true, correction: v.correction }, 200, cors);
}
async function adminDfRelancer(env, c, cors, h, request) {
  const { refus, v } = await lireDefi(env, c, cors, h, request);
  if (refus) return refus;
  const a = await h.archiveUtilisable(env, cors);
  if (a.refus) return a.refus;
  const relance = (v.relance || 0) + 1;
  const d = await deposer2(env, a.depot, v, h, relance);
  if (!d.ok) return h.json({ erreur: `D\xE9p\xF4t priv\xE9 : refus de GitHub (${d.statut})` }, 502, cors);
  Object.assign(v, { relance, statut: "en_cours", chemin: d.chemin, attenteDepuis: (/* @__PURE__ */ new Date()).toISOString() });
  delete v.erreur;
  delete v.verifieLe;
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true, statut: v.statut }, 200, cors);
}
async function adminDfSupprimer(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_DFX.test(c.cle)) return h.json({ erreur: "Envoi invalide" }, 400, cors);
  const existe = !!await env.SUIVI.get(c.cle);
  if (existe) await env.SUIVI.delete(c.cle);
  return h.json({ ok: true, supprimes: existe ? 1 : 0 }, 200, cors);
}

// src/patterns-cles.js
var PAT_CLES = {
  "1987": { "C1": [5, 10, 7], "C2": [2, 1], "L1": [11, 3, 12], "L2": [15, 12], "O1": [19], "O2": [1, 24], "O3": [2, 4], "O4": [9, 3, 5], "O5": [16, 7], "O6": [10, 16, 7], "D": [1, 17] },
  "1988": { "C1": [5, 12, 10], "C2": [5, 4], "C3": [7], "C4": [3, 2], "C5": [4, 2], "C6": [6, 5], "I1": [6, 5, 10], "I2": [7, 1], "I4": [10, 2], "I5": [10, 7, 1], "I6": [3, 2], "L1": [22, 25, 1], "L2": [6, 5], "L3": [10, 12], "L5": [6], "L6": [8, 10, 12], "D2": [5, 6, 7], "D3": [2], "D4": [6, 10, 5], "D5": [9, 5], "D6": [22, 15, 1], "E1": [11, 10, 12], "E2": [21, 22, 23], "E5": [25, 21], "E6": [6] },
  "1989": { "1": [20], "2": [20], "3": [6, 17], "4": [19, 3, 1], "5": [13], "6": [5, 7], "7": [12, 2, 10], "8": [22, 25], "9": [7, 11], "10": [4, 8] },
  "1990": { "C1": [18, 1, 22], "C2": [8, 5, 2], "C3": [17, 12, 2], "C4": [20], "C5": [2, 1, 5], "C6": [18, 2], "L1": [2, 24, 20], "L3": [9, 7], "L4": [11, 12, 10], "L5": [5, 10], "L6": [21, 25], "LC1": [21, 12], "LC2": [17, 12], "LC3": [17, 10], "LC5": [25, 21, 12], "LC6": [5, 11], "G1": [7, 8], "G3": [19, 3, 11], "G4": [10, 24, 1], "G5": [14, 1, 17], "G6": [11, 2, 5] },
  "1991": { "1": [1, 2], "2": [11, 10], "3": [9, 1, 19], "4": [3], "5": [18, 1], "6": [15, 8], "7": [6, 12, 5], "8": [13, 12, 14] },
  "1992": { "1": [2, 12], "2": [24, 2, 3], "3": [20, 11, 21], "4": [22, 25], "5": [18, 1], "6": [11, 7, 3], "7": [22, 21], "8": [7, 5, 8], "9": [11, 10] },
  "1993": { "A": [1], "B": [4, 2], "C": [20], "E": [18, 12], "1": [8], "2": [5, 6, 8], "3": [16, 4], "4": [20, 2], "5": [19], "6": [18, 17, 2], "7": [19, 1, 3], "8": [18, 2], "9": [11, 5, 12], "10": [12, 10, 21], "11": [9, 5], "12": [25, 22] },
  "1995": { "1": [20], "2": [2, 18, 3], "3": [4, 5], "4": [17, 10], "5": [10, 16], "6": [24, 13], "7": [16], "8": [20], "9": [5, 7, 2], "10": [17, 24], "11": [4, 1], "12": [7, 5, 11], "13": [2, 13], "14": [6, 5], "15": [17, 1], "16": [1, 7] },
  "1996": { "4": [4, 10, 12], "6": [8, 4], "7": [1, 20, 17], "8": [7, 17], "9": [5, 10], "10": [17, 18], "11": [4, 5], "12": [11, 12, 4], "13": [10, 12], "15": [13, 10] },
  "1997": { "1": [18, 2, 24], "2": [17, 12], "3": [16], "4": [15, 2], "5": [24, 4], "6": [19], "7": [4, 2, 8], "8": [22, 18], "9": [7, 17, 1] },
  "1998": { "1": [12, 16], "2": [24], "3": [2], "4": [20, 17], "5": [5, 7], "6": [2, 18], "7": [7, 8], "8": [20], "9": [1, 20, 21], "10": [20], "11": [17, 12], "12": [8, 7], "13": [22, 25, 1], "14": [22, 21, 25], "15": [25, 1], "16": [26, 18] },
  "1999": { "1": [2, 25], "2": [4, 5], "3": [24, 1], "4": [12, 13, 10], "5": [1, 16], "6": [13, 12], "7": [21, 13], "8": [1, 19], "9": [19, 1], "10": [6], "11": [20, 21], "12": [2, 21], "13": [19], "14": [22, 1], "15": [26, 2], "16": [25, 21, 12] },
  "2000": { "1": [4, 2], "2": [17], "3": [21, 20], "4": [10, 1, 7], "5": [12], "6": [20], "7": [16, 4], "8": [15, 8], "9": [18, 1], "10": [4, 1, 5], "11": [21, 20], "12": [2, 13, 7], "13": [5, 2], "14": [21, 25], "15": [10, 24, 7], "16": [23, 22, 25] },
  "2001": { "1": [19, 1], "2": [7, 12], "3": [20, 1], "4": [19, 1], "5": [3, 11], "6": [12, 17], "7": [25, 21, 13], "8": [12, 17], "9": [12, 11], "10": [16, 1], "11": [21, 1], "12": [9, 5], "13": [10, 5], "14": [3, 2], "15": [16, 4], "16": [23, 21, 10] },
  "2002": { "1": [2], "2": [22, 1], "3": [24, 2], "4": [1, 18], "5": [19, 1], "6": [16], "7": [13], "8": [17, 16], "9": [8, 4, 5], "10": [5, 2], "11": [6, 12], "12": [21], "13": [21, 25], "14": [10, 21, 26], "15": [22, 25], "16": [2, 20, 1], "17": [23, 25], "18": [22, 25, 21] },
  "2003": { "1": [24], "2": [10, 12], "3": [11, 24, 2], "4": [16, 17], "5": [2], "6": [16, 17], "7": [2], "8": [16], "9": [8], "10": [1, 18, 2], "11": [15, 12], "12": [5, 8, 2], "13": [5, 6], "14": [5, 7, 6], "15": [15, 12], "16": [13, 14, 12], "17": [22, 25], "18": [7, 10, 21] },
  "2004": { "1": [16, 2], "2": [6, 12], "3": [2], "4": [8], "5": [8], "6": [4, 2], "7": [16, 17], "8": [17, 18], "9": [12], "10": [15, 12, 8], "11": [12], "12": [12], "13": [12, 10, 13], "14": [21, 25], "15": [11], "16": [20], "17": [19, 1], "18": [6, 7] },
  "2005": { "1": [21], "2": [24, 2], "3": [17], "4": [12, 8], "5": [16, 4, 17], "6": [14, 12], "7": [11, 3, 24], "8": [2], "9": [3, 1], "10": [19, 14, 1], "11": [17, 1, 10], "12": [21, 22, 13], "13": [18, 1], "14": [2, 4], "15": [25, 24], "16": [20, 21], "17": [10, 11, 7], "18": [26, 13, 1] },
  "2006": { "1": [24], "2": [2], "3": [8], "4": [4, 2], "5": [20], "6": [10, 1], "7": [2], "8": [16, 4], "9": [6, 1, 5], "10": [5, 10, 7], "11": [20, 17], "12": [10, 21], "13": [12, 17], "14": [10, 12, 7], "15": [10, 11, 7], "16": [21, 1, 22], "17": [3, 1, 22], "18": [20, 21, 13] },
  "2007": { "1": [2, 18], "2": [16, 4], "3": [24, 1], "4": [20], "5": [17], "6": [2, 4], "7": [12], "8": [1, 4, 5], "9": [13, 5, 10], "10": [6], "11": [2, 3], "12": [15, 12], "13": [5, 6], "14": [17], "15": [1, 2, 18], "16": [16, 17, 4], "17": [17, 16], "18": [20, 21, 1] },
  "2008": { "1": [18, 17], "2": [12, 14], "3": [6], "4": [24], "5": [16], "6": [9, 12], "7": [9, 8], "8": [8, 14, 12], "9": [18, 17, 1], "10": [1, 18], "11": [5, 12], "12": [21, 13, 12], "13": [20], "14": [17, 11], "15": [15, 8], "16": [7, 6, 5], "17": [19, 1, 18], "18": [1, 17, 18] },
  "2009": { "1": [17, 12], "2": [16, 4], "3": [20], "4": [2], "5": [9, 5], "6": [21, 20], "7": [6, 5], "8": [12, 17, 16], "9": [21], "10": [9, 12], "11": [4, 2], "12": [7, 5], "13": [17], "14": [2, 20], "15": [10, 7], "16": [17, 7], "17": [12, 13], "18": [11, 10] },
  "2010": { "1": [1, 19], "2": [16, 18, 12], "3": [4, 16], "4": [15, 8], "5": [4, 5], "6": [17, 12], "7": [7, 17], "8": [1, 7], "9": [19, 1], "10": [16, 17], "11": [6, 12, 5], "12": [21, 1, 25], "13": [24, 21, 3], "14": [5, 6], "15": [5, 6], "16": [21, 25, 1], "17": [5, 10, 7], "18": [16, 10, 7] },
  "2011": { "1": [17], "2": [7, 12, 17], "3": [24, 18], "4": [8, 4, 5], "5": [21], "6": [7, 10], "7": [2, 10], "8": [8, 1], "9": [21, 17], "10": [1, 2, 18], "11": [4], "12": [15, 8], "13": [6, 1], "14": [9, 19, 14], "15": [17, 16], "16": [15, 22, 1], "17": [10, 7], "18": [25, 10, 21] },
  "2012": { "1": [12], "2": [4], "3": [12, 17, 14], "4": [18], "5": [3, 1], "6": [12], "7": [9, 3], "8": [8], "9": [7, 5], "10": [25, 15], "11": [5, 6], "12": [2, 12], "13": [5, 11], "14": [17, 5], "15": [25, 1, 22], "16": [6, 7], "17": [7, 10, 2], "18": [23, 24, 25] },
  "2013": { "1": [19, 1], "2": [19, 1], "3": [16], "4": [3, 1], "5": [18, 1], "6": [12, 13], "7": [13], "8": [10, 21], "9": [12, 10], "10": [15, 22, 21], "11": [13], "12": [1, 17], "13": [17, 18], "14": [25, 21, 20], "15": [23, 24], "16": [21, 23, 25], "17": [17, 18], "18": [20, 21, 22, 1] },
  "2014": { "1": [12, 17, 10], "2": [2, 8], "3": [16, 4], "4": [12, 17], "5": [3, 1], "6": [12, 14], "7": [17], "8": [5, 10], "9": [2, 25], "10": [9, 5], "11": [13, 1], "12": [20, 17, 4], "13": [21, 25], "14": [10, 21], "15": [5, 10], "16": [21, 1], "17": [25, 21], "18": [1, 10, 2] },
  "2015": { "1": [17], "2": [6, 5], "3": [16], "4": [20, 21], "5": [18, 1], "6": [6, 17], "7": [7, 5, 2], "8": [8, 12], "9": [20, 21], "10": [5], "11": [21, 12], "12": [22, 13, 21], "13": [18, 17], "14": [17], "15": [10, 12], "16": [11, 10, 7], "17": [5, 6], "18": [23, 25] },
  "2016": { "1": [17, 12], "2": [12, 13], "3": [19, 1], "4": [20], "5": [9, 1, 19], "6": [5, 10], "7": [17, 16], "8": [6, 5, 10, 7], "9": [5], "10": [2, 18], "11": [17, 7], "12": [7, 17, 1], "13": [8], "14": [7, 5, 6], "15": [15, 8], "16": [24, 22, 23], "17": [9, 5], "18": [24, 2] },
  "2017": { "1": [2, 18], "2": [2, 25], "3": [17], "4": [4], "5": [2, 4], "6": [20], "7": [12, 13], "8": [17, 1], "9": [17, 5, 6], "10": [6], "11": [16], "12": [18, 17], "13": [10, 7, 16], "14": [9, 19], "15": [11, 10], "16": [22, 21], "17": [11, 5], "18": [3, 2] },
  "2018": { "1": [12, 17], "2": [2], "3": [2, 1], "4": [18, 8, 3], "5": [8, 16], "6": [9, 5, 8], "7": [4, 5], "8": [1, 20, 17], "9": [13, 12], "10": [2], "11": [15, 13, 12], "12": [15, 12, 10], "13": [7, 5], "14": [25, 21], "15": [12, 17, 11], "16": [21, 23, 25], "17": [7], "18": [9, 5] },
  "2019": { "1": [19, 1], "2": [4, 2], "3": [24, 2], "4": [12], "5": [7], "6": [9, 5], "7": [1], "8": [16], "9": [17, 12], "10": [5, 10], "11": [1, 21, 22], "12": [21, 1], "13": [21], "14": [9, 12], "15": [26, 2], "16": [7], "17": [20, 1], "18": [9, 16, 17] },
  "2020": { "1": [17], "2": [17], "3": [19, 18, 1], "4": [24, 16], "5": [18, 1], "6": [7, 5], "7": [18, 1], "8": [8, 4, 5], "9": [10, 5, 12], "10": [16, 17], "11": [6, 5], "12": [12, 17], "13": [2, 26], "14": [22, 25], "15": [21, 12], "16": [9, 8, 3], "17": [21, 1, 25], "18": [17, 7] },
  "2021": { "1": [18, 16], "2": [21, 20], "3": [24, 1, 2], "4": [18, 1, 24], "5": [17], "6": [7, 5], "7": [15, 8, 12], "8": [4, 2], "9": [1, 2], "10": [21, 2, 10], "11": [2, 25], "12": [7, 2], "13": [11, 7, 10], "14": [25], "15": [20, 21], "16": [11, 7, 14], "17": [24, 2, 3], "18": [25, 10] },
  "2022": { "1": [20, 21, 1], "2": [10, 2], "3": [16, 19], "4": [17, 18], "5": [1, 17], "6": [12], "7": [17], "8": [12, 17], "9": [5, 2], "10": [6], "11": [2, 4], "12": [10, 12, 13], "13": [22, 25], "14": [17, 12, 18], "15": [7, 5], "16": [21, 22, 25], "17": [22, 25, 1], "18": [22, 25, 23] },
  "2023": { "1": [20, 21], "2": [10, 2], "3": [16, 17, 12], "4": [8, 4], "5": [17, 1], "6": [7, 8], "7": [7, 5], "8": [8, 4, 2], "9": [20, 21], "10": [6], "11": [19, 1], "12": [5, 6], "13": [22, 21, 25], "14": [7, 2, 24], "15": [11, 3], "16": [1, 19], "17": [21, 22, 23], "18": [25, 10, 21] },
  "2024": { "1": [20], "2": [10, 1], "3": [16], "4": [12, 10], "5": [20], "6": [15, 12, 8], "7": [1, 12, 10], "8": [2, 20], "9": [8], "10": [9, 3, 12], "11": [6, 5, 7], "12": [2, 21, 25], "13": [1, 10], "14": [6], "15": [21, 25, 13], "16": [11, 3, 24], "17": [26, 10], "18": [5, 6] },
  "2025": { "1": [4, 8, 1], "2": [1, 3, 22], "3": [12], "4": [10, 12], "5": [8, 18], "6": [16, 17], "7": [17, 12], "8": [6], "9": [8, 15, 12], "10": [10, 5], "11": [10, 21], "12": [12, 11], "13": [2, 11, 1], "14": [9, 5], "15": [26], "16": [24, 17], "17": [2, 3], "18": [15, 22, 21] },
  "2026": { "1": [1, 20, 21], "2": [17, 12], "3": [1, 10], "4": [24, 4], "5": [14, 12], "6": [13], "7": [7, 8], "8": [18, 1], "9": [8, 7], "10": [7, 5, 2], "11": [12, 10, 8], "12": [15, 13, 12], "13": [19, 14, 17], "14": [22, 23, 21], "15": [4, 10, 7], "16": [2, 18], "17": [21, 1, 25], "18": [25, 21] }
};

// src/patterns-titres.js
var PAT_TITRES = {
  "1987": { "C1": "Trente-trois\u2026 dites\u202F!", "C2": "Gagner, c\u2019est spormidable", "L1": "Bonne ann\xE9e\u202F!", "L2": "Le motard qui monte au nez\u2026 du peloton", "O1": "Tirez le premier\u202F?", "O2": "Des p\u2019tits cubes\u2026", "O3": "Le cent milli\xE8me\u202F?", "O4": "Suites logiques", "O5": "Nombres secrets", "O6": "Si ou alors\u202F?", "D": "L\u2019escalier des diff\xE9rences" },
  "1988": { "C1": "Le grand-p\xE8re", "C2": "Une somme astronomique", "C3": "Le grand nombre", "C4": "La grenouille", "C5": "L\u2019encyclop\xE9die", "C6": "Addition tournante", "I1": "Les trois factorielles", "I2": "Les diviseurs", "I4": "Un sac de monnaie", "I5": "Radio-crochet", "I6": "Les r\xE9gions", "L1": "L\u2019ailier de g\xE9nie", "L2": "Moto-macho", "L3": "Les boulons", "L5": "La multiplication", "L6": "Les deux amis", "D2": "Et toujours un carr\xE9\u202F!", "D3": "Triangles en tous genres", "D4": "Le poids des ans", "D5": "Nombres conjoints", "D6": "\xC0 la rivi\xE8re\u202F!", "E1": "Les neuf fils du docteur Septembre", "E2": "La moquette", "E5": "De quoi avons-nous l\u2019aire\u202F?", "E6": "Addition" },
  "1989": { "1": "Succession difficile", "2": "Rectangle \xE0 reconstituer", "3": "Op\xE9rations crois\xE9es", "4": "Saute-mouton", "5": "Les m\xE8tres du myst\xE8re", "6": "Sans calculatrice", "7": "Les polygones", "8": "Les trois cercles", "9": "Sophie et Germain factorisent", "10": "La liste de Maximilien" },
  "1990": { "C1": "Chemin de fer \xE0 d\xE9faire", "C2": "Le chiffre de naissance", "C3": "Le carr\xE9 incomplet", "C4": "L\u2019architecte", "C5": "Le matricule", "C6": "Triangle patriotique", "L1": "Les allumettes", "L3": "Rien \xE0 d\xE9clarer\u202F?", "L4": "Le num\xE9ro manquant", "L5": "Les derniers seront les premiers", "L6": "L\u2019\xE9toile noire", "LC1": "Mon quartier", "LC2": "L\u2019hexagone magique", "LC3": "La plan\xE8te Krypton", "LC5": "Le ravitaillement", "LC6": "Carr\xE9 de six", "G1": "Un bon chr\xE9tien", "G3": "Le bal des batraciens", "G4": "Le cadeau cambodgien", "G5": "Les rouges et les noirs", "G6": "Il pleut des carr\xE9s" },
  "1991": { "1": "Eh\u202F! les gants\u202F!", "2": "La revue a\xE9rienne", "3": "Jean de La Fontaine", "4": "Les r\xE9gions", "5": "Le facteur X", "6": "Le li\xE8vre et la tortue", "7": "Le pantalon d\u2019Achille", "8": "Quel punch\u202F!" },
  "1992": { "1": "Taille de gu\xEApe", "2": "Un d\xE9 non pip\xE9", "3": "La place pav\xE9e", "4": "La t\xEAte contre les murs", "5": "Presque carr\xE9ment", "6": "Le ch\xE2teau de cartes", "7": "Le pin\u2019s tourneur", "8": "Que de 8\u202F!", "9": "Am\xE9d\xE9e c\xE8de ses d\xE9s" },
  "1993": { "A": "S\xFBr de gagner\u202F!", "B": "Quatre-vingt-treize", "C": "Le partage \xE9quitable", "E": "La maison du golf", "1": "Nestor le chanceux", "2": "Que de neuf\u202F!", "3": "Autor\xE9f\xE9rence litt\xE9rale mutuelle", "4": "Les calissons d\u2019X", "5": "Le jeu du retourne-verre", "6": "Les couleurs de la discorde", "7": "\xC9change\u202F: le bon proc\xE9d\xE9", "8": "Sens uniques g\xE9n\xE9ralis\xE9s", "9": "I.N.S.E.E. ou I.N.S.E.E. pas\u202F?", "10": "Cubes en carr\xE9", "11": "Le code secret", "12": "Comme la Lune" },
  "1995": { "1": "Maya et ses s\u0153urs", "2": "Le voyage de Maya", "3": "Des chiffres et des lettres", "4": "Les cinq poids", "5": "Le roudoudou de Doudou", "6": "Le coup du menhir", "7": "Le pi\xE8ge des matheux", "8": "Les pentaminos de L\xE9on Tine", "9": "Troncadivisible", "10": "La quadrichromie nette", "11": "La montre de Nicolas", "12": "Le num\xE9ro de code", "13": "Une pile de fractions", "14": "Une op\xE9ration volcanique", "15": "Les feux rouges", "16": "Le th\xE9or\xE8me discret" },
  "1996": { "4": "Au cours pr\xE9paratoire", "6": "L\u2019alphabet borgne", "7": "X\u2019inhabitable", "8": "Autour de l\u2019octogone", "9": "Quotient = ruesivid", "10": "Le diamant", "11": "Encyclonum\xE9riste", "12": "La somme fatidique", "13": "Tout \xE0 10 F au B.H.B.", "15": "D\xE9flation galopante" },
  "1997": { "1": "Les deux fourmis", "2": "Il y a plus d\u2019un \xE2ne qui s\u2019appelle Martin", "3": "Les trois amis", "4": "Les fourmis d\xE9m\xE9nagent", "5": "Points de vue sym\xE9triques", "6": "Le jeu de Lam", "7": "La montre de Jules", "8": "Rendez-vous \xE0 Carr\xE9ville", "9": "Les 7 nombres" },
  "1998": { "1": "Des vacances ensoleill\xE9es", "2": "Les deux patrons", "3": "La FFJM dans tous ses \xE9tats", "4": "Pentaminos trou\xE9s", "5": "Quand on aura 20 ans\u2026", "6": "Le concours de coloriage", "7": "L\u2019a\xEFeul", "8": "Le partage", "9": "Aire maximale", "10": "Curvica triangulaire", "11": "La pyramide de nombres", "12": "Mots crois\xE9s", "13": "Un angle tr\xE8s occup\xE9", "14": "L\u2019\xE9trange surface", "15": "Triangle presque \xE9quiangle", "16": "Passera, passera pas\u202F?" },
  "1999": { "1": "Les longueurs", "2": "Le code des TTP", "3": "Le d\xE9 voyageur", "4": "La classe de Mathilde", "5": "Les billes de Mathias", "6": "Petit d\xE9jeuner", "7": "Le terrain du P\xE8re Siffleur", "8": "La cha\xEEne tricolore", "9": "Le pousse-pousse de Francine", "10": "Cryptarithme", "11": "Le champ des six reines", "12": "Les quadrilat\xE8res", "13": "Les dominos", "14": "Le jouet de Francis", "15": "Les d\xE9s de la FFJM", "16": "Le fossile de l\u2019ann\xE9e" },
  "2000": { "1": "Le X-i\xE8me X", "2": "Les 8 nombres", "3": "La tarte carr\xE9e", "4": "La vieille calculatrice", "5": "Histoire de billes", "6": "Le carreleur am\xE9ricain", "7": "Autor\xE9f\xE9rence", "8": "La furibarde", "9": "Cha\xEEne de dominos", "10": "T\xE9l\xE9phone", "11": "Le masque inca", "12": "La fraction", "13": "Le couple parfait", "14": "Le carr\xE9 et le rectangle", "15": "Les briques de Mark Ov", "16": "Le carr\xE9 dans la petite larme" },
  "2001": { "1": "Les dix verres", "2": "La caravane Peugeot", "3": "Rangement p\xE9nible", "4": "Parois pivotantes", "5": "A\xEFe mes a\xEFeux", "6": "Les sept disques", "7": "Le champ du P\xE8re M\xE9able", "8": "Les cinq nombres", "9": "Billes en t\xEAte", "10": "Quelle famille", "11": "Un ch\xE2teau m\xE9di\xE9val", "12": "Esprit de suite", "13": "Mi-carr\xE9, mi-cube", "14": "La petite grenouille et les pav\xE9s", "15": "Cadres autor\xE9f\xE9rents", "16": "Le cerf-volant aux 4 lunules" },
  "2002": { "1": "Les carr\xE9s", "2": "Le carrefour", "3": "Le cube incomplet", "4": "Visite \xE9clair au mus\xE9e", "5": "La tablette de Mathilde", "6": "Les bougies", "7": "La ficelle de Ludo", "8": "Le plan du mus\xE9e", "9": "F\xE9vrier palindrome", "10": "Les maisons amies", "11": "Bon pour un 421", "12": "La cible", "13": "Le parall\xE9logramme", "14": "Rectangle de hasard", "15": "Le v\xE9lo sans cha\xEEne", "16": "Le retour de Pent\u2019X", "17": "Le polygone myst\xE9rieux", "18": "Le terrain du p\xE8re C. Cussion" },
  "2003": { "1": "Le d\xE9 coup\xE9", "2": "Calcul incomplet", "3": "Pyramide", "4": "Les quatre amis", "5": "Appartenance triple", "6": "Les pes\xE9es", "7": "Les triangles", "8": "Les bonbons", "9": "La bonne ann\xE9e", "10": "Les losanges", "11": "Souvenir, souvenir\u2026", "12": "7 une chance", "13": "La vieille calculatrice", "14": "T\xE9l\xE9phone au carr\xE9", "15": "Bicyclette partag\xE9e", "16": "Sauvetage dans l\u2019espace", "17": "Le tapis persan", "18": "L\u2019\xE9tang d\u2019Ares" },
  "2004": { "1": "La course d\u2019escargots", "2": "Calcul incomplet", "3": "Les carr\xE9s", "4": "Demain", "5": "La grenouille et le prince", "6": "Les ch\xE8ques du succ\xE8s", "7": "L\u2019immeuble des trois amis", "8": "Le labyrinthe", "9": "La r\xE9serve", "10": "D\xE9calage horaire", "11": "Triangle d\u2019op\xE9rations", "12": "Les nombres de l\u2019ann\xE9e", "13": "Vive la politesse\u202F!", "14": "Le terrain du P\xE8re Oxyde", "15": "Somme d\u2019impairs cubique", "16": "Le terrain d\u2019\xC9ric", "17": "Solitaire \xE0 trois rang\xE9es", "18": "Multiplication polyglotte" },
  "2005": { "1": "Les polygones", "2": "Les patrons", "3": "Les six nombres", "4": "Au balai furieux", "5": "Message cod\xE9", "6": "Pas si vieille\u202F!", "7": "Le cube de Colin", "8": "Les emplettes de Mal\xE9ficine", "9": "Bouts de carton", "10": "L\u2019hepta-jeu", "11": "Les pions d\u2019Alice", "12": "Arrosage imparfait", "13": "Un long circuit", "14": "Quatre-cent-vingt-et-un", "15": "T\xE9l\xE9com", "16": "Le cheval de Trois", "17": "Les cubes de Rama et Nujean", "18": "Qui veut gagner un million\u202F?" },
  "2006": { "1": "Le patron du d\xE9", "2": "Les triangles", "3": "Le quaranti\xE8me championnat", "4": "Le recueil", "5": "D\xE9coupage", "6": "Une petite somme", "7": "Les rectangles", "8": "La bonne r\xE9ponse", "9": "Une ann\xE9e difficile", "10": "Octuple", "11": "Les r\xE9gions", "12": "La terrasse", "13": "Moyennes \xE0 la carte", "14": "Les deux nombres de l\u2019ann\xE9e", "15": "D\u2019une ann\xE9e \xE0 l\u2019autre", "16": "Trois points int\xE9rieurs", "17": "Quatre figures et c\u2019est tout", "18": "Les cartes du mage Hic" },
  "2007": { "1": "Les carreaux de Caroline", "2": "La bonne r\xE9ponse", "3": "Le satellite", "4": "Le sapin", "5": "Nombres \xE0 caser", "6": "Les nombres de l\u2019ann\xE9e", "7": "Les choristes", "8": "Barrons, barrons", "9": "Inflation", "10": "Eux ou lui", "11": "Les momies", "12": "Les montres", "13": "Le nombre de Paul", "14": "De 1 \xE0 16", "15": "Enl\xE8ve allumettes", "16": "Auto-commentaire", "17": "Avec deux lettres", "18": "Le lotissement du bonheur" },
  "2008": { "1": "Les six d\xE9partements", "2": "Les timbres", "3": "Addition \xE0 compl\xE9ter", "4": "La pyramide", "5": "La course", "6": "Les 4 op\xE9rations", "7": "En partant de 2008", "8": "Les neuf jetons", "9": "Sym\xE9trie", "10": "Le jeu vid\xE9o de Victor", "11": "Jeu de nombres", "12": "Bateau sur l\u2019eau", "13": "D\xE9coupage", "14": "Dans l\u2019ordre", "15": "Le t\xE9l\xE9si\xE8ge", "16": "Les nombres premiers", "17": "Dames chinoises en solitaire", "18": "Les ruches d\u2019Abella" },
  "2009": { "1": "La pyramide", "2": "Autor\xE9f\xE9rence", "3": "Les cerises", "4": "Les carr\xE9s", "5": "Produit + somme", "6": "Des creux et des bosses", "7": "Des taches qui cachent", "8": "Cinq poids, deux mesures", "9": "Devine-figure", "10": "Les \xE9tiquettes", "11": "Le 2010e", "12": "Un sept renversant", "13": "Les thermom\xE8tres", "14": "En carr\xE9s", "15": "La suite de Fibo et de G\xE9o", "16": "Dans les deux sens", "17": "Ah les vaches\u202F!", "18": "Les boulets de canon mon\xE9gasques" },
  "2010": { "1": "Le jeu de l\u2019ann\xE9e", "2": "La boum", "3": "Addition litt\xE9rale", "4": "Les bus", "5": "La diff\xE9rence de l\u2019ann\xE9e", "6": "Pyramide logique", "7": "Le code", "8": "Trois symboles \xE0 barrer", "9": "L\u2019encyclop\xE9die Universalis", "10": "Mastermind glissant", "11": "Moiti\xE9s de somme", "12": "Le quadrilat\xE8re", "13": "En sept coups de scie", "14": "L\u2019anagramme sextuple", "15": "Le grand nombre", "16": "Les trois carr\xE9s", "17": "Les nombres de Michel", "18": "La farce du concierge" },
  "2011": { "1": "Les quatre jetons", "2": "Chocolat", "3": "Le blason de Mathias", "4": "Palindrome", "5": "Le poisson", "6": "L\u2019\xE2ge de Mathias", "7": "Les timbres", "8": "Au mus\xE9e", "9": "Les sept baguettes", "10": "Les trente segments", "11": "Les cent multiples", "12": "Quelle heure est-il\u202F?", "13": "Bon jeu\u202F!", "14": "Qui perd triple", "15": "Huit en deux", "16": "Un homme \xE0 la mer", "17": "L\u2019\xE2ge de Matt Usalem", "18": "La for\xEAt de Triena" },
  "2012": { "1": "Le verre vide", "2": "En toutes lettres", "3": "Quatre cases", "4": "Labyrinthe", "5": "Le fer \xE0 cheval", "6": "Devine-\xE2ge", "7": "La suite de Mathilde", "8": "Les cinq mercredis", "9": "Onzaines \xE0 gogo", "10": "\xC0 treize heures", "11": "Les carr\xE9s de Mathias", "12": "Le coll\xE8ge de l\u2019ann\xE9e", "13": "Carr\xE9ment givr\xE9\u202F!", "14": "Polygones autor\xE9f\xE9rents", "15": "Mini-p\xE9ri", "16": "Multiplication premi\xE8re", "17": "Les divisions de l\u2019ann\xE9e", "18": "Une boule dans un t\xE9tra\xE8dre" },
  "2013": { "1": "La spirale", "2": "Les dix feuilles", "3": "Deux menteurs sur trois", "4": "Les trois triangles", "5": "Les dominos", "6": "La brosse des maths", "7": "La cr\xE8me ne compte pas pour du beurre", "8": "Dr\xF4le de rectangle", "9": "Les deux nombres", "10": "La pendule", "11": "Distance de freinage", "12": "Le nombre du Mage Hic", "13": "Le serpent de l\u2019ann\xE9e", "14": "Recouvrement de triangles", "15": "La sph\xE8re entre les deux cubes", "16": "Tourne hexagone", "17": "Tangram magique", "18": "Cinq quarts de pizza" },
  "2014": { "1": "Les 10 pi\xE8ces", "2": "Les dates de l\u2019ann\xE9e", "3": "Autor\xE9f\xE9rence", "4": "Le chamboultout", "5": "Les bracelets", "6": "Les chansons", "7": "La toupie magique", "8": "Le nombre de Mathias", "9": "Les triangles de bambou", "10": "La suite de Mathias", "11": "Les amis", "12": "En toute transparence", "13": "La rose des vents", "14": "Les deux rectangles", "15": "Les nombres de l\u2019ann\xE9e", "16": "L\u2019enclos", "17": "Le panneau routier", "18": "La monnaie de Maths-Pays" },
  "2015": { "1": "Futoshiki", "2": "R\xE9p\xE9titions", "3": "Autor\xE9f\xE9rence", "4": "Le panneau routier", "5": "L\u2019enseigne lumineuse", "6": "L\u2019op\xE9ration de Mathilde", "7": "Les nombres de Mathias", "8": "Le r\xE9veil de M. de la Palice", "9": "Le puzzle de Mathilde", "10": "Le cadenas", "11": "La bande de Marius", "12": "Deux arcs de cercle", "13": "Le coloriage du bateau", "14": "Le lima\xE7on magique", "15": "Les nombres de l\u2019ann\xE9e", "16": "Moyenne de carr\xE9s", "17": "Le nombre du bonheur", "18": "Les polygones de Pytha Gore" },
  "2016": { "1": "Kakuro", "2": "Les pes\xE9es", "3": "L\u2019encyclop\xE9die", "4": "Les polyminos", "5": "Que d\u2019eau\u202F!", "6": "Un petit nombre", "7": "Hitori", "8": "Avec des A et des B", "9": "Le nombre de Mathilde", "10": "Coloriage", "11": "Les quotients", "12": "La voyante", "13": "L\u2019\xE2ge du capitaine", "14": "Le nombre de Mathias", "15": "Les deux puces", "16": "Deux sph\xE8res dans un cube", "17": "Cubez les chiffres", "18": "(T\xE9tra et octa)\xE8dres" },
  "2017": { "1": "Les chemins des maths", "2": "Les carr\xE9s", "3": "La bande des neuf", "4": "Le num\xE9rotage des pages", "5": "Les trois dominos", "6": "D\xE9coupage pour un carr\xE9", "7": "Gar\xE7ons et filles", "8": "Les carr\xE9s semi-magiques", "9": "Double et triple", "10": "Un cryptarithme", "11": "L\u2019anniversaire", "12": "Devine labyrinthe", "13": "Devine nombres", "14": "Les cartes num\xE9rot\xE9es", "15": "Sommes et produits", "16": "Entre chien et chat", "17": "Palindromie carr\xE9e", "18": "Compte nombres" },
  "2018": { "1": "Quatre nombres \xE0 placer", "2": "Les carr\xE9s", "3": "\xC0 la maternelle", "4": "La coccinelle", "5": "L\u2019anniversaire", "6": "Suite", "7": "Le livre de Mathilde", "8": "Les triminos", "9": "Le club de basket", "10": "Loterie", "11": "Le bateau", "12": "Course automobile", "13": "Un multiple singulier", "14": "Le petit bois", "15": "La pyramide de Mick Erinos", "16": "Le terrain du p\xE8re Fide", "17": "Successeur et double", "18": "Somme des cubes" },
  "2019": { "1": "Du six au neuf", "2": "Sans les chiffres de l\u2019ann\xE9e", "3": "Le solide", "4": "Les crayons", "5": "Le sac de billes", "6": "Le nombre myst\xE9rieux", "7": "Des billes de toutes les couleurs", "8": "La course \xE0 pied", "9": "La roue magique", "10": "Le nombre de Mathias", "11": "Les disques", "12": "Dissection d\u2019un rectangle", "13": "L\u2019hexagone", "14": "Un carr\xE9 qui tourne rond", "15": "Aidez D\xE9d\xE9", "16": "Concat\xE9nation", "17": "Rectangle de carr\xE9s", "18": "La suite de Mathias" },
  "2020": { "1": "La bande des six", "2": "Triple exigence", "3": "\xC9change de cavaliers", "4": "Le d\xE9 de Mathilde", "5": "Les cam\xE9ras de surveillance", "6": "Une ann\xE9e heureuse", "7": "Les couleurs", "8": "Etadate", "9": "L\u2019\xE2ge d\u2019Archibald", "10": "La combinaison", "11": "Deux fois OOUUI", "12": "Deux fois trois", "13": "Les pions tricolores", "14": "La roue", "15": "Aires et p\xE9rim\xE8tres", "16": "La derni\xE8re carte", "17": "Un grand verger", "18": "Les quatre produits serr\xE9s" },
  "2021": { "1": "Les engrenages", "2": "Un partage \xE9quitable", "3": "Les cubes", "4": "L\u2019araign\xE9e", "5": "Carr\xE9 latin", "6": "Le multiple de l\u2019ann\xE9e", "7": "Le t\xE9l\xE9si\xE8ge", "8": "Les chiffres de l\u2019ann\xE9e", "9": "Une suite incertaine", "10": "Les chevaux d\u2019Aristide", "11": "Les rectangles", "12": "Les fractions", "13": "Les pi\xE8ces de Picsou", "14": "Le pr\xE9 du p\xE8re Drau", "15": "Un rectangle \xE0 reconstituer", "16": "La somme de l\u2019ann\xE9e", "17": "Cinq points et des plans", "18": "Les c\xE8dres de l\u2019arboretum" },
  "2022": { "1": "L\u2019enclos", "2": "La tirelire", "3": "Jeu de cartes", "4": "Les gommettes", "5": "La grille", "6": "Les pierres de Joe", "7": "Le triangle de l\u2019ann\xE9e", "8": "Le cadenas", "9": "Nombre et carr\xE9 retournables", "10": "Deux additions et un caf\xE9", "11": "La loterie", "12": "Que d\u2019\xE9lastiques\u202F!", "13": "Les tuyaux", "14": "Quatorze nombres effac\xE9s", "15": "L\u2019\xE2ge de Dominique", "16": "Il est g\xE9n\xE9reux, Laux\u202F!", "17": "Perdu dans la for\xEAt", "18": "La rosace de Papy Francis" },
  "2023": { "1": "Quatre pi\xE8ces pour un carr\xE9", "2": "Les timbres", "3": "Les jetons", "4": "Le radio-r\xE9veil", "5": "Carr\xE9 magique", "6": "Les pommes", "7": "Date et diviseurs", "8": "Une date qui se r\xE9p\xE8te", "9": "Six carr\xE9s pour un rectangle", "10": "L\xE9a va \xE0 Lima", "11": "Les dominos", "12": "Le cube de Cun\xE9gonde", "13": "\xC9clipse", "14": "Parall\xE9l\xE9pip\xE8des", "15": "Le collier", "16": "Les p\xE9pites d\u2019or", "17": "Kal\xE9idoscope", "18": "Le potager du P\xE8re Sil" },
  "2024": { "1": "T\xE9traminos", "2": "Les fl\xE9chettes", "3": "La biblioth\xE8que", "4": "Les bonbons", "5": "Un partage facile", "6": "L\u2019escargot", "7": "La tirelire de Mathias", "8": "Les quatre carr\xE9s", "9": "Les deux calendriers", "10": "Une poule matheuse et pondeuse", "11": "Dr\xF4le de calcul", "12": "Les trap\xE8zes de l\u2019ann\xE9e", "13": "Optimisons\u2026", "14": "Une \xE9galit\xE9 lumineuse", "15": "Mosa\xEFque", "16": "Pyramide de cubes", "17": "Jeu de billes", "18": "Un nombre bien myst\xE9rieux" },
  "2025": { "1": "Deux dates", "2": "Intersections", "3": "Jus de pomme", "4": "L'aquarium", "5": "Labyrinthe", "6": "Les quatre amis", "7": "Tr'addition", "8": "Donnez-nous le LA", "9": "La plan\xE8te Maths", "10": "Des entiers somme-somme-produit", "11": "Les trois carr\xE9s", "12": "Moyennons", "13": "Les scores du concours", "14": "Atteindre 2025", "15": "Des urnes et des boules", "16": "Un cube \xE0 Sion", "17": "Poup\xE9es russes", "18": "Tic-Tac-Toc" },
  "2026": { "1": "Le d\xE9fi du chocolatier", "2": "Le chapeau de l'ann\xE9e", "3": "Tirelire", "4": "Les intrus", "5": "No\xEBl a trop par rapport \xE0 L\xE9on", "6": "Ma recette", "7": "\xC0 la chasse aux \u0153ufs", "8": "Le train mexicain", "9": "Les dates d'Annie Versaire", "10": "Diviseurs", "11": "Les \xE2ges crois\xE9s", "12": "L'escalier roulant", "13": "Jetons \xE0 retourner", "14": "Rapporteur", "15": "Sa revue pr\xE9f\xE9r\xE9e", "16": "Michel astique sa voiture", "17": "Une dr\xF4le de tablette", "18": "Le bois du P\xE8re Lucien" }
};

// src/patterns.js
var PAT = { seuilMur: 0.75, nbPatterns: 26, maxEssaisJour: 60 };
var CLE_PAT = /^pat:[0-9a-f]{64}:\d{4}:\d{10,14}$/;
async function routePatterns(chemin, env, request, c, cors, h) {
  const R = { "/pat/envoyer": patEnvoyer, "/pat/etat": patEtat, "/admin/pat": adminPat, "/admin/pat/supprimer": adminPatSupprimer };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}
var pourcent = (justes, total) => total > 0 ? Math.round(justes / total * 100) : 0;
function corrigerPatterns(annee, rep) {
  const cles = PAT_CLES[String(annee)];
  if (!cles) return null;
  const propre = {}, faux = [];
  let justes = 0;
  for (const [num, acceptes] of Object.entries(cles)) {
    const n = Number(rep && rep[num]);
    const choisi = Number.isInteger(n) && n >= 1 && n <= PAT.nbPatterns ? n : null;
    if (choisi) propre[num] = choisi;
    if (choisi && acceptes.includes(choisi)) justes++;
    else faux.push(num);
  }
  return { rep: propre, justes, total: Object.keys(cles).length, faux };
}
var vueEleve = (v, cle) => ({
  cle,
  annee: v.annee,
  justes: v.justes,
  total: v.total,
  pourcent: pourcent(v.justes, v.total),
  faux: v.faux,
  rep: v.rep,
  date: v.date,
  mur: !!v.mur
});
async function patEnvoyer(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const annee = String(c.annee || "");
  if (!/^\d{4}$/.test(annee) || !PAT_CLES[annee]) return h.json({ erreur: "Quiz inconnu" }, 400, cors);
  if (typeof c.envoi !== "string" || !/^\d{10,14}$/.test(c.envoi)) return h.json({ erreur: "Envoi invalide" }, 400, cors);
  if (!c.rep || typeof c.rep !== "object") return h.json({ erreur: "R\xE9ponses invalides" }, 400, cors);
  const cle = `pat:${eleve.empreinte}:${annee}:${c.envoi}`;
  const existant = JSON.parse(await env.SUIVI.get(cle) || "null");
  if (existant) return h.json({ ok: true, deja: true, essai: vueEleve(existant, cle) }, 200, cors);
  const jour = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const cleQuota = `patquota:${eleve.empreinte}:${jour}`;
  const nb = Number(await env.SUIVI.get(cleQuota)) || 0;
  if (nb >= PAT.maxEssaisJour) return h.json({ erreur: "Beaucoup d'essais aujourd'hui : r\xE9essaie demain" }, 429, cors);
  await env.SUIVI.put(cleQuota, String(nb + 1), { expirationTtl: 172800 });
  const r = corrigerPatterns(annee, c.rep);
  const v = { code: eleve.code, classe: c.classe, annee: Number(annee), ...r, date: (/* @__PURE__ */ new Date()).toISOString() };
  try {
    if (r.total && r.justes / r.total >= PAT.seuilMur && h.murAjouter) {
      const id = await h.murAjouter(
        env,
        eleve.empreinte,
        c.classe,
        eleve.code,
        "mathsite",
        `pat:${annee}`,
        `a reconnu [[${r.justes}/${r.total}]] patterns au quiz FFJM ${annee}`,
        "Quiz des patterns",
        r.justes === r.total
      );
      if (id) v.mur = true;
    }
  } catch (e) {
  }
  await env.SUIVI.put(cle, JSON.stringify(v));
  return h.json({ ok: true, essai: vueEleve(v, cle), prenom: await h.prenomDe(env, c.classe, eleve.code) }, 200, cors);
}
async function patEtat(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const essais = [];
  for (const cle of await h.toutesLesCles(env, `pat:${eleve.empreinte}:`)) {
    const v = JSON.parse(await env.SUIVI.get(cle) || "null");
    if (v) essais.push(vueEleve(v, cle));
  }
  essais.sort((x, y) => String(x.date).localeCompare(String(y.date)));
  return h.json({ ok: true, prenom: await h.prenomDe(env, c.classe, eleve.code), seuil: PAT.seuilMur, essais }, 200, cors);
}
async function adminPat(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const essais = [];
  for (const cle of await h.toutesLesCles(env, "pat:")) {
    const v = JSON.parse(await env.SUIVI.get(cle) || "null");
    if (!v) continue;
    const attendus = PAT_CLES[String(v.annee)] || {};
    const prenom = await h.prenomDe(env, v.classe, v.code);
    essais.push({
      cle,
      prenom,
      classe: v.classe,
      annee: v.annee,
      justes: v.justes,
      total: v.total,
      pourcent: pourcent(v.justes, v.total),
      faux: v.faux,
      rep: v.rep,
      attendus,
      titres: PAT_TITRES[String(v.annee)] || {},
      date: v.date,
      mur: !!v.mur
    });
  }
  essais.sort((x, y) => String(x.date).localeCompare(String(y.date)));
  return h.json({ ok: true, seuil: PAT.seuilMur, essais }, 200, cors);
}
async function adminPatSupprimer(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_PAT.test(c.cle)) return h.json({ erreur: "Essai invalide" }, 400, cors);
  const existe = !!await env.SUIVI.get(c.cle);
  if (existe) await env.SUIVI.delete(c.cle);
  return h.json({ ok: true, supprimes: existe ? 1 : 0 }, 200, cors);
}

// src/articulation.js
var ART = { jours: 25, maxSeances: 150, maxAudio: 45e5, criteres: { rythme: 15, continuite: 15, exactitude: 10, articulation: 10 } };
var REP = /^(v1|v2|a1|a2)-[123]$/;
var NB_REPS = 12;
var CLE = /^articulation:[0-9a-f]{64}:\d{1,2}:\d{10,14}$/;
var SEANCE = /^\d{10,14}$/;
var FICHIER = /^\d{10,14}-(v1|v2|a1|a2)-[123]-\d{8}T\d{6}\.(webm|ogg|m4a|mp3)$/;
var TYPES = { "audio/webm": "webm", "audio/ogg": "ogg", "audio/mp4": "m4a", "audio/mpeg": "mp3" };
async function routeArticulation(chemin, env, request, c, cors, h) {
  const R = {
    "/articulation/enregistrer": enregistrer,
    "/articulation/etat": etat,
    "/articulation/audio": audio,
    "/admin/articulation": admin,
    "/admin/articulation/noter": adminNoter,
    "/admin/articulation/supprimer": adminSupprimer,
    "/admin/articulation/reinitialiser": adminReinitialiser
  };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}
var jourDe = (x) => {
  const n = Number(x);
  return Number.isInteger(n) && n >= 1 && n <= ART.jours ? n : null;
};
var nombre2 = (x) => x === null || x === void 0 || x === "" || !Number.isFinite(Number(x)) ? null : Math.round(Number(x) * 1e3) / 1e3;
var notesValides = (n) => Object.fromEntries(Object.entries(ART.criteres).map(([k, max]) => {
  const v = nombre2(n && n[k]);
  return [k, v === null ? null : Math.min(max, Math.max(0, v))];
}));
var lire = async (env, cle) => JSON.parse(await env.SUIVI.get(cle) || "null");
function repValide(r, id, seance, h) {
  if (!r || typeof r !== "object" || r.aParle !== true) return null;
  const s = { aParle: true, texte: h.texteBorne(r.texte, 3e3), le: Number(r.le) > 0 ? Math.floor(Number(r.le)) : 0, essais: Math.min(99, Math.max(1, Math.floor(Number(r.essais) || 1))) };
  for (const k of ["delai", "parle", "pauses", "blancs", "plusLongue", "debit", "part", "partSons"]) s[k] = nombre2(r[k]);
  s.manquants = (Array.isArray(r.manquants) ? r.manquants : []).slice(0, 60).map((m) => h.texteBorne(String(m), 40));
  s.confus = r.confus && typeof r.confus === "object" ? Object.fromEntries(Object.entries(r.confus).slice(0, 20).map(([k, v]) => [k.slice(0, 2), nombre2(v)])) : {};
  s.auto = notesValides(r.auto);
  if (typeof r.audio === "string" && FICHIER.test(r.audio) && r.audio.startsWith(`${seance}-${id}-`)) s.audio = r.audio;
  return s;
}
var nbReps = (v) => Object.keys(v.reps || {}).length;
async function enregistrer(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const jour = jourDe(c.jour);
  if (!jour) return h.json({ erreur: "Jour invalide" }, 400, cors);
  if (typeof c.seance !== "string" || !SEANCE.test(c.seance)) return h.json({ erreur: "S\xE9ance invalide" }, 400, cors);
  const recues = Object.entries(c.reps && typeof c.reps === "object" ? c.reps : {}).filter(([id]) => REP.test(id)).map(([id, r]) => [id, repValide(r, id, c.seance, h)]).filter(([, r]) => r);
  if (!recues.length) return h.json({ erreur: "Aucune r\xE9p\xE9tition" }, 400, cors);
  const cle = `articulation:${eleve.empreinte}:${jour}:${c.seance}`, ancien = await lire(env, cle);
  if (!ancien && (await h.toutesLesCles(env, `articulation:${eleve.empreinte}:`)).length >= ART.maxSeances) return h.json({ erreur: "Trop de s\xE9ances enregistr\xE9es" }, 429, cors);
  const maintenant = (/* @__PURE__ */ new Date()).toISOString();
  const v = ancien || { code: eleve.code, classe: c.classe, jour, seance: c.seance, date: maintenant, reps: {}, notes: {}, retour: "" };
  for (const [id, r] of recues) {
    const avant = v.reps[id];
    if (avant && avant.le > r.le) continue;
    if (avant && avant.le === r.le) {
      if (!r.audio && avant.audio) r.audio = avant.audio;
    } else if (v.notes) delete v.notes[id];
    v.reps[id] = r;
  }
  v.maj = maintenant;
  await env.SUIVI.put(cle, JSON.stringify(v));
  const complet = nbReps(v) === NB_REPS;
  if (complet) await h.marquerFait(env, eleve, c.classe, "articulation", jour);
  return h.json({ ok: true, complet }, 200, cors);
}
async function seancesDe(env, prefixe, h) {
  const noms = await h.toutesLesCles(env, prefixe), valeurs = await Promise.all(noms.map((n) => env.SUIVI.get(n)));
  return noms.map((n, i) => {
    const v = JSON.parse(valeurs[i] || "null");
    return v ? { cle: n, ...v } : null;
  }).filter(Boolean).sort((a, b) => String(a.date).localeCompare(String(b.date)));
}
async function etat(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const seances = (await seancesDe(env, `articulation:${eleve.empreinte}:`, h)).map(({ cle, code, ...reste }) => reste);
  return h.json({ ok: true, seances }, 200, cors);
}
async function audio(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const jour = jourDe(c.jour);
  if (!jour) return h.json({ erreur: "Jour invalide" }, 400, cors);
  if (typeof c.seance !== "string" || !SEANCE.test(c.seance)) return h.json({ erreur: "S\xE9ance invalide" }, 400, cors);
  if (typeof c.rep !== "string" || !REP.test(c.rep)) return h.json({ erreur: "R\xE9p\xE9tition invalide" }, 400, cors);
  const ext = TYPES[String(c.mime || "").split(";")[0].trim().toLowerCase()];
  if (!ext) return h.json({ erreur: "Format audio non accept\xE9" }, 400, cors);
  if (typeof c.audio !== "string" || c.audio.length < 100 || !/^[A-Za-z0-9+/]+={0,2}$/.test(c.audio)) return h.json({ erreur: "Audio invalide" }, 400, cors);
  if (c.audio.length > ART.maxAudio) return h.json({ erreur: "Enregistrement trop volumineux" }, 413, cors);
  const a = await h.archiveUtilisable(env, cors);
  if (a.refus) return a.refus;
  const fichier = `${c.seance}-${c.rep}-${(/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").slice(0, 15)}.${ext}`;
  const r = await h.appelGitHub(env, "PUT", `/repos/${a.depot}/contents/articulation/${c.classe}/${eleve.code}/jour-${String(jour).padStart(3, "0")}/${fichier}`, {
    message: `Articulation ${await h.nomAffiche(env, c.classe, eleve.code)} jour ${jour} ${c.rep}`,
    content: c.audio,
    ...env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {}
  });
  if (!r.ok) return h.json({ erreur: `D\xE9p\xF4t d'archive : refus de GitHub (${r.status})` }, 502, cors);
  return h.json({ ok: true, fichier }, 200, cors);
}
async function admin(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  return h.json({ ok: true, seances: await h.avecPrenoms(env, await seancesDe(env, "articulation:", h)) }, 200, cors);
}
async function adminNoter(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE.test(c.cle)) return h.json({ erreur: "S\xE9ance invalide" }, 400, cors);
  const v = await lire(env, c.cle);
  if (!v) return h.json({ erreur: "S\xE9ance introuvable" }, 404, cors);
  v.notes = {};
  for (const [id, n] of Object.entries(c.notes && typeof c.notes === "object" ? c.notes : {})) if (REP.test(id) && v.reps[id]) v.notes[id] = notesValides(n);
  v.retour = h.texteBorne(c.retour, 4e3);
  v.notesLe = (/* @__PURE__ */ new Date()).toISOString();
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true, notes: v.notes }, 200, cors);
}
async function adminSupprimer(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE.test(c.cle)) return h.json({ erreur: "S\xE9ance invalide" }, 400, cors);
  await env.SUIVI.delete(c.cle);
  return h.json({ ok: true }, 200, cors);
}
async function adminReinitialiser(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.empreinte !== "string" || !/^[0-9a-f]{64}$/.test(c.empreinte)) return h.json({ erreur: "\xC9l\xE8ve invalide" }, 400, cors);
  const tous = c.jour === "tous", n = jourDe(c.jour);
  if (!tous && !n) return h.json({ erreur: "Jour invalide" }, 400, cors);
  const faits = (await h.toutesLesCles(env, `fait:${c.empreinte}:articulation:`)).filter((k) => tous || k === `fait:${c.empreinte}:articulation:${n}`);
  const seances = await h.toutesLesCles(env, tous ? `articulation:${c.empreinte}:` : `articulation:${c.empreinte}:${n}:`);
  for (const k of [...seances, ...faits]) await env.SUIVI.delete(k);
  return h.json({ ok: true, supprimes: faits.length, seances: seances.length }, 200, cors);
}

// src/chinois.js
var ZH_JOURS = 50;
var ZH_TOTAL = 52;
var ZH_QUESTIONS = { 5: 5, 10: 5, 15: 5, 20: 5, 25: 5, 30: 5, 35: 5, 40: 5, 45: 5, 50: 9, 51: 6, 52: 6 };
var suite = (l, n) => Array.from({ length: n }, (_, i) => l + (i + 1));
var epreuvesDuJour = (j) => ["quiz", ...suite(j <= 4 ? "t" : "p", 4), ...ZH_QUESTIONS[j] ? suite("c", ZH_QUESTIONS[j]) : ["parler"]];
var MAX_SEANCES = 300;
var MAX_AUDIO = 45e5;
var CLE2 = /^chinois:[0-9a-f]{64}:\d{1,2}:\d{10,14}$/;
var SEANCE2 = /^\d{10,14}$/;
var FICHIER2 = /^\d{10,14}-(?:[tpc][1-9]|parler)-\d{8}T\d{6}\.(webm|ogg|m4a|mp3)$/;
var TYPES2 = { "audio/webm": "webm", "audio/ogg": "ogg", "audio/mp4": "m4a", "audio/mpeg": "mp3" };
async function routeChinois(chemin, env, request, c, cors, h) {
  const R = {
    "/chinois/enregistrer": enregistrer2,
    "/chinois/etat": etat2,
    "/chinois/audio": audio2,
    "/admin/chinois": admin2,
    "/admin/chinois/noter": adminNoter2,
    "/admin/chinois/supprimer": adminSupprimer2,
    "/admin/chinois/reinitialiser": adminReinitialiser2
  };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}
var jourDe2 = (x) => {
  const n = Number(x);
  return Number.isInteger(n) && n >= 1 && n <= ZH_TOTAL ? n : null;
};
var part = (x) => x === null || x === void 0 || x === "" || !Number.isFinite(Number(x)) ? null : Math.min(1, Math.max(0, Math.round(Number(x) * 1e3) / 1e3));
var lire2 = async (env, cle) => JSON.parse(await env.SUIVI.get(cle) || "null");
var complete = (v) => epreuvesDuJour(v.jour).every((id) => v.reps[id]);
function repValide2(r, id, seance, h) {
  if (!r || typeof r !== "object") return null;
  const s = { le: Number(r.le) > 0 ? Math.floor(Number(r.le)) : 0, essais: Math.min(99, Math.max(1, Math.floor(Number(r.essais) || 1))), ok: part(r.ok), auto: r.auto === true };
  if (r.texte) s.texte = h.texteBorne(String(r.texte), 600);
  if (r.avis) s.avis = h.texteBorne(String(r.avis), 160);
  if (Array.isArray(r.detail)) s.detail = r.detail.slice(0, 10).map((x) => x ? 1 : 0);
  if (id !== "quiz" && typeof r.audio === "string" && FICHIER2.test(r.audio) && r.audio.startsWith(`${seance}-${id}-`)) s.audio = r.audio;
  return s;
}
async function verifier(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return { refus: h.json({ erreur: "Code inconnu" }, 403, cors) };
  const jour = jourDe2(c.jour);
  if (!jour) return { refus: h.json({ erreur: "Jour invalide" }, 400, cors) };
  if (typeof c.seance !== "string" || !SEANCE2.test(c.seance)) return { refus: h.json({ erreur: "S\xE9ance invalide" }, 400, cors) };
  return { eleve, jour };
}
async function enregistrer2(env, c, cors, h) {
  const { eleve, jour, refus } = await verifier(env, c, cors, h);
  if (refus) return refus;
  const attendues = epreuvesDuJour(jour);
  const recues = Object.entries(c.reps && typeof c.reps === "object" ? c.reps : {}).filter(([id]) => attendues.includes(id)).map(([id, r]) => [id, repValide2(r, id, c.seance, h)]).filter(([, r]) => r);
  if (!recues.length) return h.json({ erreur: "Aucune \xE9preuve" }, 400, cors);
  const cle = `chinois:${eleve.empreinte}:${jour}:${c.seance}`, ancien = await lire2(env, cle);
  if (!ancien && (await h.toutesLesCles(env, `chinois:${eleve.empreinte}:`)).length >= MAX_SEANCES) return h.json({ erreur: "Trop de s\xE9ances enregistr\xE9es" }, 429, cors);
  const maintenant = (/* @__PURE__ */ new Date()).toISOString();
  const v = ancien || { code: eleve.code, classe: c.classe, jour, seance: c.seance, date: maintenant, reps: {}, notes: {}, retour: "" };
  for (const [id, r] of recues) {
    const avant = v.reps[id];
    if (avant && avant.le > r.le) continue;
    if (avant && avant.le === r.le) {
      if (!r.audio && avant.audio) r.audio = avant.audio;
    } else delete v.notes[id];
    v.reps[id] = r;
  }
  v.maj = maintenant;
  await env.SUIVI.put(cle, JSON.stringify(v));
  const complet = complete(v);
  if (complet && jour <= ZH_JOURS) await h.marquerFait(env, eleve, c.classe, "chinois", jour);
  return h.json({ ok: true, complet }, 200, cors);
}
async function seancesDe2(env, prefixe, h) {
  const noms = await h.toutesLesCles(env, prefixe), valeurs = await Promise.all(noms.map((n) => env.SUIVI.get(n)));
  return noms.map((n, i) => {
    const v = JSON.parse(valeurs[i] || "null");
    return v ? { cle: n, ...v, complet: complete(v) } : null;
  }).filter(Boolean).sort((a, b) => String(a.date).localeCompare(String(b.date)));
}
async function etat2(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const seances = (await seancesDe2(env, `chinois:${eleve.empreinte}:`, h)).map(({ cle, code, ...reste }) => reste);
  return h.json({ ok: true, seances }, 200, cors);
}
async function audio2(env, c, cors, h) {
  const { eleve, jour, refus } = await verifier(env, c, cors, h);
  if (refus) return refus;
  if (typeof c.rep !== "string" || c.rep === "quiz" || !epreuvesDuJour(jour).includes(c.rep)) return h.json({ erreur: "\xC9preuve invalide" }, 400, cors);
  const ext = TYPES2[String(c.mime || "").split(";")[0].trim().toLowerCase()];
  if (!ext) return h.json({ erreur: "Format audio non accept\xE9" }, 400, cors);
  if (typeof c.audio !== "string" || c.audio.length < 100 || !/^[A-Za-z0-9+/]+={0,2}$/.test(c.audio)) return h.json({ erreur: "Audio invalide" }, 400, cors);
  if (c.audio.length > MAX_AUDIO) return h.json({ erreur: "Enregistrement trop volumineux" }, 413, cors);
  const a = await h.archiveUtilisable(env, cors);
  if (a.refus) return a.refus;
  const fichier = `${c.seance}-${c.rep}-${(/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").slice(0, 15)}.${ext}`;
  const r = await h.appelGitHub(env, "PUT", `/repos/${a.depot}/contents/chinois/${c.classe}/${eleve.code}/jour-${String(jour).padStart(3, "0")}/${fichier}`, {
    message: `Chinois ${await h.nomAffiche(env, c.classe, eleve.code)} jour ${jour} ${c.rep}`,
    content: c.audio,
    ...env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {}
  });
  if (!r.ok) return h.json({ erreur: `D\xE9p\xF4t d'archive : refus de GitHub (${r.status})` }, 502, cors);
  return h.json({ ok: true, fichier }, 200, cors);
}
async function admin2(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  return h.json({ ok: true, seances: await h.avecPrenoms(env, await seancesDe2(env, "chinois:", h)) }, 200, cors);
}
async function adminNoter2(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE2.test(c.cle)) return h.json({ erreur: "S\xE9ance invalide" }, 400, cors);
  const v = await lire2(env, c.cle);
  if (!v) return h.json({ erreur: "S\xE9ance introuvable" }, 404, cors);
  v.notes = {};
  for (const [id, n] of Object.entries(c.notes && typeof c.notes === "object" ? c.notes : {})) if (id !== "quiz" && Object.hasOwn(v.reps, id) && part(n) !== null) v.notes[id] = part(n);
  v.retour = h.texteBorne(c.retour, 4e3);
  v.notesLe = (/* @__PURE__ */ new Date()).toISOString();
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true, notes: v.notes }, 200, cors);
}
async function adminSupprimer2(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE2.test(c.cle)) return h.json({ erreur: "S\xE9ance invalide" }, 400, cors);
  await env.SUIVI.delete(c.cle);
  return h.json({ ok: true }, 200, cors);
}
async function adminReinitialiser2(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.empreinte !== "string" || !/^[0-9a-f]{64}$/.test(c.empreinte)) return h.json({ erreur: "\xC9l\xE8ve invalide" }, 400, cors);
  const tous = c.jour === "tous", n = jourDe2(c.jour);
  if (!tous && !n) return h.json({ erreur: "Jour invalide" }, 400, cors);
  const faits = (await h.toutesLesCles(env, `fait:${c.empreinte}:chinois:`)).filter((k) => tous || k === `fait:${c.empreinte}:chinois:${n}`);
  const seances = await h.toutesLesCles(env, tous ? `chinois:${c.empreinte}:` : `chinois:${c.empreinte}:${n}:`);
  for (const k of [...seances, ...faits]) await env.SUIVI.delete(k);
  return h.json({ ok: true, supprimes: faits.length, seances: seances.length }, 200, cors);
}

// src/coreen.js
var KO_JOURS = 50;
var KO_TOTAL = 52;
var KO_QUESTIONS = { 5: 5, 10: 5, 15: 5, 20: 5, 25: 5, 30: 5, 35: 5, 40: 5, 45: 5, 50: 9, 51: 6, 52: 6 };
var suite2 = (l, n) => Array.from({ length: n }, (_, i) => l + (i + 1));
var epreuvesDuJour2 = (j) => ["quiz", ...suite2("e", 4), ...suite2("p", 4), ...KO_QUESTIONS[j] ? suite2("c", KO_QUESTIONS[j]) : ["parler"]];
var SANS_AUDIO = /^(?:quiz|e\d)$/;
var MAX_SEANCES2 = 300;
var MAX_AUDIO2 = 45e5;
var CLE3 = /^coreen:[0-9a-f]{64}:\d{1,2}:\d{10,14}$/;
var SEANCE3 = /^\d{10,14}$/;
var FICHIER3 = /^\d{10,14}-(?:[pc][1-9]|parler)-\d{8}T\d{6}\.(webm|ogg|m4a|mp3)$/;
var TYPES3 = { "audio/webm": "webm", "audio/ogg": "ogg", "audio/mp4": "m4a", "audio/mpeg": "mp3" };
async function routeCoreen(chemin, env, request, c, cors, h) {
  const R = {
    "/coreen/enregistrer": enregistrer3,
    "/coreen/etat": etat3,
    "/coreen/audio": audio3,
    "/admin/coreen": admin3,
    "/admin/coreen/noter": adminNoter3,
    "/admin/coreen/supprimer": adminSupprimer3,
    "/admin/coreen/reinitialiser": adminReinitialiser3
  };
  const f = R[chemin];
  return f ? await f(env, c, cors, h, request) : null;
}
var jourDe3 = (x) => {
  const n = Number(x);
  return Number.isInteger(n) && n >= 1 && n <= KO_TOTAL ? n : null;
};
var part2 = (x) => x === null || x === void 0 || x === "" || !Number.isFinite(Number(x)) ? null : Math.min(1, Math.max(0, Math.round(Number(x) * 1e3) / 1e3));
var lire3 = async (env, cle) => JSON.parse(await env.SUIVI.get(cle) || "null");
var complete2 = (v) => epreuvesDuJour2(v.jour).every((id) => v.reps[id]);
function repValide3(r, id, seance, h) {
  if (!r || typeof r !== "object") return null;
  const s = { le: Number(r.le) > 0 ? Math.floor(Number(r.le)) : 0, essais: Math.min(99, Math.max(1, Math.floor(Number(r.essais) || 1))), ok: part2(r.ok), auto: r.auto === true };
  if (r.texte) s.texte = h.texteBorne(String(r.texte), 600);
  if (r.avis) s.avis = h.texteBorne(String(r.avis), 160);
  if (Array.isArray(r.detail)) s.detail = r.detail.slice(0, 10).map((x) => x ? 1 : 0);
  if (/^e\d$/.test(id) && typeof r.trace === "string" && r.trace.length <= 6e3 && /^[\d ,;|]*$/.test(r.trace)) s.trace = r.trace;
  if (!SANS_AUDIO.test(id) && typeof r.audio === "string" && FICHIER3.test(r.audio) && r.audio.startsWith(`${seance}-${id}-`)) s.audio = r.audio;
  return s;
}
async function verifier2(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return { refus: h.json({ erreur: "Code inconnu" }, 403, cors) };
  const jour = jourDe3(c.jour);
  if (!jour) return { refus: h.json({ erreur: "Jour invalide" }, 400, cors) };
  if (typeof c.seance !== "string" || !SEANCE3.test(c.seance)) return { refus: h.json({ erreur: "S\xE9ance invalide" }, 400, cors) };
  return { eleve, jour };
}
async function enregistrer3(env, c, cors, h) {
  const { eleve, jour, refus } = await verifier2(env, c, cors, h);
  if (refus) return refus;
  const attendues = epreuvesDuJour2(jour);
  const recues = Object.entries(c.reps && typeof c.reps === "object" ? c.reps : {}).filter(([id]) => attendues.includes(id)).map(([id, r]) => [id, repValide3(r, id, c.seance, h)]).filter(([, r]) => r);
  if (!recues.length) return h.json({ erreur: "Aucune \xE9preuve" }, 400, cors);
  const cle = `coreen:${eleve.empreinte}:${jour}:${c.seance}`, ancien = await lire3(env, cle);
  if (!ancien && (await h.toutesLesCles(env, `coreen:${eleve.empreinte}:`)).length >= MAX_SEANCES2) return h.json({ erreur: "Trop de s\xE9ances enregistr\xE9es" }, 429, cors);
  const maintenant = (/* @__PURE__ */ new Date()).toISOString();
  const v = ancien || { code: eleve.code, classe: c.classe, jour, seance: c.seance, date: maintenant, reps: {}, notes: {}, retour: "" };
  for (const [id, r] of recues) {
    const avant = v.reps[id];
    if (avant && avant.le > r.le) continue;
    if (avant && avant.le === r.le) {
      if (!r.audio && avant.audio) r.audio = avant.audio;
    } else delete v.notes[id];
    v.reps[id] = r;
  }
  v.maj = maintenant;
  await env.SUIVI.put(cle, JSON.stringify(v));
  const complet = complete2(v);
  if (complet && jour <= KO_JOURS) await h.marquerFait(env, eleve, c.classe, "coreen", jour);
  return h.json({ ok: true, complet }, 200, cors);
}
async function seancesDe3(env, prefixe, h) {
  const noms = await h.toutesLesCles(env, prefixe), valeurs = await Promise.all(noms.map((n) => env.SUIVI.get(n)));
  return noms.map((n, i) => {
    const v = JSON.parse(valeurs[i] || "null");
    return v ? { cle: n, ...v, complet: complete2(v) } : null;
  }).filter(Boolean).sort((a, b) => String(a.date).localeCompare(String(b.date)));
}
async function etat3(env, c, cors, h) {
  const eleve = await h.identifier(env, c.classe, c.code);
  if (!eleve) return h.json({ erreur: "Code inconnu" }, 403, cors);
  const seances = (await seancesDe3(env, `coreen:${eleve.empreinte}:`, h)).map(({ cle, code, ...reste }) => reste);
  return h.json({ ok: true, seances }, 200, cors);
}
async function audio3(env, c, cors, h) {
  const { eleve, jour, refus } = await verifier2(env, c, cors, h);
  if (refus) return refus;
  if (typeof c.rep !== "string" || SANS_AUDIO.test(c.rep) || !epreuvesDuJour2(jour).includes(c.rep)) return h.json({ erreur: "\xC9preuve invalide" }, 400, cors);
  const ext = TYPES3[String(c.mime || "").split(";")[0].trim().toLowerCase()];
  if (!ext) return h.json({ erreur: "Format audio non accept\xE9" }, 400, cors);
  if (typeof c.audio !== "string" || c.audio.length < 100 || !/^[A-Za-z0-9+/]+={0,2}$/.test(c.audio)) return h.json({ erreur: "Audio invalide" }, 400, cors);
  if (c.audio.length > MAX_AUDIO2) return h.json({ erreur: "Enregistrement trop volumineux" }, 413, cors);
  const a = await h.archiveUtilisable(env, cors);
  if (a.refus) return a.refus;
  const fichier = `${c.seance}-${c.rep}-${(/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").slice(0, 15)}.${ext}`;
  const r = await h.appelGitHub(env, "PUT", `/repos/${a.depot}/contents/coreen/${c.classe}/${eleve.code}/jour-${String(jour).padStart(3, "0")}/${fichier}`, {
    message: `Cor\xE9en ${await h.nomAffiche(env, c.classe, eleve.code)} jour ${jour} ${c.rep}`,
    content: c.audio,
    ...env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {}
  });
  if (!r.ok) return h.json({ erreur: `D\xE9p\xF4t d'archive : refus de GitHub (${r.status})` }, 502, cors);
  return h.json({ ok: true, fichier }, 200, cors);
}
async function admin3(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  return h.json({ ok: true, seances: await h.avecPrenoms(env, await seancesDe3(env, "coreen:", h)) }, 200, cors);
}
async function adminNoter3(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE3.test(c.cle)) return h.json({ erreur: "S\xE9ance invalide" }, 400, cors);
  const v = await lire3(env, c.cle);
  if (!v) return h.json({ erreur: "S\xE9ance introuvable" }, 404, cors);
  v.notes = {};
  for (const [id, n] of Object.entries(c.notes && typeof c.notes === "object" ? c.notes : {})) if (id !== "quiz" && Object.hasOwn(v.reps, id) && part2(n) !== null) v.notes[id] = part2(n);
  v.retour = h.texteBorne(c.retour, 4e3);
  v.notesLe = (/* @__PURE__ */ new Date()).toISOString();
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return h.json({ ok: true, notes: v.notes }, 200, cors);
}
async function adminSupprimer3(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE3.test(c.cle)) return h.json({ erreur: "S\xE9ance invalide" }, 400, cors);
  await env.SUIVI.delete(c.cle);
  return h.json({ ok: true }, 200, cors);
}
async function adminReinitialiser3(env, c, cors, h, request) {
  const refus = await h.verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.empreinte !== "string" || !/^[0-9a-f]{64}$/.test(c.empreinte)) return h.json({ erreur: "\xC9l\xE8ve invalide" }, 400, cors);
  const tous = c.jour === "tous", n = jourDe3(c.jour);
  if (!tous && !n) return h.json({ erreur: "Jour invalide" }, 400, cors);
  const faits = (await h.toutesLesCles(env, `fait:${c.empreinte}:coreen:`)).filter((k) => tous || k === `fait:${c.empreinte}:coreen:${n}`);
  const seances = await h.toutesLesCles(env, tous ? `coreen:${c.empreinte}:` : `coreen:${c.empreinte}:${n}:`);
  for (const k of [...seances, ...faits]) await env.SUIVI.delete(k);
  return h.json({ ok: true, supprimes: faits.length, seances: seances.length }, 200, cors);
}

// src/index.js
var ROUTINES = ["probabilites", "technologie", "quantique", "maximum", "ses", "parole", "articulation", "chinois", "coreen", "geopolitique", "ia", "premiere-maths", "premiere-pc", "premiere-hg", "premiere-fr", "terminale-maths", "terminale-pc", "terminale-hg", "terminale-philo"];
var TOTAUX = { probabilites: 100, technologie: 50, quantique: 20, maximum: 50, ses: 50, parole: 100, articulation: 25, chinois: 50, coreen: 50, geopolitique: 50, ia: 60, "premiere-maths": 60, "premiere-pc": 60, "premiere-hg": 60, "premiere-fr": 60, "terminale-maths": 60, "terminale-pc": 60, "terminale-hg": 60, "terminale-philo": 60 };
var CLASSES = ["5e", "seconde", "famille"];
var MAX_ECHECS = 10;
var BLOCAGE_SECONDES = 900;
var index_default = {
  async fetch(request, env, ctx) {
    const origine = request.headers.get("Origin") || "";
    const autorisees = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
    const cors = {
      "Access-Control-Allow-Origin": autorisees.includes(origine) ? origine : autorisees[0] || "",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ erreur: "POST attendu" }, 405, cors);
    if (origine && !autorisees.includes(origine)) return json({ erreur: "Origine refus\xE9e" }, 403, cors);
    let corps;
    try {
      corps = await request.json();
    } catch (e) {
      return json({ erreur: "JSON invalide" }, 400, cors);
    }
    if (!corps || typeof corps !== "object") return json({ erreur: "Requ\xEAte invalide" }, 400, cors);
    const chemin = new URL(request.url).pathname.replace(/\/+$/, "");
    try {
      if (chemin === "/fz/jeton") return await fzJeton(env, corps, cors);
      if (chemin === "/fz/ouvrir") return await fzOuvrir(env, corps, cors);
      if (chemin === "/valider") return await valider(env, corps, cors);
      if (chemin === "/etat") return await etatEleve(env, corps, cors);
      if (chemin === "/admin/etat") return await adminEtat(env, request, corps, cors);
      if (chemin === "/admin/reinitialiser") return await adminReinitialiser4(env, request, corps, cors);
      if (chemin === "/parole/enregistrer") return await paroleEnregistrer(env, ctx, corps, cors);
      if (chemin === "/parole/analyser") return await paroleAnalyser(env, ctx, corps, cors);
      if (chemin === "/parole/etat") return await paroleEtat(env, corps, cors);
      if (chemin === "/parole/audio") return await paroleAudio(env, corps, cors);
      if (chemin === "/admin/parole/archive") return await adminParoleArchive(env, request, corps, cors);
      if (chemin === "/admin/parole/audio") return await adminParoleAudio(env, request, corps, cors);
      if (chemin === "/admin/parole/reinitialiser") return await adminParoleReinitialiser(env, request, corps, cors);
      if (chemin === "/admin/parole") return await adminParole(env, request, corps, cors);
      if (chemin === "/admin/parole/noter") return await adminParoleNoter(env, request, corps, cors);
      if (chemin === "/admin/parole/analyser") return await adminParoleAnalyser(env, ctx, request, corps, cors);
      if (chemin === "/admin/parole/supprimer") return await adminParoleSupprimer(env, request, corps, cors);
      if (chemin === "/admin/parole/fusionner") return await adminParoleFusionner(env, request, corps, cors);
      if (chemin === "/admin/parole/marquer") return await adminParoleMarquer(env, request, corps, cors);
      if (chemin === "/admin/parole/completer") return await adminParoleCompleter(env, request, corps, cors);
      if (chemin === "/admin/parole/mesures") return await adminParoleMesures(env, request, corps, cors);
      if (chemin === "/mur/publier") return await murPublier(env, corps, cors);
      if (chemin === "/mur/lire") return await murLire(env, corps, cors);
      if (chemin === "/mur/bravo") return await murBravo(env, corps, cors);
      if (chemin === "/mur/cacher") return await murCacher(env, corps, cors);
      if (chemin === "/progres/lire") return await progresLire(env, corps, cors);
      if (chemin === "/progres/ecrire") return await progresEcrire(env, corps, cors);
      if (chemin === "/admin/progres") return await adminProgres(env, request, corps, cors);
      if (chemin === "/reponses/envoyer") return await reponsesEnvoyer(env, corps, cors);
      if (chemin === "/reponses/etat") return await reponsesEtat(env, corps, cors);
      if (chemin === "/admin/reponses") return await adminReponses(env, request, corps, cors);
      if (chemin === "/admin/reponses/modifier") return await adminReponsesModifier(env, request, corps, cors);
      if (chemin === "/admin/reponses/relancer") return await adminReponsesRelancer(env, request, corps, cors);
      if (chemin === "/admin/reponses/supprimer") return await adminReponsesSupprimer(env, request, corps, cors);
      if (chemin.startsWith("/am/") || chemin === "/admin/am" || chemin.startsWith("/admin/am/")) {
        const r = await routeAutresMatieres(chemin, env, request, corps, cors, OUTILS_EXAMEN);
        if (r) return r;
      }
      if (chemin.startsWith("/defi/") || chemin === "/admin/defi" || chemin.startsWith("/admin/defi/")) {
        const r = await routeDefis(chemin, env, request, corps, cors, OUTILS_EXAMEN);
        if (r) return r;
      }
      if (chemin.startsWith("/pat/") || chemin === "/admin/pat" || chemin.startsWith("/admin/pat/")) {
        const r = await routePatterns(chemin, env, request, corps, cors, OUTILS_EXAMEN);
        if (r) return r;
      }
      if (chemin.startsWith("/articulation/") || chemin.startsWith("/admin/articulation")) {
        const r = await routeArticulation(chemin, env, request, corps, cors, OUTILS_EXAMEN);
        if (r) return r;
      }
      if (chemin.startsWith("/chinois/") || chemin.startsWith("/admin/chinois")) {
        const r = await routeChinois(chemin, env, request, corps, cors, OUTILS_EXAMEN);
        if (r) return r;
      }
      if (chemin.startsWith("/coreen/") || chemin.startsWith("/admin/coreen")) {
        const r = await routeCoreen(chemin, env, request, corps, cors, OUTILS_EXAMEN);
        if (r) return r;
      }
      if (chemin.startsWith("/examen/") || chemin.startsWith("/admin/examen")) {
        const r = await routeExamen(chemin, env, ctx, request, corps, cors, OUTILS_EXAMEN);
        if (r) return r;
      }
    } catch (e) {
      return json({ erreur: "Erreur du serveur" }, 500, cors);
    }
    return json({ erreur: "Route inconnue" }, 404, cors);
  }
};
var DUREE_JETON_MS = 5 * 60 * 1e3;
var b64url = (u) => btoa(String.fromCharCode(...u)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
var deB64url = (t) => Uint8Array.from(atob(String(t).replace(/-/g, "+").replace(/_/g, "/")), (ch) => ch.charCodeAt(0));
async function cleJeton(env) {
  const k = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("famzak-jeton:" + env.ADMIN_PASSWORD));
  return crypto.subtle.importKey("raw", k, "AES-GCM", false, ["encrypt", "decrypt"]);
}
async function fzJeton(env, c, cors) {
  if (!env.ADMIN_PASSWORD) return json({ erreur: "Jetons indisponibles" }, 503, cors);
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const texte = new TextEncoder().encode(JSON.stringify({ k: c.classe, c: eleve.code, e: Date.now() + DUREE_JETON_MS }));
  const chiffre = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await cleJeton(env), texte));
  const tout = new Uint8Array(iv.length + chiffre.length);
  tout.set(iv);
  tout.set(chiffre, iv.length);
  return json({ ok: true, jeton: b64url(tout) }, 200, cors);
}
async function fzOuvrir(env, c, cors) {
  if (!env.ADMIN_PASSWORD) return json({ erreur: "Jetons indisponibles" }, 503, cors);
  if (typeof c.jeton !== "string" || c.jeton.length > 400) return json({ erreur: "Jeton invalide" }, 400, cors);
  let d;
  try {
    const tout = deB64url(c.jeton);
    const clair = await crypto.subtle.decrypt({ name: "AES-GCM", iv: tout.slice(0, 12) }, await cleJeton(env), tout.slice(12));
    d = JSON.parse(new TextDecoder().decode(clair));
  } catch (e) {
    return json({ erreur: "Jeton invalide" }, 403, cors);
  }
  if (!d || !(d.e > Date.now())) return json({ erreur: "Jeton expir\xE9" }, 403, cors);
  const eleve = await identifier(env, d.k, d.c);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  return json({ ok: true, classe: d.k, code: eleve.code }, 200, cors);
}
async function valider(env, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  if (!ROUTINES.includes(c.routine)) return json({ erreur: "Routine inconnue" }, 400, cors);
  if (reserveeLycee(c.routine, c.classe)) return json({ erreur: "Routine r\xE9serv\xE9e au lyc\xE9e" }, 403, cors);
  const n = Number(c.jour);
  if (!Number.isInteger(n) || n < 1 || n > TOTAUX[c.routine]) return json({ erreur: "Jour invalide" }, 400, cors);
  if (c.routine === "articulation") return json({ erreur: "Ce jour est valid\xE9 par le serveur quand les 12 r\xE9p\xE9titions sont enregistr\xE9es" }, 400, cors);
  if (c.routine === "chinois" || c.routine === "coreen") return json({ erreur: "Ce jour est valid\xE9 par le serveur quand toutes les \xE9preuves sont enregistr\xE9es" }, 400, cors);
  await marquerFait(env, eleve, c.classe, c.routine, n, c.quiz);
  return json({ ok: true, jours: await joursDe(env, eleve.empreinte) }, 200, cors);
}
async function marquerFait(env, eleve, classe, routine, n, quiz) {
  const cle = `fait:${eleve.empreinte}:${routine}:${n}`;
  if (await env.SUIVI.get(cle)) return;
  const v = { code: eleve.code, classe, date: (/* @__PURE__ */ new Date()).toISOString() };
  if (typeof quiz === "string" && /^\d{1,2}\/\d{1,2}$/.test(quiz)) v.quiz = quiz;
  await env.SUIVI.put(cle, JSON.stringify(v));
  try {
    await murApresJourFait(env, eleve, classe, routine, n);
  } catch (e) {
  }
}
async function etatEleve(env, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  return json({ ok: true, jours: await joursDe(env, eleve.empreinte) }, 200, cors);
}
async function joursDe(env, empreinte) {
  const jours = Object.fromEntries(ROUTINES.map((r) => [r, []]));
  for (const nom of await toutesLesCles(env, `fait:${empreinte}:`)) {
    const [, , routine, n] = nom.split(":");
    if (jours[routine]) jours[routine].push(Number(n));
  }
  ROUTINES.forEach((r) => jours[r].sort((a, b) => a - b));
  return jours;
}
var SITES_PROGRES = ["routinesite", "mathsite", "quantumsite", "culturegsite", "iasite", "morphosite"];
var PROGRES_MAX_CLE = 160;
var PROGRES_MAX_VALEUR = 4e3;
var PROGRES_MAX_SITE = 6e4;
async function progresLire(env, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  const progres = {};
  for (const site of SITES_PROGRES) {
    const brut = await env.SUIVI.get(`prog:${eleve.empreinte}:${site}`);
    if (brut) {
      try {
        progres[site] = JSON.parse(brut).valeurs || {};
      } catch (e) {
      }
    }
  }
  const dates = [];
  for (const nom of await toutesLesCles(env, `fait:${eleve.empreinte}:`)) {
    try {
      const v = JSON.parse(await env.SUIVI.get(nom));
      if (v && v.date) dates.push(v.date);
    } catch (e) {
    }
  }
  return json({ ok: true, progres, dates: dates.sort(), prenom: await prenomDe(env, c.classe, eleve.code) }, 200, cors);
}
async function progresEcrire(env, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  if (!SITES_PROGRES.includes(c.site)) return json({ erreur: "Site inconnu" }, 400, cors);
  if (!c.valeurs || typeof c.valeurs !== "object" || Array.isArray(c.valeurs)) return json({ erreur: "Valeurs invalides" }, 400, cors);
  const cle = `prog:${eleve.empreinte}:${c.site}`;
  let actuel = {};
  try {
    actuel = (JSON.parse(await env.SUIVI.get(cle)) || {}).valeurs || {};
  } catch (e) {
  }
  for (const [k, v] of Object.entries(c.valeurs)) {
    if (typeof k !== "string" || !k || k.length > PROGRES_MAX_CLE) return json({ erreur: "Cl\xE9 invalide" }, 400, cors);
    if (v === null) {
      delete actuel[k];
      continue;
    }
    if (JSON.stringify(v).length > PROGRES_MAX_VALEUR) return json({ erreur: "Valeur trop longue" }, 400, cors);
    actuel[k] = v;
  }
  const texte = JSON.stringify({ code: eleve.code, classe: c.classe, maj: (/* @__PURE__ */ new Date()).toISOString(), valeurs: actuel });
  if (texte.length > PROGRES_MAX_SITE) return json({ erreur: "Progression trop volumineuse" }, 400, cors);
  await env.SUIVI.put(cle, texte);
  return json({ ok: true }, 200, cors);
}
async function adminProgres(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const eleves = {};
  for (const nom of await toutesLesCles(env, "prog:")) {
    const [, empreinte, site] = nom.split(":");
    let v = null;
    try {
      v = JSON.parse(await env.SUIVI.get(nom));
    } catch (e2) {
    }
    if (!v) continue;
    const e = eleves[empreinte] || (eleves[empreinte] = { empreinte, code: v.code, classe: v.classe, sites: {} });
    e.sites[site] = { maj: v.maj, valeurs: v.valeurs };
  }
  return json({ ok: true, eleves: await avecPrenoms(env, Object.values(eleves)) }, 200, cors);
}
async function adminEtat(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const eleves = {};
  for (const nom of await toutesLesCles(env, "fait:")) {
    const [, empreinte, routine, n] = nom.split(":");
    const valeur = JSON.parse(await env.SUIVI.get(nom) || "null");
    if (!valeur) continue;
    const e = eleves[empreinte] || (eleves[empreinte] = { empreinte, code: valeur.code, classe: valeur.classe, jours: Object.fromEntries(ROUTINES.map((r) => [r, []])) });
    if (e.jours[routine]) e.jours[routine].push({ n: Number(n), date: valeur.date, ...valeur.quiz ? { quiz: valeur.quiz } : {} });
  }
  const liste = (await avecPrenoms(env, Object.values(eleves))).sort((a, b) => a.classe.localeCompare(b.classe) || String(a.prenom || a.code).localeCompare(String(b.prenom || b.code)));
  liste.forEach((e) => ROUTINES.forEach((r) => e.jours[r].sort((x, y) => x.n - y.n)));
  return json({ ok: true, eleves: liste }, 200, cors);
}
async function adminReinitialiser4(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.empreinte !== "string" || !/^[0-9a-f]{64}$/.test(c.empreinte)) return json({ erreur: "\xC9l\xE8ve invalide" }, 400, cors);
  if (!ROUTINES.includes(c.routine)) return json({ erreur: "Routine inconnue" }, 400, cors);
  if (c.routine === "parole") return json({ erreur: "Pour la fluidit\xE9 verbale, utilisez /admin/parole/reinitialiser (choix de conserver ou non les audios)" }, 400, cors);
  if (c.routine === "articulation") return json({ erreur: "Pour cette routine, utilisez /admin/articulation/reinitialiser" }, 400, cors);
  if (c.routine === "chinois" || c.routine === "coreen") return json({ erreur: `Pour cette routine, utilisez /admin/${c.routine}/reinitialiser` }, 400, cors);
  let supprimes = 0;
  if (c.jour === "tous") {
    for (const nom of await toutesLesCles(env, `fait:${c.empreinte}:${c.routine}:`)) {
      await env.SUIVI.delete(nom);
      supprimes++;
    }
  } else {
    const n = Number(c.jour);
    if (!Number.isInteger(n) || n < 1 || n > TOTAUX[c.routine]) return json({ erreur: "Jour invalide" }, 400, cors);
    const cle = `fait:${c.empreinte}:${c.routine}:${n}`;
    if (await env.SUIVI.get(cle)) {
      await env.SUIVI.delete(cle);
      supprimes = 1;
    }
  }
  return json({ ok: true, supprimes }, 200, cors);
}
var MAX_SEANCES3 = 300;
var CLE_SEANCE = /^parole:[0-9a-f]{64}:\d{1,3}:\d{10,14}$/;
var texteBorne = (s, max) => typeof s === "string" ? s.slice(0, max) : "";
var nombreOuNull = (x) => x === null || x === "" || x === void 0 || !Number.isFinite(Number(x)) ? null : Math.round(Number(x) * 100) / 100;
function notesValides2(n) {
  if (!n || typeof n !== "object") return null;
  const sortie = {};
  for (const ex of Object.keys(CRITERES)) {
    sortie[ex] = {};
    for (const [c, max] of Object.entries(CRITERES[ex])) {
      const v = nombreOuNull(n[ex] && n[ex][c]);
      sortie[ex][c] = v === null ? null : Math.min(max, Math.max(0, v));
    }
  }
  return sortie;
}
function exerciceValide(e) {
  if (!e || typeof e !== "object") return null;
  const s = {
    texte: texteBorne(e.texte, 6e3),
    aParle: e.aParle === true,
    reconnue: e.reconnue === true,
    motImpose: typeof e.motImpose === "boolean" ? e.motImpose : null,
    motCle: texteBorne(e.motCle, 40)
  };
  for (const k of ["duree", "mots", "differents", "delai", "silenceFinal", "pauses", "blancs", "plusLongue", "totalPauses", "debit", "hauteurSt", "tendanceDb", "remplissage"]) s[k] = nombreOuNull(e[k]);
  s.auto = e.auto && typeof e.auto === "object" ? Object.fromEntries(Object.entries(e.auto).slice(0, 8).map(([k, v]) => [k.slice(0, 20), nombreOuNull(v)])) : {};
  return s;
}
async function paroleEnregistrer(env, ctx, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  const jour = Number(c.jour);
  if (!Number.isInteger(jour) || jour < 1 || jour > 100) return json({ erreur: "Jour invalide" }, 400, cors);
  if (typeof c.seance !== "string" || !/^\d{10,14}$/.test(c.seance)) return json({ erreur: "S\xE9ance invalide" }, 400, cors);
  const cle = `parole:${eleve.empreinte}:${jour}:${c.seance}`;
  const ancien = JSON.parse(await env.SUIVI.get(cle) || "null");
  if (!ancien && (await toutesLesCles(env, `parole:${eleve.empreinte}:`)).length >= MAX_SEANCES3) return json({ erreur: "Trop de s\xE9ances enregistr\xE9es" }, 429, cors);
  const maintenant = (/* @__PURE__ */ new Date()).toISOString();
  const valeur = {
    code: eleve.code,
    classe: c.classe,
    jour,
    seance: c.seance,
    date: ancien ? ancien.date : maintenant,
    maj: maintenant,
    // un exercice absent de l'envoi garde sa version déjà enregistrée : après un rafraîchissement de la page, la séance reprise
    // n'envoie que l'exercice refait sur place, sans effacer l'autre (« Recommencer » ouvre toujours une nouvelle séance)
    bilan: texteBorne(c.bilan, 8e3) || (ancien ? ancien.bilan || "" : ""),
    ex1: exerciceValide(c.ex1) || (ancien ? ancien.ex1 || null : null),
    ex2: exerciceValide(c.ex2) || (ancien ? ancien.ex2 || null : null),
    notes: ancien ? ancien.notes : null,
    retour: ancien ? ancien.retour : "",
    audios: ancien ? ancien.audios || [] : []
  };
  if (ancien) {
    if (ancien.notesAuto) valeur.notesAuto = ancien.notesAuto;
    if (ancien.analyse) valeur.analyse = ancien.analyse;
    if (ancien.corrections) valeur.corrections = ancien.corrections;
    if (ancien.notesLe) valeur.notesLe = ancien.notesLe;
  }
  let lancer = false;
  if (env.AI && (valeur.ex1 || valeur.ex2)) {
    const sig = signature(valeur), a = valeur.analyse;
    if (!a || a.sig !== sig) {
      const nb = (a && a.nb || 0) + 1;
      if (nb > MAX_ANALYSES_SEANCE) valeur.analyse = { ...a || {}, sig, statut: "plafond", nb: nb - 1 };
      else if (!await reserverAnalyse(env, eleve.empreinte)) valeur.analyse = { ...a || {}, sig, statut: "plafond", nb: nb - 1 };
      else {
        valeur.analyse = { ...a || {}, sig, statut: "en_cours", nb, debut: maintenant };
        lancer = true;
      }
    }
  }
  await env.SUIVI.put(cle, JSON.stringify(valeur));
  if (lancer) arrierePlan(ctx, lancerAnalyse(env, cle));
  return json({ ok: true, analyse: valeur.analyse ? valeur.analyse.statut : null }, 200, cors);
}
var MAX_AUDIO_BASE64 = 45e5;
var TYPES_AUDIO = { "audio/webm": "webm", "audio/ogg": "ogg", "audio/mp4": "m4a", "audio/mpeg": "mp3" };
function appelGitHub(env, methode, chemin, corps, accept = "application/vnd.github+json") {
  return fetch("https://api.github.com" + chemin, {
    method: methode,
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      "User-Agent": "routinesite-suivi",
      Accept: accept,
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json"
    },
    body: corps ? JSON.stringify(corps) : void 0
  });
}
async function depotPrive(env, depot) {
  const cle = `audio:prive:${depot}`;
  if (await env.SUIVI.get(cle)) return true;
  const r = await appelGitHub(env, "GET", `/repos/${depot}`);
  if (!r.ok) return false;
  const d = await r.json().catch(() => ({}));
  if (d.private !== true) return false;
  await env.SUIVI.put(cle, "1", { expirationTtl: 60 });
  return true;
}
async function paroleAudio(env, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  const jour = Number(c.jour);
  if (!Number.isInteger(jour) || jour < 1 || jour > 100) return json({ erreur: "Jour invalide" }, 400, cors);
  if (typeof c.seance !== "string" || !/^\d{10,14}$/.test(c.seance)) return json({ erreur: "S\xE9ance invalide" }, 400, cors);
  if (c.exo !== "ex1" && c.exo !== "ex2") return json({ erreur: "Exercice invalide" }, 400, cors);
  const ext = TYPES_AUDIO[String(c.mime || "").split(";")[0].trim().toLowerCase()];
  if (!ext) return json({ erreur: "Format audio non accept\xE9" }, 400, cors);
  if (typeof c.audio !== "string" || c.audio.length < 100 || !/^[A-Za-z0-9+/]+={0,2}$/.test(c.audio)) return json({ erreur: "Audio invalide" }, 400, cors);
  if (c.audio.length > MAX_AUDIO_BASE64) return json({ erreur: "Enregistrement trop volumineux" }, 413, cors);
  const depot = env.AUDIO_REPO || "";
  if (!env.GITHUB_TOKEN || !/^[\w.-]+\/[\w.-]+$/.test(depot)) return json({ erreur: "Archivage audio non configur\xE9" }, 503, cors);
  if (!await depotPrive(env, depot)) return json({ erreur: "Archivage refus\xE9 : le d\xE9p\xF4t d'archive doit exister et \xEAtre priv\xE9" }, 503, cors);
  const maintenant = /* @__PURE__ */ new Date();
  const horodatage = maintenant.toISOString().replace(/[-:]/g, "").slice(0, 15);
  const chemin = `audio/${c.classe}/${eleve.code}/jour-${String(jour).padStart(3, "0")}/${c.seance}-${c.exo}-${horodatage}.${ext}`;
  const r = await appelGitHub(env, "PUT", `/repos/${depot}/contents/${chemin}`, {
    message: `Audio ${await nomAffiche(env, c.classe, eleve.code)} jour ${jour} ${c.exo}`,
    content: c.audio,
    ...env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {}
  });
  if (!r.ok) return json({ erreur: `D\xE9p\xF4t d'archive : refus de GitHub (${r.status})` }, 502, cors);
  const cleSeance = `parole:${eleve.empreinte}:${jour}:${c.seance}`;
  const v = JSON.parse(await env.SUIVI.get(cleSeance) || "null");
  if (v) {
    v.audios = [...(v.audios || []).slice(-19), { exo: c.exo, depot, chemin, date: maintenant.toISOString(), taille: Math.floor(c.audio.length * 3 / 4), duree: nombreOuNull(c.duree) }];
    await env.SUIVI.put(cleSeance, JSON.stringify(v));
  }
  return json({ ok: true, chemin }, 200, cors);
}
var CHEMIN_ARCHIVE = /^(?:audio|articulation|chinois|coreen)\/(5e|seconde|famille)\/[A-Z0-9]{6,20}\/jour-\d{3}\/[\w.-]+\.(webm|ogg|m4a|mp3|json)$/;
var TYPES_SERVIS = { webm: "audio/webm", ogg: "audio/ogg", m4a: "audio/mp4", mp3: "audio/mpeg", json: "application/json" };
async function archiveUtilisable(env, cors) {
  const depot = env.AUDIO_REPO || "";
  if (!env.GITHUB_TOKEN || !/^[\w.-]+\/[\w.-]+$/.test(depot)) return { refus: json({ erreur: "Archive audio non configur\xE9e" }, 503, cors) };
  if (!await depotPrive(env, depot)) return { refus: json({ erreur: "Archive audio inaccessible : le d\xE9p\xF4t doit exister et \xEAtre priv\xE9" }, 503, cors) };
  return { depot };
}
var parametreBranche = (env) => env.AUDIO_BRANCH ? `?ref=${encodeURIComponent(env.AUDIO_BRANCH)}` : "";
async function adminParoleArchive(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const a = await archiveUtilisable(env, cors);
  if (a.refus) return a.refus;
  const r = await appelGitHub(env, "GET", `/repos/${a.depot}/git/trees/${encodeURIComponent(env.AUDIO_BRANCH || "HEAD")}?recursive=1`);
  if (r.status === 404 || r.status === 409) return json({ ok: true, fichiers: [], tronque: false }, 200, cors);
  if (!r.ok) return json({ erreur: `Archive : refus de GitHub (${r.status})` }, 502, cors);
  const d = await r.json().catch(() => ({}));
  const fichiers = (d.tree || []).filter((x) => x.type === "blob" && x.path.startsWith("audio/") && CHEMIN_ARCHIVE.test(x.path)).map((x) => {
    const [, classe, code, jour, nom] = x.path.split("/");
    return { chemin: x.path, classe, code, jour: Number(jour.slice(5)), nom, taille: x.size || 0 };
  });
  return json({ ok: true, fichiers: await avecPrenoms(env, fichiers), tronque: !!d.truncated }, 200, cors);
}
async function adminParoleAudio(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.chemin !== "string" || !CHEMIN_ARCHIVE.test(c.chemin)) return json({ erreur: "Fichier invalide" }, 400, cors);
  const a = await archiveUtilisable(env, cors);
  if (a.refus) return a.refus;
  const r = await appelGitHub(env, "GET", `/repos/${a.depot}/contents/${c.chemin}${parametreBranche(env)}`, null, "application/vnd.github.raw+json");
  if (r.status === 404) return json({ erreur: "Fichier introuvable dans l'archive" }, 404, cors);
  if (!r.ok) return json({ erreur: `Archive : refus de GitHub (${r.status})` }, 502, cors);
  const ext = c.chemin.split(".").pop();
  return new Response(r.body, { status: 200, headers: { "Content-Type": TYPES_SERVIS[ext] || "application/octet-stream", "Cache-Control": "no-store", ...cors } });
}
var MAX_SUPPRESSIONS = 200;
var versBase64 = (texte) => {
  let s = "";
  new TextEncoder().encode(texte).forEach((b) => {
    s += String.fromCharCode(b);
  });
  return btoa(s);
};
async function listerDossier(env, depot, chemin) {
  const r = await appelGitHub(env, "GET", `/repos/${depot}/contents/${chemin}${parametreBranche(env)}`);
  if (r.status === 404) return [];
  if (!r.ok) throw new Error(`GitHub ${r.status}`);
  const d = await r.json();
  return Array.isArray(d) ? d : [d];
}
async function purgerDossier(env, depot, chemin, compteur, profondeur = 0) {
  for (const e of await listerDossier(env, depot, chemin)) {
    if (typeof e.path !== "string" || !e.path.startsWith("audio/")) continue;
    if (e.type === "dir") {
      if (profondeur < 3) await purgerDossier(env, depot, e.path, compteur, profondeur + 1);
      continue;
    }
    if (e.type !== "file") continue;
    if (compteur.n >= MAX_SUPPRESSIONS) throw new Error("trop de fichiers \xE0 supprimer en une fois");
    const r = await appelGitHub(env, "DELETE", `/repos/${depot}/contents/${e.path}`, { message: `Suppression audio (remise \xE0 z\xE9ro) ${e.path}`, sha: e.sha, ...env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {} });
    if (!r.ok) throw new Error(`GitHub ${r.status}`);
    compteur.n++;
  }
}
async function adminParoleReinitialiser(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.empreinte !== "string" || !/^[0-9a-f]{64}$/.test(c.empreinte)) return json({ erreur: "\xC9l\xE8ve invalide" }, 400, cors);
  if (c.audios !== "garder" && c.audios !== "supprimer") return json({ erreur: "Pr\xE9cisez s'il faut garder ou supprimer les audios" }, 400, cors);
  const tous = c.jour === "tous", n = Number(c.jour);
  if (!tous && (!Number.isInteger(n) || n < 1 || n > 100)) return json({ erreur: "Jour invalide" }, 400, cors);
  const clesSeances = await toutesLesCles(env, tous ? `parole:${c.empreinte}:` : `parole:${c.empreinte}:${n}:`);
  const clesFait = (await toutesLesCles(env, `fait:${c.empreinte}:parole:`)).filter((k) => tous || k === `fait:${c.empreinte}:parole:${n}`);
  const seances = [];
  for (const k of clesSeances) {
    const v = JSON.parse(await env.SUIVI.get(k) || "null");
    if (v) seances.push(v);
  }
  let ident = seances[0] ? { classe: seances[0].classe, code: seances[0].code } : null;
  if (!ident && clesFait[0]) {
    const v = JSON.parse(await env.SUIVI.get(clesFait[0]) || "null");
    if (v) ident = { classe: v.classe, code: v.code };
  }
  const nbReferences = seances.reduce((s, x) => s + (x.audios || []).length, 0);
  const rapport = { seances: clesSeances.length, joursRemis: clesFait.length, audiosSupprimes: 0, audiosConserves: nbReferences, instantanes: [] };
  const a = env.GITHUB_TOKEN && env.AUDIO_REPO && ident ? await archiveUtilisable(env, cors) : { refus: null, depot: null };
  if (a.refus && nbReferences) return a.refus;
  if (a.depot) {
    try {
      if (c.audios === "supprimer") {
        const compteur = { n: 0 };
        const dossiers = tous ? [`audio/${ident.classe}/${ident.code}`] : [`audio/${ident.classe}/${ident.code}/jour-${String(n).padStart(3, "0")}`];
        for (const d of dossiers) await purgerDossier(env, a.depot, d, compteur);
        rapport.audiosSupprimes = compteur.n;
        rapport.audiosConserves = 0;
      } else if (nbReferences) {
        const parJour = {};
        seances.forEach((s) => {
          (parJour[s.jour] = parJour[s.jour] || []).push(s);
        });
        const horodatage = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").slice(0, 15);
        for (const [jour, liste] of Object.entries(parJour)) {
          if (!liste.some((s) => (s.audios || []).length)) continue;
          const chemin = `audio/${ident.classe}/${ident.code}/jour-${String(jour).padStart(3, "0")}/reinitialisation-${horodatage}.json`;
          const contenu = JSON.stringify({ reinitialiseLe: (/* @__PURE__ */ new Date()).toISOString(), classe: ident.classe, code: ident.code, jour: Number(jour), seances: liste }, null, 2);
          const r = await appelGitHub(env, "PUT", `/repos/${a.depot}/contents/${chemin}`, { message: `Sauvegarde avant remise \xE0 z\xE9ro ${await nomAffiche(env, ident.classe, ident.code)} jour ${jour}`, content: versBase64(contenu), ...env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {} });
          if (!r.ok) throw new Error(`GitHub ${r.status}`);
          rapport.instantanes.push(chemin);
        }
      }
    } catch (e) {
      return json({ erreur: `Remise \xE0 z\xE9ro interrompue, rien n'a \xE9t\xE9 effac\xE9 c\xF4t\xE9 suivi : ${e.message}` }, 502, cors);
    }
  }
  for (const k of clesSeances) await env.SUIVI.delete(k);
  for (const k of clesFait) await env.SUIVI.delete(k);
  return json({ ok: true, ...rapport }, 200, cors);
}
var MAX_ANALYSES_SEANCE = 8;
var MAX_ANALYSES_JOUR = 30;
var BLOCAGE_ANALYSE_MS = 9e4;
var arrierePlan = (ctx, promesse) => {
  const p = promesse.catch(() => {
  });
  if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(p);
};
async function reserverAnalyse(env, empreinte) {
  const cle = `analyses:${empreinte}:${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`;
  const n = Number(await env.SUIVI.get(cle)) || 0;
  if (n >= MAX_ANALYSES_JOUR) return false;
  await env.SUIVI.put(cle, String(n + 1), { expirationTtl: 172800 });
  return true;
}
async function lancerAnalyse(env, cle) {
  const s0 = JSON.parse(await env.SUIVI.get(cle) || "null");
  if (!s0) return;
  const sig = signature(s0);
  const historique = (await seancesDe4(env, `parole:${cle.split(":")[1]}:`)).filter((x) => x.cle !== cle && (x.ex1 || x.ex2)).sort((a, b) => String(a.date).localeCompare(String(b.date)));
  let resultat;
  try {
    resultat = await analyserSeance(env, s0, historique);
  } catch (e) {
    resultat = { analyse: { statut: "echec", erreur: String(e && e.message || e).slice(0, 200) }, notesAuto: null };
  }
  const s1 = JSON.parse(await env.SUIVI.get(cle) || "null");
  if (!s1 || signature(s1) !== sig) return;
  s1.analyse = { ...resultat.analyse, sig, nb: s1.analyse && s1.analyse.nb || 1, le: (/* @__PURE__ */ new Date()).toISOString() };
  if (resultat.notesAuto) s1.notesAuto = resultat.notesAuto;
  await env.SUIVI.put(cle, JSON.stringify(s1));
}
async function relancer(env, ctx, cle, { force, cors }) {
  if (!env.AI) return json({ erreur: "Analyse automatique non activ\xE9e sur le Worker (binding AI absent)" }, 503, cors);
  const v = JSON.parse(await env.SUIVI.get(cle) || "null");
  if (!v || !(v.ex1 || v.ex2)) return json({ erreur: "S\xE9ance introuvable" }, 404, cors);
  const a = v.analyse || {};
  if (a.statut === "en_cours" && Date.now() - Date.parse(a.debut || 0) < BLOCAGE_ANALYSE_MS) return json({ ok: true, statut: "en_cours" }, 200, cors);
  if (!force) {
    if (a.statut === "ok" && a.sig === signature(v)) return json({ ok: true, statut: "ok" }, 200, cors);
    if ((a.nb || 0) >= MAX_ANALYSES_SEANCE) return json({ erreur: "Nombre maximal d'analyses atteint pour cette s\xE9ance : demande \xE0 ton enseignant" }, 429, cors);
    if (!await reserverAnalyse(env, cle.split(":")[1])) return json({ erreur: "Limite d'analyses atteinte pour aujourd'hui : r\xE9essaie demain" }, 429, cors);
  }
  v.analyse = { ...a, sig: signature(v), statut: "en_cours", nb: force ? 1 : (a.nb || 0) + 1, debut: (/* @__PURE__ */ new Date()).toISOString() };
  await env.SUIVI.put(cle, JSON.stringify(v));
  arrierePlan(ctx, lancerAnalyse(env, cle));
  return json({ ok: true, statut: "en_cours" }, 200, cors);
}
async function paroleAnalyser(env, ctx, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  const jour = Number(c.jour);
  if (!Number.isInteger(jour) || jour < 1 || jour > 100) return json({ erreur: "Jour invalide" }, 400, cors);
  if (typeof c.seance !== "string" || !/^\d{10,14}$/.test(c.seance)) return json({ erreur: "S\xE9ance invalide" }, 400, cors);
  return relancer(env, ctx, `parole:${eleve.empreinte}:${jour}:${c.seance}`, { force: false, cors });
}
async function adminParoleAnalyser(env, ctx, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_SEANCE.test(c.cle)) return json({ erreur: "S\xE9ance invalide" }, 400, cors);
  return relancer(env, ctx, c.cle, { force: true, cors });
}
async function seancesDe4(env, prefixe) {
  const liste = [];
  for (const nom of await toutesLesCles(env, prefixe)) {
    const v = JSON.parse(await env.SUIVI.get(nom) || "null");
    if (v) liste.push({ cle: nom, ...v });
  }
  return liste.sort((a, b) => String(a.date).localeCompare(String(b.date)));
}
async function paroleEtat(env, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  const seances = (await seancesDe4(env, `parole:${eleve.empreinte}:`)).map(({ cle, bilan, audios, corrections, retoursAvantFusion, analyse, ...reste }) => {
    if (analyse) {
      const { indices, erreurEmbeddings, erreur, verifier: verifier3, sig, ...visible } = analyse;
      reste.analyse = visible;
    }
    return reste;
  });
  return json({ ok: true, seances, analyseActive: !!env.AI }, 200, cors);
}
async function adminParole(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  return json({ ok: true, seances: await avecPrenoms(env, await seancesDe4(env, "parole:")) }, 200, cors);
}
async function adminParoleNoter(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_SEANCE.test(c.cle)) return json({ erreur: "S\xE9ance invalide" }, 400, cors);
  const v = JSON.parse(await env.SUIVI.get(c.cle) || "null");
  if (!v) return json({ erreur: "S\xE9ance introuvable" }, 404, cors);
  v.notes = notesValides2(c.notes);
  v.corrections = [];
  if (v.notesAuto) for (const ex of Object.keys(CRITERES)) for (const cr of Object.keys(CRITERES[ex])) {
    const a = v.notesAuto[ex] && v.notesAuto[ex][cr], f = v.notes && v.notes[ex] && v.notes[ex][cr];
    if (a != null && f != null && a !== f) v.corrections.push({ ex, critere: cr, auto: a, final: f });
  }
  v.retour = texteBorne(c.retour, 8e3);
  v.notesLe = (/* @__PURE__ */ new Date()).toISOString();
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return json({ ok: true, notes: v.notes }, 200, cors);
}
async function adminParoleSupprimer(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_SEANCE.test(c.cle)) return json({ erreur: "S\xE9ance invalide" }, 400, cors);
  const existe = !!await env.SUIVI.get(c.cle);
  if (existe) await env.SUIVI.delete(c.cle);
  return json({ ok: true, supprimees: existe ? 1 : 0 }, 200, cors);
}
async function marquerJourParole(env, empreinte, jour, v) {
  if (!(v && v.ex1 && v.ex2)) return false;
  const cleFait = `fait:${empreinte}:parole:${jour}`;
  if (await env.SUIVI.get(cleFait)) return false;
  await env.SUIVI.put(cleFait, JSON.stringify({ code: v.code, classe: v.classe, date: v.date || (/* @__PURE__ */ new Date()).toISOString() }));
  try {
    await murApresJourFait(env, { empreinte, code: v.code }, v.classe, "parole", jour);
  } catch (e) {
  }
  return true;
}
async function seancesDeEnParallele(env, prefixe) {
  const noms = await toutesLesCles(env, prefixe);
  const valeurs = await Promise.all(noms.map((n) => env.SUIVI.get(n)));
  return noms.map((n, i) => {
    const v = JSON.parse(valeurs[i] || "null");
    return v ? { cle: n, ...v } : null;
  }).filter(Boolean);
}
async function adminParoleMarquer(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_SEANCE.test(c.cle)) return json({ erreur: "S\xE9ance invalide" }, 400, cors);
  const v = JSON.parse(await env.SUIVI.get(c.cle) || "null");
  if (!v) return json({ erreur: "S\xE9ance introuvable" }, 404, cors);
  if (!(v.ex1 && v.ex2)) return json({ erreur: "La s\xE9ance n'a pas ses deux exercices" }, 409, cors);
  const [, empreinte, jour] = c.cle.split(":");
  return json({ ok: true, jourFait: await marquerJourParole(env, empreinte, Number(jour), v) }, 200, cors);
}
var MESURES_VOIX = ["aParle", "duree", "delai", "silenceFinal", "pauses", "blancs", "plusLongue", "totalPauses", "debit", "hauteurSt", "tendanceDb"];
async function adminParoleMesures(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_SEANCE.test(c.cle)) return json({ erreur: "S\xE9ance invalide" }, 400, cors);
  if (c.exo !== "ex1" && c.exo !== "ex2") return json({ erreur: "Exercice invalide" }, 400, cors);
  const v = JSON.parse(await env.SUIVI.get(c.cle) || "null");
  if (!v || !v[c.exo]) return json({ erreur: "Exercice introuvable" }, 404, cors);
  if (v.analyse && v.analyse.statut === "en_cours") return json({ erreur: "Une analyse est en cours : r\xE9essayez dans une minute" }, 409, cors);
  const neuf = exerciceValide(c.exercice);
  if (!neuf || !neuf.aParle) return json({ erreur: "Mesures de l'exercice manquantes" }, 400, cors);
  const avant = v[c.exo];
  v[c.exo] = {
    ...avant,
    ...Object.fromEntries(MESURES_VOIX.map((k) => [k, neuf[k]])),
    auto: neuf.auto,
    remesure: (/* @__PURE__ */ new Date()).toISOString(),
    mesuresAvant: Object.fromEntries([...MESURES_VOIX, "auto"].map((k) => [k, avant[k]]))
  };
  v.maj = v[c.exo].remesure;
  const notesAvant = JSON.stringify(v.notesAuto || null);
  if (v.notesAuto && v.notesAuto[c.exo]) {
    const n = { ...v.notesAuto[c.exo] };
    for (const [k, x] of Object.entries(neuf.auto)) if (x !== null && CRITERES[c.exo][k]) n[k] = Math.min(CRITERES[c.exo][k], Math.max(0, x));
    const juge = c.exo === "ex1" ? "liens" : "structure";
    if (!avant.aParle) n[juge] = null;
    v.notesAuto = { ...v.notesAuto, [c.exo]: n };
  }
  if (v.analyse) {
    v.analyse = { ...v.analyse, sig: signature(v) };
    if (!v.notes && v.notesAuto && JSON.stringify(v.notesAuto) !== notesAvant) {
      const historique = (await seancesDeEnParallele(env, `parole:${c.cle.split(":")[1]}:`)).filter((x) => x.cle !== c.cle && (x.ex1 || x.ex2) && String(x.date) < String(v.date));
      v.analyse.retour = retourFusion(v, v.notesAuto, [v.analyse], historique) + `

${c.exo === "ex1" ? "L'exercice 1" : "L'exercice 2"} a \xE9t\xE9 remesur\xE9 \xE0 partir de ton enregistrement.`;
    }
  }
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return json({ ok: true, notesAuto: v.notesAuto || null }, 200, cors);
}
async function adminParoleCompleter(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_SEANCE.test(c.cle)) return json({ erreur: "S\xE9ance invalide" }, 400, cors);
  if (c.exo !== "ex1" && c.exo !== "ex2") return json({ erreur: "Exercice invalide" }, 400, cors);
  const v = JSON.parse(await env.SUIVI.get(c.cle) || "null");
  if (!v) return json({ erreur: "S\xE9ance introuvable" }, 404, cors);
  if (v[c.exo]) return json({ erreur: "Cet exercice est d\xE9j\xE0 dans la s\xE9ance" }, 409, cors);
  if (v.analyse && v.analyse.statut === "en_cours") return json({ erreur: "Une analyse est en cours : r\xE9essayez dans une minute" }, 409, cors);
  const ex = exerciceValide(c.exercice);
  if (!ex || !ex.aParle) return json({ erreur: "Mesures de l'exercice manquantes" }, 400, cors);
  const n = notesValides2({ [c.exo]: c.notes || {} });
  if (totalExercice(c.exo, n[c.exo]) == null) return json({ erreur: "Toutes les notes de l'exercice ajout\xE9 sont n\xE9cessaires" }, 400, cors);
  const autre = c.exo === "ex1" ? "ex2" : "ex1";
  ex.ajoutEnseignant = (/* @__PURE__ */ new Date()).toISOString();
  v[c.exo] = ex;
  const avant = v.notes || v.notesAuto || null;
  const vide = (e) => Object.fromEntries(Object.keys(CRITERES[e]).map((k) => [k, null]));
  v.notes = { [c.exo]: n[c.exo], [autre]: avant && avant[autre] ? avant[autre] : vide(autre) };
  v.notesLe = (/* @__PURE__ */ new Date()).toISOString();
  v.maj = v.notesLe;
  const a = v.analyse || null;
  const historique = (await seancesDeEnParallele(env, `parole:${c.cle.split(":")[1]}:`)).filter((x) => x.cle !== c.cle && (x.ex1 || x.ex2) && String(x.date) < String(v.date));
  v.analyse = { ...a || { statut: "estimation", nb: 1 }, sig: signature(v), completee: { exo: c.exo, le: v.notesLe } };
  v.analyse.retour = retourFusion(v, v.notes, [a], historique) + `

${c.exo === "ex1" ? "L'exercice 1" : "L'exercice 2"} n'\xE9tait pas arriv\xE9 sur le site (coupure de connexion) : ton enseignant l'a r\xE9\xE9cout\xE9 et not\xE9 \xE0 partir de ton enregistrement.`;
  if (v.retour) {
    v.retoursAvantFusion = [...v.retoursAvantFusion || [], v.retour.slice(0, 8e3)];
    v.retour = "";
  }
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  const [, empreinte, jour] = c.cle.split(":");
  return json({ ok: true, notes: v.notes, jourFait: await marquerJourParole(env, empreinte, Number(jour), v) }, 200, cors);
}
async function adminParoleFusionner(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const cles = Array.isArray(c.cles) ? c.cles : [];
  if (cles.length !== 2 || cles[0] === cles[1] || !cles.every((k) => typeof k === "string" && CLE_SEANCE.test(k))) return json({ erreur: "Deux s\xE9ances diff\xE9rentes attendues" }, 400, cors);
  const [p0, p1] = cles.map((k) => k.split(":"));
  if (p0[1] !== p1[1] || p0[2] !== p1[2]) return json({ erreur: "Les deux s\xE9ances doivent \xEAtre du m\xEAme \xE9l\xE8ve et du m\xEAme jour" }, 400, cors);
  const lues = [];
  for (const k of cles) {
    const v2 = JSON.parse(await env.SUIVI.get(k) || "null");
    if (!v2) return json({ erreur: "S\xE9ance introuvable" }, 404, cors);
    lues.push({ cle: k, ...v2 });
  }
  if (lues.some((s) => s.analyse && s.analyse.statut === "en_cours")) return json({ erreur: "Une analyse est en cours : r\xE9essayez dans une minute" }, 409, cors);
  lues.sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const [avant, apres] = lues;
  if (["ex1", "ex2"].some((ex) => avant[ex] && apres[ex])) return json({ erreur: "Les deux s\xE9ances contiennent le m\xEAme exercice : impossible de les r\xE9unir sans en perdre un" }, 409, cors);
  const source = (ex) => avant[ex] ? avant : apres[ex] ? apres : null;
  const notesDe = (s, quel) => s && s[quel] ? s[quel] : null;
  const v = { ...apres };
  delete v.cle;
  v.date = avant.date;
  v.maj = (/* @__PURE__ */ new Date()).toISOString();
  v.bilan = [avant.bilan, apres.bilan].filter(Boolean).join("\n\n").slice(0, 8e3);
  const effectives = {}, auto = {}, validees = {};
  let toutesValidees = true;
  for (const ex of ["ex1", "ex2"]) {
    const s = source(ex);
    v[ex] = s ? s[ex] : null;
    const na = notesDe(s, "notesAuto"), nv = notesDe(s, "notes");
    auto[ex] = na && na[ex] ? na[ex] : null;
    validees[ex] = nv && nv[ex] ? nv[ex] : null;
    effectives[ex] = validees[ex] || auto[ex];
    if (s && !nv) toutesValidees = false;
  }
  const vide = (ex) => Object.fromEntries(Object.keys(CRITERES[ex]).map((k) => [k, null]));
  v.notesAuto = auto.ex1 || auto.ex2 ? { ex1: auto.ex1 || vide("ex1"), ex2: auto.ex2 || vide("ex2") } : null;
  if (!v.notesAuto) delete v.notesAuto;
  v.notes = toutesValidees ? { ex1: effectives.ex1 || vide("ex1"), ex2: effectives.ex2 || vide("ex2") } : null;
  v.corrections = [...avant.corrections || [], ...apres.corrections || []];
  if (!v.notes) delete v.notesLe;
  v.audios = [...avant.audios || [], ...apres.audios || []].sort((a, b) => String(a.date).localeCompare(String(b.date))).slice(-20);
  const a1 = (source("ex1") || {}).analyse || null, a2 = (source("ex2") || {}).analyse || null;
  const historique = (await seancesDeEnParallele(env, `parole:${p0[1]}:`)).filter((x) => !cles.includes(x.cle) && (x.ex1 || x.ex2) && String(x.date) < String(v.date));
  const notesRetour = { ex1: effectives.ex1 || vide("ex1"), ex2: effectives.ex2 || vide("ex2") };
  const statuts = [a1, a2].filter(Boolean).map((a) => a.statut);
  v.analyse = {
    statut: statuts.length && statuts.every((x) => x === "ok") ? "ok" : statuts.includes("echec") ? "echec" : "estimation",
    sig: signature(v),
    nb: Math.max(a1 && a1.nb || 0, a2 && a2.nb || 0, 1),
    le: (/* @__PURE__ */ new Date()).toISOString(),
    fusion: true,
    modele: a2 && a2.modele || a1 && a1.modele || null,
    sources: { ...a1 && a1.sources || {}, ...a2 && a2.sources || {} },
    indices: {
      liens: a1 && a1.indices ? a1.indices.liens : null,
      estimationLiens: a1 && a1.indices ? a1.indices.estimationLiens : null,
      structure: a2 && a2.indices ? a2.indices.structure : null,
      estimationStructure: a2 && a2.indices ? a2.indices.estimationStructure : null
    },
    verifier: !!(a1 && a1.verifier || a2 && a2.verifier),
    justifications: { ex1: a1 && a1.justifications ? a1.justifications.ex1 : void 0, ex2: a2 && a2.justifications ? a2.justifications.ex2 : void 0 },
    axes: [.../* @__PURE__ */ new Set([...a1 && a1.axes || [], ...a2 && a2.axes || []])].slice(0, 3),
    consigne: [a1 && a1.consigne, a2 && a2.consigne].filter(Boolean).join(" "),
    texteAnalyse: [a1 && a1.texteAnalyse, a2 && a2.texteAnalyse].filter(Boolean).join(" ")
  };
  v.analyse.retour = retourFusion(v, notesRetour, [a1, a2], historique);
  const anciensRetours = [avant.retour, apres.retour].filter(Boolean);
  if (anciensRetours.length) v.retoursAvantFusion = anciensRetours.map((t) => t.slice(0, 8e3));
  v.retour = "";
  await env.SUIVI.put(apres.cle, JSON.stringify(v));
  const jourFait = await marquerJourParole(env, p0[1], Number(p0[2]), v);
  await env.SUIVI.delete(avant.cle);
  return json({ ok: true, cle: apres.cle, supprimee: avant.cle, jourFait }, 200, cors);
}
var reserveeLycee = (routine, classe) => /^(premiere|terminale)-/.test(String(routine)) && classe === "5e";
var ROUTINES_ECRITES = ["probabilites", "technologie", "quantique", "ses", "geopolitique", "ia", "premiere-maths", "premiere-pc", "premiere-hg", "premiere-fr", "terminale-maths", "terminale-pc", "terminale-hg", "terminale-philo"];
var CLE_REPONSE = /^rep:[0-9a-f]{64}:(probabilites|technologie|quantique|ses|geopolitique|ia|premiere-(?:maths|pc|hg|fr)|terminale-(?:maths|pc|hg|philo)):\d{1,3}:\d{10,14}$/;
var MAX_ENVOIS_JOUR = 20;
var MAX_REPONSE = 3e3;
var ATTENTE_VERIF_MS = 15e3;
var RETARD_MS = 30 * 60 * 1e3;
var VERDICTS3 = ["juste", "partiel", "faux", "vide"];
var cheminEnvoi = (v) => `reponses/${v.classe}/${v.code}/${v.routine}/jour-${String(v.jour).padStart(3, "0")}/${v.envoi}.json`;
var cheminCorrection = (v) => "corrections/" + cheminEnvoi(v).slice("reponses/".length);
var depuisBase64 = (b) => {
  const bin = atob(String(b).replace(/\s/g, ""));
  return new TextDecoder().decode(Uint8Array.from(bin, (ch) => ch.charCodeAt(0)));
};
async function deposerEnvoi(env, depot, v, relance = 0) {
  const chemin = cheminEnvoi(v);
  const contenu = JSON.stringify({ classe: v.classe, code: v.code, routine: v.routine, jour: v.jour, envoi: v.envoi, essai: v.essai, date: v.date, relance, reponses: v.reponses }, null, 2);
  let sha;
  if (relance) {
    const r0 = await appelGitHub(env, "GET", `/repos/${depot}/contents/${chemin}${parametreBranche(env)}`);
    if (r0.ok) sha = (await r0.json().catch(() => ({}))).sha;
  }
  const r = await appelGitHub(env, "PUT", `/repos/${depot}/contents/${chemin}`, {
    message: `R\xE9ponses ${await nomAffiche(env, v.classe, v.code)} ${v.routine} jour ${v.jour} (envoi ${v.envoi}${relance ? `, relance ${relance}` : ""})`,
    content: versBase64(contenu),
    ...sha ? { sha } : {},
    ...env.AUDIO_BRANCH ? { branch: env.AUDIO_BRANCH } : {}
  });
  if (r.ok) return { ok: true, chemin };
  if (r.status === 422 && !relance) return { ok: true, chemin, dejaLa: true };
  return { ok: false, statut: r.status };
}
function correctionValide(o, nbExercices) {
  if (!o || typeof o !== "object") return null;
  const questions = Array.isArray(o.questions) ? o.questions.slice(0, 40).map((q) => ({
    exercice: Math.min(nbExercices || 3, Math.max(1, parseInt(q && q.exercice, 10) || 1)),
    question: texteBorne(String((q && q.question) ?? ""), 10),
    verdict: VERDICTS3.includes(q && q.verdict) ? q.verdict : "faux",
    commentaire: texteBorne(q && q.commentaire, 400)
  })) : [];
  const total = Number.isInteger(o.total) && o.total > 0 ? Math.min(o.total, 60) : questions.length;
  const justes = nombreOuNull(o.justes);
  return {
    justes: justes === null ? questions.filter((q) => q.verdict === "juste").length : Math.min(total, Math.max(0, justes)),
    total,
    questions,
    texte: texteBorne(o.texte, 12e3),
    aVerifier: texteBorne(o.aVerifier, 1e3),
    modele: texteBorne(o.modele, 60)
  };
}
async function recupererCorrection(env, cle, v, force = false) {
  if (v.statut !== "en_cours") return v;
  const maintenant = Date.now();
  if (!force && v.verifieLe && maintenant - Date.parse(v.verifieLe) < ATTENTE_VERIF_MS) return v;
  const depot = env.AUDIO_REPO || "";
  if (!env.GITHUB_TOKEN || !/^[\w.-]+\/[\w.-]+$/.test(depot)) return v;
  v.verifieLe = new Date(maintenant).toISOString();
  try {
    const r = await appelGitHub(env, "GET", `/repos/${depot}/contents/${cheminCorrection(v)}${parametreBranche(env)}`);
    if (r.ok) {
      const d = JSON.parse(depuisBase64((await r.json()).content || ""));
      if ((Number(d.relance) || 0) >= (v.relance || 0)) {
        if (d.statut === "echec") {
          v.statut = "echec";
          v.erreur = texteBorne(d.erreur, 300);
        } else {
          const c = correctionValide(d.correction, v.reponses.length);
          if (c && c.texte) {
            v.statut = "corrige";
            v.correctionAuto = c;
            v.correction = { justes: c.justes, total: c.total, texte: c.texte, questions: c.questions };
            v.corrigeLe = d.date || (/* @__PURE__ */ new Date()).toISOString();
            try {
              await murApresCorrection(env, v);
            } catch (e) {
            }
          } else {
            v.statut = "echec";
            v.erreur = "Correction illisible";
          }
        }
      }
    }
  } catch (e) {
  }
  await env.SUIVI.put(cle, JSON.stringify(v));
  return v;
}
function vueEleve2(v, cle) {
  const enRetard = v.statut === "en_cours" && Date.now() - Date.parse(v.attenteDepuis || v.date) > RETARD_MS;
  return {
    cle,
    routine: v.routine,
    jour: v.jour,
    envoi: v.envoi,
    essai: v.essai,
    date: v.date,
    reponses: v.reponses,
    statut: enRetard ? "en_retard" : v.statut,
    correction: v.statut === "corrige" ? v.correction : null,
    valide: !!v.valideLe
  };
}
async function reponsesEnvoyer(env, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  if (!ROUTINES_ECRITES.includes(c.routine)) return json({ erreur: "Routine inconnue" }, 400, cors);
  if (reserveeLycee(c.routine, c.classe)) return json({ erreur: "Routine r\xE9serv\xE9e au lyc\xE9e" }, 403, cors);
  const jour = Number(c.jour);
  if (!Number.isInteger(jour) || jour < 1 || jour > TOTAUX[c.routine]) return json({ erreur: "Jour invalide" }, 400, cors);
  if (typeof c.envoi !== "string" || !/^\d{10,14}$/.test(c.envoi)) return json({ erreur: "Envoi invalide" }, 400, cors);
  if (!Array.isArray(c.reponses) || c.reponses.length < 1 || c.reponses.length > 6) return json({ erreur: "R\xE9ponses invalides" }, 400, cors);
  const reponses = c.reponses.map((x) => texteBorne(typeof x === "string" ? x : x && x.texte, MAX_REPONSE).trim());
  if (reponses.some((x) => !x)) return json({ erreur: "R\xE9ponds \xE0 tous les exercices avant d'envoyer" }, 400, cors);
  const cle = `rep:${eleve.empreinte}:${c.routine}:${jour}:${c.envoi}`;
  const existant = JSON.parse(await env.SUIVI.get(cle) || "null");
  if (existant) return json({ ok: true, deja: true, envoi: vueEleve2(existant, cle) }, 200, cors);
  const aujourdhui = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const cleQuota = `envois:${eleve.empreinte}:${aujourdhui}`;
  const nbJour = Number(await env.SUIVI.get(cleQuota)) || 0;
  if (nbJour >= MAX_ENVOIS_JOUR) return json({ erreur: "Tu as fait beaucoup d'envois aujourd'hui : r\xE9essaie demain" }, 429, cors);
  await env.SUIVI.put(cleQuota, String(nbJour + 1), { expirationTtl: 172800 });
  const essai = (await toutesLesCles(env, `rep:${eleve.empreinte}:${c.routine}:${jour}:`)).length + 1;
  const v = { code: eleve.code, classe: c.classe, routine: c.routine, jour, envoi: c.envoi, essai, date: (/* @__PURE__ */ new Date()).toISOString(), reponses, statut: "en_cours", relance: 0 };
  if (typeof c.quiz === "string" && /^\d{1,2}\/\d{1,2}$/.test(c.quiz)) v.quiz = c.quiz;
  const cleFait = `fait:${eleve.empreinte}:${c.routine}:${jour}`;
  if (!await env.SUIVI.get(cleFait)) {
    await env.SUIVI.put(cleFait, JSON.stringify({ code: eleve.code, classe: c.classe, date: v.date }));
    try {
      await murApresJourFait(env, eleve, c.classe, c.routine, jour);
    } catch (e) {
    }
  }
  const a = await archiveUtilisable(env, cors);
  if (a.refus) {
    v.statut = "non_configure";
  } else {
    const d = await deposerEnvoi(env, a.depot, v);
    if (d.ok) v.chemin = d.chemin;
    else {
      v.statut = "echec_depot";
      v.erreur = `GitHub ${d.statut}`;
    }
  }
  await env.SUIVI.put(cle, JSON.stringify(v));
  return json({ ok: true, envoi: vueEleve2(v, cle) }, 200, cors);
}
async function reponsesEtat(env, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  let prefixe = `rep:${eleve.empreinte}:`;
  if (c.routine !== void 0) {
    if (!ROUTINES_ECRITES.includes(c.routine)) return json({ erreur: "Routine inconnue" }, 400, cors);
    prefixe += `${c.routine}:`;
    if (c.jour !== void 0) {
      const jour = Number(c.jour);
      if (!Number.isInteger(jour) || jour < 1 || jour > 100) return json({ erreur: "Jour invalide" }, 400, cors);
      prefixe += `${jour}:`;
    }
  }
  const envois = [];
  for (const cle of await toutesLesCles(env, prefixe)) {
    let v = JSON.parse(await env.SUIVI.get(cle) || "null");
    if (!v) continue;
    v = await recupererCorrection(env, cle, v);
    envois.push(vueEleve2(v, cle));
  }
  envois.sort((x, y) => String(x.date).localeCompare(String(y.date)));
  return json({ ok: true, envois }, 200, cors);
}
async function adminReponses(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  const envois = [];
  for (const cle of await toutesLesCles(env, "rep:")) {
    let v = JSON.parse(await env.SUIVI.get(cle) || "null");
    if (!v) continue;
    v = await recupererCorrection(env, cle, v);
    envois.push({ cle, ...v });
  }
  envois.sort((x, y) => String(x.date).localeCompare(String(y.date)));
  return json({ ok: true, envois: await avecPrenoms(env, envois) }, 200, cors);
}
async function adminReponsesModifier(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_REPONSE.test(c.cle)) return json({ erreur: "Envoi invalide" }, 400, cors);
  const v = JSON.parse(await env.SUIVI.get(c.cle) || "null");
  if (!v) return json({ erreur: "Envoi introuvable" }, 404, cors);
  const texte = texteBorne(c.texte, 12e3).trim();
  if (!texte) return json({ erreur: "Le texte de correction est vide" }, 400, cors);
  const total = Number.isInteger(Number(c.total)) && Number(c.total) > 0 ? Math.min(60, Number(c.total)) : v.correction && v.correction.total || 0;
  const justes = nombreOuNull(c.justes);
  v.correction = { ...v.correction || {}, texte, total, justes: justes === null ? v.correction && v.correction.justes || 0 : Math.min(total, Math.max(0, justes)) };
  v.statut = "corrige";
  v.valideLe = (/* @__PURE__ */ new Date()).toISOString();
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return json({ ok: true, correction: v.correction }, 200, cors);
}
async function adminReponsesRelancer(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_REPONSE.test(c.cle)) return json({ erreur: "Envoi invalide" }, 400, cors);
  const v = JSON.parse(await env.SUIVI.get(c.cle) || "null");
  if (!v) return json({ erreur: "Envoi introuvable" }, 404, cors);
  const a = await archiveUtilisable(env, cors);
  if (a.refus) return a.refus;
  const relance = (v.relance || 0) + 1;
  const d = await deposerEnvoi(env, a.depot, v, relance);
  if (!d.ok) return json({ erreur: `D\xE9p\xF4t priv\xE9 : refus de GitHub (${d.statut})` }, 502, cors);
  Object.assign(v, { relance, statut: "en_cours", chemin: d.chemin, attenteDepuis: (/* @__PURE__ */ new Date()).toISOString() });
  delete v.erreur;
  delete v.verifieLe;
  await env.SUIVI.put(c.cle, JSON.stringify(v));
  return json({ ok: true, statut: v.statut }, 200, cors);
}
async function adminReponsesSupprimer(env, request, c, cors) {
  const refus = await verifierMotDePasse(env, request, c.motdepasse, cors);
  if (refus) return refus;
  if (typeof c.cle !== "string" || !CLE_REPONSE.test(c.cle)) return json({ erreur: "Envoi invalide" }, 400, cors);
  const existe = !!await env.SUIVI.get(c.cle);
  if (existe) await env.SUIVI.delete(c.cle);
  return json({ ok: true, supprimes: existe ? 1 : 0 }, 200, cors);
}
async function verifierMotDePasse(env, request, saisi, cors) {
  if (!env.ADMIN_PASSWORD) return json({ erreur: "Mot de passe enseignant non configur\xE9" }, 503, cors);
  const ip = request.headers.get("CF-Connecting-IP") || "inconnue";
  const cleEchecs = `echecs:${ip}`;
  const echecs = Number(await env.SUIVI.get(cleEchecs)) || 0;
  if (echecs >= MAX_ECHECS) return json({ erreur: "Trop d'essais, r\xE9essayez plus tard" }, 429, cors);
  if (typeof saisi === "string" && saisi && await memeTexte(saisi, env.ADMIN_PASSWORD)) {
    if (echecs) await env.SUIVI.delete(cleEchecs);
    return null;
  }
  await env.SUIVI.put(cleEchecs, String(echecs + 1), { expirationTtl: BLOCAGE_SECONDES });
  return json({ erreur: "Mot de passe incorrect" }, 401, cors);
}
async function memeTexte(a, b) {
  const [x, y] = await Promise.all([sha256(a), sha256(b)]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}
var OUTILS_EXAMEN = {
  identifier: (...a) => identifier(...a),
  archiveUtilisable: (...a) => archiveUtilisable(...a),
  appelGitHub: (...a) => appelGitHub(...a),
  parametreBranche: (e) => parametreBranche(e),
  texteBorne: (s, m) => texteBorne(s, m),
  versBase64: (t) => versBase64(t),
  depuisBase64: (b) => depuisBase64(b),
  prenomDe: (...a) => prenomDe(...a),
  nomAffiche: (...a) => nomAffiche(...a),
  murAjouter: (...a) => murAjouter(...a),
  avecPrenoms: (...a) => avecPrenoms(...a),
  marquerFait: (...a) => marquerFait(...a),
  verifierMotDePasse: (...a) => verifierMotDePasse(...a),
  toutesLesCles: (...a) => toutesLesCles(...a),
  json: (...a) => json(...a)
};
function normaliser(s) {
  return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}
var octets = (b) => Uint8Array.from(atob(b), (ch) => ch.charCodeAt(0));
var memoPrenoms = /* @__PURE__ */ new Map();
async function prenomDe(env, classe, code) {
  const propre = normaliser(code);
  if (!CLASSES.includes(classe) || !propre) return null;
  const cle = `${classe}:${propre}`;
  if (memoPrenoms.has(cle)) return memoPrenoms.get(cle);
  let prenom = null;
  try {
    const v = JSON.parse(env.PRENOMS || "{}")[await sha256(`${env.SEL}${classe}:${propre}`)];
    if (v) {
      const [iv, texte] = v.split(".");
      const k = await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", new TextEncoder().encode("famzak-prenom:" + propre)), "AES-GCM", false, ["decrypt"]);
      prenom = new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: octets(iv) }, k, octets(texte)));
    }
  } catch (e) {
    prenom = null;
  }
  memoPrenoms.set(cle, prenom);
  return prenom;
}
async function avecPrenoms(env, liste) {
  for (const x of liste) if (x && x.code) x.prenom = await prenomDe(env, x.classe, x.code);
  return liste;
}
async function nomAffiche(env, classe, code) {
  return await prenomDe(env, classe, code) || `\xE9l\xE8ve ${(await sha256(`${env.SEL}${classe}:${normaliser(code)}`)).slice(0, 6)}`;
}
async function identifier(env, classe, code) {
  if (!CLASSES.includes(classe)) return null;
  const propre = normaliser(code);
  if (propre.length < 6) return null;
  const empreinte = await sha256(`${env.SEL}${classe}:${propre}`);
  let valides = [];
  try {
    valides = JSON.parse(env.EMPREINTES || "{}")[classe] || [];
  } catch (e) {
  }
  return valides.includes(empreinte) ? { empreinte, code: propre } : null;
}
async function toutesLesCles(env, prefixe) {
  const noms = [];
  let curseur;
  do {
    const page = await env.SUIVI.list({ prefix: prefixe, cursor: curseur });
    page.keys.forEach((k) => noms.push(k.name));
    curseur = page.list_complete ? void 0 : page.cursor;
  } while (curseur);
  return noms;
}
async function sha256(texte) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texte));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function json(donnees2, statut, cors) {
  return new Response(JSON.stringify(donnees2), { status: statut, headers: { "Content-Type": "application/json", ...cors } });
}
var MUR_SITES = ["routinesite", "mathsite", "quantumsite", "culturegsite", "iasite", "morphosite"];
var MUR_MAX = 500;
var MUR_MAX_JOUR = 40;
var MUR_DEFI = 25;
var MUR_MODULES = {
  probabilites: [
    "Le langage des probabilit\xE9s",
    "Combiner des \xE9v\xE9nements",
    "Exp\xE9riences \xE0 plusieurs \xE9preuves",
    "Fr\xE9quences, simulation, tableaux crois\xE9s",
    "Probabilit\xE9s conditionnelles",
    "Ind\xE9pendance et r\xE9p\xE9tition",
    "Variables al\xE9atoires",
    "D\xE9nombrement",
    "Loi binomiale",
    "Sommes et grands nombres"
  ],
  technologie: [
    "L'ordinateur",
    "Coder l'information",
    "R\xE9seaux et Internet",
    "Le Web",
    "Donn\xE9es et objets connect\xE9s",
    "Transmission et infrastructures",
    "Cybers\xE9curit\xE9",
    "Au c\u0153ur de la machine",
    "Intelligence artificielle",
    "Perspectives et synth\xE8se"
  ],
  quantique: ["Des ondes et des grains", "Les r\xE8gles \xE9tranges", "Les surprises et les champs", "La mati\xE8re et les technologies"],
  maximum: [
    "Poser la question",
    "Les formes",
    "Les chemins",
    "La nature",
    "L'\xE9nergie",
    "L'information",
    "Algorithmes et IA",
    "D\xE9cider",
    "Le monde quantique",
    "Vie quotidienne et projet"
  ],
  ses: ["Science \xE9conomique", "Sociologie", "Science politique", "Finance personnelle", "Entreprise et entrepreneuriat", "March\xE9s et \xE9conomie appliqu\xE9e", "Lire les comptes d'une entreprise"],
  geopolitique: ["Lire le monde", "Les acteurs", "La puissance", "Un si\xE8cle de conflits", "R\xE9gimes et id\xE9es", "Conflits d'aujourd'hui", "Mers, p\xF4les et espace", "\xC9conomie et ressources", "Information et technologie", "Les d\xE9fis de demain"],
  ia: ["Pr\xE9dire la suite en comptant", "Python, vecteurs et matrices", "Un neurone apprend", "Du neurone au r\xE9seau", "Transformer le texte en nombres", "Des scores aux probabilit\xE9s, puis \xE0 la perte", "L'attention, calcul\xE9e \xE0 la main", "Assembler le Transformer", "V\xE9rifier, entra\xEEner, surveiller", "Faire \xE9crire son IA et la juger", "Du mod\xE8le \xE0 l'assistant", "Outils, agents, s\xE9curit\xE9, limites"],
  "premiere-maths": ["Second degr\xE9 et logique", "Suites", "D\xE9rivation", "Variations des fonctions", "Fonction exponentielle", "Trigonom\xE9trie", "Produit scalaire et g\xE9om\xE9trie rep\xE9r\xE9e", "Probabilit\xE9s et variables al\xE9atoires"],
  "premiere-pc": ["Mesurer et compter la mati\xE8re", "R\xE9actions et titrages", "Structure et coh\xE9sion", "Chimie organique et \xE9nergie", "Interactions, fluides et mouvement", "\xC9nergie", "Ondes et lumi\xE8re"],
  "premiere-hg": ["L'Europe face aux r\xE9volutions", "La France dans l'Europe des nationalit\xE9s", "La Troisi\xE8me R\xE9publique", "La Premi\xE8re Guerre mondiale", "La m\xE9tropolisation", "Les espaces de production", "Les espaces ruraux", "La Chine", "Enseignement moral et civique"],
  "premiere-fr": ["La bo\xEEte \xE0 outils", "La langue", "Les quatre objets d'\xE9tude", "Les exercices du bac", "Aragon, Le Roman inachev\xE9", "La Bo\xE9tie, Discours de la servitude volontaire", "Corneille, Le Menteur", "Zola, Pot-Bouille"],
  "terminale-maths": ["Compter sans \xE9num\xE9rer", "Suites", "Limites de fonctions", "D\xE9rivation, convexit\xE9 et continuit\xE9", "Logarithme", "Sinus et cosinus", "Primitives et \xE9quations diff\xE9rentielles", "Int\xE9grales", "G\xE9om\xE9trie dans l'espace", "Probabilit\xE9s"],
  "terminale-pc": ["Mesurer, acides et bases, dosages", "Vitesse des r\xE9actions", "Transformations nucl\xE9aires", "\xC9quilibres, piles et \xE9lectrolyse", "Synth\xE8se organique", "Mouvement et interactions", "Fluides", "\xC9nergie thermique", "Ondes, lumi\xE8re et \xE9lectricit\xE9"],
  "terminale-hg": ["Crise, totalitarismes et guerre (1929-1945)", "Un monde bipolaire (1945 - ann\xE9es 1970)", "Les ann\xE9es 1970 \xE0 1991", "Le monde depuis les ann\xE9es 1990", "Mers et oc\xE9ans", "Coop\xE9rations et tensions", "L'Union europ\xE9enne et la France", "Enseignement moral et civique", "Entra\xEEnement au bac"],
  "terminale-philo": ["Apprendre \xE0 philosopher", "L'existence humaine et la culture", "La morale et la politique", "La connaissance", "La dissertation", "L'explication de texte", "Vers le bac"]
};
var dizaines = Array.from({ length: 10 }, (_, i) => [i * 10 + 1, i * 10 + 10]);
var cinqJours = Array.from({ length: 10 }, (_, i) => [i * 5 + 1, i * 5 + 5]);
var MUR_PLAGES = {
  probabilites: dizaines,
  technologie: cinqJours,
  quantique: [[1, 5], [6, 10], [11, 14], [15, 20]],
  maximum: cinqJours,
  ses: [[1, 4], [5, 9], [10, 14], [15, 22], [23, 29], [30, 36], [37, 50]],
  geopolitique: cinqJours,
  ia: Array.from({ length: 12 }, (_, i) => [i * 5 + 1, i * 5 + 5]),
  "premiere-maths": [[1, 8], [9, 18], [19, 28], [29, 35], [36, 41], [42, 46], [47, 53], [54, 60]],
  "premiere-pc": [[1, 7], [8, 16], [17, 24], [25, 33], [34, 43], [44, 52], [53, 60]],
  "premiere-hg": [[1, 8], [9, 16], [17, 25], [26, 33], [34, 38], [39, 42], [43, 46], [47, 50], [51, 60]],
  "premiere-fr": [[1, 10], [11, 18], [19, 34], [35, 40], [41, 45], [46, 50], [51, 55], [56, 60]],
  "terminale-maths": [[1, 5], [6, 12], [13, 16], [17, 24], [25, 29], [30, 32], [33, 37], [38, 43], [44, 51], [52, 60]],
  "terminale-pc": [[1, 10], [11, 15], [16, 18], [19, 27], [28, 32], [33, 42], [43, 44], [45, 49], [50, 60]],
  "terminale-hg": [[1, 9], [10, 19], [20, 24], [25, 30], [31, 35], [36, 39], [40, 46], [47, 56], [57, 60]],
  "terminale-philo": [[1, 5], [6, 22], [23, 33], [34, 42], [43, 48], [49, 53], [54, 60]]
};
var MUR_ROUTINES = { probabilites: "Probabilit\xE9s en 100 jours", technologie: "Technologie num\xE9rique en 50 jours", parole: "Fluidit\xE9 verbale en 100 jours", quantique: "La quantique en 20 jours", maximum: "Le maximum avec le minimum en 50 jours", ses: "SES, finance et \xE9conomie en 50 jours", articulation: "Virelangues et articulation en 25 jours", chinois: "Parler chinois en 50 jours", coreen: "Parler, lire et \xE9crire le cor\xE9en en 50 jours", geopolitique: "G\xE9opolitique en 50 jours", ia: "Cr\xE9er une IA de z\xE9ro en 60 jours", premiere: "Se pr\xE9parer \xE0 la 1\xE8re en 60 jours", "premiere-maths": "Se pr\xE9parer \xE0 la 1\xE8re \xB7 Maths", "premiere-pc": "Se pr\xE9parer \xE0 la 1\xE8re \xB7 Physique-chimie", "premiere-hg": "Se pr\xE9parer \xE0 la 1\xE8re \xB7 Histoire-g\xE9o et EMC", "premiere-fr": "Se pr\xE9parer \xE0 la 1\xE8re \xB7 Fran\xE7ais", terminale: "Se pr\xE9parer \xE0 la Terminale en 60 jours", "terminale-maths": "Se pr\xE9parer \xE0 la Terminale \xB7 Maths", "terminale-pc": "Se pr\xE9parer \xE0 la Terminale \xB7 Physique-chimie", "terminale-hg": "Se pr\xE9parer \xE0 la Terminale \xB7 Histoire-g\xE9o et EMC", "terminale-philo": "Se pr\xE9parer \xE0 la Terminale \xB7 Philosophie" };
var MUR_PALIERS_JOURS = [[1, "\u{1F331} Premier pas"], [10, "\u{1F949} 10 jours"], [30, "\u{1F948} 30 jours"], [50, "\u{1F947} Mi-parcours"], [100, "\u{1F3C6} 100 jours"]];
var MATIERES_PREMIERE = ["premiere-maths", "premiere-pc", "premiere-hg", "premiere-fr"];
var MATIERES_TERMINALE = ["terminale-maths", "terminale-pc", "terminale-hg", "terminale-philo"];
var parcoursDe = (routine) => MATIERES_PREMIERE.includes(routine) ? ["premiere", MATIERES_PREMIERE] : MATIERES_TERMINALE.includes(routine) ? ["terminale", MATIERES_TERMINALE] : null;
var joursParcours = (parMatiere) => parMatiere[0].filter((n) => parMatiere.every((l) => l.includes(n)));
var murPaliers = (routine) => parcoursDe(routine) ? [] : routine === "premiere" || routine === "terminale" || routine === "ia" ? [[1, "\u{1F331} Premier pas"], [10, "\u{1F949} 10 jours"], [30, "\u{1F947} Mi-parcours"], [60, "\u{1F3C6} 60 jours"]] : routine === "articulation" ? [[1, "\u{1F331} Premier pas"], [5, "\u{1F949} 5 jours"], [12, "\u{1F948} Mi-parcours"], [25, "\u{1F3C6} 25 jours"]] : routine === "quantique" ? [[1, "\u{1F331} Premier pas"], [5, "\u{1F949} 5 jours"], [10, "\u{1F948} Mi-parcours"], [20, "\u{1F3C6} 20 jours"]] : TOTAUX[routine] === 50 ? [[1, "\u{1F331} Premier pas"], [5, "\u{1F949} 5 jours"], [15, "\u{1F948} 15 jours"], [25, "\u{1F947} Mi-parcours"], [50, "\u{1F3C6} 50 jours"]] : MUR_PALIERS_JOURS;
var murGrandPalier = (routine) => routine === "articulation" ? 12 : routine === "quantique" ? 20 : TOTAUX[routine] === 50 ? 15 : 30;
var MUR_PALIERS_SERIE = [[3, "\u{1F525} S\xE9rie de 3 jours"], [7, "\u26A1 S\xE9rie de 7 jours"], [30, "\u{1F48E} S\xE9rie de 30 jours"]];
var murTexte = (s, max) => String(typeof s === "string" ? s : "").replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
var murJourParis = (d) => new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
var murDecaler = (jour, n) => {
  const d = /* @__PURE__ */ new Date(jour + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
async function murFil(env) {
  try {
    return JSON.parse(await env.SUIVI.get("mur:fil")) || [];
  } catch (e) {
    return [];
  }
}
async function murEcrireFil(env, fil) {
  fil.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  await env.SUIVI.put("mur:fil", JSON.stringify(fil.slice(0, MUR_MAX)));
}
async function murDejaRattrapees(env) {
  try {
    return new Set(JSON.parse(await env.SUIVI.get("murvu:rattrapage")) || []);
  } catch (e) {
    return /* @__PURE__ */ new Set();
  }
}
function murDate(d) {
  if (typeof d !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(d)) return null;
  const t = Date.parse(d.length === 10 ? d + "T12:00:00Z" : d);
  if (!(t > Date.parse("2024-01-01")) || t > Date.now() + 6e4) return null;
  return new Date(Math.min(t, Date.now())).toISOString();
}
async function murAjouter(env, empreinte, classe, code, site, cle, texte, detail, grande, date, sansQuota) {
  const vu = `murvu:${empreinte}:${site}:${cle}`;
  if (await env.SUIVI.get(vu)) return null;
  if ((await murDejaRattrapees(env)).has(`${empreinte}:${site}:${cle}`)) return null;
  const quota = `murjour:${empreinte}:${murJourParis(/* @__PURE__ */ new Date())}`;
  const nb = Number(await env.SUIVI.get(quota)) || 0;
  if (nb >= MUR_MAX_JOUR && !sansQuota) return null;
  const prenom = await prenomDe(env, classe, code);
  if (!prenom) return null;
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const fil = await murFil(env);
  fil.unshift({ id, e: empreinte, prenom, site, cle, texte, detail: detail || "", date: murDate(date) || (/* @__PURE__ */ new Date()).toISOString(), bravos: [], cache: false, grande: !!grande });
  await murEcrireFil(env, fil);
  await env.SUIVI.put(vu, id);
  await env.SUIVI.put(quota, String(nb + 1), { expirationTtl: 172800 });
  return id;
}
async function murPublier(env, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  if (!MUR_SITES.includes(c.site) || c.site === "routinesite") return json({ erreur: "Site inconnu" }, 400, cors);
  const cle = murTexte(c.cle, 120), texte = murTexte(c.texte, 180), detail = murTexte(c.detail, 120);
  if (!cle || !/^[\w:.\-]+$/.test(cle)) return json({ erreur: "Cl\xE9 invalide" }, 400, cors);
  if (texte.length < 4) return json({ erreur: "Texte invalide" }, 400, cors);
  const id = await murAjouter(env, eleve.empreinte, c.classe, eleve.code, c.site, cle, texte, detail, c.grande === true, c.date);
  return json({ ok: true, id, deja: !id }, 200, cors);
}
function murVue(r, moi) {
  return {
    id: r.id,
    prenom: r.prenom,
    site: r.site,
    texte: r.texte,
    detail: r.detail,
    date: r.date,
    grande: !!r.grande,
    bravos: r.bravos.length,
    jaiDitBravo: r.bravos.includes(moi),
    moi: r.e === moi,
    cache: !!r.cache
  };
}
function murSerie(dates) {
  const ens = new Set(dates || []);
  let j = murJourParis(/* @__PURE__ */ new Date());
  if (!ens.has(j)) j = murDecaler(j, -1);
  let n = 0;
  while (ens.has(j)) {
    n++;
    j = murDecaler(j, -1);
  }
  return n;
}
function murRecord(dates) {
  let record = 0, cours = 0, prec = null;
  [...new Set(dates || [])].sort().forEach((j) => {
    cours = prec && murDecaler(prec, 1) === j ? cours + 1 : 1;
    record = Math.max(record, cours);
    prec = j;
  });
  return record;
}
async function murDatesDe(env, empreinte, classe, code) {
  let s = null;
  try {
    s = JSON.parse(await env.SUIVI.get(`serie:${empreinte}`));
  } catch (e) {
  }
  if (s && Array.isArray(s.dates)) return s;
  const dates = /* @__PURE__ */ new Set();
  for (const nom of await toutesLesCles(env, `fait:${empreinte}:`)) {
    try {
      const v = JSON.parse(await env.SUIVI.get(nom));
      if (v && v.date) dates.add(murJourParis(new Date(v.date)));
    } catch (e) {
    }
  }
  s = { prenom: await prenomDe(env, classe, code), dates: [...dates].sort().slice(-400) };
  await env.SUIVI.put(`serie:${empreinte}`, JSON.stringify(s));
  return s;
}
async function murApresJourFait(env, eleve, classe, routine, n) {
  const s = await murDatesDe(env, eleve.empreinte, classe, eleve.code);
  const recordAvant = murRecord(s.dates);
  const aujourdhui = murJourParis(/* @__PURE__ */ new Date());
  if (!s.dates.includes(aujourdhui)) {
    s.dates.push(aujourdhui);
    s.dates = s.dates.sort().slice(-400);
  }
  if (!s.prenom) s.prenom = await prenomDe(env, classe, eleve.code);
  await env.SUIVI.put(`serie:${eleve.empreinte}`, JSON.stringify(s));
  const nomRoutine = MUR_ROUTINES[routine] || routine;
  const ajouter = (cle, texte, detail, grande) => murAjouter(env, eleve.empreinte, classe, eleve.code, "routinesite", cle, texte, detail, grande);
  const record = murRecord(s.dates);
  for (const [p, nom] of MUR_PALIERS_SERIE) if (record >= p && recordAvant < p) await ajouter(`serie:${p}`, `a obtenu le badge ${nom}`, "Jours d'affil\xE9e, toutes routines", p >= 7);
  const tous = await joursDe(env, eleve.empreinte), faits = tous[routine] || [];
  if (parcoursDe(routine)) {
    const [cle, matieres] = parcoursDe(routine), complets = joursParcours(matieres.map((m) => tous[m]));
    if (complets.includes(n)) {
      for (const [p, nom] of murPaliers(cle)) if (complets.length === p) await ajouter(`jours:${cle}:${p}`, `a obtenu le badge ${nom}`, MUR_ROUTINES[cle], p >= 30);
    }
  }
  for (const [p, nom] of murPaliers(routine)) if (faits.length === p) await ajouter(`jours:${routine}:${p}`, `a obtenu le badge ${nom}`, nomRoutine, p >= murGrandPalier(routine));
  const modules = MUR_MODULES[routine];
  if (modules) {
    const m = MUR_PLAGES[routine].findIndex(([debut2, fin2]) => n >= debut2 && n <= fin2);
    if (m < 0) return;
    const [debut, fin] = MUR_PLAGES[routine][m];
    let complet = true;
    for (let j = debut; j <= fin; j++) if (!faits.includes(j)) {
      complet = false;
      break;
    }
    if (complet) await ajouter(`module:${routine}:${m + 1}`, `a fini le module ${m + 1} \xAB ${modules[m]} \xBB`, nomRoutine, true);
  }
}
async function murApresCorrection(env, v) {
  const c = v.correction || {};
  if (!(c.total > 0) || c.justes / c.total < 0.75) return;
  const eleve = await identifier(env, v.classe, v.code);
  if (!eleve) return;
  const texte = c.justes === c.total ? `a tout juste au jour ${v.jour} : [[${c.justes}/${c.total}]]` : `a eu [[${c.justes}/${c.total}]] au jour ${v.jour}`;
  await murAjouter(env, eleve.empreinte, v.classe, eleve.code, "routinesite", `correction:${v.routine}:${v.jour}`, texte, MUR_ROUTINES[v.routine] || v.routine, c.justes === c.total);
}
async function murLire(env, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  try {
    await murRattrapage(env);
  } catch (e) {
  }
  try {
    await murNettoyage(env);
  } catch (e) {
  }
  try {
    await murMathSite(env);
  } catch (e) {
  }
  const limite = Math.min(MUR_MAX, Math.max(1, Number(c.limite) || 100));
  const fil = await murFil(env);
  const visibles = fil.filter((r) => !r.cache || r.e === eleve.empreinte);
  await murDatesDe(env, eleve.empreinte, c.classe, eleve.code);
  const series = [];
  for (const nom of await toutesLesCles(env, "serie:")) {
    let s = null;
    try {
      s = JSON.parse(await env.SUIVI.get(nom));
    } catch (e) {
    }
    if (s && s.prenom) series.push({ prenom: s.prenom, jours: murSerie(s.dates), record: murRecord(s.dates), moi: nom === `serie:${eleve.empreinte}` });
  }
  series.sort((a, b) => b.jours - a.jours || a.prenom.localeCompare(b.prenom));
  const auj = murJourParis(/* @__PURE__ */ new Date()), jourSemaine = ((/* @__PURE__ */ new Date(auj + "T12:00:00Z")).getUTCDay() + 6) % 7, lundi = murDecaler(auj, -jourSemaine);
  const parPrenom = {}, parSite = {};
  let semaine = 0, mois = 0;
  for (const r of fil) {
    if (r.cache) continue;
    const j = murJourParis(new Date(r.date));
    if (j >= lundi) {
      semaine++;
      parPrenom[r.prenom] = (parPrenom[r.prenom] || 0) + 1;
    }
    if (j.slice(0, 7) === auj.slice(0, 7)) {
      mois++;
      parSite[r.site] = (parSite[r.site] || 0) + 1;
    }
  }
  return json({
    ok: true,
    moi: await prenomDe(env, c.classe, eleve.code),
    reussites: visibles.slice(0, limite).map((r) => murVue(r, eleve.empreinte)),
    series,
    defi: { but: MUR_DEFI, fait: semaine, parPrenom, fin: murDecaler(lundi, 6) },
    mois: { total: mois, parSite }
  }, 200, cors);
}
async function murBravo(env, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  const fil = await murFil(env);
  const r = fil.find((x) => x.id === c.id);
  if (!r) return json({ erreur: "R\xE9ussite introuvable" }, 404, cors);
  const i = r.bravos.indexOf(eleve.empreinte);
  if (i >= 0) r.bravos.splice(i, 1);
  else r.bravos.push(eleve.empreinte);
  await murEcrireFil(env, fil);
  return json({ ok: true, bravos: r.bravos.length, jaiDitBravo: i < 0 }, 200, cors);
}
async function murCacher(env, c, cors) {
  const eleve = await identifier(env, c.classe, c.code);
  if (!eleve) return json({ erreur: "Code inconnu" }, 403, cors);
  const fil = await murFil(env);
  const r = fil.find((x) => x.id === c.id);
  if (!r) return json({ erreur: "R\xE9ussite introuvable" }, 404, cors);
  if (r.e !== eleve.empreinte) return json({ erreur: "Seul l'auteur peut cacher sa r\xE9ussite" }, 403, cors);
  r.cache = c.cache !== false;
  await murEcrireFil(env, fil);
  return json({ ok: true, cache: r.cache }, 200, cors);
}
var MATHSITE_DONNEES = "https://mikhub-dev.github.io/MathSite/evaluations-data.js";
var MATHSITE_CLASSES = { "5e": "5e", seconde: "Seconde" };
var MATHSITE_MIN = 5;
function mathsiteLire(js) {
  const d = {};
  const re = /^window\.(\w+) = /gm, pos = [];
  let m;
  while (m = re.exec(js)) pos.push([m[1], re.lastIndex, m.index]);
  pos.forEach(([nom, debut], i) => {
    const fin = i + 1 < pos.length ? pos[i + 1][2] : js.length;
    try {
      d[nom] = JSON.parse(js.slice(debut, fin).trim().replace(/;$/, ""));
    } catch (e) {
    }
  });
  return d;
}
var mathsiteNombre = (x) => String(Math.round(x * 100) / 100).replace(".", ",");
var mathsiteSur20 = (n, total) => Math.round((n.note * 20 / total + (n.bonus && typeof n.bonus.points === "number" ? n.bonus.points : 0)) * 10) / 10;
async function murCodeDe(env, e, classe) {
  for (const pre of [`fait:${e}:`, `rep:${e}:`, `prog:${e}:`]) {
    for (const nom of await toutesLesCles(env, pre)) {
      let v = null;
      try {
        v = JSON.parse(await env.SUIVI.get(nom));
      } catch (x) {
      }
      if (v && v.code && v.classe === classe) {
        const el = await identifier(env, classe, v.code);
        if (el && el.empreinte === e) return el.code;
      }
    }
  }
  return null;
}
async function murMathSite(env, forcer) {
  if (!forcer && await env.SUIVI.get("mur:mathsite")) return 0;
  await env.SUIVI.put("mur:mathsite", "1", { expirationTtl: 3600 });
  const r = await fetch(env.MATHSITE_DONNEES || MATHSITE_DONNEES, { cf: { cacheTtl: 300 } });
  if (!r.ok) return 0;
  const d = mathsiteLire(await r.text());
  const E = d.EVALUATIONS || {}, N = d.EVAL_NOTES || {}, EL = d.EVAL_ELEVES || {};
  let ajoutes = 0;
  for (const annee of Object.keys(E)) for (const classe of Object.keys(MATHSITE_CLASSES)) {
    const liste = (E[annee] || {})[classe] || [], notes = (N[annee] || {})[classe] || {}, label = MATHSITE_CLASSES[classe];
    for (const e of (EL[annee] || {})[classe] || []) {
      const noteDe = (ev) => {
        const n = notes[ev.id];
        return n && n.notes && n.notes[e] || null;
      };
      const faites = liste.filter(noteDe);
      if (!faites.length) continue;
      const code = await murCodeDe(env, e, classe);
      if (!code) continue;
      const ajouter = async (cle, texte, detail, grande, date) => {
        if (await murAjouter(env, e, classe, code, "mathsite", cle, texte, detail, grande, date, true)) ajoutes++;
      };
      for (const ev of faites) {
        const n20 = mathsiteSur20(noteDe(ev), ev.total);
        if (n20 >= 10) await ajouter(`eval:${annee}:${classe}:${ev.id}`, `a obtenu [[${mathsiteNombre(n20)}/20]] \xE0 l'\xE9valuation \xAB ${ev.titre} \xBB`, `${label}${ev.chapitre ? " \xB7 " + ev.chapitre : ""}`, n20 >= 16, ev.date || "");
      }
      const dates = faites.map((ev) => notes[ev.id] && notes[ev.id].publieLe || ev.date || "").filter(Boolean).sort();
      let max = 0;
      for (const j of [...new Set(dates)]) {
        const f = dates.filter((x) => x <= j).length, t = liste.filter((ev) => (ev.date || "") <= j).length;
        if (t < MATHSITE_MIN) continue;
        const p = Math.min(100, Math.floor(f / t * 10) * 10);
        if (p > max) {
          max = p;
          await ajouter(`avancement:${annee}:${classe}:${p}`, `a fait [[${p} %]] des \xE9valuations : ${f} sur ${t} \xE0 faire`, `${label} \xB7 Avancement des \xE9valuations`, p % 50 === 0, j);
        }
      }
    }
  }
  return ajoutes;
}
var MUR_NETTOYAGE = "1";
var MUR_A_RETIRER = [{ site: "morphosite", prenoms: ["PAPA", "MARC"] }];
async function murNettoyage(env) {
  if (await env.SUIVI.get("mur:nettoyage") === MUR_NETTOYAGE) return 0;
  const fil = await murFil(env);
  const garder = fil.filter((r) => !MUR_A_RETIRER.some((x) => r.site === x.site && x.prenoms.includes(r.prenom)));
  if (garder.length !== fil.length) await murEcrireFil(env, garder);
  await env.SUIVI.put("mur:nettoyage", MUR_NETTOYAGE);
  return fil.length - garder.length;
}
var MUR_RATTRAPAGE = "1";
async function murRattrapage(env) {
  if (await env.SUIVI.get("mur:rattrapage") === MUR_RATTRAPAGE) return 0;
  await env.SUIVI.put("mur:rattrapage", MUR_RATTRAPAGE);
  const cands = [];
  const ajouter = (e, classe, code, site, cle, texte, detail, date, grande) => cands.push({ e, classe, code, site, cle, texte, detail: detail || "", date, grande: !!grande });
  const lireJSON = async (nom) => {
    try {
      return JSON.parse(await env.SUIVI.get(nom));
    } catch (x) {
      return null;
    }
  };
  const parEleve = {};
  for (const nom of await toutesLesCles(env, "fait:")) {
    const [, e, routine, n] = nom.split(":");
    const v = await lireJSON(nom);
    if (!v || !v.date) continue;
    const x = parEleve[e] || (parEleve[e] = { code: v.code, classe: v.classe, routines: {} });
    (x.routines[routine] || (x.routines[routine] = [])).push({ n: Number(n), date: v.date });
  }
  for (const [e, x] of Object.entries(parEleve)) {
    const toutes = [];
    for (const [routine, jours] of Object.entries(x.routines)) {
      jours.sort((a, b) => a.date.localeCompare(b.date));
      toutes.push(...jours);
      const nomRoutine = MUR_ROUTINES[routine] || routine;
      for (const [p, nom] of murPaliers(routine)) if (jours.length >= p) ajouter(e, x.classe, x.code, "routinesite", `jours:${routine}:${p}`, `a obtenu le badge ${nom}`, nomRoutine, jours[p - 1].date, p >= murGrandPalier(routine));
      const modules = MUR_MODULES[routine];
      if (modules) MUR_PLAGES[routine].forEach(([debut, fin], i) => {
        const faits = jours.filter((j) => j.n >= debut && j.n <= fin);
        if (faits.length === fin - debut + 1) ajouter(e, x.classe, x.code, "routinesite", `module:${routine}:${i + 1}`, `a fini le module ${i + 1} \xAB ${modules[i]} \xBB`, nomRoutine, faits[faits.length - 1].date, true);
      });
    }
    const dernier2 = {};
    toutes.forEach((j) => {
      const d = murJourParis(new Date(j.date));
      if (!dernier2[d] || j.date > dernier2[d]) dernier2[d] = j.date;
    });
    let cours = 0, prec = null;
    const atteint = {};
    Object.keys(dernier2).sort().forEach((d) => {
      cours = prec && murDecaler(prec, 1) === d ? cours + 1 : 1;
      prec = d;
      for (const [p] of MUR_PALIERS_SERIE) if (cours >= p && !atteint[p]) atteint[p] = dernier2[d];
    });
    for (const [p, nom] of MUR_PALIERS_SERIE) if (atteint[p]) ajouter(e, x.classe, x.code, "routinesite", `serie:${p}`, `a obtenu le badge ${nom}`, "Jours d'affil\xE9e, toutes routines", atteint[p], p >= 7);
  }
  for (const nom of await toutesLesCles(env, "rep:")) {
    const v = await lireJSON(nom);
    const c = v && v.statut === "corrige" && v.correction;
    if (!c || !(c.total > 0) || c.justes / c.total < 0.75) continue;
    const e = nom.split(":")[1];
    const texte = c.justes === c.total ? `a tout juste au jour ${v.jour} : [[${c.justes}/${c.total}]]` : `a eu [[${c.justes}/${c.total}]] au jour ${v.jour}`;
    ajouter(e, v.classe, v.code, "routinesite", `correction:${v.routine}:${v.jour}`, texte, MUR_ROUTINES[v.routine] || v.routine, v.corrigeLe || v.date, c.justes === c.total);
  }
  for (const nom of await toutesLesCles(env, "prog:")) {
    const [, e, site] = nom.split(":");
    const v = await lireJSON(nom);
    if (!v || !v.valeurs || !MUR_SITES.includes(site) || site === "routinesite") continue;
    const maj = v.maj || (/* @__PURE__ */ new Date()).toISOString();
    for (const [k, val] of Object.entries(v.valeurs)) {
      const t = MUR_TITRES[k];
      let m;
      if (m = /^famzak:quiz:(.+)$/.exec(k)) {
        if (!val || !(val.total >= 3) || val.score !== val.total) continue;
        ajouter(e, v.classe, v.code, site, "quiz:" + m[1], t ? `a fait un sans-faute au quiz \xAB ${t.titre} \xBB` : "a fait un sans-faute \xE0 un quiz", `[[${val.score}/${val.total}]]`, val.date || maj);
      } else if (/^qflash-/.test(k) && t && t.n) {
        const ok = val && typeof val === "object" ? Object.values(val).filter((x) => x === "ok").length : 0;
        if (t.n >= 5 && ok >= t.n) ajouter(e, v.classe, v.code, site, "fiches:" + k, `conna\xEEt maintenant les ${t.n} fiches \xAB ${t.titre} \xBB`, "Toutes marqu\xE9es \xAB Je la connais \xBB", maj, true);
      } else if (k === "famzak:iasite:etapes-vues") {
        if (Array.isArray(val) && val.length >= 15) ajouter(e, v.classe, v.code, site, "etapes:15", "a parcouru les 15 \xE9tapes du micro-GPT", "Construire une IA de z\xE9ro", maj, true);
      } else if ((m = /^famzak:morpho:(.+)$/.exec(k)) && m[1] !== "mode-devine") {
        if (!val || !val.fini) continue;
        const d = Object.values(val.devine || {}), justes = d.filter(Boolean).length;
        ajouter(e, v.classe, v.code, site, "projet:" + m[1], `a termin\xE9 le projet \xAB ${t ? t.titre : m[1]} \xBB${d.length ? ` en devinant juste ${justes} fois sur ${d.length}` : ""}`, "Projet concret", maj);
      } else if (k === "famzak:mathsite:ffjm" && val && typeof val === "object") {
        for (const [f, r] of Object.entries(val)) {
          if (!r || !r.ok) continue;
          const sec = Number(r.sec) || 0, duree = sec ? (Math.floor(sec / 60) ? Math.floor(sec / 60) + " min " : "") + sec % 60 + " s" : "";
          const tf = MUR_TITRES["ffjm:" + f];
          ajouter(e, v.classe, v.code, site, "ffjm:" + f, tf ? `a r\xE9ussi le d\xE9fi chronom\xE9tr\xE9 \xAB ${tf.titre} \xBB` : "a r\xE9ussi un d\xE9fi chronom\xE9tr\xE9 FFJM", duree ? `En [[${duree}]]` : "Concours FFJM", r.date || maj);
        }
      }
    }
  }
  const fil = await murFil(env);
  const deja = new Set(fil.map((r) => r.cle ? `${r.e}:${r.site}:${r.cle}` : `${r.e}:${r.site}:${r.texte}`));
  const vus = await murDejaRattrapees(env);
  let ajoutes = 0;
  for (const x of cands) {
    const id1 = `${x.e}:${x.site}:${x.cle}`;
    if (deja.has(id1) || deja.has(`${x.e}:${x.site}:${x.texte}`) || vus.has(id1)) continue;
    const prenom = await prenomDe(env, x.classe, x.code);
    if (!prenom) continue;
    deja.add(id1);
    vus.add(id1);
    ajoutes++;
    fil.push({ id: Date.parse(x.date).toString(36) + Math.random().toString(36).slice(2, 7), e: x.e, prenom, site: x.site, cle: x.cle, texte: murTexte(x.texte, 180), detail: murTexte(x.detail, 120), date: murDate(x.date) || (/* @__PURE__ */ new Date()).toISOString(), bravos: [], cache: false, grande: x.grande });
  }
  if (ajoutes) {
    await murEcrireFil(env, fil);
    await env.SUIVI.put("murvu:rattrapage", JSON.stringify([...vus]));
  }
  return ajoutes;
}
export {
  index_default as default
};
