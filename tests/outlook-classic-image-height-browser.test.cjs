const test = require('node:test');
const {portable, assert} = require('./browser-support.cjs');
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

// Retour d’un utilisateur, Office LTSC 2021, 30 novembre 2026 : dans Outlook classique, le logo Marianne était étiré en
// hauteur. Le source qu’il a transmis, fait du fichier téléchargé utilisé comme papier à lettres, montre 76 × 88 au lieu
// de 76 × 66 ; selon lui, la déformation reste visible, moindre, au collage. Word ignore height:auto : il garde la
// largeur demandée et reprend la hauteur physique du fichier, ici 152 × 132 pixels à 144 ppp, soit 88 pixels à 96 ppp.
// La copie porte donc, sur toute image incorporée de largeur fixe sans hauteur, la hauteur proportionnelle en attribut.
// Les images fluides n’en reçoivent pas, et le doute (orientation EXIF, en-tête incohérent) laisse l’image sans hauteur.
// Aucun moteur Word n’existe en test : ce contrôle prouve la hauteur livrée et l’affichage inchangé dans un navigateur.
// Les dimensions attendues viennent du décodage par le navigateur ; la liste des images fluides est écrite ici, à part.

const GIF_90_30 = 'data:image/gif;base64,R0lGODdhWgAeAIAAAAAAAAAAACwAAAAAWgAeAEAIVQABCBxIsKDBgwgTKlzIsKHDhxAjSpxIsaLFixgzatzIsaPHjyBDihxJsqTJkyhTqlzJsqXLlzBjypxJs6bNmzhz6tzJs6fPn0CDCh1KtKjRo0iRBgQAOw==';
// Images que leur largeur CSS ou une classe du gabarit (wlkm-cl, img-max) redimensionne : elles gardent la hauteur du
// gabarit. Les logos d’opérateur de mail-03 et mail-48, en width:auto, aussi.
const FLUID = ['mail-04', 'mail-26', 'mail-27', 'mail-28', 'mail-29', 'mail-37', 'mail-38', 'mail-46'];

async function workshop(engine = 'chromium') {
  const browser = await playwright[engine].launch();
  const page = await browser.newPage({viewport: {width: 800, height: 900}});
  await page.goto(portable); await page.waitForFunction(() => window.MailBuilder?.ready);
  return {browser, page};
}

test('la copie donne au logo et aux images de largeur fixe leur hauteur proportionnelle, et rien aux images fluides', async () => {
  const {browser, page} = await workshop();
  try {
    const images = await page.evaluate(async () => {
      const M = MailBuilder.Model, R = MailBuilder.Render, natural = {}, out = [], counts = [];
      const read = html => [...new DOMParser().parseFromString(html, 'text/html').images].filter(image => (image.getAttribute('src') || '').startsWith('data:image/'));
      for (const [index, component] of MailBuilder.catalog.components.entries()) {
        const value = M.create('Recette hauteur', [index]), before = read(R.html(value)), after = read(R.clipboardHtml(value));
        if (before.length || after.length) counts.push([component.id, before.length, after.length]);
        for (const [position, image] of after.entries()) {
          const src = image.getAttribute('src');
          if (!natural[src]) { const probe = new Image(); probe.src = src; await probe.decode(); natural[src] = [probe.naturalWidth, probe.naturalHeight]; }
          out.push({component: component.id, width: image.getAttribute('width'), height: image.getAttribute('height'), original: before[position]?.getAttribute('height') ?? null,
            auto: image.style.width === 'auto', natural: natural[src], logo: image.matches('.hide-black,.hide-white')});
        }
      }
      return {out, counts};
    });
    // Chaque composant garde, dans la copie, autant d’images incorporées que dans le rendu : 24 au total.
    for (const [component, before, after] of images.counts) assert.equal(after, before, `${component} : images avant et après copie`);
    assert.equal(images.counts.reduce((sum, [, before]) => sum + before, 0), 24, 'images incorporées du catalogue');
    const logos = images.out.filter(image => image.logo);
    assert(logos.length >= 8, `${logos.length} variante(s) du logo`);
    // Le logo par défaut : 76 pixels de large, 66 de haut, et non les 88 que Word déduisait de la densité du fichier.
    for (const logo of logos) assert.deepEqual([logo.width, logo.height, logo.original], ['76', '66', null], `${logo.component} : logo Marianne`);
    const fluid = images.out.filter(image => FLUID.includes(image.component) || image.auto);
    assert(fluid.length >= 11, `${fluid.length} image(s) fluide(s)`);
    for (const image of fluid) assert.equal(image.height, image.original, `${image.component} : image fluide, hauteur du gabarit`);
    // Les autres images de largeur fixe : hauteur du gabarit si elle existait, sinon hauteur proportionnelle.
    for (const image of images.out.filter(image => !image.logo && !fluid.includes(image) && /^\d+$/.test(image.width || ''))) {
      const expected = image.original ?? String(Math.max(1, Math.round(Number(image.width) * image.natural[1] / image.natural[0])));
      assert.equal(image.height, expected, `${image.component} : ${image.natural.join(' × ')} sur ${image.width} pixels`);
    }
  } finally { await browser.close(); }
});

test('la hauteur suit les dimensions décodées d’un GIF et de JPEG valides ; le doute ou un en-tête incohérent n’en donne aucune', async () => {
  const {browser, page} = await workshop();
  try {
    const cases = await page.evaluate(async gif => {
      const canvas = document.createElement('canvas'); canvas.width = 160; canvas.height = 80;
      const context = canvas.getContext('2d'); context.fillStyle = '#000091'; context.fillRect(0, 0, 160, 80);
      const jpeg = atob(canvas.toDataURL('image/jpeg').split(',')[1]), png = atob(canvas.toDataURL('image/png').split(',')[1]);
      const sof = jpeg.indexOf('\xff\xc0'), sofEnd = sof + 2 + (jpeg.charCodeAt(sof + 2) << 8 | jpeg.charCodeAt(sof + 3));
      const u16 = n => String.fromCharCode(n >> 8 & 255, n & 255), u32 = n => u16(n >>> 16) + u16(n & 65535);
      // Segment EXIF en ordre big-endian : « 42 » marque un en-tête TIFF valide ; l’orientation est un SHORT (type 3)
      // d’une valeur. announced : nombre d’entrées annoncé, entries : entrées écrites, values : nombre de valeurs.
      // little : ordre petit-boutiste « II » au lieu de « MM ».
      const exif = (orientation, {magic = 42, announced = 1, entries = 1, values = 1, little = false} = {}) => {
        const s16 = little ? n => u16(n).split('').reverse().join('') : u16, s32 = little ? n => u32(n).split('').reverse().join('') : u32;
        const entry = s16(0x0112) + s16(3) + s32(values) + s16(orientation) + '\x00\x00';
        const body = 'Exif\x00\x00' + (little ? 'II' : 'MM') + s16(magic) + s32(8) + s16(announced) + entry.repeat(entries) + (entries === announced ? s32(0) : '');
        return '\xff\xe1' + u16(body.length + 2) + body;
      };
      // Bloc PNG avec somme de contrôle CRC-32, pour qu’un navigateur le décode.
      const crc = bytes => { let c = ~0; for (let i = 0; i < bytes.length; i++) { c ^= bytes.charCodeAt(i); for (let k = 0; k < 8; k++) c = c >>> 1 ^ (0xedb88320 & -(c & 1)); } return ~c >>> 0; };
      const chunk = (type, data) => u32(data.length) + type + data + u32(crc(type + data));
      const sos = jpeg.indexOf('\xff\xda');
      const url = (type, bytes) => `data:image/${type};base64,` + btoa(bytes);
      const sources = {
        gif, jpeg: url('jpeg', jpeg), remplissage: url('jpeg', jpeg.slice(0, sof) + '\xff' + jpeg.slice(sof)), orientation1: url('jpeg', jpeg.slice(0, 2) + exif(1) + jpeg.slice(2)),
        orientation6: url('jpeg', jpeg.slice(0, 2) + exif(6) + jpeg.slice(2)), orientation6Apres: url('jpeg', jpeg.slice(0, sofEnd) + exif(6) + jpeg.slice(sofEnd)),
        tiffInvalide: url('jpeg', jpeg.slice(0, 2) + exif(1, {magic: 43}) + jpeg.slice(2)), tronque: url('jpeg', jpeg.slice(0, sof + 9)),
        orientationSansValeur: url('jpeg', jpeg.slice(0, 2) + exif(1, {values: 0}) + jpeg.slice(2)), repertoireTronque: url('jpeg', jpeg.slice(0, 2) + exif(1, {announced: 2}) + jpeg.slice(2)),
        sansComposante: url('jpeg', jpeg.slice(0, sof) + '\xff\xc0' + u16(8) + '\x08' + u16(80) + u16(160) + '\x00' + jpeg.slice(sofEnd)), coupeAuBalayage: url('jpeg', jpeg.slice(0, sos + 2)),
        pngCommentaire: url('png', png.slice(0, 33) + chunk('tEXt', 'Comment\x00eXIf') + png.slice(33)),
        // Bloc eXIf de PNG : un en-tête TIFF sans le préfixe « Exif\0\0 » du JPEG.
        pngExif1: url('png', png.slice(0, 33) + chunk('eXIf', exif(1).slice(10)) + png.slice(33)), pngExif6: url('png', png.slice(0, 33) + chunk('eXIf', exif(6).slice(10)) + png.slice(33)),
        // Écran logique de 10 × 10 pour une première image de 90 × 30 : Chromium et WebKit ne l’affichent pas à la même taille.
        gifEcran: url('gif', (raw => raw.slice(0, 6) + '\x0a\x00\x0a\x00' + raw.slice(10))(atob(gif.split(',')[1]))),
        orientation1II: url('jpeg', jpeg.slice(0, 2) + exif(1, {little: true}) + jpeg.slice(2)), orientation6II: url('jpeg', jpeg.slice(0, 2) + exif(6, {little: true}) + jpeg.slice(2)),
        pngSansFin: url('png', png.slice(0, png.lastIndexOf('IEND') - 4)), pngDebordant: url('png', png.slice(0, 33) + u32(999999) + 'tEXt' + png.slice(33)),
        pngSignature: url('png', '\x89PNH' + png.slice(4)), pngGeant: url('png', png.slice(0, 20) + u32(9000) + png.slice(24)),
        gifVersion: gif.replace('base64,R0lGODdh', 'base64,R0lGOTlh'), octetBourre: url('jpeg', jpeg.slice(0, sof) + '\xff\x00' + jpeg.slice(sof)),
        composantes: url('jpeg', jpeg.slice(0, sof + 9) + '\x02' + jpeg.slice(sof + 10)),
        ihdrVide: url('png', png.slice(0, 8) + '\x00\x00\x00\x00' + png.slice(12)), pngExif: url('png', png.slice(0, 33) + '\x00\x00\x00\x00eXIf\x00\x00\x00\x00' + png.slice(33)),
      };
      const M = MailBuilder.Model, R = MailBuilder.Render, results = {};
      for (const [name, src] of Object.entries(sources)) {
        let natural = null;
        try { const probe = new Image(); probe.src = src; await probe.decode(); natural = [probe.naturalWidth, probe.naturalHeight]; } catch {}
        const value = M.create('Recette formats', [MailBuilder.catalog.components.findIndex(c => c.id === 'mail-02')]);
        value.blocks[0].values.f0 = src;
        let height = null, error = null;
        try { height = new DOMParser().parseFromString(R.clipboardHtml(value), 'text/html').querySelector('img.hide-black').getAttribute('height'); } catch (cause) { error = String(cause); }
        results[name] = {natural, height, error};
      }
      return results;
    }, GIF_90_30);
    assert.deepEqual(cases.gif.natural, [90, 30]);
    assert.deepEqual(cases.pngCommentaire.natural, [160, 80], 'le PNG à commentaire se décode');
    for (const name of ['gif', 'jpeg', 'remplissage', 'orientation1', 'orientation1II', 'pngCommentaire', 'pngExif1']) {
      const {natural, height, error} = cases[name];
      assert.equal(error, null, name);
      assert.equal(height, String(Math.round(76 * natural[1] / natural[0])), `${name} : ${natural.join(' × ')} affiché sur 76 pixels`);
    }
    for (const name of ['orientation6', 'orientation6Apres', 'tiffInvalide', 'orientationSansValeur', 'repertoireTronque', 'tronque', 'composantes', 'sansComposante', 'coupeAuBalayage', 'ihdrVide', 'pngExif',
      'orientation6II', 'pngSansFin', 'pngDebordant', 'pngGeant', 'octetBourre', 'pngExif6', 'gifEcran']) {
      assert.deepEqual({height: cases[name].height, error: cases[name].error}, {height: null, error: null}, `${name} : pas de hauteur, pas d’erreur`);
    }
    // Signature PNG ou version GIF invalides : le modèle refuse l’image avant la copie, le lecteur d’en-tête n’est pas atteint.
    for (const name of ['pngSignature', 'gifVersion']) assert.match(cases[name].error || '', /ne correspond pas au format annoncé/, `${name} : refus du modèle`);
  } finally { await browser.close(); }
});

test('une hauteur déjà écrite par le gabarit est conservée, même si l’image remplacée n’a pas ses proportions', async () => {
  const {browser, page} = await workshop();
  try {
    const found = await page.evaluate(gif => {
      const A = MailBuilder, index = A.catalog.components.findIndex(c => c.id === 'mail-30'), value = A.Model.create('Recette hauteur', [index]);
      const field = A.Model.component('mail-30').fields.find(f => f.type === 'image').key;
      value.blocks[0].values[field] = gif;
      const image = [...new DOMParser().parseFromString(A.Render.clipboardHtml(value), 'text/html').images].find(i => i.getAttribute('src') === gif);
      return image && [image.getAttribute('width'), image.getAttribute('height')];
    }, GIF_90_30);
    // Un GIF de 90 × 30 sur 125 pixels donnerait 42 : le gabarit fixe 125, qui reste.
    assert.deepEqual(found, ['125', '125']);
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
