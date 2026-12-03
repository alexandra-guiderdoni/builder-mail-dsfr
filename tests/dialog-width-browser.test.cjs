const test = require('node:test');
const {open, saved, expand, chromium, assert} = require('./browser-support.cjs');

// #258 : les confirmations « Restaurer une sauvegarde » et « Tout effacer » ont la présentation des autres confirmations
// (largeur bornée, marges, bordure, fond assombri), mesurée sur la fenêtre ouverte par le parcours réel et comparée
// à « Vérifier avant de copier » (#check-dialog) ouverte dans la même page, au même écran.
const look = (page, selector) => page.evaluate(selector => {
  const d = document.querySelector(selector), s = getComputedStyle(d), b = getComputedStyle(d, '::backdrop');
  return {width: Math.round(d.getBoundingClientRect().width), padding: s.paddingLeft, border: s.borderTopWidth, backdrop: b.backgroundColor,
    overflow: d.scrollWidth > d.clientWidth};
}, selector);
async function reference(page) {
  await page.evaluate(() => document.getElementById('check-dialog').showModal());
  const r = await look(page, '#check-dialog');
  await page.evaluate(() => document.getElementById('check-dialog').close());
  return r;
}
async function restore(page) {
  await page.evaluate(async () => { const A = MailBuilder, doc = A.Model.create('Actuelle'); await A.State.change(lib => { lib.documents = [doc]; lib.activeId = doc.id; }); });
  await saved(page);
  const content = await page.evaluate(() => { const A = MailBuilder, lib = A.Model.initial(); lib.documents = [A.Model.create('Sauvegardée')]; lib.activeId = lib.documents[0].id; return JSON.stringify(A.Model.library(lib)); });
  await expand(page, 'Sauvegarde et import');
  await page.locator('#restore-input').setInputFiles({name: 'sauvegarde.json', mimeType: 'application/json', buffer: Buffer.from(content)});
  await page.locator('#restore-dialog').waitFor({state: 'visible'});
  const r = await look(page, '#restore-dialog');
  await page.locator('#restore-cancel').click(); await page.locator('#restore-dialog').waitFor({state: 'hidden'});
  return r;
}
async function reset(page) {
  await page.locator('[data-action=library-home]').click(); await page.locator('#library-home').waitFor();
  await page.locator('[data-action=reset-library]').click(); await page.locator('#reset-dialog').waitFor({state: 'visible'});
  const r = await look(page, '#reset-dialog');
  await page.locator('#reset-cancel').click(); await page.locator('#reset-dialog').waitFor({state: 'hidden'});
  return r;
}

for (const [width, height] of [[1920, 900], [1280, 900], [375, 800]]) {
  test(`#258 restaurer et tout effacer : même présentation que les autres confirmations à ${width} px`, async () => {
    const browser = await chromium.launch({headless: true});
    try {
      const {page} = await open(browser, {viewport: {width, height}});
      const expected = await reference(page);
      assert.ok(expected.width <= 560 && expected.width < width, `référence bornée : ${expected.width} px`);
      assert.equal(expected.padding, width < 576 ? '24px' : '32px');
      assert.equal(expected.overflow, false);
      assert.deepEqual(await restore(page), expected, '#restore-dialog');
      assert.deepEqual(await reset(page), expected, '#reset-dialog');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'pas de défilement horizontal de la page');
      const color = id => page.evaluate(id => getComputedStyle(document.getElementById(id)).color, id), error = await color('library-dialog-error');
      assert.notEqual(error, await page.evaluate(() => getComputedStyle(document.body).color), 'la couleur d’erreur se distingue du texte');
      for (const id of ['restore-dialog-title', 'reset-dialog-title'])
        assert.match(await page.evaluate(id => document.getElementById(id).textContent, id), /\u00a0\?$/, `${id} : le « ? » ne passe pas seul à la ligne`);
      assert.equal(await color('restore-dialog-error'), error); assert.equal(await color('reset-dialog-error'), error);
    } finally { await browser.close(); }
  });
}
