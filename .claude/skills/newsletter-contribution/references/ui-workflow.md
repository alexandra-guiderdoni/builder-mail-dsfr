# Créer ou modifier dans l’interface

Charger cette référence en mode C quand la demande vise une démo visible ou une
édition dans le navigateur. Garder le parcours fichier pour une demande de
fichiers seuls ; la présente recette ne change pas les contrats de génération.

## Préparer le brouillon

1. Identifier l’origine et la version effectivement ouvertes : site publié,
   serveur local ou portable. Si elles diffèrent du checkout inspecté, qualifier
   cet écart avant d’utiliser ses champs ou résultats de tests comme preuve.
   Ouvrir l’atelier dans sa propre fenêtre ou son propre onglet : affiché à
   l’intérieur d’une autre page, par un cadre, il ne démarre pas, ne lit
   aucune newsletter et affiche « Atelier non démarré ». Ce refus est voulu ;
   suivre son lien d’ouverture au lieu de chercher à le contourner.
2. Pour une recette, utiliser une bibliothèque isolée et des données fictives.
   Pour une édition réelle, sauvegarder la bibliothèque existante et l’original
   de la composition désignée. Conserver les autres compositions.
   Une bibliothèque isolée est un navigateur neuf : l’atelier y affiche
   l’accueil de première visite, en étapes, sans la liste des newsletters ni
   « Reprendre la newsletter ouverte ». Créer la première newsletter depuis
   cet accueil ; la liste n’apparaît qu’après un premier enregistrement. Le
   même accueil revient après « Tout effacer ».
   Garder la fenêtre de l’atelier visible pendant un import. Cachée derrière
   une autre fenêtre, la page ne décode plus les images : l’import reste en
   cours et toute action répond « Attendez la fin du chargement du fichier
   avant cette action. » Ramener la fenêtre au premier plan le termine
   (observé sous Edge 158, Windows 11).
   Dans un profil de navigateur neuf sur un poste où un compte est déjà
   ouvert, le navigateur peut s’y connecter seul et bloquer la page par une
   fenêtre de synchronisation. Ne pas y répondre à la place de l’utilisateur :
   ouvrir l’atelier en navigation privée, qui n’y connecte aucun compte et
   garde l’import, l’enregistrement et la copie (observé sous Edge 158).
3. Choisir le départ natif selon le contenu inventorié, puis nommer la composition
   et son objet. Vérifier la composition active avant chaque action de portée
   globale. Une création de brouillon n’autorise ni envoi ni publication.

Fin : bonne origine, bonne composition et point de départ observés.

## Remplir et réagencer

1. Remplir les champs avec les libellés fraîchement observés. Après une mutation
   de la liste des blocs, relire l’état avant de réutiliser ses repères UI.
   Vérifier la valeur conservée et l’aperçu ; ne pas inférer une saisie du clic.
2. Pour ajouter un composant, filtrer le catalogue, **sélectionner explicitement
   le résultat voulu**, puis vérifier la sélection et le bloc d’insertion avant
   d’activer l’ajout. Un seul résultat visible n’est pas une sélection garantie.
   Contrôler le composant ajouté, son emplacement et le nouveau compte de blocs.
   La liste porte 54 lignes pour 52 composants : « Article sans vignette », rangé
   après « Article avec vignette », ajoute ce même composant (mail-30) vignette
   déjà retirée ; « Article sans vignette, avec lien », rangé après « Article
   avec vignette et lien », fait de même pour mail-31. Les compteurs comptent
   chaque raccourci comme son composant. « Retirer la vignette » transforme de
   même un bloc existant de l’un ou l’autre.
3. Pour déplacer, dupliquer ou retirer, identifier le bloc et ses voisins ;
   observer ensuite l’ordre, le compte et la sélection. Dans une recette avec
   données jetables, tester le retrait et son annulation si demandés, puis
   retrouver le contenu et l’ordre attendus. Une annulation de retrait de bloc
   ne prouve pas la récupération d’une composition supprimée.
4. Remplacer les contenus, images d’exemple et liens de démonstration pour une
   édition réelle ; la vérification avant copie signale une image restée à
   l’illustration du catalogue (#260), jamais les logos Marianne.
   Une démo fictive peut les garder si leur nature est explicite ; elle ne
   constitue pas un contenu prêt à envoyer. Appliquer la boucle sectionnelle
   de `modes.md` pour les familles utilisées et les deux largeurs utiles.

Fin : contenu, ordre et compte concordent avec l’inventaire, ou chaque écart est nommé.

## Sauvegarder et livrer

1. Enregistrer un modèle ou une identité si la demande le prévoit. Observer la
   sauvegarde, recharger et vérifier la persistance, puis exporter la bibliothèque
   et relire les objets concernés. Appliquer une identité peut remplacer les
   en-têtes et pieds de page : vérifier la portée affichée avant confirmation.
2. Pour copier ou télécharger le HTML, suivre la section « Confirmation et
   avertissements » de `copy-and-reception.md`. Après une annulation, vérifier
   la conservation du brouillon ; après confirmation, vérifier l’effet réel.
3. Télécharger le JSON de composition et le HTML ; relire les fichiers réellement
   obtenus, pas seulement la notification. Contrôler nom, objet, blocs, textes,
   liens et médias. Si modèle ou identité font partie du livrable, joindre
   l’export « Exporter Mes newsletters » ; le JSON d’une newsletter ne les remplace pas.
4. Livrer les fichiers et un reçu court : version/origine, navigateur, opérations
   exercées, avertissements conservés, limites et ressources laissées ouvertes.
   Séparer une annonce de succès, le fichier reçu et sa conformité à l’inventaire.

Fin : exports natifs relus, état persistant contrôlé si demandé et démo visible
conservée seulement comme livrable. Si VoiceOver est demandé, charger le skill
indiqué dans `SKILL.md` ; cette recette ne duplique pas son protocole natif.
