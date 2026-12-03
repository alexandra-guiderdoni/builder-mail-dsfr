# Historique des livraisons

## 3 décembre 2026 - Vérification avant copie : l’image d’exemple du catalogue est signalée (#260)

- **Image oubliée :** un bloc ajouté avec l’illustration d’exemple du catalogue, dont seuls les textes étaient rédigés, se copiait sans avertissement tant que le courriel restait léger. La fenêtre « Vérifier avant de copier » signale maintenant « image d’exemple du catalogue inchangée », avec « Aller au bloc » qui place le curseur sur le champ de l’image. Un seul point par bloc, même avec deux images (« Deux cartes d’information »).
- **Ce qui n’est pas signalé :** les logos Marianne fournis par le catalogue, voulus par la charte, une image remplacée par un fichier ou une adresse en ligne, une vignette retirée. Le logo d’opérateur laissé à l’image d’exemple est signalé. Les alternatives textuelles vides restent hors de ce contrôle (images décoratives).

## 3 décembre 2026 - Fenêtres « Restaurer » et « Tout effacer » à la largeur des autres confirmations (#258)

- **Fenêtres trop larges :** « Remplacer toutes vos newsletters ? » et « Tout effacer dans ce navigateur ? » occupaient presque toute la largeur de l’écran (1 882 px sur un écran de 1 920 px), texte sur une ou deux très longues lignes et boutons collés à gauche. Elles reprennent la présentation des autres confirmations : 560 px au plus, marges, bordure bleue, fond assombri, marges réduites sur petit écran.
- **Messages d’erreur :** les zones d’erreur de ces deux fenêtres prennent la couleur d’erreur, comme celle de la fenêtre de bibliothèque.
- **Titres :** une espace insécable empêche le « ? » des deux titres de passer seul à la ligne dans la fenêtre plus étroite.

## 3 décembre 2026 - Restauration : une promesse de récupération exacte (#261)

- **Promesse trop large :** après « Restaurer une sauvegarde », la fenêtre de confirmation et l’annonce assuraient que les newsletters remplacées restaient récupérables par « Restaurer l’état précédent ». L’état précédent ne garde que ce qui précède le dernier enregistrement réussi : « Enregistrer maintenant », l’ouverture d’une autre newsletter ou une écriture automatique le remplacent, même sans modification. Les deux messages disent maintenant « jusqu’au prochain enregistrement, automatique ou manuel ».
- **Exporter d’abord :** la fenêtre commence par la seule façon sûre de garder ses newsletters, en nommant le bouton « Exporter d’abord vos newsletters », et corrige « Exportez-la » en « exportez-les ». Le comportement du stockage et l’ordre des boutons ne changent pas ; le guide d’utilisation est aligné.

## 2 décembre 2026 - Retirer la vignette de « Article avec vignette » (#270)

- **Vignette imposée :** « Article avec vignette » (mail-30) exigeait sa vignette ; seul l’article avec lien (mail-31) pouvait la perdre. Il se comporte maintenant comme lui : bouton « Retirer la vignette », en image locale comme en ligne, qui vide aussi l’alternative et l’adresse saisie, garde le focus sur le champ de la vignette et annonce « Vignette retirée du bloc… ». Le champ devient « Vignette facultative », la mention vide « Sans vignette ».
- **Article sans vignette :** sans vignette, le bloc s’appelle « Article sans vignette » partout où il est désigné. Le courriel garde surtitre, titre (au niveau de titre du contexte, sans lien), auteur, date et lien source facultatif, sans colonne d’image. Charger une vignette rend au bloc son nom et le gabarit du catalogue.
- **Liste des composants :** « Article sans vignette » suit « Article avec vignette » et ajoute ce même article, vignette déjà retirée. La liste a 54 lignes pour 52 composants ; « sans vignette », « sans image » ou « texte seul » trouvent les deux articles sans vignette (« 2 composants sur 52 »).
- **Format des compositions :** `mail-30.values.f0` accepte la chaîne vide, comme `mail-31`, dans les définitions v1 et v2 du schéma ; la clé reste obligatoire. Les fichiers existants s’ouvrent sans migration ; une version antérieure de l’atelier refuse un mail-30 sans vignette. Catalogue, empreinte et HTML des 52 composants ne changent pas.
- **Corrigé au passage, pour les deux articles :** une adresse d’image saisie sans être appliquée masquait « Retirer la vignette » alors que la vignette locale restait active ; revenir au fichier local après une vignette en ligne laissait son alternative ; une alternative saisie après le retrait sortait dans le texte brut copié.
- **Skill newsletter :** son contrat fixe la structure des deux articles sans vignette (images, liens et leur destination, balise de titre, ordre des textes, nom) et bloque la fabrication si elle change, en gardant la cause d’un refus ; ses références décrivent le nouveau raccourci.

## 2 décembre 2026 - « Vignette » partout pour l’article avec lien (#268)

- **Nommage incohérent :** la liste rangeait « Article avec vignette », « Article avec vignette et lien », puis « Article sans image », qui est pourtant le même article avec lien, vignette retirée. Le raccourci et l’article dont la vignette est retirée s’appellent maintenant « Article sans vignette, avec lien », dans la liste, l’éditeur, les contrôles et les annonces.
- **Éditeur :** le champ devient « Vignette facultative », la mention vide « Sans vignette », le bouton « Retirer la vignette », en image locale comme distante, et l’annonce « Vignette retirée du bloc… » ; l’aperçu est annoncé « Aperçu de la vignette… ». Les messages de traitement du fichier (« Image locale incorporée… », « Image hébergée sur… ») restent communs à tous les champs image. Les autres composants à image gardent leurs libellés.
- **Rien ne change pour les compositions :** les identifiants (`mail-31`, `mail-31-sans-image`) restent ; les compositions enregistrées et les imports JSON s’ouvrent sans migration. La recherche trouve toujours le raccourci par « sans image », « sans photo » ou « texte seul » ; « sans lien » ne le propose pas, malgré le « avec lien » de son nom.

## 2 décembre 2026 - Police Marianne sur tous les textes du courriel (#266)

- **Textes hors Marianne :** l’article sans image était en Arial ; le lien « Consulter la source », le texte de prévisualisation (mail-07) et le texte de clôture (mail-51) étaient en Tahoma, comme le corps du document. Ils déclarent maintenant `'Marianne', Arial, Helvetica, sans-serif`, comme les autres textes du gabarit, en copie et en téléchargement.
- **Outlook classique et images bloquées :** la copie du pré-en-tête réservée à Word, et le texte de remplacement des images (logos, illustrations), affiché quand la messagerie bloque les images, déclarent aussi Marianne ; ils héritaient de Tahoma ou d’Avenir. La police est posée sur l’image elle-même : le rendu des images affichées ne change pas d’un pixel.
- **Gabarit inchangé :** mail-07 et mail-51 sont convertis à la génération du catalogue ; le gabarit de référence, l’empreinte du catalogue et le format des compositions ne changent pas.
- **Limite :** la police ne s’affiche que si elle est installée chez le lecteur ; sinon Arial prend le relais.

## 30 novembre 2026 - « Article sans image » dans la liste des composants

- **Article introuvable :** un utilisateur ne trouvait pas « Article sans image » dans la liste des composants et dupliquait celui de l’exemple. Il manquait dans la liste : on l’obtenait par « Retirer l’image » sur un article avec vignette, ou en dupliquant un article des exemples. La liste le propose maintenant, juste après « Article avec vignette et lien », dans la même famille ; la recherche le trouve par « sans image », « sans photo », « sans vignette » ou « texte seul », mais pas par « image » ni « photo » cherchés seuls. Il ajoute ce même article, image déjà retirée, avec son aperçu sans vignette.
- **Catalogue inchangé :** les 52 composants, leur HTML et le format des compositions ne changent pas. La liste a 53 lignes ; les compteurs restent sur 52, le raccourci comptant comme l’article qu’il crée.

## 30 novembre 2026 - Outlook classique : logo Marianne à ses proportions

- **Logo étiré :** un utilisateur d’Office LTSC 2021 voyait le logo Marianne un peu déformé dans Outlook classique, plus haut que large. Word ignore `height:auto` : il garde la largeur demandée et reprend la hauteur physique du fichier. Le PNG du logo mesure 152 × 132 pixels à 144 ppp ; Outlook l’a écrit en 76 × 88 au lieu de 76 × 66. La copie donne maintenant à toute image incorporée de largeur fixe sa hauteur proportionnelle, lue dans l’en-tête du fichier (PNG, GIF, JPEG), sans jamais l’arrondir à zéro. Les images fluides, dont la largeur suit leur colonne ou change sur mobile, n’en reçoivent pas ; une orientation EXIF autre que 1 ou un en-tête incohérent non plus. Les navigateurs gardent la même taille : `height:auto` y prime sur l’attribut.
- **Vérifié dans Outlook classique 16.0.20625 (Microsoft 365) :** en-tête et pied de page collés, logo en 76 × 66 avant comme après ce correctif ; cette version ne reproduisait pas le défaut.
- **Non vérifié :** Outlook classique d’Office LTSC 2021 (16.0.14332), où le défaut a été constaté. La correction y sera confirmée par l’utilisateur.
- **Non vérifié :** une messagerie qui retirerait `height:auto` tout en réduisant un logo par `max-width:100%` l’afficherait avec la hauteur de l’attribut ; aucune n’a été observée le faire.
- **Papier à lettres :** le guide précise que le chemin pris en charge pour Outlook est « Copier le courriel » puis Ctrl+V. La hauteur des images et la plupart des adaptations à Word ne sont faites que par la copie ; utilisé comme papier à lettres, le fichier téléchargé a montré à l’utilisateur des articles sans image décalés et un logo étiré.

## 28 novembre 2026 - Outlook classique : cadre continu, contenu et courriel centrés, titre à sa taille (#257)

- **Cadre interrompu :** dans Outlook classique pour Windows, un espace blanc séparait chaque bloc du suivant, les filets latéraux s’arrêtaient à chaque bloc et le filet du haut de l’en-tête était détaché. Outlook classique crée un paragraphe vide entre deux tableaux qui se suivent ; il en rapportait un entre chacun des sept blocs. Pour lui seul, les tableaux qui se suivent deviennent les lignes d’un même tableau.
- **Contenu collé au bord :** le logo, les textes et le bouton étaient plaqués contre le filet gauche, parce qu’Outlook classique ignore le centrage par marges. Chaque tableau centré est entouré, pour lui seul, d’un bloc centré ; aucun attribut de présentation n’est ajouté au HTML lu par les navigateurs.
- **Titre trop grand :** Outlook classique donnait au titre sa propre taille, plus grande, et le faisait passer sur une ligne de plus. Sa taille est écrite en clair.
- **Liens et pré-en-tête :** Outlook classique colorait les liens de son propre bleu et affichait en clair le pré-en-tête, dont il retire le masquage au collage. La couleur des liens est écrite sur chaque lien ; le pré-en-tête est exclu pour Outlook classique et remplacé, pour lui seul, par une copie en blanc d’un pixel. Les sauts de ligne d’un pré-en-tête saisi sur plusieurs lignes y deviennent des espaces.
- **Puces et logo de l’opérateur :** Outlook classique donnait aux listes son propre retrait, plus grand, et collait le logo de l’opérateur au logo Marianne, parce qu’il ignore la marge d’une image. Il lit seul une ouverture de liste qui ramène le retrait à celui de l’aperçu, et la marge du logo est reportée sur sa cellule par une propriété propre à Office. Les navigateurs gardent l’ouverture de liste d’origine ; l’effet de la propriété ajoutée à la cellule n’a été observé que dans Outlook classique et le nouvel Outlook.
- **Courriel centré :** le courriel copié est maintenant centré dans la fenêtre du message, comme le fichier téléchargé ; il était aligné à gauche. Observé dans le brouillon d’Outlook classique et dans celui du nouvel Outlook.
- **Les 52 composants comparés à l’aperçu de l’atelier :** collés un à un dans Outlook classique, puis tous ensemble, par le bouton « Copier le courriel » de l’atelier ouvert dans Edge, dans un message d’Outlook classique et dans un message du nouvel Outlook. Structure, largeurs, retraits et fonds fidèles dans les deux brouillons. Outlook classique y rapporte un seul tableau de 51 lignes, centré.
- **Vérifié dans Outlook classique 16.0.20625 :** courriel copié par l’atelier puis collé, départ « information », comparé à l’aperçu de l’atelier : même cadre de 600 px, mêmes retraits, titre sur deux lignes. Seule la copie porte le correctif : le téléchargement HTML n’a pas été essayé dans Outlook.
- **Police :** la police Marianne s’affiche quand elle est installée sur le poste, ce qui a été vérifié en l’installant sur le poste d’essai ; sinon Outlook prend Arial.
- **Écarts restants avec l’aperçu, dans Outlook classique :** quelques pixels d’espacement vertical, des puces un peu plus petites, un blanc un peu plus haut sous une liste, et un logo d’opérateur un peu plus petit (Outlook classique lui donne la largeur déclarée, 60 px).
- **Non vérifié :** l’envoi et la lecture côté destinataire. Les deux envois d’essai ont été refusés par le compte, pour limite quotidienne d’envoi atteinte ; les observations portent donc sur des brouillons, alors qu’Outlook réécrit le message à l’envoi. Après ce refus, le brouillon du nouvel Outlook n’affichait plus ses images, présentes une minute plus tôt ; le même contenu collé dans un autre brouillon, enregistré puis rouvert sans tentative d’envoi, les garde. Non vérifiés non plus : Gmail après ce correctif, le thème sombre (lisibilité des liens et de la copie blanche du pré-en-tête), l’effet de cette copie blanche d’un pixel sur les filtres antispam et les lecteurs d’écran, Mélissa.

## 28 novembre 2026 - Outlook classique : un seul logo Marianne (#255)

- **Logo en double :** dans Outlook classique pour Windows, le logo Marianne apparaissait deux fois dans l’en-tête et le pied de page, avec un vide en dessous. Le courriel porte deux variantes du logo, pour fond clair et pour fond sombre ; Outlook classique ignorait le masquage de la seconde. Sa ligne est maintenant exclue pour Outlook classique seul.
- **Vérifié dans Outlook classique 16.0.20625 :** courriel copié par l’atelier puis collé par Ctrl+V, départ « information » : un seul logo dans l’en-tête et dans le pied de page, sans vide. Sur ce départ, le collage a gardé largeurs, bandeau du titre, grand titre et bouton, sans réglage ni avertissement.
- **Comment la cause a été établie :** neuf écritures de masquage collées par Ctrl+V dans Outlook classique 16.0.20625. Sur ces neuf, il retire `display:none` comme `mso-hide:all`, et seul un commentaire conditionnel masque l’image.
- **Non vérifié après correction :** un message composé dans le nouvel Outlook puis lu dans Outlook classique. Le logo y était aussi en double avant ce correctif ; ce parcours n’a pas été rejoué, et rien n’établit que le nouvel Outlook conserve le commentaire.
- **Non vérifié :** envoi depuis Outlook classique et lecture côté destinataire, thème sombre d’Outlook classique, Mélissa, les autres composants à logo (`mail-03`, `mail-48`) dans Outlook même. « Insérer comme texte » : non trouvé dans la fenêtre « Insérer un fichier » ouverte par « Joindre un fichier », « Parcourir ce PC », qui n’a qu’un bouton « Insérer » ; aucune autre voie essayée.

## 28 novembre 2026 - Courriel collé dans le nouvel Outlook : largeurs et fonds conservés (#250)

- **Largeurs perdues à l’envoi :** collé dans le nouvel Outlook pour Windows puis envoyé, le courriel perdait la largeur de ses tableaux. Relu dans Outlook, son en-tête et son pied de page étaient tassés sur un tiers de la largeur, et le texte s’étalait sur tout le volet. L’atelier écrivait la largeur fixe puis une borne `min()` dans la même propriété : l’éditeur d’Outlook ne gardait que la borne, que son lecteur n’applique pas. La borne est maintenant écrite dans une propriété distincte, et la largeur fixe survit au collage.
- **Fond du titre et des mises en avant avec Ctrl+V :** collé par Ctrl+V, un bloc coloré perdait son fond. Outlook ne garde un fond que sur une cellule : la copie le pose aussi sur les cellules du tableau coloré.
- **Vérifié dans Outlook :** nouvel Outlook pour Windows 1.2026.1026.100, départ « information » de sept blocs, collé par Ctrl+V puis par « Conserver le formatage de la source », envoyé et relu côté destinataire.
- **Limite restante avec Ctrl+V :** dans cette version d’Outlook, Ctrl+V remplace la taille et la police des textes par celles d’Outlook ; le titre et le chapô reviennent à la taille courante. Aucune des seize écritures essayées n’est conservée, et l’atelier n’y change rien à ce jour. Sur le départ essayé, le rendu fidèle s’obtient par « Coller », puis « Conserver le formatage de la source », puis « Coller malgré tout ».
- **Réglage d’Outlook qui lève cette limite :** dans « Définir le collage par défaut », la ligne « Coller à partir d’autres applications » vaut d’origine « Fusionner la mise en forme ». Passée à « Conserver la mise en forme source », Ctrl+V donne le rendu fidèle, titre compris, sans avertissement. Vérifié dans un brouillon, non envoyé. Le mode d’emploi l’indique.
- **Méthode à éviter :** ouvrir le fichier HTML téléchargé dans un navigateur, tout sélectionner et copier. Collé dans Outlook, le courriel est décalé vers la droite et coupé, et ses largeurs reprennent l’écriture que #250 a retirée de la copie.
- **Relu par un second agent :** la relecture a relevé deux régressions de la première écriture, là où les styles de tête sont lus (largeurs sur écran étroit, fond clair resté en mode sombre). Elles sont corrigées et couvertes par `tests/copy-outlook-paste-browser.test.cjs`.
- **Non vérifié :** l’Outlook classique et Mélissa (#13, #52) ; Firefox ; les 45 autres composants dans Outlook même ; la lecture, sur un téléphone, d’un message passé par Outlook.

## 27 novembre 2026 - Outils d’audit d’accessibilité remis en état (#243)

- **Collecte et contrastes exécutables à nouveau :** `scripts/audit_browser.cjs` et `scripts/audit_contrasts.cjs` ne pouvaient plus aboutir. Ils activaient « reprendre », masqué à la première visite depuis #205, cherchaient un volet renommé, et attendaient à l’accueil une liste qui n’apparaît plus qu’après un premier enregistrement. Ils entrent maintenant dans l’éditeur comme les tests, enregistrent la newsletter avant les actions de liste, et lisent leurs textes dans `scripts/recipe_texts.json`. Rejoués : onze états collectés, puis quatre-vingts observations de contraste et cinq contrôles négatifs. L’application ne change pas.
- **Même garde-fou que les recettes :** `tests/recipe-texts.test.cjs` couvre désormais ces deux outils.
- **À savoir :** l’état « home » collecté est maintenant l’accueil de première visite ; la liste des newsletters n’est plus relevée seule, seulement sous les fenêtres de renommage et de suppression.

## 27 novembre 2026 - L’atelier refuse d’être encadré par une autre page (#238)

- **Protection contre l’encadrement :** affiché dans le cadre d’une autre page, l’atelier fonctionnait normalement ; sous Chromium, il y relisait même les newsletters enregistrées, ce qui ouvrait la voie à une activation de « Tout effacer » par superposition, attaque non montée. Il ne démarre plus dans ce cas : il ne lit rien, affiche un message et un lien pour s’ouvrir dans sa propre fenêtre. La protection est faite par script, la seule voie possible sur GitHub Pages, où aucun en-tête ne peut être posé. Le test `frame-refusal-browser` encadre réellement l’atelier depuis une autre origine, sous Chromium et WebKit.
- **À savoir :** intégrer l’atelier dans une autre page par un cadre n’est plus possible.
- **Images en ligne d’un fichier importé (#239) :** ouvrir un fichier importé contacte les hébergeurs de ses images en ligne, ce qui peut signaler l’ouverture à celui qui a préparé le fichier. Le comportement est conservé, par décision du 27 novembre ; il est désormais décrit dans la documentation du format JSON. L’application ne change pas pour ce point.

## 27 novembre 2026 - Exception ANDI documentée (#237)

- **Politique de sécurité :** l’atelier autorise deux sources tierces pour ANDI, outil d’audit d’accessibilité injecté par favori. L’exception était testée mais absente de la maintenance. Elle y est décrite, avec ce qu’elle autorise exactement et la décision de la conserver. Rien ne change dans les distributions.

## 27 novembre 2026 - Relance de publication corrigée dans la maintenance (#244)

- **Procédure de relance :** la maintenance recommandait de relancer le seul job de publication en échec. Essayée le 26 novembre, cette relance échoue quand l’artefact est déjà déposé : le job en dépose un second, que la publication refuse. La procédure recommande maintenant une exécution neuve du workflow, voie par laquelle la publication a été obtenue ce jour-là. Le workflow ne change pas.
- **Revue de code du 26 novembre versée au dépôt :** le rapport, sa contre-revue et les captures avant et après correctif sont sous `docs/`.

## 27 novembre 2026 - Collectes de référence incomplètes refusées (#234)

- **Outils d’audit :** `scripts/audit_receipt.py` et `scripts/audit_contrasts.cjs` lisaient la collecte de référence `browser.json` sans regarder si elle était terminée. Une collecte interrompue, en erreur ou, pour les contrastes, sans aucune source mesurée servait de référence. Les deux la refusent maintenant, avec la règle que la recette des téléchargements appliquait déjà : elle est désormais écrite une seule fois, dans `scripts/collector_receipt.cjs`. L’application ne change pas.
- **Tests :** `tests/audit-contrasts-baseline.test.cjs` lance l’outil de contrastes sur trois références défectueuses et vérifie le refus avant tout lancement de navigateur ; `tests/audit_receipt_contract.py` couvre onze défauts de collecte et vérifie que le contrôle est bien appelé.

## 26 novembre 2026 - Recettes natives remises en état (#230, #233)

- **Recettes exécutables à nouveau (#230) :** les recettes Firefox, mise en page et installation ne pouvaient plus réussir depuis le 2 novembre. Elles attendaient des textes disparus (« Bibliothèque sauvegardée dans ce navigateur. », le volet « Fichiers et récupération », « Import ajouté à la bibliothèque », « Version de composition ») et activaient « reprendre », masqué à la première visite depuis #205. Elles lisent maintenant leurs textes dans `scripts/recipe_texts.json` et entrent dans l’éditeur comme les tests. Rejouées sur le Mac de développement : les trois rendent le code 0. L’application ne change pas.
- **Garde-fou dans `npm test` :** `tests/recipe-texts.test.cjs` échoue si un texte attendu par une recette quitte les sources, si une recette en recopie un en dur, ou si elle active « reprendre » sans vérifier qu’il est visible.
- **Refus avant toute écriture (#233) :** relancée sur un répertoire déjà utilisé, la recette de mise en page remplaçait le reçu réussi par un reçu incomplet avant de refuser. Elle refuse maintenant d’abord, et prend la racine du dépôt à l’emplacement du script. Le contrat du collecteur de reçus est inchangé.
- **Non exécutées :** la recette de presse-papiers Firefox et celle des téléchargements, alignées de la même façon, demandent un binaire relu ou une collecte de référence.

## 26 novembre 2026 - Correctifs de la revue de code (#229, #231, #232, #236)

- **« Tout effacer » sans erreur technique (#229) :** ouvrir la fenêtre écrivait « A.Actions[action.dataset.action] is not a function » dans la zone d’erreur, annoncée aux lecteurs d’écran, et le message restait après annulation. L’ouverture passe par la table d’actions commune, seule voie désormais. Le test `#201 tout effacer` vérifie que la zone d’erreur reste muette à l’ouverture et après annulation.
- **Sauvegarde après un rendu en échec (#236) :** si l’affichage échouait pendant une modification, celle-ci restait en mémoire sans être enregistrée, alors que l’état affichait « Newsletters enregistrées ». La sauvegarde est tentée avant que l’erreur ne remonte. Aucun échec de ce genre n’a été observé en usage ; le test `change-render-failure-browser` le provoque.
- **Aperçu et objet du courriel (#231) :** un objet contenant le texte « default-src 'none'; » figeait la hauteur de l’aperçu et désactivait « Voir ce bloc dans l’aperçu ». L’autorisation du script de mesure est posée dans la balise de politique de sécurité, plus dans la première occurrence du texte. La politique de l’aperçu ne change pas. Le convertisseur SNUM, qui reprend ce module, est régénéré.
- **Prérequis de `npm test` (#232) :** la maintenance annonçait Chromium seul ; la suite ouvre aussi WebKit dans quinze fichiers. Les deux moteurs et la commande qui les prépare sont documentés.

## 14 novembre 2026 - Pied Marianne de la revue SNUM rétabli

- **Cadre refermé :** sans pied de page, le cadre ombré s’arrêtait net après la signature. Le pied Marianne revient et le referme par son trait, avec le logo et « Service du numérique (SNUM) ». Il porte la mention de diffusion et, dans son lien obligatoire, le vrai lien « Nous contacter » des envois de l’équipe. La signature reste un paragraphe ; la gestion des abonnements suit, sous le cadre. Le test `#223 : cadre ombré et bordé continu` vérifie l’ombre et les bordures de chaque bloc du corps et le trait de fermeture.
- **Aperçu sans défilement :** sur la page SNUM, l’aperçu avait une hauteur fixe de 900 px et défilait à l’intérieur. Il reprend le module d’aperçu du builder et son script de mesure, autorisé par empreinte : le cadre prend la hauteur du courriel et suit chaque reconversion. Son isolement devient celui de l’aperçu du builder (scripts limités à cette empreinte, sans accès à la page). La zone du JSON garde son défilement. Le test `snum-preview-height-browser` le vérifie.

## 14 novembre 2026 - Pied SNUM sur le modèle éditorial validé (#223, #224)

- **Pied du modèle validé :** comme dans la recette du skill `newsletter-contribution`, un paragraphe réunit la mention de diffusion et la signature, à la place de la signature `mail-39` et du pied Marianne `mail-47`. Le lien « Informations sur les données personnelles », absent des envois de l’équipe, disparaît.
- **Textes et liens exacts :** les trois liens mailto sont repris caractère pour caractère du courriel d’origine, et la phrase de gestion des abonnements garde ses espaces insécables avant « ? ». Les intitulés « S’abonner », « Se désabonner » et « Nous contacter » prennent la forme du modèle validé : flèche et espaces insécables.
- **En-tête (#224) :** aucun composant hors catalogue ; l’en-tête Marianne et le titre principal du modèle validé sont conservés.

## 14 novembre 2026 - Pied de la revue SNUM et identité réelle (#223)

- **Cadre continu :** le texte de clôture et la gestion des abonnements, deux composants prévus sous le cadre, étaient placés au milieu du cadre bordé. Les bordures latérales s’interrompaient entre la signature et le pied Marianne, et la mention de diffusion s’alignait sur le bord du cadre au lieu de la colonne de texte. La mention passe dans le pied Marianne, alignée sur les articles ; la gestion des abonnements vient sous le cadre, comme dans le courriel de l’équipe. Le test `#223 : cadre bordé continu` vérifie que chaque bloc du corps porte les bordures du cadre et que la mention est dans la colonne de 496 px.
- **Identité réelle :** l’objet « Revue de presse du SNUM - <Jour> <J> <mois> <AAAA> », l’en-tête « Service du numérique (SNUM) », la signature de l’équipe sur quatre lignes et les trois liens mailto (S’abonner, Se désabonner, Nous contacter) reprennent ceux des seize envois relevés. L’identité fictive de #222 est retirée.
- **Données personnelles :** le pied Marianne garde le lien du catalogue vers la politique de données personnelles ; les envois de l’équipe n’en portent pas.

## 14 novembre 2026 - Modèle SNUM au format de la revue de presse (#222)

- **Onze rubriques :** la page SNUM accepte les rubriques de la revue de presse, dans l’ordre du courriel : Intelligence artificielle (IA), Administration électronique, DSI, méthode, métier, Économie numérique, Infrastructure, réseaux, Sécurité informatique, Applications et développement, Droit, informatique et libertés, Achat public, Ressources humaines et nominations, Vie de Bercy. Une collecte archivée à cinq thématiques reste convertible : « Numérique » vient après les onze. Toute autre rubrique est refusée. La liste est exportée par le parseur (`SnumMail.rubrics`) : l’adaptateur ne la recopie pas.
- **Ordre fixe :** seules les rubriques non vides sont affichées, numérotées dans l’ordre du courriel, quel que soit l’ordre des articles dans le paquet. Auparavant, l’ordre d’apparition des articles décidait.
- **Article court :** titre lié, « source, JJ/MM/AAAA », puis la ligne à retenir. Le fait, l’intérêt SNUM, les mots-clés et la mention « Essentiel » restent dans le paquet. Sur le paquet réel archivé le 14 novembre (25 articles), le courriel passe de 7 621 à 4 732 pixels de haut à 760 px de large, sans débordement à 375 px.
- **Cadre de la revue :** objet « Revue de presse du <service> - <Jour> <J> <mois> <AAAA> », ligne « L’essentiel de l’actualité · date », introduction fixe, puis mention de diffusion, signature, gestion des abonnements et pied Marianne. L’identité reste fictive dans le dépôt (#223).
- **Notice au singulier :** « 1 article · 1 rubrique », « 1 remarque de collecte reste ».
- **Provenance :** empreinte adaptée de `prototype/reference/snum-packet.js` mise à jour ; distributions régénérées.

## 6 novembre 2026 - Préaudit RGAA et ses cinq corrections

- **Préaudit RGAA 4.1.2 :** `docs/accessibilite/preaudit-20261106/` couvre 21 états de la version web sous Chromium. axe ne relève aucune violation sur 17 analyses, et le validateur HTML ne trouve aucune erreur. Le dossier ne vaut ni conformité ni taux : il donne un statut provisoire par critère et liste ce qui reste à juger par une personne. Il a relevé cinq écarts mineurs, corrigés ci-dessous. Le test `preaudit-rgaa` les couvre sous Chromium, Firefox et WebKit.
- **Nom de newsletter vide (11.11) :** le message sous le champ était « Identifiant et nom de newsletter requis. », un texte de validation interne. Il devient « Renseignez le nom de la newsletter. ».
- **Catalogue avec le texte à 200 % (10.4) :** les noms longs de « Composant et variante » étaient coupés. Ils passent désormais à la ligne. Firefox, qui ne permet pas ce retour à la ligne dans une liste, garde un défilement horizontal.
- **Focus après une suppression annulée (7.1) :** dans l’éditeur, annuler « Supprimer la newsletter », par le bouton ou par Échap, renvoyait le focus sur le titre « Votre newsletter ». Il revient désormais au bouton, comme dans les autres fenêtres de confirmation.
- **JSON refusé (11.10) :** l’erreur était affichée seulement en haut de page. Elle est maintenant rattachée au champ « Contenu d’une newsletter ou d’une sauvegarde », qui est marqué invalide et reprend le focus. L’annonce précédente est effacée, et une nouvelle saisie retire le signalement.
- **« Aller au bloc » dans « Vérifier avant de copier » (11.9) :** chaque bouton est maintenant décrit par son avertissement. Deux boutons « Aller au bloc 1 » ne se confondent plus au lecteur d’écran.

## 5 novembre 2026 - Guide de prise en main, noms de blocs et compteur

- **Guide de prise en main :** `docs/PRISE-EN-MAIN.md` mène en cinq étapes, avec captures, de l’exemple « Lettre d’information » au courriel collé dans la messagerie, puis rappelle l’export et les cas fréquents. Le README y renvoie. Les captures sont refaites par `node scripts/captures_prise_en_main.cjs`, sur la version web avec un profil vierge. Le test `prise-en-main` vérifie que chaque libellé cité entre « » existe dans la version web construite et que chaque capture existe.
- **Nom des blocs dans les messages :** un article dont l’image est retirée s’appelle « Article sans image » dans la liste des blocs, mais « Article avec vignette et lien » dans « Vérifier avant de copier », dans l’erreur d’intitulé de lien manquant et dans le conseil de poids du courriel. Un utilisateur pouvait ne pas reconnaître son bloc. Le nom affiché vient désormais d’une seule fonction du modèle, `blockLabel`, utilisée partout où un bloc est désigné.
- **Compteur au singulier :** « 1 newsletters » devient « 1 newsletter », de même pour un modèle et une identité. Le pluriel reste à partir de deux, et à zéro comme avant.
- **Relecture du vocabulaire :** les 542 textes de l’interface, les citations de libellés et les 93 libellés de champs du catalogue ont été relus.
  - Accords : « 1 bloc dans… », « 1 composant sur 52 », la carte d’une newsletter, le résumé de récupération et « 1 adresse HTTPS abrégée » s’accordent désormais au singulier. Ils passent tous par une seule fonction du modèle, `quantity`.
  - Libellés cités : le message après un retrait cite le bouton exact, « Annuler le retrait du bloc ».
  - Vocabulaire : dans l’éditeur, le bouton de suppression d’une newsletter s’appelle « Supprimer la newsletter », comme sur sa carte et dans la fenêtre de confirmation. « Téléchargez le mail HTML » devient « Utilisez « Télécharger le HTML » pour reprendre le courriel sur votre poste ».

## 5 novembre 2026 - Voir le bloc modifié dans l’aperçu (#211), libellé des champs image sous VoiceOver (#218)

- **Voir ce bloc dans l’aperçu :** en tête des champs du bloc, l’action fait défiler la page jusqu’au bloc et l’encadre dans l’aperçu. « Revenir au champ », fixé en bas de la fenêtre, ou la touche Échap, rend le dernier champ quitté avec sa sélection et la position de la page. Fonctionne à 1280, 1024 et 390 px et au zoom de 200 %, sous Chromium, WebKit et Firefox.
- **Sécurité de l’aperçu (#28) :** extension bornée accordée par Alex. Le script de mesure transmet aussi, sur demande, la position et la hauteur d’un repère de bloc. Les repères sont des éléments vides présents seulement dans l’aperçu : le HTML copié et exporté ne change pas. Aucune seconde iframe ni permission ; le nouveau message est filtré comme la mesure de hauteur (source, origine, jeton). L’aperçu ne défile toujours pas en interne.
- **Libellé des champs image sous VoiceOver (#218) :** sous Safari, VoiceOver ne lisait le libellé d’un champ image (« Logo Marianne pour le thème clair ») qu’en astuce, après un délai : `aria-labelledby` le faisait passer en description. Les champs image sont désormais nommés par leur seul `label for` ; VoiceOver annonce le libellé, puis l’aide, puis le rôle. L’aide reste hors du nom accessible (#158). Contrepartie acceptée par Alex : Tanaguru, qui ne lit pas `label for` sur un champ fichier, signale de nouveau ces champs « sans nom accessible ». C’est un faux positif : Chromium, Firefox et WebKit les nomment par leur libellé.
- **« Restaurer une sauvegarde » et « Ajouter une newsletter ou une sauvegarde » (#218) :** même cause, même correctif. Ces champs fichier sont nommés par leur seul `label for` : `aria-labelledby` est retiré du premier, `aria-label` du second (témoin VoiceOver : avec `aria-label`, le libellé n’était lu qu’en astuce). L’aide de la restauration reste associée par `aria-describedby`.
- **Test de transparence fiabilisé (#220) :** sous forte charge, quand la suite tourne en parallèle, WebKit relisait parfois comme entièrement transparente l’image PNG produite par l’atelier, pourtant correcte. La relecture dans ses octets l’a montré. Le test lit désormais la transparence dans les octets du PNG, hors navigateur, et un témoin vérifie qu’un PNG vide est bien détecté. L’atelier lui-même ne change pas.
- **Test d’import d’un ancien JSON fiabilisé (#220) :** l’état « enregistrées » était déjà affiché avant l’import, si bien que le test pouvait lire la newsletter ouverte pendant que l’import validait encore ses images, observé une fois sur 10 suites en parallèle. Le test attend désormais la fin de l’import et l’ouverture de la copie ajoutée, puis l’enregistrement.
- **Ouverture des panneaux repliables fiabilisée dans les tests (#220) :** sous Chromium, le clic de test sur « Sauvegarde et import » arrivait parfois dans l’aperçu en cours de rechargement : envoyé juste après le défilement de la page, il était acheminé selon l’ancienne position de défilement. Une sonde l’a montré : le clic tombait dans l’iframe de l’aperçu, à l’endroit exact qu’elle occupait avant le défilement. Ce test échouait de 1 à 8 fois sur 10, même hors parallèle. Comme les autres actions des tests, l’ouverture d’un panneau passe désormais par le clavier (focus puis Entrée) : 0 échec sur 30. L’atelier ne change pas : un vrai clic arrive bien après la fin du défilement.
- **Message d’erreur visible à l’ouverture de l’éditeur sous Firefox (#221) :** à l’ouverture de l’éditeur, l’atelier place le focus sur son titre, alors situé au bas de la fenêtre. Firefox centrait ce titre et faisait sortir de la fenêtre le message affiché au-dessus, par exemple « stockage indisponible » avec son bouton d’export de secours. WebKit, lui, ne défilait pas et laissait le titre à moitié caché. Le titre reçoit désormais le focus sans défilement automatique, puis la page défile juste assez pour l’afficher : le même comportement dans Chromium, Firefox et WebKit, avec le message visible.
- **« Recharger cette page » après un premier refus sous Firefox (#221) :** avec un lien en cours de saisie, recharger demande confirmation. Sous Firefox, si l’on choisissait d’abord « Rester sur la page », puis de nouveau « Recharger cette page » et « Quitter la page », la page ne se rechargeait pas : Firefox ignore alors tout rechargement. Constat fait à la main par Alex dans Firefox 159, puis reproduit par une sonde. Les boutons de rechargement de l’atelier naviguent désormais vers la même adresse au lieu de recharger : Firefox mène cette navigation à son terme. Le comportement ne change ni sous Chromium ni sous WebKit. Le test unitaire du rechargement vérifie cette navigation, sans l’ancre de l’adresse.
- **Limite de durée propre au test d’export multi-moteur (#221) :** ce test rend chaque variante d’export sous Chromium puis WebKit et dure environ 3 minutes ; le lanceur multi-moteur le coupait à 180 s. Le registre des moteurs peut désormais lui donner une limite propre, avec sa raison, sans jamais descendre sous la limite commune.
- **Trois tests intermittents fiabilisés (#221) :** les deux tests de la fenêtre de confirmation lisaient une seule fois l’adresse de l’aperçu, puis attendaient son chargement ; un nouvel aperçu demandé entre-temps rendait l’attente sans fin (observé sous sonde : adresse lue périmée, cadre chargé à la nouvelle). Une aide commune relit l’adresse actuelle à chaque essai : 0 échec sur 15. Le contrôle de l’aperçu restauré après une confirmation cliquait juste après avoir fait défiler la page ; sous Chromium, le clic restait alors dans la page, sur l’élément iframe, sans atteindre l’aperçu (3 échecs sur 10 sous sonde, comme pour « Sauvegarde et import »). Le test fait défiler, attend deux images rendues, puis clique : 0 échec sur 25. Le test de l’intitulé source lisait le lien de l’aperçu dès qu’il était visible, parfois avant que l’aperçu, plus lent sous Firefox, ait remplacé « Consulter la source » par le nouvel intitulé ; il attend désormais le lien qui porte ce nouvel intitulé.
- **Tests sous WebKit et Firefox (#221) :** le test de conservation durable installe son faux `persist()` sur le prototype de `StorageManager` : sous WebKit, celui posé sur l’objet `navigator.storage` disparaissait avant l’appel de l’atelier. Le test des champs image lit l’arbre d’accessibilité natif par l’aide commune, qui ne s’en sert que sous Chromium, comme le test de restauration : ses vérifications sur la page s’exécutent désormais sous les trois moteurs.
- **Tests plus rapides (#219), annulé :** lancer Chromium sans limite de cadence accélérait de 48 s les deux tests qui comparent des captures en CI. Mais le test d’export a ensuite échoué une fois sur 8 exécutions, sur deux captures de référence, alors qu’il n’échouait jamais sans ces options. Décision d’Alex : un test fiable passe avant le gain de temps. Les tests reviennent à leur lancement d’origine.

## 4 novembre 2026 - Corrections issues de l’évaluation (#212 à #216)

- **Classe DSFR orpheline (#213) :** le lien « Aller à l’aperçu du courriel » perd la classe `fr-link`, qu’aucun CSS DSFR embarqué ne définit. Son rendu et son focus sont inchangés : style calculé identique sous 991 px, à 100 % et 200 %. Le test `dsfr-classes` vérifie que chaque classe `fr-*` de l’interface, HTML et JavaScript compris, a un sélecteur exact dans le DSFR embarqué.
- **Repère « Modèles et identité » (#214) :** le panneau devient une région nommée (`section`), comme « Composants du courriel » et l’aperçu. Il regroupe des commandes de travail principales, pas un contenu complémentaire. accesslint ne signale plus de repère complémentaire dans `main`.
- **Téléchargement du portable (#215) :** une phrase fixe à côté de « Télécharger l’atelier portable » dit que le téléchargement demande une connexion ; le lecteur d’écran la lit avec le lien. Le portable reste hors du cache du site, comme décidé dans #210. Le portable lui-même n’affiche ni le lien ni la phrase.
- **Version de Node.js (#216) :** `.node-version` (24.22.1) est la seule source de la version exacte ; les workflows Pages et de répétition modale le lisent. `engines.node` annonce la plage compatible, bornée par les versions corrigées de CVE-2026-111497 : branche 24 à partir de 24.22.1, branche 26 à partir de 26.12.1. Hors plage, `npm ci` avertit sans bloquer, observé avec Node 24.18.0. Le README et `docs/MAINTENANCE.md` renvoient au fichier.
- **Champ image au format DSFR (#212) :** les champs image utilisent le composant d’envoi de fichier du DSFR (`fr-upload-group`, `fr-upload`), dont le CSS officiel 1.15.4 est désormais embarqué et inventorié. Le bouton du navigateur reste, avec un texte de 0,875 rem et des marges DSFR : il passe de 11 à 14 px sous Safari. L’aide courte reste hors du libellé et associée au champ (#158). Les espacements des groupes de l’atelier sont conservés. Les champs d’import et de restauration ne changent pas. Rendu validé sur capture dans Chromium, WebKit et Firefox.

## 3 novembre 2026 - Vocabulaire des messages d’erreur et de secours (#207)

- **Messages reformulés :** environ 110 messages de lecture seule, de stockage inaccessible, de récupération et d’import ne parlent plus de « bibliothèque », de « composition », de « JSON » ni de « prototype ». Ils gardent toute leur information opérationnelle.
  - « Exporter la bibliothèque en mémoire » devient « Exporter les newsletters de cette fenêtre ».
  - « Bibliothèque locale inaccessible » devient « Stockage du navigateur inaccessible ».
  - « Exporter les données enregistrées brutes » devient « Exporter une copie de diagnostic ».
  - Les nouvelles newsletters s’appellent « Nouvelle newsletter » ; un fichier de bibliothèque devient une « sauvegarde ».
- **Enregistré ou sauvegardé :** « sauvegardé » ne désigne plus l’enregistrement dans le navigateur (« Modifications non enregistrées »).
- **Conservés :** « Importer du JSON », cité par le skill `newsletter-contribution` ; « Outil de composition institutionnelle », où « composition » désigne l’action de composer.
- **Tests :** les tests sont adaptés aux nouveaux libellés. Le test des images distantes vérifie toujours le message de l’ancienne distribution 09eff89, inchangé.
- **Ouverture sans bascule :** tant que le stockage n’est pas lu, l’accueil ne montre que son titre et « Lecture de vos newsletters… ». L’accueil habituel, « Reprendre » et « Tout effacer » compris, ne s’affiche plus un instant avant l’accueil guidé. Un test retient l’ouverture du stockage pour vérifier cet état.
- **États d’entrée :** première visite, newsletters existantes, retour après « Tout effacer » et stockage illisible sont testés dans le portable et dans la version web (`entry-states-browser`).
- **Accessibilité :** requalification ciblée de l’accueil refondu, automatique et sans lecteur d’écran réel, dans `docs/accessibilite/accueil-20261103/RAPPORT.md`. Aucune violation axe ; contrastes, titres, ordre clavier, focus et largeur de 320 px vérifiés. Un essai VoiceOver partiel confirme la liste numérotée des étapes et les niveaux de titre.
- **Navigation vide :** à la première visite, VoiceOver annonçait « Mes newsletters et édition navigation vide ». La navigation n’est plus exposée quand aucun de ses boutons n’est visible.
- **README en mode d’emploi :** il commence par ouvrir l’atelier, créer une newsletter en quatre étapes et ne pas perdre son travail. Les recettes, audits et commandes de développement passent dans une section « Pour l’équipe technique », sous forme de liens vers `docs/`. À ajuster après le test #206.

## 3 novembre 2026 - Accueil guidé de la première visite (#205)

- **Première visite :** quand rien n’est encore enregistré dans ce navigateur, ou après « Tout effacer », l’accueil guide en trois étapes :
  1. créer sa première newsletter, depuis un exemple ou un plan vide ;
  2. garder une copie, par l’export de Mes newsletters ou « Restaurer une sauvegarde » ;
  3. installer l’atelier (facultatif), avec l’aide et le lien du portable de #210. Cette étape est absente du portable et de l’atelier déjà installé.
- **Rien à reprendre :** la newsletter de départ « Mon premier courriel » n’est plus présentée comme un travail en cours. La liste, « Reprendre », le compteur et « Repartir de zéro » sont masqués pendant la première visite. La newsletter de départ est écartée à la première création (exemple, plan vide ou import).
- **Retour à l’accueil habituel :** dès la première modification enregistrée, et après une reprise de main, une restauration ou une récupération guidée.
- **Rien n’est écrit ni exporté tant qu’il n’y a rien à garder :** « Enregistrer maintenant » n’écrit rien, et les exports répondent « Rien à exporter pour l’instant ».
- **Vocabulaire :** « enregistré » désigne le navigateur ; « sauvegarde » est réservé au fichier exporté. Le champ d’import par fichier devient « Ajouter une newsletter ou une sauvegarde depuis un fichier ». « Importer du JSON » est conservé, car le skill `newsletter-contribution` le cite.
- **Revue :** Codex et ShipGuard ont relu le lot. Leurs constats sont corrigés, dont une perte de données : après une reprise de main, la création suivante pouvait écarter une vraie newsletter. La newsletter de départ est désormais désignée par son identifiant.
- **Tests :** `welcome-browser` (9 tests) et un contrôle de l’étape d’installation sur la version web. Les tests existants sont adaptés aux libellés et à la newsletter de départ écartée.
- **Reporté à #207 :** environ 90 messages d’erreur et de récupération à reformuler, la bascule visible avant la lecture du stockage et le README en mode d’emploi.
- **Test utilisateur :** protocole dans `docs/protocole-test-206.md`.

## 2 novembre 2026 - Exemples de newsletters et départs allégés (#202)

- **Espace « Exemples » :** sur l’accueil, à l’écart de Mes newsletters, quatre newsletters remplies avec un contenu fictif crédible : information de service, lettre d’information, invitation, revue de presse.
  - « Prévisualiser » les montre en lecture seule, dans un aperçu isolé.
  - « Créer à partir de cet exemple » en ajoute une copie indépendante à Mes newsletters ; l’exemple reste inchangé.
- **Versionnement :** les exemples sont décrits dans le code de l’atelier (`app/source/examples.js`), en composants et valeurs. L’atelier les construit à la demande avec le catalogue courant. Ils sont absents de la bibliothèque et des sauvegardes, et ne sont pas touchés par « Tout effacer ».
- **Hors connexion :** l’aperçu et la création fonctionnent dans le portable dès la première ouverture, et dans la version web préparée hors connexion.
- **Identité :** l’identité reste celle du catalogue (« Votre service »), et les seules images sont les logos Marianne.
- **Liens :** les liens visent des domaines de démonstration.
- **Contrôle avant copie :** une nouvelle règle (`example-text`) signale les textes d’exemple restés tels quels, objet du courriel compris. Avec les liens de démonstration et « Votre service », une copie non personnalisée est donc signalée avant l’envoi.
  - Un libellé court qu’un service peut taper lui-même (« Revue de presse », « À la une ») n’est pas signalé seul. Un exemple n’est retenu que si le document en garde un texte d’au moins 40 caractères ou au moins trois textes distincts : un même libellé répété ne compte qu’une fois.
  - La formule de désabonnement, réutilisable, n’est jamais signalée.
- **Départs allégés :** les départs « Lettre d’information » et « Invitation » prennent la structure des exemples.
  - « Deux cartes d’information » et « Titre principal avec image », qui exigeaient une illustration, sont remplacés.
  - L’invitation place le bouton d’inscription avant le contact.
  - La vignette des articles reste à fournir, dans l’atelier comme avec le `seed` du skill.
  - Le départ « Lettre d’information » passe de 110,7 Kio à 73,3 Kio en HTML de copie, sous le repère de 90 Kio.
- **Double clic :** « Créer à partir de cet exemple » et « Créer une newsletter » ne créent plus deux newsletters. Ce second défaut existait avant ce lot.
- L’aide de « Tout effacer » parle de newsletters et précise que les exemples restent proposés.
- Le skill `newsletter-contribution` charge et teste les exemples.
- **Revue :** Codex et un audit ShipGuard réduit ont relu le lot. Leurs constats sont corrigés : double clic, faux positifs, objet non signalé, libération des aperçus si l’ouverture du dialogue échoue, divergence du `seed`, aperçu hors de la tabulation.
- Onze tests ajoutés :
  - accueil et aperçu, copie indépendante et « Tout effacer », poids, départs sans illustration requise, version web hors connexion, double clic ;
  - trois tests de la règle de contrôle, le test du skill et celui du `seed`.

  Trois mutations sont détectées : la règle désactivée, le verrou de création retiré, le seuil anti-faux-positif retiré.

## 2 novembre 2026 - Le skill ne bloque plus sur un simple changement de présentation (#209, suite)

- **Avant :** le contrat du skill `newsletter-contribution` comparait l’empreinte complète du catalogue. Une retouche de CSS du courriel bloquait donc la fabrication (« PRÉREQUIS TECHNIQUE »), alors que l’atelier relit ces données depuis #209 et que le skill exclut les styles de ce dont il dépend.
- **Après :** une empreinte antérieure de même contrat de données (`catalog.compatible`) ne bloque plus. Une empreinte inconnue bloque toujours. Les clés, types et gabarits restent comparés composant par composant.
- Le test « un style modifié ne bloque pas » ne changeait pas l’empreinte et passait artificiellement. Un nouveau test reproduit le cas réel ; il échouait avant le correctif.

## 2 novembre 2026 - Installer et travailler sans connexion : lien du portable, aide et états lisibles (#210)

- **Télécharger l’atelier portable :** un lien sur le site enregistre le portable (`atelier-courriels-portable.html`). C’est un vrai téléchargement : le portable n’est jamais ouvert dans le site, où il partagerait les newsletters de la version web. Le lien est absent du portable lui-même et demande une connexion.
- **Aide à l’installation :** quand le navigateur ne propose pas le bouton « Installer l’atelier », une phrase indique le menu du navigateur ou le portable. Elle se retire quand le bouton est proposé ou que l’atelier est installé.
- **États lisibles :**

  | Avant | Après |
  |---|---|
  | Version web · ressources disponibles hors connexion | Version web · disponible hors connexion |
  | Version web · hors connexion non vérifié | Version web · hors connexion pas garanti |
  | Hors connexion indisponible · utilisez le fichier portable | Version web · ne s’ouvrira pas sans connexion |
  | Version web · mise à jour non préparée | Mise à jour reportée · version actuelle disponible hors connexion |
  | Mise à jour non préparée · hors connexion non vérifié | Mise à jour reportée · hors connexion pas garanti |
  | Préparation du hors connexion… | Préparation de l’accès hors connexion… |
  | Hors connexion web indisponible · utilisez le fichier portable | Ce navigateur ne permet pas le hors connexion · utilisez l’atelier portable |
  | Fichier portable · prêt hors connexion | Atelier portable · fonctionne sans connexion |

  Les messages détaillés gardent leur contenu opérationnel et renvoient au lien de téléchargement.
- **Aide repliable :** « Comprendre : installé, disponible hors connexion, sauvegardé » définit les trois notions et donne l’état technique du cache.
- « Vos compositions » devient « Vos newsletters » dans ces messages.
- Trois tests navigateur : téléchargement réel comparé au portable publié, aide selon l’invite et l’installation, absence sur le portable. Quatre tests réalignés sur les nouveaux libellés. Une mutation qui laisse l’aide affichée à côté du bouton est détectée.

## 2 novembre 2026 - Un changement de présentation ne coupe plus l’accès aux newsletters (#209)

- **Avant :** l’empreinte du catalogue mêlait le contrat de données et la présentation (gabarits HTML, CSS du courriel). Une seule règle CSS ajoutée rendait illisibles les newsletters enregistrées, les exports et les sauvegardes, puisque la mise à jour atteint tous les postes en même temps.
- **Après :** quand seule la présentation change, une bibliothèque, un export ou une sauvegarde d’une version antérieure est accepté, mis à jour vers le modèle courant et annoncé. Le contrat de données couvre les composants, les clés et les types des champs. Au démarrage, la bibliothèque mise à jour est enregistrée ; l’état précédent garde l’original, et ce n’est pas compté comme une modification.
- **Contrat de données différent :** le refus actuel est conservé, avec l’export brut.
- **Registre :** `app/catalogue-history.json` associe chaque empreinte publiée à son contrat. La construction l’alimente ; `npm run check` échoue si l’empreinte courante n’y figure pas.
- L’essai du constat (bibliothèque enregistrée avec N, rouverte avec N+1) est rejoué en test, sur un atelier N+1 réellement construit. Il échouait avant le changement. Une mutation qui neutralise la mise à jour est détectée.

## 2 novembre 2026 - Un seul vocabulaire : « Mes newsletters » (#199, second lot)

- **Parcours principal :** « Mes newsletters » remplace « bibliothèque » et « composition » dans les libellés, les intitulés accessibles, les dialogues et les notices. Par exemple, « Exporter Mes newsletters », « Dupliquer la newsletter … » et « Newsletters sauvegardées dans ce navigateur ». La rubrique « Fichiers et récupération » devient « Sauvegarde et import ». Pas d’onglets, conformément à la décision.
- **Vocabulaire conservé :** les messages d’erreur, de lecture seule et de récupération gardent leurs termes, par exemple « Exporter la bibliothèque en mémoire » ou « Retrouver votre bibliothèque ». Les validations du format de fichier et les noms de fichiers exportés ne changent pas non plus.
- **Guide :** réaligné, avec un paragraphe sur l’encart de sauvegarde, le rappel et la conservation durable. La page SNUM, la référence et les tests du skill `newsletter-contribution` sont alignés.
- Tests réalignés sur les nouveaux libellés, sans changement de comportement.

## 2 novembre 2026 - L’export de secours n’écrit plus dans le stockage (#199, correctif du premier lot)

- Quand le navigateur refuse d’ouvrir les données au démarrage, « Exporter le travail temporaire » enregistrait la date d’export dans le stockage, que cette fenêtre ne doit pas toucher. L’export de secours ne date plus rien et n’écrit plus rien.
- Détecté par le test existant d’écriture concurrente pendant la récupération, en échec sur `main` (CI du commit f40655f).

## 2 novembre 2026 - Encart de sauvegarde, rappel d’export et conservation durable (#199, premier lot)

- L’encart de sauvegarde indique trois choses :
  - où sont les newsletters (« dans ce navigateur, sur ce poste ») ;
  - la date du dernier export proposé, ou l’absence d’export ;
  - si le navigateur s’engage à les conserver.
- Seul « Exporter la bibliothèque » date l’export, avec le libellé « dernier export proposé le… » : le navigateur ne confirme pas l’enregistrement du fichier. L’export d’une composition seule ou un export de secours ne le datent pas.
- **Rappel :** après 7 jours de modifications sans export, un rappel propose d’exporter. Ouvrir une autre newsletter ne compte pas comme une modification. Le rappel disparaît après un export complet.
- **Conservation durable :** elle est demandée une fois, à la première modification enregistrée, jamais à l’ouverture. Ses quatre états (accordée, non accordée, indisponible, erreur) ont chacun un message. Mesure dans Chromium 156, sans interface, version web et portable : non accordée. Le comportement d’une application installée, de Firefox et de Safari n’a pas été mesuré.
- **Métadonnées :** rangées hors du modèle, dans une clé séparée du stockage. « Tout effacer » les supprime ; une restauration garde la date d’export et remet le compteur de modifications à zéro.
- **Stockage en échec :** l’encart ne promet plus aucune conservation.
- Quatre tests navigateur. Une mutation qui fait dater l’export par une composition seule est détectée.

## 2 novembre 2026 - Réagencer les blocs par glisser-déposer (#204)

- **Glisser-déposer :** chaque entrée de « Composants du courriel » a une poignée, « Déplacer le bloc n « nom » ». À la souris, la faire glisser déplace le bloc à la position marquée. Un dépôt sur place, hors de la liste ou interrompu par Échap ne change rien et rend le focus à la poignée. Au toucher, la poignée ne glisse pas.
- **Déplacer à la position… :** l’éditeur du bloc propose une liste des positions, chacune avec le nom du bloc qui l’occupe, et le bouton « Déplacer à cette position ». Avec « Monter » et « Descendre », c’est l’alternative sans glissement (WCAG 2.2, 2.5.7). Au clavier, la poignée sélectionne le bloc et mène à cette liste.
- **Annuler le déplacement :** il suit tout déplacement et reste proposé tant que l’ordre obtenu est inchangé. Une saisie le garde ; un retrait, un ajout, une duplication, l’annulation d’un retrait ou tout autre changement d’ordre le retire. L’annulation du retrait garde son comportement.
- **Protections et annonces :** même garde que « Monter » ; en cas de refus, l’ordre reste inchangé et le focus va au champ à corriger. Chaque déplacement annonce la nouvelle position, et l’ordre est conservé après rechargement.
- Cinq tests navigateur ; un test de liste ajusté à la poignée ; spécification `docs/tickets/reagencer-blocs.md` alignée.

## 2 novembre 2026 - Poids du courriel et aide à la copie en langage courant (#203)

- Builder seulement ; la page SNUM garde ses textes, protégés par ses tests.
- Tant que le courriel reste sous 92 160 octets (90 Kio), l’aperçu n’affiche aucune information de poids. À partir de ce repère, un seul message, sans chiffres : « Courriel lourd : Gmail risque de n’en afficher qu’une partie », suivi d’un conseil pour alléger. Le message est le même pour les deux niveaux, et un calcul en cours n’affiche rien.
- L’aide permanente sur la copie avec Chromium disparaît. Après une copie, le message conseille de faire un envoi de test.
- Le détail technique (octets, répartition, repères, Chromium) reste dans l’aide dépliable, visible seulement au-delà du repère.
- Le dialogue de vérification affiche une alerte courte, qui garde l’image ou le texte à alléger.
- Seuils et calculs inchangés. Retour assumé sur le contrat de #160, qui affichait en permanence une synthèse du poids.
- Nouveau test des frontières exactes et du langage. Huit fichiers de tests réalignés sur ce contrat ; guide mis à jour.

## 2 novembre 2026 - Tout effacer (#201)

- En bas de « Mes newsletters », la zone « Repartir de zéro » propose « Tout effacer ». Une simple fenêtre indique ce qui sera supprimé, propose d’exporter d’abord la bibliothèque, puis demande confirmation.
- L’effacement passe par le point d’entrée commun (#208) :
  - aucun état précédent n’est gardé, si bien que « Restaurer l’état précédent » ne retrouve rien ;
  - les annulations en mémoire sont vidées ;
  - les autres fenêtres passent en lecture seule avec le motif « effacée » ;
  - une bibliothèque enregistrée illisible n’est jamais effacée.
- L’état obtenu est identique à celui d’un navigateur neuf, y compris après rechargement : même composition de départ et même message. Le cache hors connexion de la version web reste en place.
- Fenêtre de restauration (#200) : description reformulée. Deux tests navigateur ajoutés, dont un sur la version web hors connexion ; guide complété.

## 2 novembre 2026 - Restaurer une sauvegarde de la bibliothèque (#200)

- Dans « Fichiers et récupération », « Restaurer une sauvegarde de la bibliothèque » remplace toutes les compositions, modèles et identités par celles d’un export de bibliothèque, sans doublon. L’import qui ajoute reste inchangé.
- Le fichier est entièrement validé avant la fenêtre de confirmation. Une composition seule renvoie vers « Importer » ; des données enregistrées brutes, un JSON invalide ou un autre catalogue sont refusés sans rien changer.
- La fenêtre indique ce qui sera remplacé, propose « Exporter d’abord la bibliothèque actuelle », puis demande une confirmation distincte. La bibliothèque remplacée reste récupérable par « Restaurer l’état précédent ».
- Le remplacement passe par le point d’entrée commun (#208) :
  - en cas d’échec d’écriture, la bibliothèque actuelle reste affichée et enregistrée, avec le message dans la fenêtre ;
  - les autres fenêtres passent en lecture seule avec le motif « remplacée ».
- Quatre tests navigateur ; guide d’utilisation complété.

## 2 novembre 2026 - Point d’entrée commun pour remplacer ou effacer la bibliothèque (#208)

- Fondation technique de la restauration (#200) et de l’effacement (#201), sans nouveau bouton :
  - **Écriture d’abord :** `A.State.replaceLibrary` écrit la nouvelle bibliothèque en une seule transaction, avec contrôle du jeton, puis seulement l’affiche. En cas d’échec (quota, stockage indisponible, jeton périmé), mémoire et stockage restent strictement inchangés.
  - **État précédent :** il est gardé pour une restauration et effacé pour un effacement, si bien que « Restaurer l’état précédent » ne retrouve plus rien.
  - **Mémoires vidées :** les annulations de retrait, les brouillons et les champs invalides de l’ancien état.
  - **Autres fenêtres :** elles passent en lecture seule avec le motif, « remplacée » ou « effacée », jamais « disparu ». Le passage est immédiat par diffusion, ou au plus tard à leur prochaine modification dans un navigateur sans `BroadcastChannel`.
  - **Bibliothèque illisible :** une bibliothèque enregistrée illisible n’est jamais écrasée ; l’atelier demande d’exporter d’abord ses données brutes.
- Quatre tests navigateur. Une mutation qui affiche avant d’écrire est détectée.

## 2 novembre 2026 - Grille DSFR des champs et ANDI

- Grille DSFR dans toute l’interface, d’abord dans « Modèles et identité » :
  - chaque champ et chaque liste forment un groupe DSFR (`fr-input-group`, `fr-select-group`), à 1,5 rem de l’élément suivant ;
  - les boutons d’un groupe d’actions sont espacés de 1 rem, comme dans `fr-btns-group`, au lieu de 8 px ;
  - un texte d’aide propre à un champ reste dans son groupe, à 0,5 rem.
  Avant, 20 champs étaient hors groupe ; certains touchaient leur aide (0 px) ou leurs boutons (8 à 16 px).
- ANDI, outil d’audit d’accessibilité, peut s’exécuter sur le builder : la CSP de la page, web et portable, autorise exactement ses scripts et styles (`https://www.ssa.gov/accessibility/andi/`) et le jQuery 3.7.1 qu’il charge. Tout autre script externe reste bloqué. La page SNUM et l’aperçu isolé gardent leur politique.
- Tests : un test de grille sur l’éditeur et l’accueil, un contrat CSP et un essai navigateur ANDI. Distributions régénérées.

## 2 novembre 2026 - Nom des champs fichier pour Tanaguru

- Tanaguru signalait les champs d’image « sans nom accessible » : son calcul ne lit le `<label for>` que pour les champs texte, case à cocher, liste ou nombre, pas pour un champ fichier. Les navigateurs, eux, nommaient déjà ces champs par leur libellé. Chaque champ fichier pointe désormais aussi vers ce libellé par `aria-labelledby`, que Tanaguru lit pour tout élément ; le nom calculé reste identique. Le signalement de `size` sur la liste du catalogue est un faux positif de Tanaguru : le RGAA autorise `size` sur `select` ; rien n’est changé. Test de régression ajouté ; distributions régénérées.

## 2 novembre 2026 - Liste des composants et champ image

- La liste « Composants du courriel » n’affiche plus le numéro DSFR en marge, redondant avec « 1. », « 2. »… de chaque bouton. Elle reste une liste ordonnée (`fr-raw-list`, `role="list"` pour que WebKit la conserve sans puce). Le trait du détail « Traitement de l’image » est désormais à 1 rem du champ fichier qu’il touchait. Test de régression ajouté ; distributions régénérées.

## 2 novembre 2026 - Espacement des modèles et identités

- Dans « Mes modèles » et « Identités de service », le bouton d’enregistrement touchait le champ de nom. Champs et listes forment désormais des groupes DSFR (`fr-input-group`, `fr-select-group`) et le bouton rejoint un groupe d’actions : 1,5 rem sous le champ, 1 rem avant la liste. Test de régression ajouté ; distributions régénérées.

## 2 novembre 2026 — Tirets de l’application

- Les tirets quadratins de l’application deviennent des tirets simples : libellés des champs d’image (« Source - », « Adresse HTTPS directe - », « Appliquer l’adresse - »), intitulé de lien obligatoire, liste des blocs, objet « Revue de presse - date » de la version SNUM, descriptions du schéma JSON et prototype. Documentation et archives inchangées. Distributions régénérées ; tests SNUM et images distantes alignés.

## 2 novembre 2026 — Skill d’agent newsletter versionné avec le builder (#197)

- Outillage d’agent seulement, sans changement de l’application. Le skill `newsletter-contribution` rejoint ce dépôt (origine : `5eb43a046` du dépôt de travail de son auteur). Ses empreintes figées au 23 octobre bloquaient toute fabrication (10 tests sur 66 en échec) à cause du renommage des libellés (#88) et de l’empreinte de fichiers sources entiers.
- Le contrat ne retient plus que ce dont le skill dépend : clés et types des champs, gabarits, titres, liens et noms des composants, fonctions `Model` et `Render` utilisées, versions de composition acceptées et attribuées. Preuves par mutation du builder : un libellé ou une valeur par défaut modifiés passent ; un gabarit modifié, une version 3 acceptée, une fonction retirée ou un libellé d’interface cité renommé échouent.
- Références mises à jour pour les images par adresse HTTPS et la version 2 (#192), le contrôle avant copie ou téléchargement (#36) et le HTML téléchargé produit par `Render.exportHtml` (#117). Les tests navigateur du skill passent ce contrôle explicitement.
- `npm test` et la CI exécutent les 73 tests du skill, dont le refus d’un builder antérieur réel extrait de l’historique ; la CI récupère donc l’historique complet.

## 2 novembre 2026 — Répétition CI du test modal (#173)

- Observation seulement, sans changement de l’application ni de la publication. L’échec modal survenait environ une fois sur 20 exécutions de CI : quatre exécutions vertes ne départagent rien. Un workflow manuel, sans droit de publication, rejoue le seul fichier modal le nombre de fois demandé (60 par défaut) et échoue au premier bilan non nul, avec la trace de chaque exécution en échec. Le test journalise désormais le délai d’atteinte de l’aperçu aussi au succès, pour savoir si la garde a dû attendre.

## 1er novembre 2026 — Contrôle positif de l’aperçu après la modale (#173)

- Tests seulement, sans changement de l’application. La récidive de la CI 41322924838 montre le clic de contrôle reçu par l’iframe hôte, dans le parent, alors que le nouveau document d’aperçu avait moins de 112 ms. Avant ce clic, une garde survole l’aperçu jusqu’à ce qu’un mouvement de pointeur de confiance atteigne ce document, dans une limite de 2 s qui échoue avec diagnostic ; le geste souris d’origine est conservé. Un témoin négatif (aperçu jamais atteint) et une atteinte tardive sont testés. Aucune reproduction locale de l’intermittence : l’effet sur la CI reste à observer.

## 1er novembre 2026 — Oracle de zoom Firefox (#196)

- Recette de qualification seulement, sans changement de l’application. L’oracle de la recette Firefox à 200 % exigeait une fenêtre et un écran stables en pixels CSS ; la mesure native de #179 montre que Firefox les contracte aussi par le facteur, si bien que le vrai zoom était refusé. L’oracle exige désormais toutes les dimensions CSS divisées par le facteur et le DPR multiplié. Testé sur les mesures natives enregistrées : vrai 200 % accepté ; témoin inchangé, zooms à 170 et 240 %, fenêtre ou viewport redimensionnés sans zoom et changement d’écran refusés. L’exécution native complète de la recette reste à faire.

## 1er novembre 2026 — Contrôles des images distantes (#195)

- Tests seulement, sans changement de comportement. La politique de sécurité de l’aperçu, incluse dans les trois distributions, est désormais figée comme celle de la page ; un élargissement vers `http:` ou `*` fait échouer le contrat. Les échecs « dimensions d’image exploitables » (SVG 0 × 0) et « délai prévu » (horloge de page maîtrisée) sont éprouvés : source enregistrée inchangée, adresse conservée en brouillon, diagnostic affiché.

## 1er novembre 2026 — Retrait d’image refusé (#194)

- Un « Retirer l’image » refusé (champ invalide, chargement en cours) conserve l’adresse d’image saisie et non appliquée : copie et exports restent bloqués tant qu’elle n’est ni appliquée ni annulée. Un retrait accepté l’abandonne comme avant. Un test de régression ajouté ; distributions régénérées.

## 29 octobre 2026 — Annulation pendant le chargement d’une image distante

- Un résultat tardif ne recrée plus un brouillon après annulation et remontage du champ. Les erreurs du champ courant restent signalées. Quatre tests de régression ajoutés ; distributions régénérées.
- Livré dans `cbe93e3` ; [CI complète](https://github.com/alexandra-guiderdoni/builder-mail-dsfr/actions/runs/40842375729) : 606/606, aucun échec ni test ignoré.

## 29 octobre 2026 — Images par adresse HTTPS (#192)

- Les 24 champs image proposent une source locale ou une adresse HTTPS directe. Le fichier local précédent est conservé pour revenir en arrière ; aucune image existante n’est recompressée ou convertie.
- Les références distantes sont conservées dans les sorties et portent un format v2 explicite, refusé par les anciennes versions. Les fichiers entièrement locaux restent v1. La politique réseau ne s’ouvre que pour les images du builder ; les autres restrictions restent inchangées.
- La disponibilité est constatée seulement dans le navigateur. Le poids distant reste inconnu, les hébergeurs reçoivent des requêtes et le mode distant ne garantit ni hors connexion, ni archivage, ni réception en messagerie.


## 28 octobre 2026 — Comprendre le poids du courriel (#191)

- La synthèse et le détail nomment le HTML préparé pour la copie ; la confirmation de téléchargement nomme sa propre sortie. Répartition exacte entre styles de tête, données d’images et reste du HTML, avec occurrences, fichiers distincts et variantes de logos.
- Le conseil dépend de la catégorie dominante et conserve les logos de charte ; le renvoi n’accuse plus le premier champ image par défaut. Les repères locaux restent 90 et 102 Kio, sans blocage ni changement des copies, exports, images ou données. Le poids local est distingué du HTML réellement reçu, qui reste non mesuré.

## 28 octobre 2026 — Récupération des anciennes URL HTTPS abrégées (#193)

- Une bibliothèque enregistrée avant le refus des URL `https:` sans `//` dispose d’un écran de récupération : inventaire du contenu, export brut de l’original et correction explicite des destinations, sans écriture au démarrage ni normalisation automatique. La composition de départ ne masque plus les données retrouvées.
- La restauration valide toute la bibliothèque, contrôle le jeton du stockage et conserve l’original comme état précédent dans la même transaction. Les nouvelles URL abrégées et la diffusion d’une bibliothèque non corrigée restent refusées. Le secours brut d’origine est indépendant des écritures d’une autre fenêtre.
- Les anciens imports concernés restent refusés sans modifier la bibliothèque courante, avec emplacements à corriger et procédure documentée. Les autres erreurs de schéma, images, catalogue ou protocole ne bénéficient d’aucune tolérance supplémentaire.

## 25 octobre 2026 — Contrat de politesse des emplacements vocaux (#122)

- `#error` sépare deux familles : alertes persistantes (échec de sauvegarde, lecture seule) stockées dans l’état et restaurées depuis `A.State.restoreErrorFromState` ; erreurs ponctuelles (champs invalides, actions refusées) qui n’éteignent plus la persistante. `failing(false)` n’efface la mémoire persistante que lorsque plus aucune cause ne la soutient (ni `failed`, ni `readOnly`), pour que `restoreErrorFromState` sache rétablir l’alerte après une sauvegarde qui réussit pendant une lecture seule. Correction du secours disparu après « Annuler les champs invalides » (#86).
- `#notice` étend le jeton `since` aux écrivains différés restants : chargement d’image, copie du courriel, récupération, offre de ré-ouverture, reprise de la main, invite d’installation PWA, export de la copie brute du stockage et annonce de rechargement après activation d’une mise à jour PWA. L’import de projet (`project-input`) utilise un compteur de reads actifs : seul le premier import en cours pose la notice et capture le jeton, les suivants s’empilent sans toucher au `#notice` ni au ticket.
- Section « Annonces » ajoutée à `docs/MAINTENANCE.md` : trois emplacements, propriétaires, deux familles de `#error`, règle du jeton `since`, inventaire des écrivains protégés avec l’exemption motivée du formulaire modal de la bibliothèque, et sous-sections dédiées aux chaînages optionnels nécessaires (dette `pwa.js` et contrainte SNUM `files.js`) et à l’alerte persistante masquée temporairement par `attempt()` (hors scope du contrat).
- Exclusion motivée : volet #107 non reproduit en test (cadre d’audit sans scénario stable), retiré de #122.

## 25 octobre 2026 — Lien source dans le cadre du bloc (#71)

- Le lien « Consulter la source » n'est plus rendu dans une table enveloppe de 600 px distincte : il est injecté comme ligne additionnelle dans la table `wlkm-cl` (496 px) du bloc qui le porte, pour qu'il appartienne visuellement au même cadre éditorial que son article.
- L'intitulé personnalisable `sourceLabel` et son repli « Consulter la source » restent inchangés ; échappement HTML conservé.
- Sur la variante `articleTextTemplate` (SNUM, `mail-31` sans vignette), la bordure basse de séparation est déplacée de la cellule de contenu à la ligne du lien, afin que l'article et sa source forment un seul bloc avant la séparation avec le bloc suivant.
- Repli de compatibilité : si un bloc ne porte pas de cadre `wlkm-cl` (`mail-04`, `mail-07`, `mail-51`), l'ancienne table enveloppe est conservée.
- Tests dédiés : `tests/source-in-frame.test.cjs` (structure, placement dans le cadre, repli, échappement).

## 24 octobre 2026 — Convertisseur SNUM aligné sur le modèle éditorial (#46)

- Un seul bloc « Article sans image » (`mail-31`) par article, sous une partie `mail-17` numérotée par rubrique V519 présente ; titre lié à l’URL, métadonnées « Essentiel · source · date en toutes lettres », puis fait, « À retenir », « Pour le SNUM » et mots-clés dans le même bloc. Les sous-titres de niveau 4 disparaissent par choix de simplification ; le texte reste.
- Introduction alignée sur la convention du paquet : dates de période en toutes lettres, compte d’articles et d’essentiels au singulier ou au pluriel.
- Mention et signature, gestion des abonnements à trois actions et pied Marianne avec le lien vers les données personnelles conservé ; nom de service, signature et adresses fictifs à remplacer par l’identité locale.
- Paire synthétique publique `tests/fixtures/snum-46/` et test de conversion dédié ; dix assertions de forme réécrites. Fidélité visuelle au modèle et réception en messagerie (#13) non vérifiées.

## 23 octobre 2026 — Page de composition extensible (#28)

- Liste et catalogue natif entièrement dans le flux de la page ; champs de contenu ajustés au texte et aperçu ajusté à son document réel. Zone JSON compacte conservée.
- Retour au bloc sélectionné disponible depuis les champs, y compris avec une saisie invalide.
- Seul script de mesure isolé autorisé par décision utilisateur : origine opaque, CSP par empreinte, réseau bloqué ; exports, copie et SNUM préservés.
- 119 tests applicatifs réussis sans saut, recette Firefox portable et web à trois largeurs et au zoom natif de 200 %, frappe et image tardive vérifiées ; [preuves et limites](docs/RECETTE-DEFILEMENT.md).

## 22 octobre 2026 — Atelier autonome et corrections

- Application portable et webapp issues du même socle : 52 composants, accueil « Mes newsletters », bibliothèque locale, modèles, identités et images incorporées.
- Échange JSON générique documenté ; conversion Collecte SNUM dans une page autonome, avec conservation du contrat v1.
- Corrections des courses de sauvegarde, restauration, import et images ; validation des données et erreurs explicites ; cache limité au périmètre et mises à jour reproductibles.
- Copie adaptée aux messageries qui retirent les styles de tête ou figent les largeurs, avec conservation des filets décoratifs et du contenu.
- Focus après suppression du dernier bloc générique rétabli sur « Ajouter un composant », même si cette section est fermée ; régression reproduite puis corrigée.
- Intitulé du lien source personnalisable par bloc, conservé dans les modèles, identités, exports/imports et copie HTML/texte ; anciens fichiers acceptés, texte par défaut conservé si le champ est vide.
- Interface du builder sur les ressources DSFR web 1.15.4 incorporées : Marianne, conteneurs communs, grille à douze colonnes, champs et boutons. Repli et espacements vérifiés sur cinq largeurs ; CSS des courriels et apparence SNUM préservés.
- Mise à jour web corrigée après reproduction d’un ancien HTML repris du cache HTTP de dix minutes : précache rechargé depuis le réseau et version du cache liée aussi au code du worker, sans activation anticipée ni perte de bibliothèque.
- Suite courante de 70 tests réussis sans saut, génération reproductible, recettes natives Mac et essais de messages reçus depuis Gmail et Mélissa.
- Campagne AY11 : 228 variantes de sondes sur quatre états, complétées par dix observations DOM/arbre d’accessibilité du focus. Limites des collecteurs conservées ; aucune annonce de lecteur d’écran ni conformité RGAA déduite.
- Publication GitHub Pages réalisée depuis `main`, limitée aux fichiers statiques de l’atelier, au convertisseur SNUM et au portable ; huit fichiers servis identiques aux distributions, cache public et bibliothèque conservés au rechargement hors connexion.

Les 25 issues techniquement satisfaites ont été fermées sur GitHub. #2 reste ouverte pour les recettes de lecteur d’écran ; #13 pour la qualification complète du transport. Windows/Outlook, les images bloquées, l’installation sur le parc et l’autorisation de son accès à l’origine HTTPS restent à vérifier. La correction de largeur possède des tests locaux ; sa fidélité reçue demeure en qualification. L’activation de Pages et le choix de `main` par défaut ont été effectués dans la session Chrome du propriétaire.
