/* Deux vues du même état ; la bibliothèque n’ajoute aucun stockage ni contrat. */
(() => {
  "use strict";
  const A = window.MailBuilder, M = A.Model, get = id => document.getElementById(id), esc = A.Render.escape;
  let currentDialog, busy = false, navigation = Promise.resolve();
  get("library-name").setAttribute("aria-describedby", "library-dialog-error");
  const find = id => { const doc = A.library.documents.find(d => d.id === id); if (!doc) throw new Error("Cette newsletter n’est plus disponible."); return doc; };
  const attempt = async action => { try { await action(); } catch (cause) { A.error(cause.message); } };
  // #207 : la navigation n’est exposée que si l’un de ses boutons est visible (VoiceOver annonçait une navigation vide).
  const syncNav = () => { get("workspace-nav").hidden = get("resume-document").hidden && get("library-back").hidden; };
  function show(editor) {
    get("library-home").hidden = editor; get("editor-page").hidden = !editor;
    get("library-back").hidden = !editor; get("resume-document").hidden = editor || !!A.State?.fresh?.(); syncNav(); A.UI.pageTitle();
    // #221 : défilement minimal, le même partout. Par défaut, Firefox centrait le titre et faisait sortir de la fenêtre le message
    // d'erreur placé au-dessus (stockage indisponible) ; WebKit ne défilait pas et laissait le titre à moitié hors de la fenêtre.
    const title = get(editor ? "composition-title" : "home-title");
    title.focus({preventScroll: true}); title.scrollIntoView({block: "nearest"});
  }
  // Première visite (#205) : l’accueil guide en trois étapes. Les zones existantes (exemples, plan vide, aide à l’installation)
  // y sont déplacées, jamais dupliquées : identifiants et écouteurs restent uniques. Elles regagnent ensuite leur place.
  // Les repères sont posés au premier accueil guidé : le contrat isolé de library.js n’a pas de vrai DOM.
  let movable;
  const anchored = () => [["examples", "welcome-create"], ["home-create", "welcome-create"], ["install-help", "welcome-install"]]
    .map(([id, slot]) => { const node = get(id), anchor = document.createComment(""); node.before(anchor); return {node, anchor, slot: get(slot)}; });
  function welcome() {
    const fresh = !!A.State?.fresh?.();
    // Sans bouton ni explication, l’atelier est installé (pwa.js) : l’étape « Installer » n’a plus d’objet, et l’aide garde
    // dans l’en-tête le lien du portable (#210).
    const installStep = fresh && !get("install-help").hidden && !(get("install-explain").hidden && get("install").hidden);
    get("welcome").hidden = !fresh; get("home-intro").hidden = fresh; get("welcome-install-step").hidden = !installStep;
    if (fresh) movable ??= anchored();
    // Une zone déjà en place n’est pas réinsérée : le focus qu’elle contient est préservé.
    for (const {node, anchor, slot} of movable || []) {
      if (node.id === "install-help" ? installStep : fresh) { if (node.parentNode !== slot) slot.append(node); }
      else if (anchor.nextSibling !== node) anchor.after(node);
    }
    // Sous le titre d’étape, « Exemples » descend d’un niveau.
    if (fresh) get("examples-title").setAttribute("aria-level", "4"); else get("examples-title").removeAttribute("aria-level");
    for (const card of get("examples-list").querySelectorAll("h4")) if (fresh) card.setAttribute("aria-level", "5"); else card.removeAttribute("aria-level");
    get("newsletter-list").hidden = fresh; get("reset-zone").hidden = fresh; get("library-count").hidden = fresh; get("storage-help").hidden = fresh;
    get("resume-document").hidden = fresh || !get("editor-page").hidden; syncNav();
  }
  function refresh() {
    welcome();
    const labels = new Map(A.UI.documentLabels());
    get("newsletter-list").innerHTML = A.library.documents.map(doc => `<li class="fr-col-12 fr-col-md-6" data-document="${esc(doc.id)}"><div class="app-panel"><h3><button class="fr-btn fr-btn--tertiary-no-outline" data-library-action="open" aria-label="Ouvrir ${esc(labels.get(doc.id))}">${esc(labels.get(doc.id))}</button></h3><p>${esc(doc.subject || "Sans objet")} · ${A.Model.quantity(doc.blocks.length, "bloc")}${doc.id === A.library.activeId ? " · Newsletter ouverte" : ""}</p><div class="actions">${[["rename", "Renommer"], ["duplicate", "Dupliquer"], ["export", "Exporter"], ["remove", "Supprimer"]].map(([action, label]) => `<button class="fr-btn fr-btn--secondary" data-library-action="${action}" aria-label="${label} la newsletter ${esc(labels.get(doc.id))}">${label}</button>`).join("")}</div></div></li>`).join("");
    get("resume-document").textContent = `Reprendre « ${labels.get(A.doc().id)} »`;
  }
  function focusRow(id, action = "open") {
    const item = [...get("newsletter-list").children].find(e => e.dataset.document === id);
    if (get("editor-page").hidden) (item?.querySelector(`[data-library-action="${action}"]`) || get("home-title")).focus();
    else get("composition-title").focus();
  }
  // Changer de vue attend les écritures en cours sans exiger leur succès : après un échec, le travail reste en mémoire.
  function navigate(action) {
    const next = navigation.then(action);
    // Un refus reste transmis à l’appelant, sans bloquer les demandes suivantes.
    navigation = next.catch(() => {}); return next;
  }
  async function open(id) {
    A.State.guard(); find(id);
    return navigate(async () => {
      await A.State.settle();
      if (id !== A.library.activeId) { await A.State.change(lib => { lib.activeId = id; }, true, false, true); await A.State.settle(); }
      // Depuis l’accueil, le cadre doit être visible avant de charger son aperçu.
      // Dans l’éditeur, State.change a déjà rendu : une seconde navigation blob peut être perdue sous WebKit.
      const alreadyVisible = !get("editor-page").hidden;
      show(true); if (!alreadyVisible) A.UI.refresh();
    });
  }
  async function home() {
    A.State.guard();
    return navigate(async () => { await A.State.settle(); refresh(); show(false); });
  }
  // Message commun : signale un objet daté qui n'a pas été repris tel quel.
  const subjectNotice = (done, replaced) => replaced === null ? `${done}.` : `${done}. L’objet d’origine contenait une date (« ${replaced} ») : il est remplacé par le nom de la newsletter. Mettez-le à jour avant l’envoi.`;
  async function duplicate(id) {
    A.State.guard(); const made = M.derive(find(id), M.uniqueName(`${find(id).name} · copie`, A.library.documents)), clone = made.doc;
    A.notice(""); const ticket = A.State.noticeTicket(); await A.State.change(lib => { lib.documents.push(clone); lib.activeId = clone.id; });
    await A.State.settle(); focusRow(clone.id);
    A.notice(subjectNotice(A.State.saved() ? "Copie indépendante ajoutée et enregistrée dans Mes newsletters" : "Copie indépendante ajoutée en mémoire, non enregistrée : exportez vos newsletters pour la conserver", made.replacedSubject), ticket);
  }
  function ask(kind, id) {
    A.State.guard(); const doc = find(id), removing = kind === "remove";
    currentDialog = {kind, id, index: A.library.documents.findIndex(d => d.id === id), opener: document.activeElement};
    get("library-dialog-title").textContent = removing ? `Supprimer « ${new Map(A.UI.documentLabels()).get(doc.id)} » ?` : "Renommer la newsletter";
    get("library-dialog-description").textContent = removing ? "Cette newsletter sera retirée de ce navigateur. Les fichiers déjà exportés restent conservés." : "Le nom change dans Mes newsletters ; l’objet du courriel reste conservé.";
    get("library-name-field").hidden = removing; get("library-name").disabled = removing;
    get("library-name").value = doc.name; get("library-name").removeAttribute("aria-invalid"); get("library-dialog-error").textContent = "";
    get("library-confirm").textContent = removing ? "Supprimer cette newsletter" : "Enregistrer le nom";
    get("library-dialog").showModal(); get(removing ? "library-cancel" : "library-name").focus();
    if (!removing) get("library-name").select();
  }
  // Retrait d’un modèle ou d’une identité : même fenêtre de confirmation, élément désigné par son identifiant.
  const itemKinds = {templates: {noun: "le modèle", the: "Ce modèle", button: "Retirer ce modèle", done: "Modèle", ended: "retiré"}, identities: {noun: "l’identité", the: "Cette identité", button: "Retirer cette identité", done: "Identité", ended: "retirée"}};
  function askRemoval(list, id) {
    A.State.guard(); const item = A.library[list].find(x => x.id === id), kind = itemKinds[list];
    if (!item) throw new Error("Cet élément n’est plus disponible.");
    const same = A.library[list].filter(x => x.name === item.name), rank = same.indexOf(item) + 1;
    currentDialog = {kind: "item", list, id, opener: document.activeElement};
    get("library-dialog-title").textContent = `Retirer ${kind.noun} « ${item.name} » ?${same.length > 1 ? ` (n° ${rank} sur ${same.length} du même nom)` : ""}`;
    get("library-dialog-description").textContent = `${kind.the} sera retiré${list === "identities" ? "e" : ""} de ce navigateur. Les newsletters déjà créées et les fichiers exportés ne changent pas.`;
    get("library-name-field").hidden = true; get("library-name").disabled = true; get("library-name").removeAttribute("aria-invalid"); get("library-dialog-error").textContent = "";
    get("library-confirm").textContent = kind.button; get("library-dialog").showModal(); get("library-cancel").focus();
  }
  get("newsletter-list").addEventListener("click", event => {
    const button = event.target.closest("[data-library-action]"); if (!button) return;
    const id = button.closest("[data-document]").dataset.document, action = button.dataset.libraryAction;
    attempt(async () => {
      A.State.guard();
      if (action === "open") return open(id);
      if (action === "duplicate") return duplicate(id);
      if (action === "export") { A.Files.json(M.document(find(id)), A.Files.exportName(find(id).name, "courriel.json")); A.notice(`Newsletter choisie proposée au téléchargement ${A.Files.imageContents(find(id))}.`); return; }
      ask(action, id);
    });
  });
  get("library-cancel").addEventListener("click", () => get("library-dialog").close());
  get("library-dialog").addEventListener("cancel", event => { if (busy) event.preventDefault(); });
  get("library-dialog").addEventListener("close", () => {
    if (!currentDialog) return;
    if (currentDialog.kind === "item") { currentDialog.opener?.focus(); return; }
    const exists = A.library.documents.some(d => d.id === currentDialog.id);
    // Dans l’éditeur, si la newsletter existe toujours (suppression annulée, renommage), le focus revient au bouton qui a ouvert la fenêtre (RGAA 7.1).
    if (exists && !get("editor-page").hidden && currentDialog.opener?.isConnected) { currentDialog.opener.focus(); return; }
    const fallback = A.library.documents[Math.min(currentDialog.index, A.library.documents.length - 1)].id;
    focusRow(exists ? currentDialog.id : fallback, exists ? currentDialog.kind : "open");
  });
  get("library-form").addEventListener("submit", async event => {
    event.preventDefault(); if (busy || !currentDialog) return;
    const target = {...currentDialog}, label = get("library-name").value.trim();
    if (target.kind === "rename" && !label) { get("library-dialog-error").textContent = "Renseignez un nom pour la newsletter."; get("library-name").setAttribute("aria-invalid", "true"); get("library-name").focus(); return; }
    busy = true; get("library-confirm").disabled = get("library-cancel").disabled = true; A.notice("");
    try {
      A.State.guard();
      if (target.kind === "item") {
        const kind = itemKinds[target.list], item = A.library[target.list].find(x => x.id === target.id);
        if (!item) throw new Error("Cet élément n’est plus disponible.");
        await A.State.change(lib => { lib[target.list] = lib[target.list].filter(x => x.id !== target.id); });
        get("library-dialog").close();
        // Un échec de sauvegarde a déjà affiché son propre message : pas d’annonce de réussite.
        try { await A.State.flush(); } catch (cause) { if (get("error").hidden) throw cause; return; }
        A.notice(`${kind.done} « ${item.name} » ${kind.ended}.`); return;
      }
      find(target.id); let emptied = false;
      await A.State.change(lib => {
        if (target.kind === "rename") lib.documents.find(d => d.id === target.id).name = label;
        else {
          lib.documents = lib.documents.filter(d => d.id !== target.id);
          if (!lib.documents.length) { lib.documents.push(M.create()); emptied = true; }
          if (lib.activeId === target.id) lib.activeId = lib.documents[0].id;
        }
      });
      get("library-dialog").close(); await A.State.settle();
      const fallback = A.library.documents[Math.min(target.index, A.library.documents.length - 1)].id;
      focusRow(target.kind === "rename" ? target.id : fallback, target.kind === "rename" ? "rename" : "open");
      if (A.State.saved()) A.notice(target.kind === "rename" ? "Nom enregistré." : emptied ? "Dernière newsletter supprimée. Une newsletter de départ avec six blocs est prête pour la suite." : "Newsletter supprimée ; les autres sont conservées.");
      else A.notice(`${target.kind === "rename" ? "Nom modifié en mémoire, non enregistré" : emptied ? "Dernière newsletter retirée en mémoire, retrait non enregistré ; une newsletter de départ avec six blocs est prête" : "Newsletter retirée en mémoire, retrait non enregistré"} : exportez vos newsletters pour conserver cet état.`);
    } catch (cause) { if (get("library-dialog").open) get("library-dialog-error").textContent = cause.message; else A.error(cause.message); }
    finally { busy = false; get("library-confirm").disabled = get("library-cancel").disabled = false; }
  });
  // Restaurer une sauvegarde (#200) : un export de bibliothèque remplace toute la bibliothèque, après confirmation,
  // par le point d’entrée commun (#208). Tout autre fichier est refusé avant la fenêtre, sans rien changer.
  // #261 : l’état précédent est décalé par tout enregistrement réussi, même sans modification (« Enregistrer maintenant »,
  // ouverture d’une autre newsletter, écriture automatique) : les messages ne promettent la récupération que jusque-là.
  const counted = lib => [[lib.documents.length, "newsletter"], [lib.templates.length, "modèle"], [lib.identities.length, "identité"]].map(([n, noun]) => `${n} ${noun}${n > 1 ? "s" : ""}`).join(", ");
  let restoring = null, restoringBusy = false;
  async function chooseRestore(file) {
    let text; try { text = await file.text(); } catch { throw new Error(`Le fichier « ${file.name} » n’a pas pu être lu. Vos newsletters sont inchangées.`); }
    let raw; try { raw = JSON.parse(text); } catch { throw new Error("Le fichier ou le contenu collé est invalide ou incomplet. Vos newsletters sont inchangées."); }
    if (raw && typeof raw === "object" && "token" in raw && "library" in raw) throw new Error("Ce fichier est une copie de diagnostic : il ne peut être ni restauré ni importé. Choisissez une sauvegarde exportée par l’atelier.");
    if (raw?.schema !== "dsfr-mail/library") throw new Error(["dsfr-mail/document", "builder-mail-prototype/1"].includes(raw?.schema) ? "Ce fichier contient une seule newsletter : utilisez « Ajouter une newsletter ou une sauvegarde depuis un fichier ». Vos newsletters sont inchangées." : "Ce fichier n’est pas une sauvegarde de l’atelier. Vos newsletters sont inchangées.");
    const incoming = await A.Imports.prepare(text);
    restoring = {library: incoming.value, name: file.name, note: A.Imports.upgradedNote(incoming)};
    get("restore-dialog-description").textContent = `Le fichier « ${file.name} » contient ${counted(incoming.value)}. Il remplacera le contenu actuel de ce navigateur : ${counted(A.library)}. Pour garder vos newsletters actuelles, exportez-les d’abord avec « Exporter d’abord vos newsletters ». Sinon, « Restaurer l’état précédent » ne les rend que jusqu’au prochain enregistrement, automatique ou manuel.${restoring.note}`;
    get("restore-dialog-error").textContent = "";
    get("restore-dialog").showModal(); get("restore-cancel").focus();
  }
  get("restore-input").addEventListener("change", event => {
    const file = event.target.files[0]; event.target.value = ""; if (!file) return;
    attempt(() => chooseRestore(file));
  });
  get("restore-export").addEventListener("click", () => { try { A.Actions["export-library"](); } catch (cause) { get("restore-dialog-error").textContent = cause.message; } });
  get("restore-cancel").addEventListener("click", () => get("restore-dialog").close());
  get("restore-dialog").addEventListener("cancel", event => { if (restoringBusy) event.preventDefault(); });
  get("restore-dialog").addEventListener("close", () => { if (restoring) get("restore-input").focus(); restoring = null; });
  get("restore-form").addEventListener("submit", async event => {
    event.preventDefault(); if (restoringBusy || !restoring) return;
    const target = restoring; restoringBusy = true; get("restore-confirm").disabled = get("restore-cancel").disabled = get("restore-export").disabled = true; A.notice("");
    try {
      await A.State.replaceLibrary(M.copy(target.library), {reason: "remplacement", keepPrevious: true});
      restoring = null; get("restore-dialog").close();
      refresh(); show(false); get("home-title").focus();
      A.notice(`Sauvegarde « ${target.name} » restaurée : ${counted(A.library)}. Les newsletters précédentes restent récupérables par « Restaurer l’état précédent » jusqu’au prochain enregistrement, automatique ou manuel.${target.note}`);
    } catch (cause) { get("restore-dialog-error").textContent = cause.message; }
    finally { restoringBusy = false; get("restore-confirm").disabled = get("restore-cancel").disabled = get("restore-export").disabled = false; }
  });
  // Tout effacer (#201) : la bibliothèque revient à l’état d’un navigateur neuf, sans état précédent récupérable,
  // par le point d’entrée commun (#208). Le programme hors connexion n’est pas touché.
  let resetBusy = false;
  // #229 : une seule voie ouvre la fenêtre, l’action « reset-library » de la table d’actions, exécutée par le répartiteur de l’éditeur.
  function askReset() {
    A.State.guard();
    get("reset-dialog-description").textContent = `Tout le contenu de ce navigateur sera supprimé : ${counted(A.library)}. Il ne pourra pas être récupéré dans l’atelier. Exportez-le d’abord pour en garder un fichier.`;
    get("reset-dialog-error").textContent = ""; get("reset-dialog").showModal(); get("reset-cancel").focus();
  }
  get("reset-export").addEventListener("click", () => { try { A.Actions["export-library"](); } catch (cause) { get("reset-dialog-error").textContent = cause.message; } });
  get("reset-cancel").addEventListener("click", () => get("reset-dialog").close());
  get("reset-dialog").addEventListener("cancel", event => { if (resetBusy) event.preventDefault(); });
  get("reset-form").addEventListener("submit", async event => {
    event.preventDefault(); if (resetBusy) return;
    resetBusy = true; get("reset-confirm").disabled = get("reset-cancel").disabled = get("reset-export").disabled = true; A.notice("");
    try {
      await A.State.replaceLibrary(M.initial(), {reason: "effacement", keepPrevious: false});
      get("reset-dialog").close(); refresh(); show(false); get("home-title").focus();
    } catch (cause) { get("reset-dialog-error").textContent = cause.message; }
    finally { resetBusy = false; get("reset-confirm").disabled = get("reset-cancel").disabled = get("reset-export").disabled = false; }
  });
  // Exemples (#202) : construits depuis le code de l’atelier, jamais enregistrés ; seule leur copie entre dans Mes newsletters.
  // Optional chaining : le contrat isolé de library.js (tests/document-labels.test.cjs) injecte un MailBuilder sans exemples.
  get("examples-list").innerHTML = (A.Examples?.list || []).map(e => `<li class="fr-col-12 fr-col-md-6" data-example="${esc(e.key)}"><div class="app-panel"><h4>${esc(e.label)}</h4><p>${esc(e.description)}</p><div class="actions"><button class="fr-btn fr-btn--secondary" type="button" data-example-action="preview" aria-label="Prévisualiser l’exemple « ${esc(e.label)} »">Prévisualiser</button><button class="fr-btn fr-btn--secondary" type="button" data-example-action="create" aria-label="Créer à partir de cet exemple « ${esc(e.label)} »">Créer à partir de cet exemple</button></div></div></li>`).join("");
  let previewing = null, previewUrl = "", releasePreviews = null, creating = false;
  // Un second clic pendant la sauvegarde ne crée pas de seconde copie.
  async function createFrom(key) {
    if (creating) return;
    creating = true;
    try { await createExample(key); } finally { creating = false; }
  }
  async function createExample(key) {
    const example = A.Examples.get(key), ticket = A.State.noticeTicket();
    await A.State.change(lib => { A.State.withoutStarter(lib); const doc = A.Examples.build(key, M.uniqueName(example.label, lib.documents)); lib.documents.push(doc); lib.activeId = doc.id; });
    await open(A.library.activeId); get("document-name").focus(); get("document-name").select();
    A.notice(`Newsletter créée à partir de l’exemple « ${example.label} » : remplacez ses textes, noms et liens fictifs avant l’envoi.`, ticket);
  }
  function preview(key, opener) {
    const example = A.Examples.get(key);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(new Blob([A.Render.html(A.Examples.build(key))], {type: "text/html"}));
    previewing = {key, opener};
    get("example-dialog-title").textContent = `Exemple : ${example.label}`;
    get("example-create").setAttribute("aria-label", `Créer à partir de cet exemple « ${example.label} »`);
    // Le cadre n’existe que pendant l’aperçu : aucun contexte de navigation ne reste derrière les autres dialogues.
    const frame = document.createElement("iframe"); frame.id = "example-preview"; frame.className = "example-preview";
    // Aperçu non interactif : hors de la tabulation, Échap reste reçu par le dialogue.
    frame.setAttribute("sandbox", ""); frame.tabIndex = -1; frame.title = `Aperçu de l’exemple « ${example.label} »`; frame.src = previewUrl;
    // Comme la confirmation avant copie, les aperçus de fond sont retirés tant que le dialogue est ouvert.
    releasePreviews ??= A.Preview.suspend();
    get("example-frame").replaceChildren(frame);
    try { get("example-dialog").showModal(); }
    catch (cause) { get("example-frame").replaceChildren(); releasePreviews?.(); releasePreviews = null; previewing = null; URL.revokeObjectURL(previewUrl); previewUrl = ""; throw cause; }
    get("example-close").focus();
  }
  get("examples-list").addEventListener("click", event => {
    const button = event.target.closest("[data-example-action]"), key = button?.closest("[data-example]")?.dataset.example;
    if (!key) return;
    if (button.dataset.exampleAction === "preview") attempt(() => preview(key, button));
    else attempt(() => createFrom(key));
  });
  get("example-close").addEventListener("click", () => get("example-dialog").close());
  get("example-dialog").addEventListener("close", () => { const opener = previewing?.opener; previewing = null; get("example-frame").replaceChildren(); releasePreviews?.(); releasePreviews = null; if (previewUrl) { URL.revokeObjectURL(previewUrl); previewUrl = ""; } opener?.isConnected && opener.focus(); });
  get("example-create").addEventListener("click", () => { const key = previewing?.key; previewing = null; get("example-dialog").close(); if (key) attempt(() => createFrom(key)); });
  A.Library = Object.freeze({subjectNotice, refresh, welcome, open, home, duplicate, ask, askRemoval, askReset});
})();
