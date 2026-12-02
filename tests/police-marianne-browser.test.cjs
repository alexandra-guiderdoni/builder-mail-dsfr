const test = require('node:test');
const {execFileSync} = require('node:child_process');
const path = require('node:path');
const {root, open, chromium, assert} = require('./browser-support.cjs');

// Issue #266 : le gabarit DSFR écrit ses textes en Marianne, mais l’article sans image était en Arial, le lien
// « Consulter la source » et les textes de mail-07 et mail-51 en Tahoma. Chaque texte du courriel doit avoir pour
// police déclarée par l’élément le plus proche qui en déclare une, exactement 'Marianne', Arial, Helvetica, sans-serif.
// Trois lectures : copie, copie telle que Word la lit (commentaires [if mso] dépliés, passages [if !mso] retirés,
// comme dans outlook-classic-frame-browser) et téléchargement. Le texte de remplacement d’une image, affiché quand la
// messagerie bloque les images, est contrôlé sur l’image elle-même. Le corps reste en Tahoma, comme dans le gabarit :
// il ne porte aucun texte, mais sa police règle la hauteur de ligne des cellules d’image.

function audit(cases) {
  const A = MailBuilder, report = [], expected = 'marianne,arial,helvetica,sans-serif';
  const asWord = html => html.replace(/<!--\[if !mso\]><!-->[\s\S]*?<!--<!\[endif\]-->/g, '').replace(/<!--\[if mso\]>([\s\S]*?)<!\[endif\]-->/g, '$1');
  const declared = element => {
    for (let node = element; node && node.tagName !== 'HTML'; node = node.parentElement) {
      const font = node.style?.fontFamily || (node.tagName === 'FONT' ? node.getAttribute('face') : '');
      if (font) return font;
    }
    return '';
  };
  const families = font => font.split(',').map(name => name.trim().replace(/^['"]|['"]$/g, '').toLowerCase()).join(',');
  for (const {name, ids, prepare} of cases) {
    const model = A.Model.create('Police', ids.map(id => id.startsWith('mail-31-') ? id : A.catalog.components.findIndex(c => c.id === id)));
    if (prepare) new Function('model', prepare)(model);
    const copy = A.Render.clipboardHtml(model);
    for (const [output, html] of [['copie', copy], ['copie lue par Word', asWord(copy)], ['téléchargement', A.Render.exportHtml(model)]]) {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const entry = {name, output, texts: 0, alts: 0, pixel: [...doc.querySelectorAll('div')].filter(div => div.style.fontSize === '1px' && div.textContent.trim()).length, outside: []}; report.push(entry);
      const check = (element, label) => { const font = declared(element); if (families(font) !== expected) entry.outside.push(`${label} : ${font || 'aucune police'}`); };
      const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
      for (let text = walker.nextNode(); text; text = walker.nextNode()) {
        const value = text.textContent.replace(/\s+/g, ' ').trim();
        if (!value || text.parentElement.closest('style, script')) continue;
        entry.texts++; check(text.parentElement, `« ${value.slice(0, 40)} »`);
      }
      // L’image déclare elle-même la police de son alternative : celle d’un parent réglerait aussi la cellule.
      for (const image of doc.images) if (image.getAttribute('alt')?.trim()) { entry.alts++; if (families(image.style.fontFamily) !== expected) entry.outside.push(`alternative « ${image.alt.slice(0, 40)} » : ${image.style.fontFamily || 'police non déclarée sur l’image'}`); }
    }
  }
  return report;
}

test('chaque texte du courriel, en copie, vu par Word et en téléchargement, est en Marianne', async () => {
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
    assert.equal(report.length, cases.length * 3);
    for (const entry of report) assert(entry.texts > 0, `${entry.name} (${entry.output}) : aucun texte relevé`);
    // Le pré-en-tête est relu dans chaque sortie, y compris sa copie réservée à Word, et les logos ont leur alternative.
    const whole = output => report.find(entry => entry.name === 'newsletter entière' && entry.output === output);
    assert.equal(whole('copie lue par Word').pixel, 1, 'copie du pré-en-tête réservée à Word absente');
    assert.equal(whole('copie').pixel, 0, 'la copie du pré-en-tête doit rester réservée à Word');
    assert(whole('téléchargement').alts >= 4, 'alternatives des images absentes');
    const outside = report.filter(entry => entry.outside.length).map(entry => `${entry.name} (${entry.output}) : ${entry.outside.join(' ; ')}`);
    assert.deepEqual(outside, []);
    assert.deepEqual(observations.errors, []);
  } finally { await browser.close(); }
});

// La conversion de mail-07 et mail-51 est gardée : elle ne vise que la déclaration Tahoma complète du gabarit, deux fois
// dans chacun de ces composants et nulle part ailleurs. Un gabarit qui s’en écarte arrête la génération du catalogue.
test('la conversion Tahoma vers Marianne refuse un gabarit inattendu', () => {
  const run = (index, html) => {
    const script = 'import sys; sys.path.insert(0, sys.argv[1]); from mail_layout import Fragment, marianne_text\n'
      + 'root = Fragment(sys.argv[3]).root; marianne_text(root, int(sys.argv[2])); print(root.source())';
    try { return {ok: true, out: execFileSync('python3', ['-c', script, path.join(root, 'scripts'), String(index), html], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']})}; }
    catch (error) { return {ok: false, out: String(error.stderr)}; }
  };
  const tahoma = 'font-family: Tahoma, Geneva, sans-serif';
  const pair = `<td style="${tahoma};"><span style="${tahoma} !important;">Texte</span></td>`;
  const converted = run(7, pair);
  assert(converted.ok, converted.out);
  // Le générateur écrit l’apostrophe en entité, comme dans le catalogue.
  assert.equal((converted.out.match(/font-family: (?:'|&#x27;)Marianne(?:'|&#x27;), Arial, Helvetica, sans-serif/g) || []).length, 2);
  assert.match(converted.out, /sans-serif !important/);
  const avenir = '<a href="#"><span style="font-family: Avenir, Tahoma, Geneva, sans-serif;"><img alt="Image" src="x.png"></span></a>';
  assert(run(46, avenir).ok, 'pile Avenir de mail-46 admise');
  for (const [index, html] of [[7, `<td style="${tahoma};">Texte</td>`], [8, pair], [51, `<td style="${tahoma}, monospace;"><span style="${tahoma} !important;">Texte</span></td>`], [45, avenir], [46, avenir.replace('sans-serif;', 'sans-serif, monospace;')]]) {
    const result = run(index, html);
    assert(!result.ok && /Police Tahoma non qualifiée/.test(result.out), `mail-${index} : ${result.out}`);
  }
});
