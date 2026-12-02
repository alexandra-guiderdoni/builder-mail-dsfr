(() => {
  "use strict";
  const A = window.MailBuilder, M = A.Model, get = id => document.getElementById(id);
  const attempt = async action => { try { await action(); } catch (cause) { if (cause.linkIssue) A.UI.showLinkIssue(cause.linkIssue); A.error(cause.message); } };
  // Déplacement d’un bloc à une position (#204), par glisser-déposer ou « Déplacer à la position… », avec la garde de Monter et
  // Descendre. Le déplacement mémorise l’ordre obtenu : « Annuler le déplacement » reste proposé tant que cet ordre est inchangé.
  async function moveBlock(id, to) {
    const blocks = A.doc().blocks, from = blocks.findIndex(b => b.id === id);
    if (from < 0) throw new Error("Le bloc sélectionné a changé.");
    if (to === from || to < 0 || to >= blocks.length) return false;
    const saving = A.State.change(lib => { const list = lib.documents.find(d => d.id === lib.activeId).blocks; list.splice(to, 0, ...list.splice(from, 1)); A.selected = id; }, true, false);
    A.moved.set(A.library.activeId, {id, from, order: A.doc().blocks.map(b => b.id)}); A.UI.moving();
    A.notice(`Bloc «\u00a0${A.UI.blockName(A.doc().blocks.find(b => b.id === id))}\u00a0» déplacé ${A.UI.blockPlace(id)}.`);
    await saving; return true;
  }
  // #211 : « Voir ce bloc dans l’aperçu » fait défiler la page jusqu’au bloc et l’encadre ; « Revenir au champ » rend le champ
  // quitté avec sa sélection et la position de la page. De l’aperçu, le parent ne reçoit que la position du repère du bloc.
  let lastField = null, viewing = null;
  document.addEventListener("focusout", event => {
    const field = event.target;
    if (!field.id || !field.matches?.("input, textarea, select") || !get("block-editor").contains(field)) return;
    let start = null, end = null, direction = "none";
    try { start = field.selectionStart; end = field.selectionEnd; direction = field.selectionDirection; } catch { /* champ sans sélection */ }
    lastField = {id: field.id, block: A.selected, start, end, direction, scroll: scrollY};
  });
  function endViewing(restore) {
    const state = viewing; viewing = null;
    get("preview-return").hidden = true; get("preview-highlight").hidden = true;
    if (!state || !restore) return;
    scrollTo({top: state.scroll, behavior: "instant"});
    const field = state.field && get(state.field.id);
    if (field && get("block-editor").contains(field)) {
      field.focus({preventScroll: true});
      if (typeof state.field.start === "number") try { field.setSelectionRange(state.field.start, state.field.end, state.field.direction || "none"); } catch { /* champ sans sélection */ }
    } else get("block-editor").querySelector("[data-show-in-preview]")?.focus({preventScroll: true});
  }
  async function showInPreview() {
    const id = A.selected, field = lastField?.block === id ? lastField : null, scroll = field ? field.scroll : scrollY;
    const place = await A.Preview.locate(id);
    if (A.selected !== id) return;
    if (!place) { A.notice("L’aperçu n’est pas prêt : réessayez dans un instant."); return; }
    const frame = get("preview"), box = frame.getBoundingClientRect(), top = box.top + scrollY + parseFloat(getComputedStyle(frame).borderTopWidth) + place.top;
    Object.assign(get("preview-highlight").style, {top: `${top}px`, left: `${box.left + scrollX}px`, width: `${box.width}px`, height: `${place.height}px`});
    get("preview-highlight").hidden = !place.height;
    const label = field && document.querySelector(`label[for="${CSS.escape(field.id)}"]`)?.textContent.trim(), back = get("preview-return").querySelector("button");
    back.textContent = label ? `Revenir au champ «\u00a0${label}\u00a0»` : "Revenir aux champs du bloc";
    const name = A.UI.blockName(A.doc().blocks.find(b => b.id === id));
    get("preview-return-help").textContent = place.height ? `Le bloc «\u00a0${name}\u00a0» est encadré dans l’aperçu, en haut de l’écran.` : `Le bloc «\u00a0${name}\u00a0» n’occupe aucune place visible dans l’aperçu.`;
    viewing = {field, scroll};
    get("preview-return").hidden = false;
    scrollTo({top: Math.max(0, top - 16), behavior: "instant"});
    back.focus({preventScroll: true});
  }
  document.addEventListener("keydown", event => { if (viewing && event.key === "Escape" && !document.querySelector("dialog[open]")) { event.preventDefault(); endViewing(true); } });
  addEventListener("resize", () => { if (viewing) get("preview-highlight").hidden = true; });
  document.addEventListener("click", event => {
    const action = event.target.closest("[data-action]");
    if (action && !action.disabled) attempt(async () => { await A.Actions[action.dataset.action](); if (["new-document", "use-template"].includes(action.dataset.action)) { await A.Library.open(A.library.activeId); get("document-name").focus(); get("document-name").select(); } });
    if (event.target.closest("[data-return-to-block]")) A.UI.focusBlock(A.selected);
    if (event.target.closest("[data-show-in-preview]")) attempt(showInPreview);
    if (event.target.closest("[data-preview-return]")) endViewing(true);
    const selected = event.target.closest("[data-select]");
    if (selected) attempt(() => { A.State.guardEdit(); A.selected = selected.dataset.select; A.UI.blockList(); A.UI.fields(); get("block-editor").querySelector("textarea,input")?.focus(); });
    const operation = event.target.closest("[data-block-action]");
    if (operation) attempt(async () => {
      const id = A.selected, actionName = operation.dataset.blockAction, removingLink = actionName === "remove-footer-link";
      if (actionName === "move-to") { try { await moveBlock(id, Number(get("move-position").value)); } finally { get("move-position")?.focus(); } return; }
      const before = A.doc().blocks.findIndex(b => b.id === id);
      // Garde unique (décision du 24 octobre) : Monter, Descendre, Retirer et Dupliquer sont refusés pendant un brouillon d’URL ;
      // les liens de pied et l’image restent des éditions de champ, qui ignorent les brouillons.
      const mode = ["up", "down", "remove", "duplicate"].includes(actionName) ? false : "edit";
      let removed, name;
      // Retrait d’image : le brouillon d’URL disparaît avant le rendu du bloc sans image, et revient si la garde refuse (#194).
      const imageDraft = actionName === "remove-image" ? `${A.doc().id}|${id}|remote-image-url-f0` : "", kept = A.drafts.get(imageDraft);
      if (kept) A.drafts.delete(imageDraft);
      let saving;
      try { saving = A.State.change(lib => {
        const blocks = lib.documents.find(d => d.id === lib.activeId).blocks, index = blocks.findIndex(b => b.id === id);
        if (index < 0) throw new Error("Le bloc sélectionné a changé.");
        const block = blocks[index]; name = `«\u00a0${A.UI.blockName(block)}\u00a0»`;
        if (actionName === "remove-image" && M.thumbnailArticle(block.component)) { M.localImage(block, "f0", ""); block.values.f1 = ""; }
        if (actionName === "add-footer-link" && block.component === "mail-50") {
          if ((block.additionalLinks?.length || 0) >= 2) throw new Error("Le pied de page accepte deux liens supplémentaires au maximum.");
          (block.additionalLinks ||= []).push({url: "https://exemple.invalid/", label: ""});
        }
        if (actionName === "remove-footer-link" && block.component === "mail-50") {
          block.additionalLinks?.splice(Number(operation.dataset.footerLinkIndex), 1);
          if (!block.additionalLinks?.length) delete block.additionalLinks;
        }
        if (actionName === "duplicate") { const clone = {...M.copy(blocks[index]), id: M.id()}; blocks.splice(index + 1, 0, clone); A.selected = clone.id; }
        if (actionName === "remove") { removed = {block, index}; blocks.splice(index, 1); A.selected = blocks[Math.min(index, blocks.length - 1)]?.id || null; }
        if (["up", "down"].includes(actionName)) { const destination = index + (actionName === "up" ? -1 : 1); if (destination >= 0 && destination < blocks.length) [blocks[index], blocks[destination]] = [blocks[destination], blocks[index]]; }
      }, !removingLink, mode); } catch (cause) { if (kept) A.drafts.set(imageDraft, kept); throw cause; }
      // Brouillons recalés avant de redessiner les champs : celui du lien retiré disparaît, ceux des liens suivants les suivent.
      if (removingLink) { A.State.dropFooterDraft(A.doc().id, id, Number(operation.dataset.footerLinkIndex)); A.UI.blockList(); A.UI.fields(); }
      if (removed) {
        // Chaque retrait remplace le précédent de cette composition seulement.
        A.removed.set(A.library.activeId, removed); A.UI.removal();
      }
      // Le rendu a remplacé le bouton activé : le focus est replacé tout de suite, sans attendre la sauvegarde (#43).
      const editor = get("block-editor"), catalogue = get("catalogue").closest("details").querySelector("summary"), selected = A.doc().blocks.find(b => b.id === A.selected);
      if (["up", "down"].includes(actionName)) {
        const now = A.doc().blocks.findIndex(b => b.id === id);
        if (now !== before) A.moved.set(A.library.activeId, {id, from: before, order: A.doc().blocks.map(b => b.id)});
        A.UI.moving();
        const buttons = [actionName, actionName === "up" ? "down" : "up"].map(action => editor.querySelector(`[data-block-action="${action}"]`));
        (buttons.find(button => button && !button.disabled) || editor.querySelector("textarea,input")).focus();
        A.notice(`Bloc ${name} déplacé ${A.UI.blockPlace(id)}.`);
      } else if (actionName === "remove") {
        if (selected) {
          if (!A.UI.focusBlock(selected.id)) editor.querySelector("textarea,input")?.focus();
          A.notice(`Bloc ${name} retiré. « Annuler le retrait du bloc » le rétablit à sa place. Bloc «\u00a0${A.UI.blockName(selected)}\u00a0» sélectionné, ${A.UI.blockPlace(selected.id)}.`);
        } else { catalogue.focus(); A.notice(`Bloc ${name} retiré. « Annuler le retrait du bloc » le rétablit à sa place. La newsletter ne contient plus de bloc\u00a0: ajoutez un composant depuis le catalogue.`); }
      } else {
        const links = selected?.additionalLinks;
        const target = (actionName === "add-footer-link" && get(`field-footer-url-${links.length - 1}`)) || editor.querySelector("textarea,input") || catalogue;
        target.focus();
        if (actionName === "duplicate") A.notice(`Bloc ${name} dupliqué\u00a0: la copie est sélectionnée, ${A.UI.blockPlace(A.selected)}.`);
        if (actionName === "remove-image") A.notice(`Vignette retirée du bloc ${name}.`);
        if (actionName === "add-footer-link") A.notice(`Lien supplémentaire ${links.length} ajouté au bloc ${name}.`);
        if (actionName === "remove-footer-link") A.notice(`Lien supplémentaire ${Number(operation.dataset.footerLinkIndex) + 1} retiré du bloc ${name}.`);
      }
      await saving;
    });
  });
  function edit(input, mutator) {
    const next = M.copy(A.library);
    try {
      if (input.hasAttribute("data-link-label") && !input.value.trim()) throw new Error("Renseignez l’intitulé du lien.");
      if (input.id === "document-name" && !input.value.trim()) throw new Error("Renseignez le nom de la newsletter.");
      mutator(next); M.library(next); A.invalid.delete(input.id); A.UI.fieldError(input, "");
      A.State.change(mutator, false, true); A.UI.selections(); A.UI.blockList();
    } catch (cause) { A.invalid.add(input.id); A.UI.fieldError(input, cause.message); A.error(`${cause.message} Ce champ n’est pas enregistré.`); }
  }
  get("document-name").addEventListener("input", event => edit(event.target, lib => { lib.documents.find(d => d.id === lib.activeId).name = event.target.value; }));
  get("subject").addEventListener("input", event => edit(event.target, lib => { lib.documents.find(d => d.id === lib.activeId).subject = event.target.value; }));
  // Une nouvelle saisie retire le signalement d’un JSON refusé.
  get("json-input").addEventListener("input", event => A.UI.fieldError(event.target, ""));
  const isUrlInput = input => input.type === "url" && (input.dataset.field || input.hasAttribute("data-source") || input.dataset.footerLinkField === "url");
  function urlCheck(input, id) {
    const block = A.doc().blocks.find(b => b.id === id), footer = input.dataset.footerLinkField === "url" || (!input.hasAttribute("data-source") && M.component(block.component).family === "Pieds de page");
    return M.checkUrl(input.value, {optional: input.hasAttribute("data-source"), footer});
  }
  get("block-editor").addEventListener("input", event => {
    const input = event.target, key = input.dataset.field, source = input.hasAttribute("data-source"), sourceLabel = input.hasAttribute("data-source-label"), footerField = input.dataset.footerLinkField, id = A.selected;
    if (!key && !source && !sourceLabel && !footerField) return;
    const mutator = lib => { const b = lib.documents.find(d => d.id === lib.activeId).blocks.find(b => b.id === id); if (source) b.source = input.value; else if (sourceLabel) b.sourceLabel = input.value; else if (footerField) b.additionalLinks[Number(input.dataset.footerLinkIndex)][footerField] = input.value; else b.values[key] = input.value; };
    if (isUrlInput(input)) {
      // Saisie d’URL : aucune erreur à la frappe ; la valeur invalide reste un brouillon hors du modèle.
      const doc = A.doc().id, message = urlCheck(input, id);
      if (message) {
        if (A.State.setDraft(doc, id, input.id, input.value, message)) A.notice("Lien en cours de saisie : l’aperçu montre la dernière version valide. La copie et les exports restent bloqués tant que ce lien est invalide.");
        if (A.drafts.get(`${doc}|${id}|${input.id}`).shown) A.UI.fieldError(input, message);
        return;
      }
      A.State.dropDraft(doc, id, input.id);
    }
    edit(input, mutator);
  });
  // Départ du champ : l’erreur d’un brouillon d’URL invalide devient visible, sur ce champ. Vers un bouton d’action,
  // on attend la tentative de diffusion : insérer l’erreur déplacerait le bouton et ferait perdre le clic.
  get("block-editor").addEventListener("focusout", event => {
    const field = event.target, draft = isUrlInput(field) && A.drafts.get(`${A.doc().id}|${A.selected}|${field.id}`);
    if (!draft || event.relatedTarget?.closest?.("[data-action]")) return;
    draft.shown = true; A.UI.fieldError(field, draft.message);
  });
  get("block-editor").addEventListener("change", event => {
    if (!event.target.hasAttribute("data-image-field")) return;
    const file = event.target.files[0], key = event.target.dataset.imageField, docId = A.doc().id, blockId = A.selected;
    const component = A.doc().blocks.find(b => b.id === blockId)?.component;
    attempt(async () => {
      A.State.guard(); const display = component && A.Images.displayWidth(component, key);
      A.pendingInputs++; A.notice("Chargement de l’image locale…"); const ticket = A.State.noticeTicket();
      const image = await A.Files.image(file, display).finally(() => { A.pendingInputs--; });
      await A.State.change(lib => { const b = lib.documents.find(d => d.id === docId)?.blocks.find(b => b.id === blockId); if (!b) throw new Error("La newsletter a changé pendant le chargement de l’image."); M.localImage(b, key, image.value); });
      A.notice(A.Images.describe(image), ticket);
    });
  });
  // Depuis #57, la bascule de composition active passe par une action explicite (bouton « Ouvrir cette newsletter »)
  // et jamais par un `change` du sélecteur, qui serait aussi déclenché par la recherche par frappe sous Firefox et WebKit.
  // Le `change` reste écouté uniquement pour afficher ou masquer le bouton selon la sélection en attente, sans muter l'état.
  get("documents").addEventListener("change", () => {
    get("open-document").hidden = (get("documents").value === A.library.activeId);
  });

  let readings = 0; const reading = "Lecture du fichier de travail…";
  // Compteur de reads actifs : seul le PREMIER import pose la notice de lecture et capture le jeton ; les suivants s'empilent
  // sans toucher ni au #notice ni au ticket. Le jeton reste donc stable tant qu'un import est en cours, et une annonce
  // extérieure posée entre deux imports silencie bien la fin de chacun - plus de ré-autorisation accidentelle par un
  // import plus récent (#122, correctif Astra sur PR 129).
  let readingTicket = 0;
  // Glisser-déposer des blocs (#204), à la souris seulement : la poignée ne devient glissable qu’après un appui de souris.
  // Au clavier, la poignée sélectionne le bloc et mène à « Déplacer à la position… ». Échap ou un dépôt hors de la liste
  // abandonnent sans rien changer et rendent le focus à la poignée.
  const blockList = get("block-list"); let dragging = null;
  const clearMarks = () => blockList.querySelectorAll(".drop-before, .drop-after").forEach(li => li.classList.remove("drop-before", "drop-after"));
  const below = (event, li) => { const box = li.getBoundingClientRect(); return event.clientY > box.top + box.height / 2; };
  const handleOf = id => [...blockList.querySelectorAll("[data-drag-handle]")].find(handle => handle.dataset.dragHandle === id);
  blockList.addEventListener("pointerdown", event => { const handle = event.target.closest("[data-drag-handle]"); if (handle) handle.draggable = event.pointerType === "mouse"; });
  blockList.addEventListener("click", event => {
    const handle = event.target.closest("[data-drag-handle]"); if (!handle) return;
    attempt(() => { A.State.guardEdit(); A.selected = handle.dataset.dragHandle; A.UI.blockList(); A.UI.fields(); get("move-position").focus(); });
  });
  blockList.addEventListener("dragstart", event => {
    const handle = event.target.closest?.("[data-drag-handle]"); if (!handle) return;
    dragging = {id: handle.dataset.dragHandle, dropped: false};
    event.dataTransfer.effectAllowed = "move"; event.dataTransfer.setData("application/x-mail-block", dragging.id);
  });
  blockList.addEventListener("dragover", event => {
    const li = dragging && event.target.closest("#block-list > li"); if (!li) return;
    event.preventDefault(); event.dataTransfer.dropEffect = "move"; clearMarks(); li.classList.add(below(event, li) ? "drop-after" : "drop-before");
  });
  blockList.addEventListener("drop", event => {
    const li = dragging && event.target.closest("#block-list > li"); if (!li) return;
    event.preventDefault(); clearMarks(); dragging.dropped = true;
    const id = dragging.id, from = A.doc().blocks.findIndex(b => b.id === id);
    let to = [...blockList.children].indexOf(li) + (below(event, li) ? 1 : 0); if (from < to) to--;
    attempt(async () => { try { await moveBlock(id, to); } finally { handleOf(id)?.focus(); } });
  });
  blockList.addEventListener("dragend", () => { clearMarks(); if (dragging && !dragging.dropped) handleOf(dragging.id)?.focus(); dragging = null; });
  get("project-input").addEventListener("change", event => {
    const file = event.target.files[0]; if (!file) return;
    attempt(async () => {
      const first = readings === 0; readings++;
      if (first) { A.notice(reading); readingTicket = A.State.noticeTicket(); }
      try {
        const incoming = await A.Imports.prepare(file), merged = A.Imports.merge(A.library, incoming);
        await A.State.change(lib => { Object.assign(lib, merged); A.State.withoutStarter(lib); }); await A.Library.open(A.library.activeId); A.notice(`Import ajouté à Mes newsletters, ${A.Files.imageContents(merged)}. Les newsletters existantes sont conservées.${A.Imports.upgradedNote(incoming)}`, readingTicket);
      } finally { if (!--readings && get("notice").textContent === reading) A.notice(""); }
    });
    event.target.value = "";
  });
  get("catalogue-search").addEventListener("input", A.UI.catalogue);
  // Accès rapide : le lien passe l’aperçu sans le rendre inaccessible, ses propres liens restent tabulables.
  document.addEventListener("click", event => {
    const link = event.target.closest?.("a[data-skip-to]");
    if (link) { event.preventDefault(); get(link.dataset.skipTo)?.focus(); }
  });
  A.UI.catalogue(); A.State.start();
})();
