/* Le catalogue et ses variantes contrôlées fournissent le HTML ; les données ne fournissent aucun balisage. */
(() => {
  "use strict";
  const A = window.MailBuilder, M = A.Model;
  const escape = value => String(value).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"})[c]);
  // Police des textes du gabarit DSFR (#266) : tout texte ajouté par le builder la déclare aussi.
  const MARIANNE = "font-family:'Marianne',Arial,Helvetica,sans-serif";
  function editorialFrame(content) {
    return `<table role="presentation" class="darkmode" style="width:100%;border:0;border-spacing:0;background-color:#ffffff"><tr><td style="padding:0;text-align:center"><table role="presentation" class="wlkm-mw darkmode" style="width:620px;margin:0 auto;border:0;border-spacing:0;background:linear-gradient(90deg,#ffffff 0%,#eaeaea 5%,#eaeaea 95%,#ffffff 100%)"><tr><td style="padding:0"><table role="presentation" class="wlkm-mw darkmode" style="width:600px;margin:0 auto;border-left:1px solid #e5e5e5;border-right:1px solid #e5e5e5;border-spacing:0;background-color:#ffffff"><tr><td style="padding:0"><table role="presentation" class="wlkm-cl darkmode" style="width:496px;max-width:496px;margin:0 auto;border:0;border-spacing:0;border-collapse:collapse">${content}</table></td></tr></table></td></tr></table></td></tr></table>`;
  }
  // Article sans vignette (#270) : mail-31 garde son titre cliquable (f3, f4), mail-30 un titre sans lien (f3) ;
  // surtitre, auteur et date suivent, chacun omis quand il est vide.
  const META = (key, margin) => `<div class="darkmode-1" style="font-size:13px;line-height:20px;color:#666666;margin:${margin}">{{${key}}}</div>`;
  function articleTextTemplate(component, values) {
    const linked = component === "mail-31", [pre, author, date] = linked ? ["f2", "f5", "f6"] : ["f2", "f4", "f5"];
    const pretext = values[pre].trim() ? META(pre, "0 0 4px") : "";
    const metadata = values[author].trim() ? META(author, "2px 0 0") : "";
    const ending = values[date].trim() ? META(date, "4px 0 0") : "";
    const heading = linked
      ? `{{heading_open_f4}}<a href="{{f3}}" style="color:#000091;font-size:18px;line-height:26px;font-weight:700;text-decoration:none">{{f4}}</a>{{heading_close_f4}}`
      : `{{heading_open_f3}}<span class="darkmode" style="color:#161616;font-size:18px;line-height:26px;font-weight:700">{{f3}}</span>{{heading_close_f3}}`;
    return editorialFrame(`<tr><td class="darkmode-1" style="padding:14px 10px 16px;border-bottom:1px solid #e5e5e5;${MARIANNE};text-align:left;overflow-wrap:anywhere;word-break:break-word">${pretext}<div style="font-size:18px;line-height:26px;font-weight:700;margin:0">${heading}</div>${metadata}${ending}</td></tr>`);
  }
  // Les liens supplémentaires de mail-50 reprennent le lien du gabarit, à la suite du premier :
  // cadre, polices et couleurs restent ceux du catalogue, et les intitulés se replient comme lui.
  function footerLinks(template, value, preview) {
    const anchor = template.match(/<a\b[^>]*\bhref="\{\{f1\}\}"[^>]*>[\s\S]*?\{\{f2\}\}[\s\S]*?<\/a>/)?.[0];
    if (!anchor) throw new Error("Gabarit du pied de page non reconnu.");
    return value.additionalLinks.map(link => {
      const incomplete = preview && !link.label.trim();
      const markup = incomplete ? anchor.replace(/\s+href="\{\{f1\}\}"/, "") : anchor;
      return "&nbsp;| " + markup.replace(/\{\{(f1|f2)\}\}/g, (_, key) => escape(key === "f1" ? link.url : incomplete ? "Intitulé du lien à renseigner" : link.label));
    }).join("");
  }
  // Issue #71 (correctif PR #128) : le lien source est injecté dans le cadre
  // éditorial du bloc, identifié comme la PREMIÈRE balise <table> portant
  // class="wlkm-cl darkmode" dans le fragment. L'ancien marqueur lastIndexOf
  // d'une simple sous-chaîne attrapait aussi les sous-tables (vignette 135 px
  // de mail-31) et un <td class="wlkm-cl darkmode"> (mail-46) imbriqués dans
  // le cadre. La table ouvrante repérée est fermée par comptage de balance
  // des balises <table>/</table> ; si aucun cadre wlkm-cl n'est présent
  // (mail-04/07/51), l'ancienne table externe reste utilisée pour préserver le lien.
  function injectSourceLink(result, source, label) {
    const safeLabel = escape(label?.trim() || "Consulter la source");
    const row = `<tr><td class="darkmode-1" style="padding:0 10px 16px 10px;${MARIANNE};font-size:14px;line-height:20px;text-align:left;overflow-wrap:anywhere;word-break:break-word"><a href="${escape(source)}" style="color:#000091">${safeLabel}</a></td></tr>`;
    const frameOpenRe = /<table\b[^>]*\bclass="wlkm-cl darkmode"[^>]*>/i;
    const openMatch = frameOpenRe.exec(result);
    if (openMatch) {
      const openEnd = openMatch.index + openMatch[0].length;
      const re = /<\/?table\b[^>]*>/gi;
      re.lastIndex = openEnd;
      let depth = 1, match;
      while ((match = re.exec(result))) {
        if (match[0].startsWith('</')) { depth--; if (depth === 0) {
          const before = result.slice(0, match.index);
          const after = result.slice(match.index);
          // Si le td de contenu porte une bordure basse pour séparer les articles, elle est
          // déplacée sur la ligne du lien source afin que le contenu et le lien soient unifiés.
          const stripped = before.replace(/(<td\b[^>]*style="[^"]*?)border-bottom:1px solid #e5e5e5;?([^"]*"[^>]*>(?![\s\S]*<td\b))/, "$1$2");
          const unified = stripped !== before ? row.replace('text-align:left;overflow-wrap', 'text-align:left;border-bottom:1px solid #e5e5e5;overflow-wrap') : row;
          return stripped + unified + after;
        }} else depth++;
      }
    }
    return result + `<table role="presentation" style="text-align:left;text-align:start;width:100%;border-spacing:0;border:0"><tr><td style="padding:0;text-align:center;overflow-wrap:anywhere;word-break:break-word"><table role="presentation" style="text-align:left;text-align:start;width:100%;max-width:600px;margin-left:auto;margin-right:auto"><tr><td style="padding:8px 52px 20px;${MARIANNE};font-size:14px;overflow-wrap:anywhere;word-break:break-word"><a href="${escape(source)}" style="color:#000091">${safeLabel}</a></td></tr></table></td></tr></table>`;
  }
  // Pré-en-tête (#41) : texte masqué par la technique usuelle, compatible Outlook (mso-hide).
  const PREHEADER = "mail-00", preheaderTemplate = `<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;${MARIANNE}">{{f0}}</div>`;
  // Seul le premier mail-00 est utilisé ; il passe en tête du corps, où les messageries lisent l'aperçu.
  function used(value) {
    const first = value.blocks.find(b => b.component === PREHEADER);
    return first ? [first, ...value.blocks.filter(b => b.component !== PREHEADER)] : value.blocks;
  }
  function warnings(value) {
    M.document(value);
    const count = value.blocks.filter(b => b.component === PREHEADER).length;
    return count > 1 ? [`${count} pré-en-têtes masqués dans la newsletter : seul le premier est utilisé, placé en tête du corps quelle que soit sa position.`] : [];
  }
  function block(value, context = [], preview = false) {
    M.block(value);
    const definition = M.component(value.component);
    const fields = new Map(definition.fields.map(f => [f.key, f]));
    const levels = new Map(), ranks = {principal: 1, section: 2, partie: 3};
    for (const heading of definition.headings) {
      const rank = ranks[heading.role];
      if (rank) while (context.length && context.at(-1).rank >= rank) context.pop();
      const level = value.values[heading.field].trim() ? (context.at(-1)?.level || 0) + 1 : 0;
      levels.set(heading.field, level);
      if (rank && level) context.push({rank, level});
    }
    const sourceTemplate = M.withoutThumbnail(value) ? articleTextTemplate(value.component, value.values) : value.component === PREHEADER ? preheaderTemplate : definition.semanticTemplate;
    let template = sourceTemplate.replace(/\{\{heading_(open|close)_(f\d+)\}\}/g, (_, edge, key) => {
      const level = levels.get(key);
      return !level ? "" : edge === "close" ? `</h${level}>` : `<h${level} style="display:inline;margin:0;font-size:inherit;line-height:inherit;font-weight:inherit;">`;
    });
    const incompleteLabels = new Set();
    if (preview) for (const link of definition.links.filter(link => !value.values[link.label].trim())) {
      incompleteLabels.add(link.label);
      template = template.replace(new RegExp(`(<a\\b[^>]*?)\\s+href="\\{\\{${link.url}\\}\\}"`, "g"), "$1");
    }
    const fill = part => part.replace(/\{\{(f\d+)\}\}/g, (_, key) => {
      const encoded = escape(incompleteLabels.has(key) ? "Intitulé du lien à renseigner" : fields.get(key).type === "image" ? M.imageSource(value, key) : value.values[key]);
      return fields.get(key).type === "text" ? encoded.replace(/\n/g, "<br>") : encoded;
    });
    let result;
    if (value.component === "mail-50" && value.additionalLinks?.length) {
      // Les intitulés ajoutés sont insérés après le remplissage des champs : ils restent du texte.
      const extras = footerLinks(definition.semanticTemplate, value, preview), end = template.indexOf("</a>", template.indexOf("{{f2}}")) + "</a>".length;
      result = fill(template.slice(0, end)) + extras + fill(template.slice(end));
    } else result = fill(template);
    result = result.replace(/<img\b(?=[^>]*\bsrc="https:\/\/)/gi, '<img referrerpolicy="no-referrer"');
    if (value.source) result = injectSourceLink(result, value.source, value.sourceLabel);
    return result;
  }
  // #211 : en aperçu seulement, un repère vide précède chaque bloc pour « Voir ce bloc dans l’aperçu ». Copie et export n’en ont pas.
  const marker = b => `<div data-preview-block="${escape(b.id)}" style="margin:0;padding:0;height:0;overflow:hidden;"></div>`;
  function body(value, preview = false) { M.document(value); const context = []; return used(value).map(b => (preview ? marker(b) : "") + block(b, context, preview)).join("\n"); }
  function linkIssues(value) {
    M.document(value);
    return value.blocks.flatMap((b, index) => {
      const definition = M.component(b.component);
      const issues = definition.links.filter(link => !b.values[link.label].trim()).map(link => ({block: b.id, field: link.label, message: `Renseignez l’intitulé du lien : bloc ${index + 1} « ${M.blockLabel(b)} », champ « ${definition.fields.find(f => f.key === link.label).label} ».`}));
      for (const [linkIndex, link] of (b.additionalLinks || []).entries()) if (!link.label.trim()) issues.push({block: b.id, field: `footer-label-${linkIndex}`, message: `Renseignez l’intitulé du lien supplémentaire ${linkIndex + 1} : bloc ${index + 1} « ${M.blockLabel(b)} ».`});
      return issues;
    });
  }
  function assertOutput(value) {
    // Une composition sans bloc ne produit qu’un document vide : copie et téléchargement sont refusés (#36).
    if (!value.blocks.length) throw new Error("Ajoutez au moins un composant avant de copier ou de télécharger le courriel.");
    const issue = linkIssues(value)[0];
    if (issue) { const error = new Error(issue.message); error.linkIssue = issue; throw error; }
  }
  function html(value, preview = false) {
    if (!preview) assertOutput(value);
    const title = value.subject.trim() ? value.subject : value.name;
    return `<!doctype html><html lang="fr" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)}</title>${preview ? '<meta http-equiv="Content-Security-Policy" content="default-src &#39;none&#39;;style-src &#39;unsafe-inline&#39;;img-src data: https:;base-uri &#39;none&#39;;form-action &#39;none&#39;">' : ""}<style>${A.catalog.renderCss}\n${A.catalog.layoutCss}</style></head><body style="font-family:Tahoma,Geneva,sans-serif;">${body(value, preview)}</body></html>`;
  }
  function plain(value) {
    M.document(value);
    // Un article sans vignette n’a pas d’image à décrire : son alternative, même saisie après le retrait, reste hors du texte (#270).
    return [value.subject, ...used(value).map(b => [...M.component(b.component).fields.map(f => f.type === "image" || (f.type === "alt" && M.withoutThumbnail(b)) ? "" : b.values[f.key]), ...(b.additionalLinks || []).flatMap(link => [link.label, link.url]), ...(b.source && b.sourceLabel?.trim() ? [b.sourceLabel.trim()] : []), b.source].filter(Boolean).join("\n"))].join("\n\n");
  }
  // L’export garde le rendu dérivé et ses styles de tête ; les bornes ajoutées en fin de style
  // ne jouent que si une messagerie retire ces styles, dont les règles !important l’emportent sinon.
  // Un moteur qui lit ces styles sans comprendre min() garde le rendu dérivé : seules min(), width:auto
  // et des largeurs identiques à la conception sont ajoutées hors des règles !important de tête.
  // Contrairement à la copie, il conserve avec ces styles les largeurs, les proportions des colonnes et les logos.
  // #257 : le moteur Word d’Outlook classique crée un paragraphe vide entre deux tableaux qui se suivent, à la racine
  // comme dans une cellule, ce qui coupait le cadre du courriel ; et il n’applique pas margin:auto. Pour lui seul, par
  // commentaires conditionnels, les tableaux frères deviennent les lignes d’un même tableau et chaque tableau centré
  // est entouré d’un bloc centré. Rien de cela n’entre dans le DOM : aucun attribut de présentation n’est ajouté, et
  // les autres moteurs ne lisent que des commentaires. Essayé sur le courriel collé dans Outlook 16.0.20625, donc
  // réservé à la copie. Écrit sans toucher aux attributs style, dont les propriétés mso-* survivent.
  function wordFrame(doc) {
    const comment = markup => doc.createComment("[if mso]>" + markup + "<![endif]");
    // Dernière largeur en pixels écrite dans le style : l’export la fait suivre d’une borne min() que le DOM retiendrait.
    const pixels = table => { const found = [...(table.getAttribute("style") || "").matchAll(/(?:^|;)\s*width\s*:\s*(\d+(?:\.\d+)?)px/gi)].pop(); return found ? Math.round(Number.parseFloat(found[1])) : 0; };
    const tablesOf = parent => [...parent.children].filter(element => element.tagName === "TABLE");
    const centred = table => table.style.marginLeft === "auto" && table.style.marginRight === "auto";
    const join = (parent, tables, width, centre) => {
      const size = width ? ` width="${width}" style="width:${width}px;border-collapse:collapse;"` : ' style="border-collapse:collapse;"';
      parent.insertBefore(comment(`<table role="presentation" cellpadding="0" cellspacing="0" border="0"${centre ? ' align="center"' : ""}${size}><tr><td style="padding:0;">`), tables[0]);
      for (const table of tables.slice(1)) parent.insertBefore(comment('</td></tr><tr><td style="padding:0;">'), table);
      tables[tables.length - 1].after(comment("</td></tr></table>"));
    };
    for (const cell of doc.querySelectorAll("td")) { const tables = tablesOf(cell); if (tables.length > 1) join(cell, tables, Math.max(...tables.map(pixels)), tables.some(centred)); }
    const roots = tablesOf(doc.body);
    if (roots.length > 1) join(doc.body, roots, 620, roots.some(centred));
    // Après les réunions : le bloc centré se glisse entre le tableau et les commentaires qui le séparent de ses frères.
    for (const table of doc.querySelectorAll("table")) if (centred(table)) { table.before(comment('<div align="center">')); table.after(comment("</div>")); }
    // Word ignore « inherit » sur un titre et lui donne sa propre taille, plus grande : le titre passait sur une ligne
    // de plus. La valeur héritée est écrite en clair, lue sur l’ancêtre le plus proche qui la fixe.
    const inherited = (element, property) => { for (let node = element.parentElement; node; node = node.parentElement) { const value = node.style[property]; if (value && value !== "inherit") return value; } return ""; };
    for (const heading of doc.querySelectorAll("h1,h2,h3,h4,h5,h6")) {
      const explicit = [["fontSize", "font-size"], ["lineHeight", "line-height"], ["fontWeight", "font-weight"]].filter(([property]) => heading.style[property] === "inherit")
        .map(([property, name]) => [name, inherited(heading, property) || (name === "font-weight" ? "normal" : "")]).filter(([, value]) => value);
      if (explicit.length) heading.setAttribute("style", (heading.getAttribute("style") || "") + ";" + explicit.map(([name, value]) => name + ":" + value).join(";") + ";");
    }
    // Word colore un lien de son propre bleu s’il n’a pas de couleur en ligne : la règle de tête des liens, en mode
    // clair, est recopiée sur ceux qui n’en portent pas.
    // Les blocs @media sont écartés en comptant les accolades, quelle que soit leur profondeur.
    const withoutMedia = css => { let kept = "", from = 0; for (;;) { const at = css.indexOf("@media", from); if (at < 0) return kept + css.slice(from); kept += css.slice(from, at);
      let end = css.indexOf("{", at), depth = 0; if (end < 0) return kept; for (; end < css.length; end++) { if (css[end] === "{") depth++; else if (css[end] === "}" && --depth === 0) break; } from = end + 1; } };
    const linkColor = [...doc.querySelectorAll("style")].map(sheet => withoutMedia(sheet.textContent))
      .flatMap(css => [...css.matchAll(/(?:^|\})\s*a\[href\]\s*\{\s*color\s*:\s*(#[0-9a-f]{3,8})\s*;?\s*\}/gi)]).map(found => found[1]).pop();
    if (linkColor) for (const link of doc.querySelectorAll("a[href]")) if (!link.style.color) link.setAttribute("style", (link.getAttribute("style") || "") + ";color:" + linkColor + ";");
    // Word retire au collage le masquage du pré-en-tête et l’affichait en clair. Il est exclu pour lui, et remplacé
    // par une copie qu’il lit seul, en blanc et à un pixel. Une saisie sur plusieurs lignes y tient sur une seule.
    const preheader = [...doc.body.children].find(element => element.tagName === "DIV" && /mso-hide\s*:\s*all/i.test(element.getAttribute("style") || ""));
    if (preheader) {
      const flat = preheader.cloneNode(true); for (const line of flat.querySelectorAll("br")) line.replaceWith(" ");
      const text = flat.textContent.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/-/g, "&#45;");
      preheader.before(doc.createComment("[if !mso]><!")); preheader.after(doc.createComment("<![endif]"));
      preheader.nextSibling.after(comment(`<div style="font-size:1px;line-height:1px;color:#ffffff;mso-line-height-rule:exactly;${MARIANNE}">` + text + "</div>"));
    }
    // Word donne à une liste son propre retrait, 48 px, et ignore celui de l’atelier : les puces étaient décalées. Il
    // lit seul une ouverture de liste dont la marge ramène ce retrait à celui de l’aperçu ; les autres moteurs gardent
    // l’ouverture d’origine. Une marge négative en clair serait retirée par les messageries web.
    for (const list of doc.querySelectorAll("ul")) {
      // Retrait en pixels seulement : une autre unité n’a pas été essayée dans Word.
      if (list.closest("li") || !/^\d+(\.\d+)?px$/.test(list.style.paddingLeft)) continue;
      const indent = Number.parseFloat(list.style.paddingLeft);
      list.before(comment('<ul style="margin:0 0 0 ' + (indent - 48) + 'px;">'), doc.createComment("[if !mso]><!")); list.prepend(doc.createComment("<![endif]"));
    }
    // Word ignore la marge d’une image : le logo de l’opérateur touchait le logo Marianne. Elle est reportée sur sa
    // cellule par une propriété que Word lit seul.
    for (const image of doc.querySelectorAll("td > img")) {
      // Marges en pixels, cellule sans retrait propre : seul ce cas a été essayé dans Word.
      const cell = image.parentElement, style = cell.getAttribute("style") || "", pixels = value => /^\d+(\.\d+)?px$/.test(value) ? Number.parseFloat(value) : 0;
      const left = pixels(image.style.marginLeft), top = pixels(image.style.marginTop), bare = ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"].every(side => !(Number.parseFloat(cell.style[side]) > 0));
      if ((left > 0 || top > 0) && bare && !/mso-padding-alt/i.test(style)) cell.setAttribute("style", style + ";mso-padding-alt:" + top + "px 0 0 " + left + "px;");
    }
    // Word ignore height:auto : il garde la largeur demandée et reprend la hauteur physique du fichier. Le logo
    // Marianne, 152 × 132 pixels à 144 ppp, était étiré en 76 × 88. Une image incorporée de largeur fixe reçoit sa
    // hauteur proportionnelle en attribut ; height:auto, écrit plus haut, prime toujours dans les navigateurs.
    // Une image fluide (largeur CSS en pourcentage ou automatique, ou classe du gabarit qui la redimensionne sur mobile,
    // comme wlkm-cl et img-max) reste sans hauteur : une messagerie qui retirerait height:auto en gardant sa largeur
    // variable la déformerait. Seules les variantes claire et sombre du logo portent une classe sans effet de largeur.
    for (const image of doc.images) {
      const width = image.getAttribute("width"), css = image.style.width, resized = [...image.classList].some(name => !/^hide-(black|white)$/.test(name));
      if (!/^[1-9]\d*$/.test(width || "") || image.hasAttribute("height") || (css && css !== width + "px") || resized) continue;
      const size = naturalSize(image.getAttribute("src") || "");
      if (size) image.setAttribute("height", String(Math.max(1, Math.round(Number(width) * size[1] / size[0]))));
    }
  }
  // Dimensions d’une image incorporée, lues dans son en-tête sans la décoder : PNG, GIF et JPEG, formats que l’atelier
  // produit. Au moindre doute, null : l’image reste sans hauteur, comme avant. Une orientation EXIF autre que 1, ou
  // illisible, est un doute : la rotation appliquée par chaque lecteur n’est pas connue ici.
  function naturalSize(src) {
    const found = /^data:image\/(png|gif|jpeg);base64,([A-Za-z0-9+/=]+)$/.exec(src);
    if (!found) return null;
    let bytes; try { bytes = atob(found[2]); } catch { return null; }
    const size = found[1] === "png" ? pngSize(bytes) : found[1] === "gif" ? gifSize(bytes) : jpegSize(bytes);
    // Bornes de l’atelier pour une image importée : 8192 pixels par côté (shared/image-files.js).
    return size && size.every(side => side > 0 && side <= 8192) ? size : null;
  }
  const byteAt = (bytes, index) => bytes.charCodeAt(index), word = (bytes, index) => byteAt(bytes, index) << 8 | byteAt(bytes, index + 1);
  // IHDR de 13 octets en tête ; blocs parcourus jusqu’à la fin d’image. Un bloc eXIf (que Safari ajoute en réencodant)
  // est lu comme un en-tête TIFF : une orientation autre que 1 ou illisible, un bloc qui déborde du fichier ou une fin
  // absente laissent l’image sans hauteur.
  function pngSize(bytes) {
    const long = index => (word(bytes, index) << 16 | word(bytes, index + 2)) >>> 0;
    if (bytes.length < 33 || !bytes.startsWith("\x89PNG\r\n\x1a\n") || long(8) !== 13 || bytes.slice(12, 16) !== "IHDR") return null;
    for (let index = 33; ; ) {
      if (index + 8 > bytes.length) return null;
      const length = long(index), type = bytes.slice(index + 4, index + 8);
      if (index + 12 + length > bytes.length) return null;
      if (type === "eXIf" && exifOrientation(bytes, index + 8, index + 8 + length) !== 1) return null;
      if (type === "IEND") return [long(16), long(20)];
      index += 12 + length;
    }
  }
  // Écran logique en tête ; la première image (descripteur 0x2C, après la palette et les extensions) doit le couvrir
  // exactement : sinon les navigateurs ne s’accordent pas sur la taille affichée, et l’image reste sans hauteur.
  function gifSize(bytes) {
    const n = bytes.length, little = index => byteAt(bytes, index) | byteAt(bytes, index + 1) << 8;
    if (n < 13 || !/^GIF8[79]a/.test(bytes.slice(0, 6))) return null;
    const size = [little(6), little(8)], flags = byteAt(bytes, 10);
    let index = 13 + (flags & 0x80 ? 3 * 2 ** ((flags & 7) + 1) : 0);
    for (;;) {
      if (index >= n) return null;
      const block = byteAt(bytes, index);
      if (block === 0x2c) return index + 9 <= n && little(index + 1) === 0 && little(index + 3) === 0 && little(index + 5) === size[0] && little(index + 7) === size[1] ? size : null;
      if (block !== 0x21) return null;
      // Extension : étiquette, puis sous-blocs préfixés par leur longueur, jusqu’au sous-bloc vide.
      index += 2;
      for (;;) { if (index >= n) return null; const length = byteAt(bytes, index); index += 1 + length; if (!length) break; }
    }
  }
  // Parcours des segments (norme T.81, annexe B) jusqu’au début du balayage ; octets de remplissage 0xFF et marqueurs
  // sans longueur sautés, chaque segment borné avant lecture. Tout segment EXIF, avant ou après le début d’image, est lu.
  function jpegSize(bytes) {
    const n = bytes.length; let index = 2, size = null;
    if (n < 4 || word(bytes, 0) !== 0xffd8) return null;
    for (;;) {
      if (index >= n || byteAt(bytes, index) !== 0xff) return null;
      while (index < n && byteAt(bytes, index) === 0xff) index++;
      if (index >= n) return null;
      const marker = byteAt(bytes, index++);
      if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) continue;
      // 0xFF00 n’existe que dans les données compressées : hors balayage, l’en-tête est incohérent.
      if (marker === 0x00) return null;
      // Fin d’image avant le balayage : en-tête incomplet.
      if (marker === 0xd9 || index + 2 > n) return null;
      const length = word(bytes, index);
      if (length < 2 || index + length > n) return null;
      // Début du balayage, segment complet : les dimensions sont connues, ou jamais.
      if (marker === 0xda) return size;
      if (marker === 0xe1 && length >= 8 && bytes.slice(index + 2, index + 8) === "Exif\0\0" && exifOrientation(bytes, index + 8, index + length) !== 1) return null;
      // Débuts d’image : C0 à CF, sauf C4 (tables de Huffman), C8 (réservé) et CC (codage arithmétique). Le segment
      // compte 8 octets puis 3 par composante (tableau B.2).
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        const components = byteAt(bytes, index + 7);
        if (size || length < 11 || components < 1 || length !== 8 + 3 * components) return null;
        size = [word(bytes, index + 5), word(bytes, index + 3)];
      }
      index += length;
    }
  }
  // Orientation du premier répertoire TIFF d’un segment EXIF : 1 si absente ; 0, illisible, si l’en-tête TIFF
  // (ordre des octets, nombre 42) ou le répertoire sont invalides.
  function exifOrientation(bytes, start, end) {
    if (start + 8 > end) return 0;
    const order = bytes.slice(start, start + 2); if (order !== "II" && order !== "MM") return 0;
    const short = index => order === "II" ? byteAt(bytes, index) | byteAt(bytes, index + 1) << 8 : word(bytes, index);
    const long = index => order === "II" ? (short(index) | short(index + 2) << 16) >>> 0 : (word(bytes, index) << 16 | word(bytes, index + 2)) >>> 0;
    if (short(start + 2) !== 42) return 0;
    const directory = start + long(start + 4);
    if (directory + 2 > end) return 0;
    const count = short(directory);
    // Le répertoire entier doit tenir dans le segment ; l’orientation est un seul SHORT (type 3, une valeur).
    if (directory + 2 + count * 12 > end) return 0;
    for (let entry = 0; entry < count; entry++) {
      const at = directory + 2 + entry * 12;
      if (short(at) === 0x0112) return short(at + 2) === 3 && long(at + 4) === 1 ? short(at + 8) : 0;
    }
    return 1;
  }
  function exportHtml(value) {
    const doc = new DOMParser().parseFromString(html(value), "text/html");
    const add = (element, css) => element.setAttribute("style", (element.getAttribute("style") || "") + ";" + css);
    const pixels = width => /^\d+(?:\.\d+)?px$/.test(width) ? Number.parseFloat(width) : 0;
    const imageWidth = image => pixels(image.style.width) || (!image.style.width && /^\d+$/.test(image.getAttribute("width") || "") ? Number(image.getAttribute("width")) : 0);
    // Les images des colonnes tiennent dans leur colonne fixe ; seules les autres images fixes sont bornées.
    const bounded = [...doc.images].filter(image => imageWidth(image) && !image.closest("td[data-mail-column]"));
    // Une table de largeur fixe s’élargit jusqu’à l’image fixe qu’elle contient : garder cette largeur rendue.
    const rendered = new Map();
    for (const image of bounded) {
      let table = image.parentElement.closest("table");
      while (table && !pixels(table.style.width)) table = table.parentElement?.closest("table");
      if (table && imageWidth(image) > pixels(table.style.width)) rendered.set(table, Math.max(rendered.get(table) || 0, imageWidth(image)));
    }
    // WebKit ignore max-width sur une table de largeur fixe : min() la borne à son conteneur.
    for (const table of doc.querySelectorAll("table")) {
      const width = pixels(table.style.width);
      if (width) add(table, (pixels(table.style.minWidth) ? "min-width:0;" : "") + "width:min(100%," + (rendered.get(table) || width) + "px);");
    }
    // Bornée par min(), une table n’est pas élargie par ses cellules de largeur fixe, laissées inchangées.
    // Colonnes empilables : la colonne d’image garde sa largeur, le texte prend le reste, la gouttière est fixée.
    // À la largeur de conception, le partage reste celui du gabarit.
    for (const table of doc.querySelectorAll("table.mail-columns-stack")) {
      const columns = [...table.querySelectorAll(":scope>tbody>tr>td[data-mail-column]")];
      const gutter = Number(table.dataset.mailBasis) - columns.reduce((sum, cell) => sum + pixels(cell.style.width), 0);
      if (!columns.every(cell => pixels(cell.style.width)) || !(gutter >= 0)) continue;
      for (const cell of columns) if (![...cell.querySelectorAll("img")].some(imageWidth)) add(cell, "width:auto;");
      for (const gap of table.querySelectorAll(":scope>tbody>tr>td[data-mail-gap]")) add(gap, "width:" + gutter + "px;");
    }
    for (const image of bounded) {
      const limit = image.style.maxWidth;
      add(image, "max-width:min(" + (limit && limit !== "none" ? limit : imageWidth(image) + "px") + ",100%);");
    }
    for (const element of doc.querySelectorAll(".hide-white")) add(element, "display:none;");
    return "<!doctype html>" + doc.documentElement.outerHTML;
  }
  function clipboardHtml(value) {
    const markup = html(value), doc = new DOMParser().parseFromString(markup, "text/html");
    const add = (element, css) => element.setAttribute("style", (element.getAttribute("style") || "") + ";" + css);
    const remove = (element, property) => element.setAttribute("style", (element.getAttribute("style") || "").replace(new RegExp("(^|;)\\s*" + property + "\\s*:[^;]*(?=;|$)", "gi"), "$1"));
    const gutters = new Map();
    for (const table of doc.querySelectorAll("table.mail-columns-stack")) {
      const widths = [...table.querySelectorAll(":scope>tbody>tr>td[data-mail-column]")].map(cell => Number.parseFloat(cell.style.width));
      const gutter = Number(table.dataset.mailBasis) - widths.reduce((sum, width) => sum + width, 0);
      if (!widths.every(width => Number.isFinite(width) && width > 0) || !Number.isFinite(gutter) || gutter < 0) throw new Error("Largeur de colonne non reconnue.");
      gutters.set(table, gutter);
    }
    // Les messageries retirent les règles de tête et peuvent figer les largeurs.
    // Les bornes inline doivent rester efficaces sans ces règles, sans masquer de contenu.
    // Conserver les chaînes brutes : leur sérialisation CSSOM retirerait les styles Office.
    for (const table of doc.querySelectorAll("table")) {
      const layout = table.hasAttribute("data-mail-columns") && !table.classList.contains("mail-columns-stack") ? "auto" : "fixed";
      add(table, "min-width:0!important;max-width:100%!important;border-collapse:collapse;table-layout:" + layout + ";");
      if (table.parentElement === doc.body) {
        // Une messagerie peut remplacer width par 800px. La borne logique reste
        // prioritaire ; WebKit ignore max-width sur les tables à largeur fixe.
        // Le courriel est centré dans la fenêtre du message, comme dans le fichier téléchargé.
        add(table, "width:620px;margin:0 auto;inline-size:min(100%,620px)!important;");
      }
      // WebKit ignore max-width sur une table de largeur fixe en pixels, imbriquée ou racine.
      // #250 : la borne min() s’écrit dans inline-size, et la largeur fixe reste la dernière déclaration width.
      // L’éditeur du nouvel Outlook ne garde que la dernière valeur d’une propriété répétée et retire inline-size ;
      // son lecteur n’applique pas min(). Écrite dans width à la suite de la largeur fixe, la borne effaçait celle-ci
      // au collage, puis se perdait à la lecture : le tableau n’avait plus de largeur.
      const width = table.style.width;
      // Sans !important : une règle de tête du gabarit garde la main, comme avec l’écriture précédente. La racine a déjà sa borne.
      if (/^\d+(?:\.\d+)?px$/.test(width) && table.parentElement !== doc.body) add(table, "inline-size:min(100%," + width + ");");
    }
    for (const cell of doc.querySelectorAll("td")) {
      add(cell, "overflow-wrap:anywhere;word-break:break-word;max-width:100%;");
      if (cell.hasAttribute("data-mail-column")) {
        const table = cell.closest("[data-mail-columns]");
        // Une lecture filtrée peut figer les pourcentages en pixels.
        // Laisser les deux colonnes se partager l’espace ; garder la gouttière.
        if (gutters.has(table)) remove(cell, "width");
      }
      if (cell.hasAttribute("data-mail-gap")) {
        const table = cell.closest("[data-mail-columns]");
        if (gutters.has(table)) add(cell, "width:" + gutters.get(table) + "px;");
      }
      // Une largeur de cellule figée force son tableau malgré max-width.
      // Les cellules vides colorées gardent l’épaisseur de leur filet décoratif.
      if (!cell.hasAttribute("data-mail-column") && !cell.hasAttribute("data-mail-gap") && (cell.textContent.trim() || cell.children.length || !cell.style.backgroundColor)) {
        remove(cell, "width");
      }
    }
    // #250 : collé par Ctrl+V, Outlook ne garde un fond que sur une cellule. Le fond d’un tableau coloré est donc
    // aussi posé sur ses cellules sans fond. Après la boucle précédente, qui lit le fond des cellules vides ; le blanc,
    // fond par défaut d’un message, n’est pas répété. Là où les styles de tête sont lus, la cellule suit son tableau
    // en mode sombre : elle reçoit ses classes de mode sombre si elle n’en porte aucune.
    for (const table of doc.querySelectorAll("table")) {
      const background = table.style.backgroundColor, dark = [...table.classList].filter(name => name.startsWith("darkmode"));
      if (!/^rgb\(/.test(background) || background === "rgb(255, 255, 255)") continue;
      for (const cell of table.querySelectorAll(":scope>tbody>tr>td")) {
        if (cell.style.backgroundColor) continue;
        add(cell, "background-color:" + background + ";");
        if (![...cell.classList].some(name => name.startsWith("darkmode"))) cell.classList.add(...dark);
      }
    }
    for (const image of doc.images) {
      add(image, "max-width:100%!important;height:auto;");
    }
    for (const element of doc.querySelectorAll(".hide-white")) add(element, "display:none;");
    for (const element of doc.querySelectorAll(".hide-black")) add(element, "display:block;");
    wordFrame(doc);
    return "<!doctype html>" + doc.documentElement.outerHTML;
  }
  // Poids du HTML remis au presse-papiers, en octets UTF-8, images incorporées comprises (#35).
  // 90 et 102 Kio sont des repères prudents : ni la taille reçue ni une troncature par Gmail ne sont garanties.
  const WEIGHT_NOTICE = 90 * 1024, WEIGHT_ALERT = 102 * 1024;
  function weight(markup) {
    if (typeof markup !== "string") throw new TypeError("Seul un HTML sous forme de chaîne se pèse.");
    const bytes = new TextEncoder().encode(markup).byteLength;
    return {bytes, level: bytes >= WEIGHT_ALERT ? "alert" : bytes >= WEIGHT_NOTICE ? "notice" : "ok"};
  }
  // Une seule chaîne rendue : catégories disjointes, sans analyser ni rendre une seconde fois le document.
  // Les données comptent l’URL data: complète ; la catégorie restante est obtenue par différence exacte.
  function weightDetails(markup, value) {
    const result = weight(markup), bytes = text => new TextEncoder().encode(text).byteLength;
    const styles = [...markup.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].reduce((sum, match) => sum + bytes(match[1]), 0);
    const images = []; let hosted = 0;
    for (const match of markup.matchAll(/<img\b[^>]*>/gi)) {
      const src = /\bsrc="(data:image\/[^"\s]+)"/i.exec(match[0]);
      if (src) images.push(src[1]);
      else if (/\bsrc="https:\/\//i.test(match[0])) hosted++;
    }
    const imageBytes = images.reduce((sum, src) => sum + bytes(src), 0);
    const parts = {styles, images: imageBytes, other: result.bytes - styles - imageBytes};
    const dominant = imageBytes > Math.max(parts.other, styles) ? "images" : styles > parts.other ? "styles" : "other";
    // Le renvoi nomme ce qu’il mesure : image incorporée la plus lourde ou champ texte le plus long,
    // jamais « bloc le plus lourd » déduit d’un autre rendu. Les logos ne sont jamais proposés au retrait.
    let target = null;
    for (const block of value ? used(value) : []) for (const field of A.Model.component(block.component).fields) {
      const text = field.type === "image" ? M.imageSource(block, field.key) : block.values[field.key];
      if (dominant === "images" ? field.type !== "image" || !images.includes(text) : dominant !== "other" || field.type !== "text") continue;
      const size = bytes(text);
      if (!target || size > target.bytes) target = {block: block.id, field: `field-${field.key}`, label: field.label, index: value.blocks.indexOf(block) + 1, component: M.blockLabel(block), bytes: size};
    }
    return {...result, parts, dominant, hosted, occurrences: images.length, distinct: new Set(images).size,
      variants: /class="[^"]*\bhide-(?:black|white)\b/.test(markup), target};
  }
  A.Render = Object.freeze({escape, block, body, html, plain, exportHtml, clipboardHtml, weight, weightDetails, linkIssues, assertOutput, warnings});
})();
