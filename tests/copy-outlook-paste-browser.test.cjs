const test = require('node:test');
const {portable, assert} = require('./browser-support.cjs');
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

// #250 : parcours du HTML copié dans le nouvel Outlook pour Windows, relevé le 28 novembre 2026
// (Outlook 1.2026.1026.100, messages d’essai envoyés puis relus côté destinataire).
// 1. L’éditeur réécrit chaque style : d’une propriété répétée il ne garde que la dernière valeur écrite, et il retire inline-size.
// 2. Le lecteur n’applique pas une largeur écrite avec min().
// Ce modèle ne remplace pas un essai dans Outlook : il fige les deux faits observés qui cassaient les largeurs.
// Il ne reproduit pas le remplacement des polices et des tailles par Ctrl+V, qui peut changer une largeur intrinsèque.
function throughOutlook() {
  for (const sheet of document.querySelectorAll('style')) sheet.remove();
  for (const element of document.querySelectorAll('[style]')) {
    // Dernière valeur écrite de chaque propriété, lue dans la chaîne brute et sans !important : le navigateur, lui,
    // ferait primer une valeur !important écrite plus tôt.
    const last = new Map();
    for (const match of element.getAttribute('style').matchAll(/(?:^|;)\s*([a-z-]+)\s*:\s*([^;]*)/gi)) last.set(match[1].toLowerCase(), match[2].replace(/\s*!important\s*$/i, ''));
    last.delete('inline-size');
    for (const [property, value] of last) if (/\bmin\(/.test(value)) last.delete(property);
    element.setAttribute('style', [...last].map(([property, value]) => property + ':' + value).join(';'));
  }
}
const tableWidths = () => [...document.querySelectorAll('table')].map(table => Math.round(table.getBoundingClientRect().width));
// Départ « information » de l’essai réel, puis chacun des 52 composants seul.
const copies = () => {
  const M = MailBuilder.Model, R = MailBuilder.Render, id = name => MailBuilder.catalog.components.findIndex(c => c.id === name);
  const entries = [{name: 'départ information', html: R.clipboardHtml(M.create('Recette Outlook', ['mail-02', 'mail-05', 'mail-08', 'mail-19', 'mail-40', 'mail-47', 'mail-49'].map(id)))}];
  for (let index = 0; index < 52; index++) { const doc = M.create('Recette Outlook', [index]); entries.push({name: doc.blocks[0].component, html: R.clipboardHtml(doc)}); }
  return entries;
};
async function workshop(browser, options = {}) {
  const context = await browser.newContext({offline: true, colorScheme: 'light', viewport: {width: 1000, height: 900}, ...options});
  const page = await context.newPage();
  await page.goto(portable); await page.waitForFunction(() => window.MailBuilder?.ready);
  return {context, page};
}

test('collé dans Outlook puis relu, le courriel copié garde les largeurs de ses tableaux (#250)', async () => {
  const browser = await playwright.chromium.launch();
  try {
    const {context, page} = await workshop(browser), documents = await page.evaluate(copies);
    assert.equal(documents.length, 53);
    const display = await context.newPage(), failures = [];
    for (const {name, html} of documents) for (const width of [1000, 320]) {
      await display.setViewportSize({width, height: 900});
      await display.setContent(html);
      await display.evaluate(() => { for (const sheet of document.querySelectorAll('style')) sheet.remove(); });
      const copied = await display.evaluate(tableWidths);
      await display.setContent(html);
      await display.evaluate(throughOutlook);
      const read = await display.evaluate(tableWidths);
      assert.equal(read.length, copied.length, name);
      const moved = copied.map((value, index) => Math.abs(value - read[index]) > 1 ? `${value} → ${read[index]}` : '').filter(Boolean);
      if (moved.length) failures.push(`${name} à ${width} px : ${moved.length} tableau(x) sur ${copied.length}, par exemple ${moved[0]}`);
      // Sur un écran plus large que lui, le cadre du courriel garde exactement sa largeur de conception.
      if (width === 1000 && read.length && Math.abs(Math.max(...read) - 620) > 1) failures.push(`${name} : cadre de ${Math.max(...read)} px au lieu de 620 px`);
    }
    assert.deepEqual(failures.slice(0, 8), [], `${failures.length} écart(s) de largeur après le parcours Outlook`);
  } finally { await browser.close(); }
});

// Avant #250, la borne de chaque tableau s’écrivait width:min(…), sans !important : une règle de tête du gabarit
// gardait la main sur écran étroit. La nouvelle écriture ne doit rien changer là où les styles de tête sont lus.
function asBefore250() {
  for (const table of document.querySelectorAll('table')) {
    const style = table.getAttribute('style') || '', root = table.parentElement === document.body;
    const bound = [...style.matchAll(/inline-size\s*:\s*(min\([^)]*\))/g)].pop();
    if (!bound) continue;
    table.setAttribute('style', (root ? style : style.replace(/;?\s*inline-size\s*:\s*min\([^)]*\)(\s*!important)?/g, '')) + ';width:' + bound[1] + ';');
  }
}
test('avec les styles de tête, la copie garde les largeurs que donnait l’écriture antérieure à #250', async () => {
  for (const engine of ['chromium', 'webkit']) {
    const browser = await playwright[engine].launch();
    try {
      const {context, page} = await workshop(browser), documents = await page.evaluate(copies);
      const display = await context.newPage(), failures = [];
      for (const {name, html} of documents) for (const width of [1000, 550, 320]) {
        await display.setViewportSize({width, height: 900});
        await display.setContent(html);
        const now = await display.evaluate(tableWidths);
        await display.evaluate(asBefore250);
        const before = await display.evaluate(tableWidths);
        const moved = before.map((value, index) => Math.abs(value - now[index]) > 1 ? `${value} → ${now[index]}` : '').filter(Boolean);
        if (moved.length) failures.push(`${engine}, ${name} à ${width} px : ${moved.length} tableau(x), par exemple ${moved[0]}`);
      }
      assert.deepEqual(failures.slice(0, 8), [], `${failures.length} écart(s) avec l’écriture antérieure`);
    } finally { await browser.close(); }
  }
});

// Collage par Ctrl+V (« Fusionner le formatage ») : cette version d’Outlook ne garde un fond que s’il est posé sur une
// cellule. Fond de tableau ou d’élément en ligne : retiré. Tailles et polices du texte : remplacées par celles
// d’Outlook dans les seize écritures essayées.
const colored = table => /^rgb\(/.test(table.style.backgroundColor) && table.style.backgroundColor !== 'rgb(255, 255, 255)';
test('le fond d’un tableau coloré, hors blanc, est reporté sur ses cellules qui n’en ont pas (#250)', async () => {
  const browser = await playwright.chromium.launch();
  try {
    const {page} = await workshop(browser);
    const result = await page.evaluate(coloredSource => {
      const colored = new Function('return ' + coloredSource)(), M = MailBuilder.Model, R = MailBuilder.Render;
      const value = M.create('Recette Outlook', Array.from({length: 52}, (_, index) => index));
      // La copie ne change que des attributs : ses cellules se rangent dans l’ordre de celles du rendu d’origine.
      const original = new DOMParser().parseFromString(R.html(value), 'text/html'), copied = new DOMParser().parseFromString(R.clipboardHtml(value), 'text/html');
      const before = [...original.querySelectorAll('td')], after = [...copied.querySelectorAll('td')];
      if (before.length !== after.length) throw new Error('La copie a changé le nombre de cellules.');
      const own = new Map(after.map((cell, index) => [cell, before[index].style.backgroundColor]));
      let tables = 0, carried = 0; const wrong = [];
      for (const table of copied.querySelectorAll('table')) {
        if (!colored(table)) continue;
        tables++;
        for (const cell of table.querySelectorAll(':scope>tbody>tr>td')) {
          if (own.get(cell)) { if (cell.style.backgroundColor !== own.get(cell)) wrong.push(`fond propre ${own.get(cell)} devenu ${cell.style.backgroundColor}`); continue; }
          carried++;
          if (cell.style.backgroundColor !== table.style.backgroundColor) wrong.push(`cellule ${cell.style.backgroundColor || 'sans fond'} dans un tableau ${table.style.backgroundColor}`);
        }
      }
      return {tables, carried, wrong: wrong.slice(0, 5), count: wrong.length};
    }, colored.toString());
    assert(result.tables >= 10 && result.carried >= 10, JSON.stringify(result));
    assert.deepEqual(result.wrong, [], `${result.count} cellule(s) sans le fond de leur tableau`);
  } finally { await browser.close(); }
});

test('en mode sombre avec les styles de tête, une cellule ne garde pas le fond clair que son tableau a quitté (#250)', async () => {
  for (const engine of ['chromium', 'webkit']) {
    const browser = await playwright[engine].launch();
    try {
      const {context, page} = await workshop(browser, {colorScheme: 'dark'}), documents = await page.evaluate(copies);
      const display = await context.newPage(), failures = [];
      for (const {name, html} of documents) {
        await display.setContent(html);
        const kept = await display.evaluate(coloredSource => {
          const colored = new Function('return ' + coloredSource)(), found = [];
          for (const table of document.querySelectorAll('table')) {
            if (!colored(table)) continue;
            const light = table.style.backgroundColor, shown = getComputedStyle(table).backgroundColor;
            if (shown === light) continue;
            for (const cell of table.querySelectorAll(':scope>tbody>tr>td')) if (cell.style.backgroundColor === light && getComputedStyle(cell).backgroundColor === light) found.push(`${light} sur une cellule, tableau devenu ${shown}`);
          }
          return found;
        }, colored.toString());
        if (kept.length) failures.push(`${engine}, ${name} : ${kept.length} cellule(s), par exemple ${kept[0]}`);
      }
      assert.deepEqual(failures.slice(0, 8), [], `${failures.length} composant(s) avec un fond clair resté en mode sombre`);
    } finally { await browser.close(); }
  }
});
