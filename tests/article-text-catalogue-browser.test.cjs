const test = require('node:test');
const {open, click, expand, saved, selectBlock, chromium, assert} = require('./browser-support.cjs');

// Retour d’un utilisateur, 30 novembre 2026 : « Article sans image » n’apparaissait pas dans la liste des composants ;
// il fallait dupliquer l’article de l’exemple. Le catalogue garde ses 52 composants : la liste propose en plus un
// raccourci, rangé après « Article avec vignette et lien », qui ajoute cet article image déjà retirée. Il compte comme
// le composant qu’il crée : les compteurs restent sur 52.
const SHORTCUT = 'mail-31-sans-image';
// #270 : « Article sans vignette » (mail-30) a lui aussi son raccourci ; les recherches d’absence d’image trouvent les deux.
const BOTH = ['mail-30-sans-image', SHORTCUT];
const entries = page => page.locator('#catalogue option').evaluateAll(nodes => nodes.map(n => ({value: n.value, label: n.textContent, family: n.parentElement.label})));

test('la liste propose « Article sans vignette, avec lien » après l’article avec vignette, dans la même famille', async () => {
  const browser = await chromium.launch({headless: true});
  try {
    const {page, observations} = await open(browser);
    await expand(page, 'Ajouter un composant');
    const all = await entries(page), at = all.findIndex(entry => entry.value === SHORTCUT);
    assert.equal(all.length, 54, 'les 52 composants et les deux raccourcis');
    assert(at > 0, 'raccourci absent de la liste');
    assert.deepEqual(all[at], {value: SHORTCUT, label: 'Article sans vignette, avec lien', family: all[at - 1].family});
    assert.equal(all[at - 1].value, 'mail-31');
    assert.equal(await page.locator('#catalogue-count').textContent(), '52 composants sur 52');
    await page.locator('#catalogue-search').fill('sans image');
    assert.deepEqual((await entries(page)).map(entry => entry.value), BOTH);
    assert.equal(await page.locator('#catalogue-count').textContent(), '2 composants sur 52');
    // « sans image », « sans photo »… forment un seul mot : ces recherches trouvent les deux raccourcis, et eux seuls.
    // Frappe en cours (« Article sans ima ») et écritures « sans-image », « sans l’image » comprises.
    for (const query of ['texte seul', 'sans photo', 'article sans vignette', 'Sans illustration', 'Article sans i', 'Article sans ima', 'sans phot', 'sans vi', 'sans-image', 'sans l’image']) {
      await page.locator('#catalogue-search').fill(query);
      assert.deepEqual((await entries(page)).map(entry => entry.value), BOTH, query);
    }
    // Le raccourci, qui crée un article sans photo, ne répond ni à « image » ni à « photo » cherchés seuls.
    // #268 : son nom dit « avec lien » ; « sans lien » ne le propose pas pour autant (le « sans » de « sans vignette »
    // ne répond pas à un autre « sans »).
    for (const query of ['photo sans texte', 'image sans texte', 'photo', 'image', 'vignette', 'sans lien', 'article sans lien']) {
      await page.locator('#catalogue-search').fill(query);
      assert(!(await entries(page)).some(entry => entry.value === SHORTCUT), `« ${query} » ne propose pas le raccourci`);
    }
    // Pendant la frappe, « Article sans » le propose encore, avant le mot qui suit.
    await page.locator('#catalogue-search').fill('Article sans');
    assert((await entries(page)).some(entry => entry.value === SHORTCUT), '« Article sans » propose le raccourci');
    await page.locator('#catalogue-search').fill('');
    assert.deepEqual(observations.errors, []);
  } finally { await browser.close(); }
});

test('choisir le raccourci montre puis ajoute un article sans vignette, nommé ainsi partout', async () => {
  const browser = await chromium.launch({headless: true});
  try {
    const {page, observations} = await open(browser);
    const before = await page.evaluate(() => MailBuilder.doc().blocks.length);
    // Le bloc ajouté prend place juste après le bloc sélectionné, ici le deuxième.
    const second = await page.evaluate(() => MailBuilder.doc().blocks[1].id);
    await selectBlock(page, second);
    await expand(page, 'Ajouter un composant');
    await page.locator('#catalogue').selectOption(SHORTCUT);
    assert.match(await page.locator('#catalogue-add-help').textContent(), /^Composant choisi : « Article sans vignette, avec lien »\./);
    const preview = page.frameLocator('#catalogue-preview');
    await preview.locator('a').first().waitFor();
    assert.equal(await preview.locator('img').count(), 0, 'l’aperçu du raccourci ne montre aucune vignette');
    await click(page, '[data-action=add-block]'); await saved(page);
    const added = await page.evaluate(() => { const b = MailBuilder.doc().blocks.find(x => x.id === MailBuilder.selected); return {component: b.component, image: MailBuilder.Model.imageSource(b, 'f0'), alt: b.values.f1, label: MailBuilder.Model.blockLabel(b), count: MailBuilder.doc().blocks.length, position: MailBuilder.doc().blocks.indexOf(b)}; });
    assert.deepEqual(added, {component: 'mail-31', image: '', alt: '', label: 'Article sans vignette, avec lien', count: before + 1, position: 2});
    assert.match(await page.locator('#notice').textContent(), /^Bloc « Article sans vignette, avec lien » ajouté/);
    assert.deepEqual(observations.errors, []);
  } finally { await browser.close(); }
});
