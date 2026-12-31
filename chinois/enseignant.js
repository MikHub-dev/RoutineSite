// Espace enseignant : routine « Parler chinois en 50 jours » (chargé par espace-enseignant.html, avant espace-enseignant.js).
// Séances de /admin/chinois : chaque épreuve s'écoute et se renote ; les notes changées remplacent celles de la page.
const nomJourZh = n => n > 50 ? `Bonus ${n - 50}` : `Jour ${n}`;
const pinyinZh = p => p.replace(/(\D)\d/g, "$1").replace(/-/g, "");
const idZh = cle => "zh-" + cle.replace(/:/g, "_");
const blocZh = cle => document.getElementById(idZh(cle));
function chinoisHtml(e) {
  const l = e.chinois.slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const pts = l.map(s => ({ s, t: ZH.notes(COURS_ZH.jours[s.jour - 1], s) })).filter(x => x.t.complet).map(x => ({ pct: x.t.somme / x.t.max * 100, etiquette: `${nomJourZh(x.s.jour)}, ${dateFr(x.s.date)}`, court: x.s.jour > 50 ? "B" + (x.s.jour - 50) : "J" + x.s.jour }));
  const svg = courbeSvg(pts);
  const corps = D.erreurs.chinois ? `<p class="erreur">${esc(D.erreurs.chinois)}</p>` : !l.length ? `<p class="aide">Aucune séance enregistrée pour l'instant.</p>`
    : (svg ? `<div class="courbe-ens" style="margin-bottom:14px"><h3>Courbe de progression</h3><p class="small">Total de chaque jour complet, ramené sur 100.</p>${svg}</div>` : "") + l.slice().reverse().map((s, i) => seanceZhHtml(s, i === 0)).join("");
  return grilleJours(e, "chinois") + `<div class="bloc-ee parole-ens"><h2>Séances et notes</h2>
    <p class="small">Chaque jour : 10 questions d'écoute, 4 phrases à dire (4 tons, non notés, les jours 1 à 4), puis une prise de parole ou une conversation. Chaque partie vaut 10 points. La page note d'après la reconnaissance vocale du navigateur, qui peut se tromper : écoutez en cas de doute, comparez avec la réponse attendue, corrigez, puis enregistrez. Les deux bonus ne comptent pas dans les 50 jours.</p>
    ${corps}</div>`;
}
// Épreuves que la page n'a pas pu noter : la reconnaissance vocale n'a rien rendu et l'élève ne s'est pas jugé.
const aNoterZh = s => ZH.notes(COURS_ZH.jours[s.jour - 1], s).aNoter;
// Ce que l'élève devait dire : { titre, attendu, choix de notes [part, libellé] }.
function epreuveZh(j, id) {
  const n = +id.slice(1) - 1, oui = [[0, "Non"], [.5, "En partie"], [1, "Oui"]];
  if (id === "quiz") return { titre: "Écoute, 10 questions", attendu: "" };
  if (id === "parler") return { titre: "Prise de parole", attendu: j.e.map(x => x[0]).join(" ; "), choix: j.e.map((_, i) => [i / j.e.length, `${i} sur ${j.e.length}`]).concat([[1, `${j.e.length} sur ${j.e.length}`]]) };
  if (id[0] === "t") return { titre: `${n + 1}${n ? "ᵉ" : "ᵉʳ"} ton`, attendu: `<b>${j.q[n][0]}</b> (${j.q[n][1]})` };
  if (id[0] === "p") { const l = j.l[ZH.phrases(j)[n]]; return { titre: `Phrase ${n + 1}`, attendu: `${l[2]}<br><b>${pinyinZh(l[1])}</b>`, choix: oui }; }
  const c = j.c[n]; return { titre: `Question ${n + 1}`, attendu: `${c[1]}<br><b>${pinyinZh(c[0])}</b><br><span class="small">${c[4]}</span>`, choix: oui };
}
function seanceZhHtml(s, ouvert) {
  const j = COURS_ZH.jours[s.jour - 1], t = ZH.notes(j, s);
  const lignes = ZH.epreuves(j).map(id => {
    const x = epreuveZh(j, id), r = s.reps[id];
    if (!r) return `<tr><td>${x.titre}</td><td>${x.attendu}</td><td colspan="3" class="small">pas encore faite</td></tr>`;
    const v = (s.notes || {})[id] ?? r.ok, chemin = r.audio && `chinois/${s.classe}/${s.code}/jour-${String(s.jour).padStart(3, "0")}/${r.audio}`;
    const entendu = id === "quiz" ? (r.texte ? `À revoir : ${esc(r.texte)}` : "Aucune erreur") : id[0] === "t" ? "" : r.texte ? `Entendu : « ${esc(ZH.lirePinyin(r.texte).join(" "))} »` : "Rien n'a été reconnu";
    const note = id === "quiz" ? `<b>${Math.round((r.ok || 0) * 10)} / 10</b>` : !x.choix ? `<span class="small">non noté</span>`
      : `<select class="input select" style="font-size:13px;padding:4px 6px" data-ep="${id}" aria-label="Note, ${x.titre}" onchange="majZh('${esc(s.cle)}')">${v == null ? `<option value="" selected>à noter</option>` : ""}${x.choix.map(([p, nom]) => `<option value="${p}"${v != null && Math.abs(p - v) < .01 ? " selected" : ""}>${nom}</option>`).join("")}</select>${!r.auto && r.ok != null ? `<br><span class="small">jugé par l'élève</span>` : ""}`;
    return `<tr><td>${x.titre}${r.essais > 1 ? `<br><span class="small">${r.essais} essais</span>` : ""}</td><td>${x.attendu}</td><td class="small">${[entendu, r.avis ? esc(r.avis) : ""].filter(Boolean).join("<br>")}</td><td>${note}</td>
      <td class="small">${chemin ? `<button class="lien" type="button" data-audio="${esc(chemin)}" data-act="ecouter">▶ Écouter</button>` : id === "quiz" ? "" : "pas d'audio"}</td></tr>`;
  }).join("");
  return `<details class="seance-p" id="${esc(idZh(s.cle))}"${ouvert ? " open" : ""}><summary>${nomJourZh(s.jour)} · ${j.t} · ${t.complet ? `${nf(t.somme)} / ${t.max}` : `${t.faites} épreuves sur ${t.total}`}
      <small style="color:var(--doux);font-weight:400"> · ${esc(dateFr(s.date))}${s.notesLe ? " · relu" : ""}${t.aNoter ? ` · <span style="color:var(--rouge)">${pluriel(t.aNoter, "épreuve")} à noter</span>` : ""}</small></summary>
    <div class="defile"><table class="notes-tab"><thead><tr><th>Épreuve</th><th>À dire</th><th>Ce que la page a relevé</th><th>Réussi ?</th><th>Audio</th></tr></thead><tbody>${lignes}</tbody></table></div>
    <p class="total-p" data-jour>${totalZh(t)}</p>
    <label class="small" for="mot-${esc(idZh(s.cle))}">Mot pour l'élève (facultatif)</label>
    <textarea id="mot-${esc(idZh(s.cle))}" data-retour>${esc(s.retour || "")}</textarea>
    <div class="barre"><button class="btn" type="button" onclick="enregistrerZh('${esc(s.cle)}')">Enregistrer les notes</button>
      <button class="lien" type="button" onclick="supprimerZh('${esc(s.cle)}')">Supprimer cette séance</button></div></details>`;
}
const totalZh = t => `Écoute ${t.quiz == null ? "–" : nf(t.quiz)} / 10${t.max === 30 ? ` · Phrases ${t.phrases == null ? "–" : nf(t.phrases)} / 10` : ""} · Parole ${t.parole == null ? "–" : nf(t.parole)} / 10 · <b>Total ${nf(t.somme)} / ${t.max}</b>`;
// Notes différentes de celles de la page, par épreuve.
function notesZh(cle) {
  const s = D.chinois.find(x => x.cle === cle), notes = {};
  blocZh(cle).querySelectorAll("[data-ep]").forEach(z => { const r = s.reps[z.dataset.ep]; if (z.value !== "" && (r.ok == null || Math.abs(+z.value - r.ok) > .01)) notes[z.dataset.ep] = +z.value; });
  return { s, notes };
}
function majZh(cle) { const { s, notes } = notesZh(cle); blocZh(cle).querySelector("[data-jour]").innerHTML = totalZh(ZH.notes(COURS_ZH.jours[s.jour - 1], { ...s, notes })); }
async function actionZh(route, corps, fait, cible) {
  try { await appelerSuivi(route, { motdepasse: lireMdp(), ...corps }, 30000); }
  catch (e) {
    if (e.statut === 401) { ecrireMdp(""); return pageConnexion("Session expirée : saisissez de nouveau le mot de passe."); }
    return alert("Échec : " + e.message);
  }
  await recharger(fait, cible);
}
const enregistrerZh = cle => actionZh("/admin/chinois/noter", { cle, notes: notesZh(cle).notes, retour: blocZh(cle).querySelector("[data-retour]").value }, "✓ Notes enregistrées.", idZh(cle));
function supprimerZh(cle) {
  if (confirm("Supprimer cette séance et ses notes ? Les enregistrements restent dans l'archive privée. Le jour reste marqué « fait » : pour le faire refaire, cliquez sur sa case verte."))
    actionZh("/admin/chinois/supprimer", { cle }, "✓ Séance supprimée.");
}
function reinitZh(empreinte, nom, jour) {
  const quoi = jour === "tous" ? "tous les jours" : `le jour ${jour}`;
  if (confirm(`Remettre ${quoi} de « Parler chinois » à « non fait » pour ${nom} ? Les notes${jour === "tous" ? ", bonus compris," : ""} sont effacées ; les enregistrements restent dans l'archive privée.`))
    actionZh("/admin/chinois/reinitialiser", { empreinte, jour }, `✓ ${nom} : ${quoi} remis à « non fait ».`);
}
