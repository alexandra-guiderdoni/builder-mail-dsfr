'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const digest = value => createHash('sha256').update(typeof value === 'string' ? value : JSON.stringify(value)).digest('hex');
const contractFile = path.join(__dirname, '../assets/builder-contract.json');

// Contrat du consommateur (#197) : seulement ce dont le skill dépend. Libellés et valeurs par défaut des champs, et styles,
// en sont exclus : les changer ne modifie ni le format ni les gabarits que le skill remplit, et les valeurs par défaut sont
// des exemples à remplacer. Les noms de composants restent, car les références les citent. Les fonctions sont éprouvées par leur comportement, pas par l'empreinte des fichiers sources.
// #235 : aucun script du skill n'appelle `block`, `clipboardHtml` ni `exportHtml`, et les deux dernières exigent un DOM que
// builder-document.cjs ne fournit pas. Elles restent déclarées pour la même raison que les noms de composants : SKILL.md,
// references/copy-and-reception.md et evals/scenarios.md citent `clipboardHtml` et `exportHtml` par leur nom, et les tests du
// skill appellent les trois. Les renommer dans l'atelier doit donc faire échouer ce contrat, pour que ces textes soient revus.
const API = {Model: ['create', 'createBlock', 'component', 'document', 'versions', 'setTexts'],
  Render: ['html', 'plain', 'assertOutput', 'block', 'clipboardHtml', 'exportHtml']};
const REMOTE_IMAGE = 'https://example.org/image.png';

const structure = c => ({id: c.id, family: c.family, label: c.label, fields: c.fields.map(({key, type}) => ({key, type})),
  headings: c.headings, links: c.links, template: c.semanticTemplate});

// Versions de composition acceptées et attribuées, observées sur un document sans image distante et un avec.
function formats(A) {
  const M = A.Model, accepts = doc => { try { M.document(doc); return true; } catch { return false; } };
  const index = A.catalog.components.findIndex(c => c.fields.some(f => f.type === 'image'));
  const key = A.catalog.components[index].fields.find(f => f.type === 'image').key;
  const local = M.create('Contrat', [index]), remote = M.create('Contrat', [index]);
  remote.blocks[0].remoteImages = {[key]: REMOTE_IMAGE};
  const accepted = doc => [1, 2, 3].filter(version => accepts({...doc, version}));
  const assigned = doc => { const copy = JSON.parse(JSON.stringify(doc)); M.versions(copy); return copy.version; };
  return {local: accepted(local), remote: accepted(remote), assigned: [assigned(local), assigned(remote)]};
}

// #270 : les articles sans vignette (mail-30, mail-31) sont rendus hors des gabarits du catalogue, que l'empreinte des
// composants ne couvre pas. Leur structure observée entre au contrat : acceptation d'une vignette vide, nom du bloc, nombre
// d'images et de liens, ordre des textes, textes placés dans une balise de titre et dans un lien, champs d'adresse servant de
// destination. Les styles en restent exclus, comme pour les composants. La liste réunit les deux articles connus et ceux que le
// modèle déclare : une variante disparue ou ajoutée change le contrat.
const VARIANTS = ['mail-30', 'mail-31'];
const variantIds = A => [...new Set([...VARIANTS, ...(A.Model.shortcuts || []).map(s => s.component)])].sort();
function variants(A) {
  const M = A.Model, R = A.Render;
  return Object.fromEntries(variantIds(A).map(id => {
    try {
      const doc = M.create('Contrat', [id]), block = doc.blocks[0];
      const texts = M.component(id).fields.filter(f => f.type === 'text'), urls = M.component(id).fields.filter(f => f.type === 'url');
      block.values.f0 = ''; block.values.f1 = '';
      texts.forEach((f, i) => { block.values[f.key] = `zztexte${i}zz`; });
      urls.forEach((f, i) => { block.values[f.key] = `https://example.org/zzlien${i}zz`; });
      M.document(doc);
      const html = R.html(doc);
      const order = texts.map((f, i) => [f.key, html.indexOf(`zztexte${i}zz`)]).filter(([, at]) => at >= 0).sort((a, b) => a[1] - b[1]).map(([key]) => key);
      const inside = pattern => texts.filter((f, i) => [...html.matchAll(pattern)].some(m => m[0].includes(`zztexte${i}zz`))).map(f => f.key);
      return [id, {images: (html.match(/<img\b/gi) || []).length, links: (html.match(/<a\b[^>]*\bhref=/gi) || []).length, order,
        heading: inside(/<h([1-6])\b[^>]*>[\s\S]*?<\/h\1>/gi), linked: inside(/<a\b[^>]*\bhref=[^>]*>[\s\S]*?<\/a>/gi),
        targets: urls.filter((f, i) => html.includes(`href="https://example.org/zzlien${i}zz"`)).map(f => f.key),
        label: typeof M.blockLabel === 'function' ? M.blockLabel(block) : null}];
    } catch (error) { return [id, {error: String(error?.message || error)}]; }
  }));
}

function current(A) {
  const api = Object.fromEntries(Object.entries(API).map(([name, keys]) => [name, keys.filter(key => typeof A[name]?.[key] === 'function')]));
  const missingApi = Object.entries(API).flatMap(([name, keys]) => keys.filter(key => !api[name].includes(key)).map(key => `${name}.${key}`));
  return {catalogue: A.catalog.id, components: Object.fromEntries(A.catalog.components.map(c => [c.id, digest(structure(c))])),
    missingApi, formats: missingApi.length ? null : formats(A), variants: missingApi.length ? null : variants(A)};
}

function verify(A) {
  const expected = JSON.parse(fs.readFileSync(contractFile, 'utf8')), found = current(A);
  const components = [...new Set([...Object.keys(found.components), ...Object.keys(expected.components)])]
    .filter(id => found.components[id] !== expected.components[id]);
  const formatsChanged = JSON.stringify(found.formats) !== JSON.stringify(expected.formats);
  const variantsChanged = JSON.stringify(found.variants) !== JSON.stringify(expected.variants);
  // #209 : une empreinte antérieure de même contrat de données (`compatible`) signale un changement de présentation, que
  // l'atelier relit ; les gabarits que le skill remplit restent comparés composant par composant ci-dessus.
  const catalogueChanged = found.catalogue !== expected.catalogue && !(A.catalog.compatible || []).includes(expected.catalogue);
  return {unchanged: !catalogueChanged && !components.length && !found.missingApi.length && !formatsChanged && !variantsChanged,
    components, catalogueChanged, missingApi: found.missingApi, formatsChanged, formats: found.formats, variantsChanged, variants: found.variants};
}

function assertVerified(A) {
  const result = verify(A);
  if (!result.unchanged) throw new Error('PRÉREQUIS TECHNIQUE : contrat du builder modifié. Examiner les composants, fonctions, formats et variantes signalés, mettre à jour les références du skill, puis le contrat dans le même commit ; ne pas l’actualiser automatiquement.');
  return result;
}
module.exports = {digest, API, structure, current, verify, assertVerified};

// Maintenance : `node builder-contract.cjs current CHECKOUT` affiche le contrat observé, à relire avant toute mise à jour.
if (require.main === module) {
  const [command, root] = process.argv.slice(2);
  if (command !== 'current' || !root) { process.stderr.write('Usage : builder-contract.cjs current CHECKOUT\n'); process.exitCode = 1; }
  else {
    const {catalogue, components, formats: observed, variants: shapes} = current(require('./builder-document.cjs').loadBuilder(root));
    process.stdout.write(JSON.stringify({catalogue, components, formats: observed, variants: shapes}, null, 2) + '\n');
  }
}
