const test = require('node:test');
const {portable, assert} = require('./browser-support.cjs');
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

// Retour d’un utilisateur, Office LTSC 2021, 30 novembre 2026 : collé dans Outlook classique, le logo Marianne était
// étiré en hauteur. Word ignore height:auto : il garde la largeur demandée et reprend la hauteur physique du fichier.
// Le PNG du logo mesure 152 × 132 pixels à 144 ppp, soit 88 pixels à 96 ppp : Outlook a écrit 76 × 88 au lieu de 76 × 66.
// La copie porte donc, sur toute image incorporée de largeur fixe sans hauteur, la hauteur proportionnelle en attribut.
// Une image fluide (largeur CSS en pourcentage ou automatique) n’en reçoit pas. Aucun moteur Word n’existe en test :
// ce contrôle prouve la hauteur livrée et l’affichage inchangé dans un navigateur ; le rendu dans Outlook classique
// se vérifie à la main. Les dimensions attendues viennent toujours du décodage par le navigateur, mesure indépendante.

const GIF_90_30 = 'data:image/gif;base64,R0lGODdhWgAeAIAAAAAAAAAAACwAAAAAWgAeAEAIVQABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iRBgQAOw==';

async function workshop(engine = 'chromium') {
  const browser = await playwright[engine].launch();
  const page = await browser.newPage({viewport: {width: 800, height: 900}});
  await page.goto(portable); await page.waitForFunction(() => window.MailBuilder?.ready);
  return {browser, page};
}

test('la copie donne aux images incorporées de largeur fixe leur hauteur proportionnelle, et rien aux images fluides', async () => {
  const {browser, page} = await workshop();
  try {
    const found = await page.evaluate(async () => {
      const M = MailBuilder.Model, R = MailBuilder.Render, value = M.create('Recette hauteur', Array.from({length: 52}, (_, index) => index));
      const natural = {};
      const read = async html => {
        const doc = new DOMParser().parseFromString(html, 'text/html'), images = [];
        for (const image of doc.images) {
          const src = image.getAttribute('src') || '';
          if (!src.startsWith('data:image/')) continue;
          if (!natural[src]) { const probe = new Image(); probe.src = src; await probe.decode(); natural[src] = [probe.naturalWidth, probe.naturalHeight]; }
          images.push({width: image.getAttribute('width'), height: image.getAttribute('height'), css: image.style.width, natural: natural[src], logo: image.matches('.hide-black,.hide-white')});
        }
        return images;
      };
      return {html: await read(R.html(value)), clipboard: await read(R.clipboardHtml(value))};
    });
    const before = found.html, after = found.clipboard;
    assert.equal(after.length, before.length);
    const fixed = after.filter(image => /^\d+$/.test(image.width || '') && (!image.css || image.css === image.width + 'px'));
    assert(fixed.filter(image => image.logo).length >= 8, `${fixed.filter(image => image.logo).length} logo(s) de largeur fixe`);
    for (const image of fixed) {
      const expected = String(Math.max(1, Math.round(Number(image.width) * image.natural[1] / image.natural[0])));
      assert.equal(image.height, expected, `image ${image.natural.join(' × ')} affichée sur ${image.width} pixels`);
    }
    // Le logo par défaut : 76 pixels de large, 66 de haut, et non les 88 que Word déduisait de la densité du fichier.
    assert(fixed.some(image => image.logo && image.width === '76' && image.height === '66'), 'logo Marianne en 76 × 66');
    // Images fluides : la hauteur reste celle du gabarit, absente ou inchangée.
    const fluid = after.map((image, index) => [image, before[index]]).filter(([image]) => image.css && image.css !== image.width + 'px');
    assert(fluid.length >= 3, `${fluid.length} image(s) fluide(s)`);
    for (const [image, original] of fluid) assert.equal(image.height, original.height, `image fluide ${image.css} : hauteur inchangée`);
    // L’aperçu et le rendu ne changent pas : seule la copie reçoit la hauteur.
    assert.equal(before.filter(image => image.logo && image.height).length, 0, 'aucune hauteur ajoutée hors de la copie');
  } finally { await browser.close(); }
});

test('la hauteur suit les dimensions décodées pour un GIF et des JPEG avec remplissage ou orientation EXIF ; un en-tête tronqué n’en reçoit pas', async () => {
  const {browser, page} = await workshop();
  try {
    const cases = await page.evaluate(async gif => {
      const canvas = document.createElement('canvas'); canvas.width = 160; canvas.height = 80;
      const context = canvas.getContext('2d'); context.fillStyle = '#000091'; context.fillRect(0, 0, 160, 80);
      const jpeg = atob(canvas.toDataURL('image/jpeg').split(',')[1]), sof = jpeg.indexOf('\xff\xc0');
      // Segment EXIF d’orientation 6 (rotation d’un quart de tour) : l’image s’affiche en 80 × 160.
      const exif = '\xff\xe1\x00\x22Exif\x00\x00MM\x00\x2a\x00\x00\x00\x08\x00\x01\x01\x12\x00\x03\x00\x00\x00\x01\x00\x06\x00\x00\x00\x00\x00\x00';
      const url = bytes => 'data:image/jpeg;base64,' + btoa(bytes);
      const sources = {gif, jpeg: url(jpeg), remplissage: url(jpeg.slice(0, sof) + '\xff' + jpeg.slice(sof)), exif: url(jpeg.slice(0, 2) + exif + jpeg.slice(2)), tronque: url(jpeg.slice(0, sof + 9))};
      const M = MailBuilder.Model, R = MailBuilder.Render, results = {};
      for (const [name, src] of Object.entries(sources)) {
        let natural = null;
        try { const probe = new Image(); probe.src = src; await probe.decode(); natural = [probe.naturalWidth, probe.naturalHeight]; } catch {}
        const value = M.create('Recette formats', [MailBuilder.catalog.components.findIndex(c => c.id === 'mail-02')]);
        value.blocks[0].values.f0 = src;
        let height, error = null;
        try { height = new DOMParser().parseFromString(R.clipboardHtml(value), 'text/html').querySelector('img.hide-black').getAttribute('height'); } catch (cause) { error = String(cause); }
        results[name] = {natural, height, error};
      }
      return results;
    }, GIF_90_30);
    assert.deepEqual(cases.gif.natural, [90, 30]);
    assert.deepEqual(cases.exif.natural, [80, 160], 'le navigateur applique l’orientation EXIF');
    for (const name of ['gif', 'jpeg', 'remplissage', 'exif']) {
      const {natural, height, error} = cases[name];
      assert.equal(error, null, name);
      assert.equal(height, String(Math.round(76 * natural[1] / natural[0])), `${name} : ${natural.join(' × ')} affiché sur 76 pixels`);
    }
    assert.deepEqual({height: cases.tronque.height, error: cases.tronque.error}, {height: null, error: null}, 'en-tête tronqué : pas de hauteur, pas d’erreur');
  } finally { await browser.close(); }
});

// La cellule du logo mesure 70 pixels : un navigateur l’y réduit, et l’attribut de hauteur ne doit rien y changer.
test('dans un navigateur, le logo copié s’affiche à la même taille avec ou sans l’attribut de hauteur', async () => {
  for (const engine of ['chromium', 'webkit']) {
    const {browser, page} = await workshop(engine);
    try {
      const html = await page.evaluate(() => MailBuilder.Render.clipboardHtml(MailBuilder.Model.create('Recette hauteur', ['mail-02', 'mail-47'].map(id => MailBuilder.catalog.components.findIndex(c => c.id === id)))));
      const measure = async markup => {
        const display = await browser.newPage({viewport: {width: 800, height: 900}}); await display.setContent(markup);
        await display.evaluate(() => Promise.all([...document.images].map(image => image.decode())));
        const sizes = await display.evaluate(() => [...document.querySelectorAll('img.hide-black')].map(image => { const box = image.getBoundingClientRect(); return [box.width, box.height]; }));
        await display.close(); return sizes;
      };
      const withHeight = await measure(html), withoutHeight = await measure(html.replace(/(<img\b[^>]*?)\sheight="\d+"/g, '$1'));
      assert(withHeight.length >= 2, `${engine} : ${withHeight.length} logo(s)`);
      assert.deepEqual(withHeight, withoutHeight, `${engine} : même taille avec et sans l’attribut`);
      for (const [width, height] of withHeight) {
        assert(width > 0 && width < 76, `${engine} : logo réduit par sa cellule, ${width} pixels de large`);
        assert(Math.abs(height - width * 132 / 152) <= 1, `${engine} : logo affiché en ${width} × ${height}`);
      }
    } finally { await browser.close(); }
  }
});
