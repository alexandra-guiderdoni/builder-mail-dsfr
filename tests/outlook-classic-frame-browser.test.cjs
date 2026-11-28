const test = require('node:test');
const {portable, assert} = require('./browser-support.cjs');
const playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

// #257 : Outlook classique pour Windows (moteur Word, 16.0.20625, relevé le 28 novembre 2026) crée un paragraphe vide
// de 12 points entre deux tableaux qui se suivent, à la racine comme dans une cellule : le cadre du courriel était
// interrompu entre les blocs et dans l’en-tête. Il n’applique pas non plus margin:auto : les tableaux centrés étaient
// collés au bord gauche. Essayé sur le vrai courriel collé dans Outlook : un tableau réservé à Word par commentaires
// conditionnels [if mso], une ligne par tableau, supprime ces paragraphes ; un bloc centré, écrit de la même façon
// autour de chaque tableau centré, rétablit le centrage sans attribut de présentation dans le DOM.
// Aucun moteur Word n’existe en test. Ce contrôle déplie les commentaires [if mso], retire les passages [if !mso],
// puis fait analyser le résultat par Chromium : il vérifie la structure livrée à Word, pas le rendu de Word.
const asWord = html => html.replace(/<!--\[if !mso\]><!-->[\s\S]*?<!--<!\[endif\]-->/g, '').replace(/<!--\[if mso\]>([\s\S]*?)<!\[endif\]-->/g, '$1');
const inspect = () => {
  const siblings = [...document.querySelectorAll('td, body')].filter(parent => [...parent.children].filter(e => e.tagName === 'TABLE').length > 1).length;
  const auto = [...document.querySelectorAll('table')].filter(t => t.style.marginLeft === 'auto' && t.style.marginRight === 'auto');
  const roots = [...document.body.children].filter(e => e.tagName === 'TABLE');
  const inCentre = t => t.parentElement.tagName === 'DIV' && t.parentElement.getAttribute('align') === 'center' && t.parentElement.children.length === 1;
  return {siblings, roots: roots.length, rows: roots[0] ? roots[0].rows.length : 0, auto: auto.length, centred: auto.filter(inCentre).length,
    uncoloured: [...document.querySelectorAll('a[href]')].filter(a => !a.style.color).length, links: document.querySelectorAll('a[href]').length,
    inline: [...document.querySelectorAll('a[href]')].map(a => a.style.color), computed: [...document.querySelectorAll('a[href]')].map(a => getComputedStyle(a).color), rootAlign: roots[0] ? roots[0].getAttribute('align') : null,
    preheader: [...document.body.children].filter(e => e.tagName === 'DIV' && !e.hasAttribute('align')).map(e => ({text: e.textContent, size: e.style.fontSize, colour: e.style.color, hidden: e.style.display === 'none'})),
    lists: [...document.querySelectorAll('ul')].filter(u => !u.closest('li')).map(u => ({margin: u.style.marginLeft, pad: u.style.paddingLeft, items: u.children.length})),
    spaced: [...document.querySelectorAll('td > img')].filter(i => parseFloat(i.style.marginLeft) > 0 || parseFloat(i.style.marginTop) > 0).map(i => ({cell: i.parentElement.getAttribute('style'), top: parseFloat(i.style.marginTop) || 0, left: parseFloat(i.style.marginLeft) || 0})),
    aligned: document.querySelectorAll('[align]').length, joined: document.querySelectorAll('table[align=center]').length, headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => ({size: h.style.fontSize, line: h.style.lineHeight})), text: document.body.innerText.replace(/\s+/g, ' ').trim()};
};

test('commentaires dépliés, le courriel copié est un seul tableau, sans tableaux frères, et chaque tableau centré est dans un bloc centré (#257)', async () => {
  const browser = await playwright.chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(portable); await page.waitForFunction(() => window.MailBuilder?.ready);
    const documents = await page.evaluate(() => {
      const M = MailBuilder.Model, R = MailBuilder.Render, id = name => MailBuilder.catalog.components.findIndex(c => c.id === name);
      const make = (name, indexes, preheader) => { const value = M.create('Recette cadre', indexes); const lead = value.blocks.find(b => b.component === 'mail-00');
        if (lead && preheader) lead.values.f0 = preheader;
        return {name, blocks: indexes.length, lead: lead ? lead.values.f0.replace(/\n/g, ' ') : null, html: R.html(value), exportHtml: R.exportHtml(value), clipboardHtml: R.clipboardHtml(value)}; };
      return [make('départ information', ['mail-02', 'mail-05', 'mail-08', 'mail-19', 'mail-40', 'mail-47', 'mail-49'].map(id)), make('les 52 composants', Array.from({length: 52}, (_, index) => index)), make('mail-05 seul', [id('mail-05')]),
        // Saisie sur deux lignes, avec les caractères qui fermeraient un commentaire ou ouvriraient une balise.
        make('pré-en-tête sur deux lignes', [id('mail-00'), id('mail-05'), id('mail-43')], 'Édition\nnovembre & <b> -->')];
    });
    const display = await browser.newPage();
    for (const {name, blocks, lead: expectedLead, html, ...outputs} of documents) {
      // Couleur que l’aperçu donne à chaque lien, en mode clair : celle que la copie doit écrire en ligne.
      await display.setContent(html); const preview = await display.evaluate(inspect);
      assert(!html.includes('[if mso]'), `${name} : l’aperçu ne porte pas de tableau réservé à Word`);
      // Le téléchargement n’a pas été essayé dans Outlook : il ne reçoit pas ce traitement.
      assert(!outputs.exportHtml.includes('[if mso]'), `${name} : l’export ne porte pas de tableau réservé à Word`); delete outputs.exportHtml;
      for (const [output, markup] of Object.entries(outputs)) {
        const label = `${name}, ${output}`;
        // Les navigateurs ne voient que des commentaires : mêmes tableaux racines qu’avant, un par bloc visible.
        await display.setContent(markup); const browserView = await display.evaluate(inspect);
        await display.setContent(asWord(markup)); const word = await display.evaluate(inspect);
        assert.equal(word.siblings, 0, `${label} : tableaux frères restants pour Word`);
        if (browserView.roots > 1) { assert.equal(word.roots, 1, `${label} : un seul tableau racine pour Word`); assert.equal(word.rows, browserView.roots, `${label} : une ligne par bloc`);
          // Word ignore margin:auto : c’est ce tableau qui centre le courriel dans la fenêtre du message.
          assert.equal(word.rootAlign, 'center', `${label} : tableau enveloppant centré`); }
        else assert.equal(/\[if mso\]><table [^>]*width="620"/.test(markup), false, `${label} : pas de cadre pour un seul bloc`);
        assert(word.auto > 0 && word.centred === word.auto, `${label} : ${word.centred} tableau(x) en bloc centré sur ${word.auto}`);
        // RGAA 10.1.2 : aucun attribut de présentation dans le DOM que lisent les navigateurs.
        assert.equal(browserView.aligned, 0, `${label} : attribut align dans le DOM`); assert.equal(await display.evaluate(() => document.querySelectorAll('[align]').length), word.auto + word.joined, `${label} : seuls les éléments réservés à Word portent align`);
        // Même texte lisible : les passages retirés pour Word ne portent que la variante sombre des logos.
        // Même texte lisible, hors pré-en-tête : sa copie réservée à Word est du texte, en blanc et à un pixel.
        const lead = word.preheader.map(p => p.text.replace(/\s+/g, ' ').trim()).join(' ');
        assert(word.text.length > 0, label); assert.equal(word.text.slice(lead.length).trim(), browserView.text, `${label} : texte conservé`);
        // Écriture exacte essayée dans Word : ouvertures et fermetures appariées.
        const opened = (markup.match(/<!--\[if mso\]><table /g) || []).length, closed = (markup.match(/<!--\[if mso\]><\/td><\/tr><\/table><!\[endif\]-->/g) || []).length;
        assert.equal(opened, closed, `${label} : ${opened} ouverture(s), ${closed} fermeture(s)`); assert(opened > 0 || browserView.roots === 1, label);
        // Word colore de son bleu un lien sans couleur en ligne.
        assert.equal(word.uncoloured, 0, `${label} : ${word.uncoloured} lien(s) sans couleur en ligne sur ${word.links}`);
        assert.deepEqual(browserView.inline, preview.computed, `${label} : chaque lien porte en ligne la couleur que lui donne l’aperçu`);
        // Pré-en-tête : pour Word, une seule copie, à un pixel et en blanc ; pour les navigateurs, l’original masqué.
        if (expectedLead !== null) { assert.equal(word.preheader.length, 1, label); assert.equal(word.preheader[0].text, expectedLead, `${label} : texte du pré-en-tête, lignes séparées par une espace`); assert.deepEqual([word.preheader[0].size, word.preheader[0].colour, word.preheader[0].hidden], ['1px', 'rgb(255, 255, 255)', false], label);
          assert.equal(browserView.preheader.length, 1, label); assert(browserView.preheader[0].hidden, label); }
        // Word donne à une liste son propre retrait, 48 px, et ignore celui de l’atelier : la liste qu’il lit seul le
        // ramène au retrait de l’aperçu. Les autres moteurs gardent la liste d’origine, intacte.
        assert.equal(word.lists.length, browserView.lists.length, `${label} : autant de listes pour Word`);
        browserView.lists.forEach((list, index) => { assert.equal(word.lists[index].items, list.items, `${label} : éléments de la liste ${index}`);
          assert.equal(word.lists[index].margin, (parseFloat(list.pad) - 48) + 'px', `${label} : retrait de la liste ${index} pour Word`); assert.equal(list.margin, '0px', `${label} : liste d’origine modifiée`); });
        // Word ignore la marge d’une image : elle est reportée, pour lui seul, sur sa cellule.
        for (const image of browserView.spaced) assert(image.cell.includes(`;mso-padding-alt:${image.top}px 0 0 ${image.left}px;`), `${label} : la cellule ne reprend pas la marge ${image.top}px, ${image.left}px de l’image`);
        // Le catalogue porte cinq listes et deux logos d’opérateur ; l’aperçu en montre autant.
        assert.deepEqual([browserView.lists.length, browserView.spaced.length], [preview.lists.length, preview.spaced.length], `${label} : listes et images à marge de l’aperçu`);
        if (name === 'les 52 composants') assert.deepEqual([browserView.lists.length, browserView.spaced.length], [5, 2], label);
        // Word ignore « inherit » sur un titre : sa taille est écrite en clair.
        assert.deepEqual(word.headings.filter(h => !/^\d+px$/.test(h.size) || !/^\d+px$/.test(h.line)), [], `${label} : titre sans taille explicite`);
      }
      assert(blocks > 0);
    }
  } finally { await browser.close(); }
});
