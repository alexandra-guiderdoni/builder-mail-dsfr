const test = require('node:test');
const {portable, assert} = require('./browser-support.cjs');
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

// Retour d’un utilisateur, Office LTSC 2021, 30 novembre 2026 : collé dans Outlook classique, le logo Marianne était
// étiré en hauteur. Word ignore height:auto : il garde la largeur demandée et reprend la hauteur physique du fichier.
// Le PNG du logo mesure 152 × 132 pixels à 144 ppp, soit 88 pixels à 96 ppp : Outlook a écrit 76 × 88 au lieu de 76 × 66.
// La copie porte donc, sur toute image incorporée de largeur fixe sans hauteur, la hauteur proportionnelle en attribut.
// Aucun moteur Word n’existe en test : ce contrôle prouve la hauteur livrée et l’affichage inchangé dans un navigateur ;
// le rendu dans Outlook classique se vérifie à la main.

const outputs = async page => page.evaluate(async () => {
  const M = MailBuilder.Model, R = MailBuilder.Render, value = M.create('Recette hauteur', Array.from({length: 52}, (_, index) => index));
  const natural = {};
  const read = async html => {
    const doc = new DOMParser().parseFromString(html, 'text/html'), images = [];
    for (const image of doc.images) {
      const src = image.getAttribute('src') || '';
      if (!src.startsWith('data:image/')) continue;
      if (!natural[src]) { const probe = new Image(); probe.src = src; await probe.decode(); natural[src] = [probe.naturalWidth, probe.naturalHeight]; }
      images.push({width: image.getAttribute('width'), height: image.getAttribute('height'), style: image.getAttribute('style') || '', natural: natural[src], logo: image.matches('.hide-black,.hide-white')});
    }
    return images;
  };
  return {html: await read(R.html(value)), clipboard: await read(R.clipboardHtml(value))};
});

test('la copie donne aux images incorporées de largeur fixe leur hauteur proportionnelle, que Word lit à la place de height:auto', async () => {
  const browser = await playwright.chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(portable); await page.waitForFunction(() => window.MailBuilder?.ready);
    const found = await outputs(page);
    const fixed = found.clipboard.filter(image => /^\d+$/.test(image.width || ''));
    assert(fixed.filter(image => image.logo).length >= 8, `${fixed.filter(image => image.logo).length} logo(s) de largeur fixe`);
    for (const image of fixed) {
      const expected = String(Math.round(Number(image.width) * image.natural[1] / image.natural[0]));
      assert.equal(image.height, expected, `image ${image.natural.join(' × ')} affichée sur ${image.width} pixels`);
    }
    // Le logo par défaut : 76 pixels de large, 66 de haut, et non les 88 que Word déduisait de la densité du fichier.
    assert(fixed.some(image => image.logo && image.width === '76' && image.height === '66'), 'logo Marianne en 76 × 66');
    // L’aperçu et le rendu ne changent pas : seule la copie reçoit la hauteur.
    assert.equal(found.html.filter(image => image.logo && image.height).length, 0, 'aucune hauteur ajoutée hors de la copie');
  } finally { await browser.close(); }
});

// La cellule du logo mesure 70 pixels : un navigateur l’y réduit, et l’attribut de hauteur ne doit pas l’étirer.
test('dans un navigateur, le logo copié garde ses proportions : height:auto prime sur l’attribut', async () => {
  for (const engine of ['chromium', 'webkit']) {
    const browser = await playwright[engine].launch();
    try {
      const page = await browser.newPage({viewport: {width: 800, height: 900}});
      await page.goto(portable); await page.waitForFunction(() => window.MailBuilder?.ready);
      const html = await page.evaluate(() => MailBuilder.Render.clipboardHtml(MailBuilder.Model.create('Recette hauteur', ['mail-02', 'mail-47'].map(id => MailBuilder.catalog.components.findIndex(c => c.id === id)))));
      const display = await browser.newPage({viewport: {width: 800, height: 900}}); await display.setContent(html);
      await display.evaluate(() => Promise.all([...document.images].map(image => image.decode())));
      const sizes = await display.evaluate(() => [...document.querySelectorAll('img.hide-black')].map(image => { const box = image.getBoundingClientRect(); return [Math.round(box.width), Math.round(box.height)]; }));
      assert(sizes.length >= 2, `${engine} : ${sizes.length} logo(s)`);
      for (const [width, height] of sizes) assert(Math.abs(height - width * 132 / 152) <= 1, `${engine} : logo affiché en ${width} × ${height}`);
    } finally { await browser.close(); }
  }
});
