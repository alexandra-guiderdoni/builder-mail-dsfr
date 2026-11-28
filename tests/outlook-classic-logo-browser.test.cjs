const test = require('node:test');
const {portable, assert} = require('./browser-support.cjs');
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

// #255 : Outlook classique pour Windows (moteur Word, 16.0.20625, relevé le 28 novembre 2026) affichait les deux
// variantes du logo, claire et sombre. Neuf écritures de masquage ont été collées dans Outlook classique : il retire
// display:none comme mso-hide:all, et ne respecte qu’un commentaire conditionnel, autour de la ligne ou de l’image.
// La ligne de la variante sombre est donc encadrée par <!--[if !mso]><!--> et <!--<![endif]-->.
// Aucun moteur Word n’existe en test : ce contrôle prouve que l’encadrement est livré dans les quatre sorties et que
// les navigateurs affichent toujours un seul logo. Le rendu dans Outlook classique a été vérifié à la main.
const START = '[if !mso]><!', END = '<![endif]';
// Écriture exacte essayée dans Word : un navigateur lit aussi d’autres formes de fermeture comme le même commentaire.
const RAW_START = '<!--[if !mso]><!-->', RAW_END = '<!--<![endif]-->';

test('la ligne de la variante sombre du logo est encadrée par un commentaire conditionnel dans l’aperçu, le rendu, l’export et la copie (#255)', async () => {
  const browser = await playwright.chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(portable); await page.waitForFunction(() => window.MailBuilder?.ready);
    const outputs = await page.evaluate(() => {
      const M = MailBuilder.Model, R = MailBuilder.Render, value = M.create('Recette logo', Array.from({length: 52}, (_, index) => index));
      return {html: R.html(value), preview: R.html(value, true), exportHtml: R.exportHtml(value), clipboardHtml: R.clipboardHtml(value)};
    });
    for (const [name, html] of Object.entries(outputs)) {
      const found = await page.evaluate(html => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        // Voisin immédiat, espaces ignorés : le commentaire doit toucher la ligne, sans autre contenu entre eux.
        const neighbour = (node, direction) => { let n = node[direction]; while (n && n.nodeType === 3 && !n.data.trim()) n = n[direction]; return n && n.nodeType === 8 ? n.data : (n ? '#' + n.nodeName : ''); };
        const describe = image => { const row = image.closest('tr'); return {before: neighbour(row, 'previousSibling'), after: neighbour(row, 'nextSibling'), cells: row.children.length}; };
        const comments = []; const walker = doc.createTreeWalker(doc, NodeFilter.SHOW_COMMENT); while (walker.nextNode()) comments.push(walker.currentNode.data);
        return {lists: [...doc.querySelectorAll('ul')].filter(u => !u.closest('li')).length, dark: [...doc.querySelectorAll('img.hide-white')].map(describe), light: [...doc.querySelectorAll('img.hide-black')].map(describe), comments};
      }, html);
      assert(found.dark.length >= 4, `${name} : ${found.dark.length} variante(s) sombre(s)`);
      assert.equal(found.light.length, found.dark.length, name);
      for (const logo of found.dark) assert.deepEqual(logo, {before: START, after: END, cells: 1}, `${name} : ligne sombre mal encadrée`);
      for (const logo of found.light) assert(logo.before !== START && logo.after !== END, `${name} : la variante claire ne doit pas être exclue pour Outlook`);
      // Rien d’autre n’est exclu pour Word : autant d’ouvertures et de fermetures que de variantes sombres. Seule la
      // copie exclut en plus le pré-en-tête masqué, que Word afficherait en clair, et l’ouverture de chaque liste,
      // que Word lit dans une écriture à lui (#257).
      const excluded = found.dark.length + (name === 'clipboardHtml' ? 1 + found.lists : 0);
      assert.equal(found.comments.filter(data => data === START).length, excluded, `${name} : ouvertures`);
      assert.equal(found.comments.filter(data => data === END).length, excluded, `${name} : fermetures`);
      assert.equal(html.split(RAW_START).length - 1, excluded, `${name} : écriture littérale de l’ouverture`);
      assert.equal(html.split(RAW_END).length - 1, excluded, `${name} : écriture littérale de la fermeture`);
    }
  } finally { await browser.close(); }
});

test('un seul logo par emplacement reste visible dans les navigateurs, clair ou sombre selon le thème (#255)', async () => {
  for (const engine of ['chromium', 'webkit']) for (const scheme of ['light', 'dark']) {
    const browser = await playwright[engine].launch();
    try {
      const context = await browser.newContext({offline: true, colorScheme: scheme, viewport: {width: 800, height: 900}});
      const page = await context.newPage();
      await page.goto(portable); await page.waitForFunction(() => window.MailBuilder?.ready);
      const html = await page.evaluate(() => MailBuilder.Render.html(MailBuilder.Model.create('Recette logo', ['mail-02', 'mail-47'].map(id => MailBuilder.catalog.components.findIndex(c => c.id === id)))));
      const display = await context.newPage(); await display.setContent(html);
      const shown = await display.evaluate(() => { const visible = image => image.getClientRects().length > 0 && getComputedStyle(image).display !== 'none';
        return {light: [...document.querySelectorAll('img.hide-black')].filter(visible).length, dark: [...document.querySelectorAll('img.hide-white')].filter(visible).length}; });
      assert.deepEqual(shown, scheme === 'light' ? {light: 2, dark: 0} : {light: 0, dark: 2}, `${engine}, thème ${scheme}`);
    } finally { await browser.close(); }
  }
});
