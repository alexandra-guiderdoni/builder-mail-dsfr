const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {execFileSync} = require('node:child_process');

// #270 : « Article avec vignette » (mail-30) perd sa vignette comme mail-31 depuis #265 et #268. Sans vignette, il garde
// surtitre, titre, auteur et date, sans lien natif sur le titre, et s’appelle « Article sans vignette ».
global.window = global;
global.MailBuilder = {catalog: JSON.parse(execFileSync('python3', ['-c', 'import json;from scripts.catalogue import compile_catalogue;print(json.dumps(compile_catalogue()))'], {encoding: 'utf8'}))};
for (const name of ['model.js', 'render.js', 'imports.js']) vm.runInThisContext(fs.readFileSync('app/source/' + name, 'utf8'), {filename: name});
const {Model: M, Render: R, Imports: I} = MailBuilder;
const RESIDUE = 'Alternative résiduelle synthétique';
const bare = () => {
  const block = M.createBlock('mail-30');
  Object.assign(block.values, {f0: '', f1: RESIDUE, f2: 'Surtitre <synthétique>', f3: 'Titre synthétique & sans lien', f4: 'Autrice synthétique', f5: '2 décembre 2026 · 3 min'});
  return block;
};

test('mail-30 et mail-31 sont les seuls à accepter une vignette vide', () => {
  for (const component of MailBuilder.catalog.components) {
    for (const field of component.fields.filter(f => f.type === 'image')) {
      const block = M.createBlock(component.id); block.values[field.key] = '';
      if (['mail-30', 'mail-31'].includes(component.id) && field.key === 'f0') assert.doesNotThrow(() => M.block(block), component.id);
      else assert.throws(() => M.block(block), /image incorporée/, component.id + '/' + field.key);
    }
  }
});

test('un mail-30 sans vignette s’appelle « Article sans vignette » ; avec vignette locale ou en ligne, il garde son nom', () => {
  const block = bare();
  assert.equal(M.blockLabel(block), 'Article sans vignette');
  assert.equal(M.blockLabel(M.createBlock('mail-30')), 'Article avec vignette');
  block.remoteImages = {f0: 'https://images.example/vignette.png'};
  assert.equal(M.blockLabel(block), 'Article avec vignette');
  assert.equal(M.blockLabel(Object.assign(M.createBlock('mail-31'), {values: {...M.createBlock('mail-31').values, f0: ''}})), 'Article sans vignette, avec lien');
});

test('le raccourci « mail-30-sans-image » crée un mail-30 sans vignette ni alternative', () => {
  const block = M.createBlock('mail-30-sans-image');
  assert.equal(block.component, 'mail-30');
  assert.equal(block.values.f0, ''); assert.equal(block.values.f1, '');
  assert.deepEqual(M.shortcuts.map(s => [s.id, s.component, s.label]), [
    ['mail-30-sans-image', 'mail-30', 'Article sans vignette'],
    ['mail-31-sans-image', 'mail-31', 'Article sans vignette, avec lien'],
  ]);
});

test('le rendu sans vignette garde surtitre, titre de niveau contextuel, auteur et date, sans image ni lien natif', () => {
  const block = bare(), html = R.block(block, [{rank: 1, level: 1}, {rank: 2, level: 2}]);
  assert.doesNotMatch(html, /<img\b|data-mail-column|<a\b/);
  assert.match(html, /<h3\b[^>]*><span\b[^>]*>Titre synthétique &amp; sans lien<\/span><\/h3>/);
  assert.match(html, /max-width:496px;margin:0 auto/);
  assert.match(html, /font-family:'Marianne',Arial,Helvetica,sans-serif/);
  const order = ['Surtitre &lt;synthétique&gt;', 'Titre synthétique', 'Autrice synthétique', '2 décembre 2026 · 3 min'].map(text => html.indexOf(text));
  assert.ok(order.every(i => i >= 0), 'tous les textes sont rendus');
  assert.deepEqual([...order].sort((a, b) => a - b), order, 'ordre de lecture : surtitre, titre, auteur, date');
  assert.ok(!html.includes(RESIDUE), 'aucune alternative résiduelle');
  // Champs facultatifs vides : aucune ligne vide.
  Object.assign(block.values, {f2: '', f4: '', f5: ''});
  assert.equal((R.block(block).match(/<div\b/g) || []).length, 1);
});

test('le lien source facultatif se place dans le cadre de l’article sans vignette', () => {
  const block = bare(); block.source = 'https://example.invalid/source'; block.sourceLabel = 'Lire la source';
  const html = R.block(block);
  assert.equal((html.match(/<a\b[^>]*href=/g) || []).length, 1);
  assert.match(html, /<a href="https:\/\/example.invalid\/source"[^>]*>Lire la source<\/a>/);
  assert.ok(html.indexOf('Autrice synthétique') < html.indexOf('Lire la source'));
});

test('avec une vignette, mail-30 garde exactement le gabarit du catalogue', () => {
  const doc = M.create('Avec vignette', ['mail-30']);
  assert.match(R.html(doc), /<img\b[^>]*src="data:image\/png;base64,/);
  assert.match(R.html(doc), /data-mail-column/);
});

test('l’import vide l’alternative d’un mail-30 sans vignette et garde celle d’un mail-30 à vignette en ligne', () => {
  const remote = M.createBlock('mail-30');
  Object.assign(remote.values, {f0: '', f1: 'Alternative conservée synthétique'}); remote.remoteImages = {f0: 'https://images.example/vignette.png'};
  const doc = M.create('Composition', [5]); doc.blocks.push(bare(), remote); M.versions(doc);
  const source = JSON.stringify(doc), imported = I.parse(source).value;
  const [first, second] = imported.blocks.filter(b => b.component === 'mail-30');
  assert.equal(first.values.f1, '');
  assert.equal(second.values.f1, 'Alternative conservée synthétique');
  assert.equal(imported.version, 2);
  assert.ok(source.includes(RESIDUE), 'le texte importé n’est pas modifié');
  // Aller-retour : le document normalisé se relit à l’identique.
  assert.deepEqual(I.parse(JSON.stringify(imported)).value, imported);
});

test('retirer la dernière vignette en ligne d’un mail-30 ramène la composition en version 1', () => {
  const block = M.createBlock('mail-30'); block.remoteImages = {f0: 'https://images.example/vignette.png'};
  const doc = M.create('Composition', [5]); doc.blocks.push(block); M.versions(doc);
  assert.equal(doc.version, 2);
  M.localImage(block, 'f0', ''); block.values.f1 = ''; M.versions(doc);
  assert.equal(doc.version, 1);
  assert.doesNotThrow(() => M.document(doc));
});

test('le schéma JSON accepte une vignette vide pour mail-30 et mail-31, et pour eux seuls', () => {
  const schema = JSON.parse(execFileSync('python3', ['-c', 'import json;from scripts.catalogue import compile_catalogue;from scripts.interchange import schema;print(json.dumps(schema(compile_catalogue())))'], {encoding: 'utf8'}));
  for (const id of ['mail-30', 'mail-31']) {
    const f0 = schema.$defs[id].properties.values.properties.f0;
    assert.equal(f0.anyOf[0].const, '', id);
    assert.ok(f0.anyOf[1].pattern.startsWith('^data:image/'), id);
    assert.ok(schema.$defs[id].properties.values.required.includes('f0'), id + ' : f0 reste obligatoire');
  }
  for (const c of MailBuilder.catalog.components) {
    if (['mail-30', 'mail-31'].includes(c.id)) continue;
    for (const f of c.fields.filter(f => f.type === 'image')) assert.ok(schema.$defs[c.id].properties.values.properties[f.key].pattern, c.id + '/' + f.key);
  }
});

// Audit ShipGuard de #271 : l’alternative reste éditable après le retrait ; saisie ensuite, elle n’entre pas dans le HTML
// (aucune image) et ne doit pas non plus entrer dans le texte brut copié. Même règle pour mail-31.
test('le texte brut n’emporte pas l’alternative d’un article sans vignette', () => {
  for (const id of ['mail-30', 'mail-31']) {
    const doc = M.create('Texte brut', [5, id]), block = doc.blocks[1];
    block.values.f0 = ''; block.values.f1 = 'Alternative saisie après le retrait';
    assert.ok(!R.plain(doc).includes('Alternative saisie après le retrait'), id);
    assert.ok(!R.html(doc).includes('Alternative saisie après le retrait'), id);
    const pictured = M.create('Texte brut', [5, id]); pictured.blocks[1].values.f1 = 'Alternative de la vignette';
    assert.ok(R.plain(pictured).includes('Alternative de la vignette'), id + ' avec vignette');
  }
});

// Audit ShipGuard de #271 : le schéma (Python) répète la liste des articles à vignette facultative du modèle ; elles doivent
// rester identiques.
test('le schéma ouvre la vignette vide exactement aux articles à raccourci du modèle', () => {
  const schema = JSON.parse(execFileSync('python3', ['-c', 'import json;from scripts.catalogue import compile_catalogue;from scripts.interchange import schema;print(json.dumps(schema(compile_catalogue())))'], {encoding: 'utf8'}));
  const open = MailBuilder.catalog.components.filter(c => schema.$defs[c.id].properties.values.properties.f0?.anyOf).map(c => c.id);
  assert.deepEqual(open, M.shortcuts.map(s => s.component));
});
