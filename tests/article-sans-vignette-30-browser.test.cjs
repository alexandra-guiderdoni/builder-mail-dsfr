const test = require('node:test');
const path = require('node:path');
const {open, click, expand, saved, selectBlock, chromium, assert, fs, root} = require('./browser-support.cjs');

// #270 : « Article avec vignette » (mail-30) se comporte comme mail-31 (#265, #268) : bouton « Retirer la vignette »
// en image locale comme en ligne, nom « Article sans vignette », vignette qu’on peut remettre, raccourci dans la liste.
const SHORTCUT = 'mail-30-sans-image', OTHER = 'mail-31-sans-image', ADDRESS = 'https://images.example/vignette.png';
const PNG = path.join(root, 'app/assets/icon-192.png');
const g = name => `« ${name} »`;
const entries = page => page.locator('#catalogue option').evaluateAll(nodes => nodes.map(n => ({value: n.value, label: n.textContent, family: n.parentElement.label})));
const block = page => page.evaluate(() => { const A = MailBuilder, b = A.doc().blocks.find(x => x.id === A.selected); return {component: b.component, f0: b.values.f0, f1: b.values.f1, remote: b.remoteImages?.f0 ?? null, label: A.Model.blockLabel(b)}; });

async function addMail30(page) {
  await expand(page, 'Ajouter un composant');
  await page.locator('#catalogue').selectOption('mail-30');
  await click(page, '[data-action=add-block]'); await saved(page);
}

test('#270 : retirer la vignette locale de mail-30 renomme le bloc, annonce, garde le focus et rend un article sans image', async () => {
  const browser = await chromium.launch({headless: true});
  try {
    const {page, observations} = await open(browser);
    await addMail30(page);
    await page.locator('[data-image-field="f0"]').setInputFiles(PNG);
    await page.locator('#notice').filter({hasText: 'Image locale incorporée'}).waitFor(); await saved(page);
    assert.equal(await page.locator('label[for="field-f0"]').textContent(), 'Vignette facultative');
    assert.equal(await page.locator('[data-local-image] .image-field > img').getAttribute('alt'), 'Aperçu de la vignette sélectionnée');
    await page.locator('#field-f1').fill('Alternative synthétique');
    await saved(page);
    assert.equal(await page.locator('[data-block-action=remove-image]').textContent(), 'Retirer la vignette');
    await click(page, '[data-block-action=remove-image]'); await saved(page);
    assert.deepEqual(await block(page), {component: 'mail-30', f0: '', f1: '', remote: null, label: 'Article sans vignette'});
    assert.equal(await page.locator('#notice').textContent(), `Vignette retirée du bloc ${g('Article avec vignette')}.`);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'field-f0');
    assert.equal(await page.locator('#block-editor h3').textContent(), 'Article sans vignette');
    assert.match(await page.locator('#block-list [aria-pressed=true]').textContent(), /Article sans vignette/);
    assert.equal(await page.locator('#block-editor .image-field .muted').first().textContent(), 'Sans vignette');
    assert.equal(await page.locator('[data-block-action=remove-image]').count(), 0, 'plus rien à retirer');
    const rendered = await page.evaluate(() => { const A = MailBuilder, b = A.doc().blocks.find(x => x.id === A.selected); return A.Render.block(b); });
    assert.doesNotMatch(rendered, /<img\b|<a\b/);
    assert.match(rendered, /Titre/);
    // Une vignette remise rend au bloc son nom et son gabarit.
    await page.locator('[data-image-field="f0"]').setInputFiles(PNG);
    await page.locator('#notice').filter({hasText: 'Image locale incorporée'}).waitFor(); await saved(page);
    assert.equal((await block(page)).label, 'Article avec vignette');
    assert.match(await page.evaluate(() => { const A = MailBuilder; return A.Render.block(A.doc().blocks.find(x => x.id === A.selected)); }), /<img\b/);
    assert.deepEqual(observations.errors, []);
  } finally { await browser.close(); }
});

test('#270 : une vignette en ligne de mail-30 se retire aussi, adresse et brouillon compris', async () => {
  const browser = await chromium.launch({headless: true});
  try {
    const png = await fs.readFile(PNG);
    const {page, observations} = await open(browser, {}, async p => p.route('https://images.example/**', route => route.fulfill({status: 200, contentType: 'image/png', body: png})));
    await addMail30(page);
    await page.locator('[data-image-source="f0"]').selectOption('remote');
    const input = page.locator('[data-remote-image-url="f0"]');
    await input.fill(ADDRESS); await input.press('Enter');
    await page.waitForFunction(url => MailBuilder.doc().blocks.find(b => b.id === MailBuilder.selected)?.remoteImages?.f0 === url, ADDRESS); await saved(page);
    assert.equal(await page.locator('[data-remote-image] img').first().getAttribute('alt'), 'Aperçu de la vignette hébergée');
    assert.equal((await block(page)).label, 'Article avec vignette');
    assert.equal(await page.evaluate(() => MailBuilder.doc().version), 2);
    await input.fill('https://images.example/brouillon.png');
    await click(page, '[data-block-action=remove-image]'); await saved(page);
    assert.deepEqual(await block(page), {component: 'mail-30', f0: '', f1: '', remote: null, label: 'Article sans vignette'});
    assert.deepEqual(await page.evaluate(() => [...MailBuilder.drafts.values()].map(d => d.value)), []);
    assert.equal(await page.evaluate(() => MailBuilder.doc().version), 1);
    assert.equal(await page.locator('[data-image-source="f0"]').inputValue(), 'local');
    assert.deepEqual(observations.errors, []);
  } finally { await browser.close(); }
});

test('#270 : la liste propose « Article sans vignette » après « Article avec vignette », trouvé avec l’autre raccourci', async () => {
  const browser = await chromium.launch({headless: true});
  try {
    const {page, observations} = await open(browser);
    await expand(page, 'Ajouter un composant');
    const all = await entries(page), at = all.findIndex(entry => entry.value === SHORTCUT);
    assert.equal(all.length, 54, 'les 52 composants et les deux raccourcis');
    assert.equal(all[at - 1].value, 'mail-30');
    assert.deepEqual(all[at], {value: SHORTCUT, label: 'Article sans vignette', family: all[at - 1].family});
    assert.equal(await page.locator('#catalogue-count').textContent(), '52 composants sur 52');
    for (const query of ['sans vignette', 'sans image', 'texte seul', 'sans photo', 'Article sans ima', 'sans-image']) {
      await page.locator('#catalogue-search').fill(query);
      assert.deepEqual((await entries(page)).map(entry => entry.value), [SHORTCUT, OTHER], query);
    }
    assert.equal(await page.locator('#catalogue-count').textContent(), '2 composants sur 52');
    await page.waitForFunction(() => document.getElementById('catalogue-status').textContent === '2 composants trouvés sur 52.');
    for (const query of ['image', 'photo', 'vignette', 'photo sans texte', 'sans lien']) {
      await page.locator('#catalogue-search').fill(query);
      assert(!(await entries(page)).some(entry => entry.value === SHORTCUT), `« ${query} » ne propose pas le raccourci`);
    }
    await page.locator('#catalogue-search').fill('');
    // Choisir le raccourci : aperçu sans vignette, aide, ajout après le bloc sélectionné.
    const second = await page.evaluate(() => MailBuilder.doc().blocks[1].id);
    await selectBlock(page, second);
    await page.locator('#catalogue').selectOption(SHORTCUT);
    assert.match(await page.locator('#catalogue-add-help').textContent(), /^Composant choisi : « Article sans vignette »\./);
    const preview = page.frameLocator('#catalogue-preview');
    await preview.getByText('Titre', {exact: true}).waitFor();
    assert.equal(await preview.locator('img').count(), 0, 'l’aperçu du raccourci ne montre aucune vignette');
    await click(page, '[data-action=add-block]'); await saved(page);
    const added = await page.evaluate(() => { const A = MailBuilder, b = A.doc().blocks.find(x => x.id === A.selected); return {...{component: b.component, f0: b.values.f0, f1: b.values.f1}, position: A.doc().blocks.indexOf(b)}; });
    assert.deepEqual(added, {component: 'mail-30', f0: '', f1: '', position: 2});
    assert.ok((await page.locator('#notice').textContent()).startsWith(`Bloc ${g('Article sans vignette')} ajouté`));
    assert.deepEqual(observations.errors, []);
  } finally { await browser.close(); }
});

// Relecture Codex de #271 : une adresse saisie sans être appliquée ne doit pas masquer le retrait de la vignette locale,
// toujours active ; le retrait abandonne aussi ce brouillon. Même parcours pour mail-31.
for (const component of ['mail-30', 'mail-31']) test(`#270 : ${component} avec vignette locale et adresse non appliquée garde « Retirer la vignette »`, async () => {
  const browser = await chromium.launch({headless: true});
  try {
    const {page, observations} = await open(browser);
    await expand(page, 'Ajouter un composant');
    await page.locator('#catalogue').selectOption(component);
    await click(page, '[data-action=add-block]'); await saved(page);
    await page.locator('[data-image-source="f0"]').selectOption('remote');
    await page.locator('[data-remote-image-url="f0"]').fill('https://images.example/brouillon.png');
    assert.equal(await page.locator('[data-block-action=remove-image]').count(), 1, 'la vignette locale reste active : son retrait reste proposé');
    await click(page, '[data-block-action=remove-image]'); await saved(page);
    const state = await block(page);
    assert.equal(state.f0, ''); assert.equal(state.remote, null);
    assert.match(state.label, /^Article sans vignette/);
    assert.deepEqual(await page.evaluate(() => [...MailBuilder.drafts.values()].map(d => d.value)), []);
    assert.deepEqual(observations.errors, []);
  } finally { await browser.close(); }
});

test('#270 : après un retrait en ligne, focus, annonce et aperçu suivent ; copie et export rendent l’article sans vignette', async () => {
  const browser = await chromium.launch({headless: true});
  try {
    const png = await fs.readFile(PNG);
    const {page, observations} = await open(browser, {}, async p => p.route('https://images.example/**', route => route.fulfill({status: 200, contentType: 'image/png', body: png})));
    await addMail30(page);
    await page.locator('[data-image-source="f0"]').selectOption('remote');
    const input = page.locator('[data-remote-image-url="f0"]');
    await input.fill(ADDRESS); await input.press('Enter');
    await page.waitForFunction(url => MailBuilder.doc().blocks.find(b => b.id === MailBuilder.selected)?.remoteImages?.f0 === url, ADDRESS); await saved(page);
    const preview = page.frameLocator('#preview');
    await preview.locator(`img[src="${ADDRESS}"]`).waitFor();
    await click(page, '[data-block-action=remove-image]'); await saved(page);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'field-f0');
    assert.equal(await page.locator('#notice').textContent(), `Vignette retirée du bloc ${g('Article avec vignette')}.`);
    await preview.locator(`img[src="${ADDRESS}"]`).waitFor({state: 'detached'});
    // Copie et export, avec et sans lien source : aucune image ajoutée par l’article, titre présent, lien source seulement s’il est renseigné.
    const outputs = await page.evaluate(() => {
      const A = MailBuilder, M = A.Model, images = html => (html.match(/<img\b/gi) || []).length;
      const base = M.create('Témoin', [5]), bare = M.create('Article', [5, 'mail-30-sans-image']), linked = M.create('Article', [5, 'mail-30-sans-image']);
      for (const d of [bare, linked]) d.blocks[1].values.f3 = 'Titre synthétique sans vignette';
      linked.blocks[1].source = 'https://example.org/source';
      return [base, bare, linked].map(d => ({copy: A.Render.clipboardHtml(d), file: A.Render.exportHtml(d)})).map(o => ({copyImages: images(o.copy), fileImages: images(o.file), copy: o.copy, file: o.file}));
    });
    const [base, bare, linked] = outputs;
    for (const out of [bare, linked]) {
      assert.equal(out.copyImages, base.copyImages); assert.equal(out.fileImages, base.fileImages);
      assert.ok(out.copy.includes('Titre synthétique sans vignette') && out.file.includes('Titre synthétique sans vignette'));
    }
    assert.ok(!bare.copy.includes('https://example.org/source') && !bare.file.includes('https://example.org/source'));
    assert.ok(linked.copy.includes('href="https://example.org/source"') && linked.file.includes('href="https://example.org/source"'));
    assert.deepEqual(observations.errors, []);
  } finally { await browser.close(); }
});

// Relecture Codex de #271 : un fichier v2 peut porter une vignette en ligne, f0 vide et une alternative. Revenir au fichier
// local laisse l’article sans vignette : son alternative ne doit pas rester dans la composition.
test('#270 : revenir au fichier local sans vignette locale vide l’alternative', async () => {
  const browser = await chromium.launch({headless: true});
  try {
    const {page, observations} = await open(browser);
    await page.evaluate(address => MailBuilder.State.change(lib => {
      const d = lib.documents.find(d => d.id === lib.activeId), b = MailBuilder.Model.createBlock('mail-30');
      b.values.f0 = ''; b.values.f1 = 'Alternative de la vignette en ligne'; b.remoteImages = {f0: address}; d.blocks = [b]; MailBuilder.selected = b.id;
    }), ADDRESS); await saved(page);
    await page.locator('[data-image-source="f0"]').selectOption('local');
    await page.waitForFunction(() => !MailBuilder.doc().blocks[0].remoteImages); await saved(page);
    assert.deepEqual(await block(page), {component: 'mail-30', f0: '', f1: '', remote: null, label: 'Article sans vignette'});
    assert.deepEqual(observations.errors, []);
  } finally { await browser.close(); }
});
