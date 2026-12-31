// Espace enseignant : routine « Parler, lire et écrire le coréen en 50 jours » (chargé par espace-enseignant.html, avant espace-enseignant.js).
// Séances de /admin/coreen : chaque épreuve s'écoute et se renote ; les notes changées remplacent celles de la page.
const nomJourKo = n => n > 50 ? `Bonus ${n - 50}` : `Jour ${n}`;
// Dessin de l'élève (gardé par KO.coder) : une case par syllabe, avec le modèle en pâle.
const lignesKo = l => l.map(t => `<path d="M${t.map(p => p.join(" ")).join("L")}"/>`).join("");
const dessinKo = (mot, trace) => { const c = KO.decoder(trace); return `<span role="img" aria-label="Dessin de l'élève" style="display:inline-flex;flex-wrap:wrap;gap:4px">${[...mot].filter(KO.estSyllabe).map((s, i) => `<svg viewBox="0 0 100 100" width="64" height="64" style="background:var(--panneau-2);border:1px solid var(--bord);border-radius:6px"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="var(--vert)" stroke-width="8" opacity=".35">${lignesKo(KO.traits(s))}</g><g stroke="var(--texte)" stroke-width="4">${lignesKo((c[i] || []).filter(t => t.length > 1))}</g></g></svg>`).join("")}</span>`; };
const idKo = cle => "ko-" + cle.replace(/:/g, "_");
const blocKo = cle => document.getElementById(idKo(cle));
function coreenHtml(e) {
  const l = e.coreen.slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const pts = l.map(s => ({ s, t: KO.notes(COURS_KO.jours[s.jour - 1], s) })).filter(x => x.t.complet).map(x => ({ pct: x.t.somme / x.t.max * 100, etiquette: `${nomJourKo(x.s.jour)}, ${dateFr(x.s.date)}`, court: x.s.jour > 50 ? "B" + (x.s.jour - 50) : "J" + x.s.jour }));
  const svg = courbeSvg(pts);
  const corps = D.erreurs.coreen ? `<p class="erreur">${esc(D.erreurs.coreen)}</p>` : !l.length ? `<p class="aide">Aucune séance enregistrée pour l'instant.</p>`
    : (svg ? `<div class="courbe-ens" style="margin-bottom:14px"><h3>Courbe de progression</h3><p class="small">Total de chaque jour complet, ramené sur 100.</p>${svg}</div>` : "") + l.slice().reverse().map((s, i) => seanceKoHtml(s, i === 0)).join("");
  return grilleJours(e, "coreen") + `<div class="bloc-ee parole-ens"><h2>Séances et notes</h2>
    <p class="small">Chaque jour : 10 questions d'écoute et de lecture, une dictée de 4 mots, 4 phrases à dire, puis une prise de parole ou une conversation. Chaque partie vaut 10 points. La page note le tracé (forme, ordre et sens des traits) et, pour la parole, s'appuie sur la reconnaissance vocale du navigateur, qui peut se tromper : écoutez en cas de doute, comparez avec la réponse attendue, corrigez, puis enregistrez. Les deux bonus ne comptent pas dans les 50 jours.</p>
    ${corps}</div>`;
}
// Épreuves que la page n'a pas pu noter : la reconnaissance vocale n'a rien rendu et l'élève ne s'est pas jugé.
const aNoterKo = s => KO.notes(COURS_KO.jours[s.jour - 1], s).aNoter;
// Ce que l'élève devait dire : { titre, attendu, choix de notes [part, libellé] }.
function epreuveKo(j, id) {
  const n = +id.slice(1) - 1, oui = [[0, "Non"], [.5, "En partie"], [1, "Oui"]];
  if (id === "quiz") return { titre: "Écoute et lecture, 10 questions", attendu: "" };
  if (id === "parler") return { titre: "Prise de parole", attendu: j.e.map(x => x[0]).join(" ; "), choix: j.e.map((_, i) => [i / j.e.length, `${i} sur ${j.e.length}`]).concat([[1, `${j.e.length} sur ${j.e.length}`]]) };
  if (id[0] === "e") return { titre: `Dictée ${n + 1}`, attendu: `${j.d[n][1]}<br><b lang="ko">${j.d[n][0]}</b> <span class="small">${j.d[n][3]}</span>`, choix: oui };
  if (id[0] === "p") { const l = j.l[KO.phrases(j)[n]]; return { titre: `Phrase ${n + 1}`, attendu: `${l[2]}<br><b lang="ko">${l[1]}</b><br><span class="small">${l[5]}</span>`, choix: oui }; }
  const c = j.c[n]; return { titre: `Question ${n + 1}`, attendu: `${c[1]}<br><b lang="ko">${c[0]}</b><br><span class="small">${c[5]}<br>${c[4]}</span>`, choix: oui };
}
function seanceKoHtml(s, ouvert) {
  const j = COURS_KO.jours[s.jour - 1], t = KO.notes(j, s);
  const lignes = KO.epreuves(j).map(id => {
    const x = epreuveKo(j, id), r = s.reps[id];
    if (!r) return `<tr><td>${x.titre}</td><td>${x.attendu}</td><td colspan="3" class="small">pas encore faite</td></tr>`;
    const v = (s.notes || {})[id] ?? r.ok, chemin = r.audio && `coreen/${s.classe}/${s.code}/jour-${String(s.jour).padStart(3, "0")}/${r.audio}`;
    const entendu = id === "quiz" ? (r.texte ? `À revoir : ${esc(r.texte)}` : "Aucune erreur") : id[0] === "e" ? dessinKo(j.d[+id[1] - 1][0], r.trace) : r.texte ? `Entendu : « ${esc(r.texte)} »` : "Rien n'a été reconnu";
    const note = id === "quiz" ? `<b>${Math.round((r.ok || 0) * 10)} / 10</b>` : !x.choix ? `<span class="small">non noté</span>`
      : `<select class="input select" style="font-size:13px;padding:4px 6px" data-ep="${id}" aria-label="Note, ${x.titre}" onchange="majKo('${esc(s.cle)}')">${v == null ? `<option value="" selected>à noter</option>` : ""}${x.choix.map(([p, nom]) => `<option value="${p}"${v != null && Math.abs(p - v) < .01 ? " selected" : ""}>${nom}</option>`).join("")}</select>${!r.auto && r.ok != null ? `<br><span class="small">jugé par l'élève</span>` : ""}`;
    return `<tr><td>${x.titre}${r.essais > 1 ? `<br><span class="small">${r.essais} essais</span>` : ""}</td><td>${x.attendu}</td><td class="small">${[entendu, r.avis ? esc(r.avis) : ""].filter(Boolean).join("<br>")}</td><td>${note}</td>
      <td class="small">${chemin ? `<button class="lien" type="button" data-audio="${esc(chemin)}" data-act="ecouter">▶ Écouter</button>` : id === "quiz" || id[0] === "e" ? "" : "pas d'audio"}</td></tr>`;
  }).join("");
  return `<details class="seance-p" id="${esc(idKo(s.cle))}"${ouvert ? " open" : ""}><summary>${nomJourKo(s.jour)} · ${j.t} · ${t.complet ? `${nf(t.somme)} / ${t.max}` : `${t.faites} épreuves sur ${t.total}`}
      <small style="color:var(--doux);font-weight:400"> · ${esc(dateFr(s.date))}${s.notesLe ? " · relu" : ""}${t.aNoter ? ` · <span style="color:var(--rouge)">${pluriel(t.aNoter, "épreuve")} à noter</span>` : ""}</small></summary>
    <div class="defile"><table class="notes-tab"><thead><tr><th>Épreuve</th><th>Attendu</th><th>Ce que la page a relevé</th><th>Réussi ?</th><th>Audio</th></tr></thead><tbody>${lignes}</tbody></table></div>
    <p class="total-p" data-jour>${totalKo(t)}</p>
    <label class="small" for="mot-${esc(idKo(s.cle))}">Mot pour l'élève (facultatif)</label>
    <textarea id="mot-${esc(idKo(s.cle))}" data-retour>${esc(s.retour || "")}</textarea>
    <div class="barre"><button class="btn" type="button" onclick="enregistrerKo('${esc(s.cle)}')">Enregistrer les notes</button>
      <button class="lien" type="button" onclick="supprimerKo('${esc(s.cle)}')">Supprimer cette séance</button></div></details>`;
}
const totalKo = t => `Écoute ${t.quiz == null ? "–" : nf(t.quiz)} / 10 · Dictée ${t.ecrit == null ? "–" : nf(t.ecrit)} / 10 · Phrases ${t.phrases == null ? "–" : nf(t.phrases)} / 10 · Parole ${t.parole == null ? "–" : nf(t.parole)} / 10 · <b>Total ${nf(t.somme)} / ${t.max}</b>`;
// Notes différentes de celles de la page, par épreuve.
function notesKo(cle) {
  const s = D.coreen.find(x => x.cle === cle), notes = {};
  blocKo(cle).querySelectorAll("[data-ep]").forEach(z => { const r = s.reps[z.dataset.ep]; if (z.value !== "" && (r.ok == null || Math.abs(+z.value - r.ok) > .01)) notes[z.dataset.ep] = +z.value; });
  return { s, notes };
}
function majKo(cle) { const { s, notes } = notesKo(cle); blocKo(cle).querySelector("[data-jour]").innerHTML = totalKo(KO.notes(COURS_KO.jours[s.jour - 1], { ...s, notes })); }
async function actionKo(route, corps, fait, cible) {
  try { await appelerSuivi(route, { motdepasse: lireMdp(), ...corps }, 30000); }
  catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    return alert("Échec : " + e.message);
  }
  await recharger(fait, cible);
}
const enregistrerKo = cle => actionKo("/admin/coreen/noter", { cle, notes: notesKo(cle).notes, retour: blocKo(cle).querySelector("[data-retour]").value }, "✓ Notes enregistrées.", idKo(cle));
function supprimerKo(cle) {
  if (confirm("Supprimer cette séance et ses notes ? Les enregistrements restent dans l'archive privée. Le jour reste marqué « fait » : pour le faire refaire, cliquez sur sa case verte."))
    actionKo("/admin/coreen/supprimer", { cle }, "✓ Séance supprimée.");
}
function reinitKo(empreinte, nom, jour) {
  const quoi = jour === "tous" ? "tous les jours" : `le jour ${jour}`;
  if (confirm(`Remettre ${quoi} de « Parler, lire et écrire le coréen » à « non fait » pour ${nom} ? Les notes${jour === "tous" ? ", bonus compris," : ""} sont effacées ; les enregistrements restent dans l'archive privée.`))
    actionKo("/admin/coreen/reinitialiser", { empreinte, jour }, `✓ ${nom} : ${quoi} remis à « non fait ».`);
}
