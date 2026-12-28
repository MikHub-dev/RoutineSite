// Espace enseignant : routine « Virelangues et articulation en 25 jours » (chargé par espace-enseignant.html, avant espace-enseignant.js).
// Séances de /admin/articulation : chaque répétition s'écoute, se renote ; les notes changées remplacent les notes automatiques.
function articulationHtml(e) {
  const l = e.articulation.slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const pts = l.map(s => ({ s, t: totalJourArt(s) })).filter(x => x.t.complet).map(x => ({ pct: x.t.pct, etiquette: `Jour ${x.s.jour}, ${dateFr(x.s.date)}`, court: "J" + x.s.jour }));
  const svg = courbeSvg(pts);
  const corps = D.erreurs.articulation ? `<p class="erreur">${esc(D.erreurs.articulation)}</p>` : !l.length ? `<p class="aide">Aucune séance enregistrée pour l'instant.</p>`
    : (svg ? `<div class="courbe-ens" style="margin-bottom:14px"><h3>Courbe de progression</h3><p class="small">Total de chaque jour complet, ramené sur 100. L'élève voit la même courbe.</p>${svg}</div>` : "")
      + l.slice().reverse().map((s, i) => seanceArtHtml(s, i === 0)).join("");
  return grilleJours(e, "articulation") + `<div class="bloc-ee parole-ens"><h2>Séances et notes</h2>
    <p class="small">Chaque jour : 2 virelangues et 2 phrases d'articulation, dits 3 fois. Chaque répétition est notée sur 50 par la page, à partir de l'enregistrement et de la reconnaissance vocale, qui peut se tromper sur ces phrases : écoutez en cas de doute, corrigez les notes, puis enregistrez.</p>
    ${grilleArtHtml()}${corps}</div>`;
}
// Répétitions à noter par l'enseignant : la reconnaissance vocale n'a rien rendu.
const aNoterArt = s => REPS_ART.filter(id => s.reps[id] && totalRep(s, id) == null).length;
const idArt = cle => "art-" + cle.replace(/:/g, "_");
function seanceArtHtml(s, ouvert) {
  const t = totalJourArt(s), jour = JOURS_ARTICULATION[s.jour - 1], attente = aNoterArt(s);
  const lignes = PHRASES_ART.map(([p, nom]) => `<tr><th colspan="8" style="padding-top:12px;color:var(--texte)">${esc(nom)} : ${esc(jour[p].texte)}<br><span class="small">Sons à soigner : ${esc(jour[p].nomSons)}</span></th></tr>` + VITESSES.map(v => {
    const id = `${p}-${v.n}`, r = s.reps[id];
    if (!r) return `<tr><td>${v.nom}</td><td colspan="7" class="small">pas encore faite</td></tr>`;
    const n = notesRep(s, id), chemin = r.audio && `articulation/${s.classe}/${s.code}/jour-${String(s.jour).padStart(3, "0")}/${r.audio}`;
    return `<tr data-rep="${id}"><td>${v.nom}${r.essais > 1 ? `<br><span class="small">${r.essais} essais</span>` : ""}</td>
      ${GRILLE_ART.map(c => `<td><input type="number" min="0" max="${c.max}" step="0.5" data-c="${c.id}" value="${n[c.id] == null ? "" : n[c.id]}" aria-label="${esc(c.nom)}, ${nom}, ${v.nom.toLowerCase()}" oninput="majArt('${esc(s.cle)}')"></td>`).join("")}
      <td data-total></td>
      <td class="small" style="min-width:190px">${nf(r.parle)} s (visé ${nf(secondesVisees(jour[p].texte, v.n))} s) · ${nf(r.pauses, 0)} pause${r.pauses > 1 ? "s" : ""}<br>${r.texte ? `Entendu : « ${esc(r.texte)} »` : "Rien n'a été reconnu : à noter à l'écoute"}</td>
      <td class="small">${chemin ? `<button class="lien" type="button" data-audio="${esc(chemin)}" data-act="ecouter">▶ Écouter</button>` : "pas d'audio"}</td></tr>`;
  }).join("")).join("");
  return `<details class="seance-p" id="${esc(idArt(s.cle))}" data-art="${esc(s.cle)}"${ouvert ? " open" : ""}><summary>Jour ${esc(s.jour)} · ${t.complet ? `${nf(t.somme)} / ${TOTAL_JOUR_ART}, soit ${nf(t.pct)} / 100` : t.notees ? `${nf(t.somme)} / ${t.max}, ${t.faites} répétitions sur 12` : `${t.faites} répétitions sur 12`}
      <small style="color:var(--doux);font-weight:400"> · ${esc(dateFr(s.date))}${s.notesLe ? " · relu" : ""}${attente ? ` · <span style="color:var(--rouge)">${pluriel(attente, "répétition")} à noter</span>` : ""}</small></summary>
    <div class="defile"><table class="notes-tab"><thead><tr><th>Vitesse</th>${GRILLE_ART.map(c => `<th>${esc({ exactitude: "Exactitude", articulation: "Articulation" }[c.id] || c.nom)} / ${c.max}</th>`).join("")}<th>Note / 50</th><th>Mesures</th><th>Audio</th></tr></thead><tbody>${lignes}</tbody></table></div>
    <p class="total-p" data-jour></p>
    <label class="small" for="mot-${esc(idArt(s.cle))}">Mot pour l'élève (facultatif)</label>
    <textarea id="mot-${esc(idArt(s.cle))}" data-retour>${esc(s.retour || "")}</textarea>
    <div class="barre"><button class="btn" type="button" onclick="enregistrerArt('${esc(s.cle)}')">Enregistrer les notes</button>
      <button class="lien" type="button" onclick="supprimerArt('${esc(s.cle)}')">Supprimer cette séance</button><span class="small" data-msg></span></div></details>`;
}
const blocArt = cle => document.getElementById(idArt(cle));
// Notes changées par rapport aux notes automatiques, par répétition.
function notesArt(cle) {
  const s = D.articulation.find(x => x.cle === cle), notes = {};
  blocArt(cle).querySelectorAll("tr[data-rep]").forEach(tr => {
    const n = {}; tr.querySelectorAll("[data-c]").forEach(i => { n[i.dataset.c] = i.value === "" ? null : Math.min(Number(i.max), Math.max(0, Number(i.value))); });
    if (GRILLE_ART.some(c => n[c.id] !== ((s.reps[tr.dataset.rep].auto || {})[c.id] ?? null))) notes[tr.dataset.rep] = n;
  });
  return { s, notes };
}
function majArt(cle) {
  const b = blocArt(cle); if (!b) return;
  const { s, notes } = notesArt(cle), v = { ...s, notes };
  b.querySelectorAll("tr[data-rep]").forEach(tr => { const t = totalRep(v, tr.dataset.rep); tr.querySelector("[data-total]").innerHTML = t == null ? "–" : `<b>${nf(t)}</b>`; });
  const t = totalJourArt(v);
  b.querySelector("[data-jour]").textContent = t.complet ? `Total du jour : ${nf(t.somme)} / ${TOTAL_JOUR_ART}, soit ${nf(t.pct)} / 100` : `Total provisoire : ${nf(t.somme)} / ${t.max}`;
}
async function actionArt(route, corps, fait, cible) {
  try { await appelerSuivi(route, { motdepasse: lireMdp(), ...corps }, 30000); }
  catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    return alert("Échec : " + e.message);
  }
  await recharger(fait, cible);
}
const enregistrerArt = cle => actionArt("/admin/articulation/noter", { cle, notes: notesArt(cle).notes, retour: blocArt(cle).querySelector("[data-retour]").value }, "✓ Notes enregistrées.", idArt(cle));
function supprimerArt(cle) {
  if (confirm("Supprimer cette séance et ses notes ? Les enregistrements restent dans l'archive privée. Le jour reste marqué « fait » : pour le faire refaire, cliquez sur sa case verte."))
    actionArt("/admin/articulation/supprimer", { cle }, "✓ Séance supprimée.");
}
function reinitArt(empreinte, nom, jour) {
  const quoi = jour === "tous" ? "tous les jours" : `le jour ${jour}`;
  if (confirm(`Remettre ${quoi} de « Virelangues et articulation » à « non fait » pour ${nom} ? Les notes sont effacées ; les enregistrements restent dans l'archive privée.`))
    actionArt("/admin/articulation/reinitialiser", { empreinte, jour }, `✓ ${nom} : ${quoi} remis à « non fait ».`);
}
