const test = require('node:test');
const {open, chromium, assert} = require('./browser-support.cjs');

// Issue #266 : le gabarit DSFR écrit ses textes en Marianne, mais l’article sans image était en Arial, le lien
// « Consulter la source » et les textes de mail-07 et mail-51 en Tahoma. Chaque texte du courriel, en copie comme en
// téléchargement, doit avoir Marianne pour première police déclarée par l’élément le plus proche qui en déclare une :
// c’est cette déclaration que lisent les messageries, y compris Word. Le corps reste en Tahoma, comme dans le gabarit :
// il ne porte aucun texte, mais sa police règle la hauteur de ligne des cellules d’image.
function audit(cases) {
  const A = MailBuilder, report = [];
  const declared = element => {
    for (let node = element; node && node.tagName !== 'HTML'; node = node.parentElement) {
      const font = node.style?.fontFamily || (node.tagName === 'FONT' ? node.getAttribute('face') : '');
      if (font) return font;
    }
    return '';
  };
  for (const {name, ids, prepare} of cases) {
    const model = A.Model.create('Police', ids.map(id => id.startsWith('mail-31-') ? id : A.catalog.components.findIndex(c => c.id === id)));
    if (prepare) new Function('model', prepare)(model);
    for (const [output, html] of [['copie', A.Render.clipboardHtml(model)], ['téléchargement', A.Render.exportHtml(model)]]) {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      report.push({name, output, texts: 0, outside: []});
      const entry = report.at(-1), walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
      for (let text = walker.nextNode(); text; text = walker.nextNode()) {
        const value = text.textContent.replace(/\s+/g, ' ').trim();
        if (!value || text.parentElement.closest('style, script')) continue;
        entry.texts++;
        const font = declared(text.parentElement);
        if (!/^\s*['"]?Marianne['"]?\s*,/i.test(font)) entry.outside.push(`« ${value.slice(0, 40)} » : ${font || 'aucune police'}`);
      }
    }
  }
  return report;
}

test('chaque texte du courriel, en copie et en téléchargement, est d’abord en Marianne', async () => {
  const browser = await chromium.launch({headless: true});
  try {
    const {page, observations} = await open(browser);
    const ids = await page.evaluate(() => MailBuilder.catalog.components.map(c => c.id));
    assert.equal(ids.length, 52);
    const source = "for (const block of model.blocks) { block.source = 'https://www.info.gouv.fr/'; block.sourceLabel = 'Consulter la source'; }";
    const cases = [
      ...ids.map(id => ({name: id, ids: [id]})),
      // Le lien source s’ajoute à tout composant sauf le pré-en-tête, qui n’apparaît pas dans le corps.
      ...ids.filter(id => id !== 'mail-00').map(id => ({name: id + ' avec lien source', ids: [id], prepare: source})),
      {name: 'article sans image', ids: ['mail-31-sans-image'], prepare: "model.blocks[0].values.f3 = 'https://www.info.gouv.fr/';"},
      {name: 'article sans image avec lien source', ids: ['mail-31-sans-image'], prepare: "model.blocks[0].values.f3 = 'https://www.info.gouv.fr/';" + source},
      {name: 'pied de page à liens supplémentaires', ids: ['mail-50'], prepare: "model.blocks[0].additionalLinks = [{label: 'Lien ajouté', url: 'https://www.info.gouv.fr/'}];"},
      {name: 'newsletter entière', ids},
    ];
    const report = await page.evaluate(audit, cases);
    assert.equal(report.length, cases.length * 2);
    for (const entry of report) {
      assert(entry.texts > 0 || entry.name === 'mail-00', `${entry.name} (${entry.output}) : aucun texte relevé`);
    }
    const outside = report.filter(entry => entry.outside.length).map(entry => `${entry.name} (${entry.output}) : ${entry.outside.join(' ; ')}`);
    assert.deepEqual(outside, []);
    assert.deepEqual(observations.errors, []);
  } finally { await browser.close(); }
});
