# Atelier de courriels DSFR

Créez vos newsletters aux couleurs de l’État, puis collez-les dans votre messagerie. Sans compte et sans rien installer. L’atelier fonctionne même sans connexion.

**[Ouvrir l’atelier](https://alexandra-guiderdoni.github.io/builder-mail-dsfr/)**

## Deux façons de l’ouvrir

- **En ligne :** ouvrez [l’atelier](https://alexandra-guiderdoni.github.io/builder-mail-dsfr/) dans votre navigateur. Si le navigateur le propose, « Installer l’atelier » l’ajoute à vos applications.
- **En fichier :** [téléchargez l’atelier portable](https://alexandra-guiderdoni.github.io/builder-mail-dsfr/atelier-portable.html), rangez-le dans vos documents, puis ouvrez-le par un double-clic. Il fonctionne sans connexion.

## Créer une newsletter en quatre étapes

Pas à pas et en images : le [guide de prise en main](docs/PRISE-EN-MAIN.md), cinq minutes.

1. **Partez d’un modèle.** Dans « Exemples », choisissez « Créer à partir de cet exemple » : la newsletter est déjà remplie, il ne reste qu’à l’adapter. Pour partir d’un plan vide, choisissez un « Point de départ », puis « Créer une newsletter ».
2. **Remplacez les contenus.** Cliquez sur un bloc pour modifier ses textes, ses liens et ses images (« Depuis mon ordinateur »). « Ajouter un composant » ajoute un bloc.
3. **Relisez l’aperçu** du courriel.
4. **Copiez le courriel.** « Copier le courriel », puis collez dans un nouveau message de votre messagerie (`Ctrl+V`, ou `⌘V` sur Mac). Ajoutez l’objet, puis **envoyez-vous d’abord un test.**

Avant la copie, l’atelier signale ce qui reste à vérifier : textes et images d’exemple non remplacés, liens de démonstration, « Votre service » à la place du nom de votre service.

## Ne pas perdre votre travail

- **Vos newsletters sont enregistrées automatiquement,** dans ce navigateur et sur ce poste seulement.
- **Gardez-en une copie dans un fichier :** « Exporter Mes newsletters », dans « Sauvegarde et import » en bas de page. Faites-le régulièrement, et toujours avant de changer de poste ou de navigateur. Effacer les données du navigateur efface aussi vos newsletters.
- **Pour les retrouver,** dans « Sauvegarde et import » : « Restaurer une sauvegarde », puis choisissez votre fichier.
- **La version en ligne et le fichier portable ne partagent pas leurs newsletters.** Pour passer de l’un à l’autre, exportez dans l’un, puis, dans l’autre, choisissez « Ajouter une newsletter ou une sauvegarde depuis un fichier ».

## Bon à savoir

- L’atelier n’envoie rien et ne se connecte à aucune messagerie : c’est vous qui collez et envoyez le message.
- L’affichage dans Outlook et dans Mélissa n’est pas encore vérifié dans tous les cas. Le test envoyé à vous-même reste indispensable.
- Dans le nouvel Outlook pour Windows (essayé en version 1.2026.1026.100), Ctrl+V remplace la taille et la police des textes par celles d’Outlook : le titre paraît plus petit. Pour garder la mise en forme de l’atelier, réglez Outlook une fois : bouton « Coller », « Définir le collage par défaut », puis, à la ligne « Coller à partir d’autres applications », choisissez « Conserver la mise en forme source » et enregistrez. Ctrl+V colle ensuite le courriel tel que l’atelier l’a préparé. Sans ce réglage : bouton « Coller », « Conserver le formatage de la source », « Coller malgré tout ».
- Un courriel trop lourd peut être coupé par certaines messageries. L’atelier vous prévient et indique quoi alléger.

Pour aller plus loin (modèles, identités de service, images en ligne, plusieurs fenêtres, messages d’erreur) : le [guide d’utilisation](docs/UTILISATION.md).

---

## Pour l’équipe technique

Les distributions sont générées depuis `app/source/`, `app/snum/`, `app/assets/`, `scripts/` et `reference/catalogue.json`. Python 3.10+ et Node.js, dans la version de `.node-version`, servent seulement sur le poste de développement :

```sh
python3 scripts/build_app.py
npm run check
PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --ignore-scripts
npm test
```

| Besoin | Document |
|---|---|
| État livré, preuves et limites | [Bilan de livraison](docs/ETAT-LIVRAISON.md), [historique des livraisons](CHANGELOG.md) |
| Recettes | [Recette de l’application](docs/RECETTE-APPLICATION.md), [défilements #28](docs/RECETTE-DEFILEMENT.md), [reçu de publication](docs/recette-defilement-publication.json) |
| Accessibilité | [Campagne RGAA](docs/accessibilite/css-20261023/RAPPORT.md), [contrastes](docs/accessibilite/contrastes-20261022/RAPPORT.md), [zoom Firefox](docs/accessibilite/zoom-20261023/RAPPORT.md), [accueil refondu](docs/accessibilite/accueil-20261103/RAPPORT.md) |
| Maintenance | [Sources, prérequis, stockage, mises à jour](docs/MAINTENANCE.md) |
| Format des fichiers | [Format JSON générique](docs/FORMAT-JSON.md), [exemple importable](app/distribution/exemple.courriel.json), [schéma](app/distribution/courriels.schema.json) |
| Recette métier | [Bibliothèque des neuf familles](app/distribution/qualification.courriels.json), avec les 52 sections à examiner dans les messages reçus |
| Collecte SNUM | [Page autonome](app/distribution/snum.html) : convertit le paquet métier en fichier à importer dans l’atelier |
| Skill d’agent | [`newsletter-contribution`](.claude/skills/newsletter-contribution/SKILL.md) ; ses tests vérifient son contrat avec l’atelier (`assets/builder-contract.json`), à mettre à jour dans le même commit qu’une évolution qui le casse |
| Intention et contraintes | [Cadrage](docs/cadrage-source.md), [spécification](SPECIFICATION.md), [suivi des critères](docs/SUIVI-APPLICATION.md), [notice des références](reference/NOTICE.md) |
| Prototype conservé | [Fichier](prototype/distribution/portable.html) et [recette historique](docs/RECETTE.md) |

Le dépôt officiel du modèle de courriel, son clone de référence et le projet SNUM restent en lecture seule. La publication autorisée concerne uniquement `main` de ce dépôt ; aucun déploiement sur le parc n’en découle.

## Tutoriels vidéo

Cinquante vidéos courtes, pour prendre en main l’atelier. Commencez par le parcours en neuf chapitres ; le catalogue montre ensuite chaque composant, un par un.

**[Voir toute la playlist sur YouTube](https://www.youtube.com/playlist?list=PLTWNh4JNTik0)**

<details>
<summary><strong>Parcours en 9 chapitres</strong> (12 min 37 s) : de l’ouverture de l’atelier à l’envoi de test</summary>

**01. Ouvrir l’atelier** (31 s)

<a href="https://www.youtube.com/watch?v=CvBzEyT41aw&list=PLTWNh4JNTik0&index=1"><img src="https://i.ytimg.com/vi/CvBzEyT41aw/mqdefault.jpg" width="320" alt="Regarder « Ouvrir l’atelier » sur YouTube"></a>

**02. Créer une newsletter à partir d’un exemple** (45 s)

<a href="https://www.youtube.com/watch?v=iggZ_DLeUr8&list=PLTWNh4JNTik0&index=2"><img src="https://i.ytimg.com/vi/iggZ_DLeUr8/mqdefault.jpg" width="320" alt="Regarder « Créer une newsletter à partir d’un exemple » sur YouTube"></a>

**03. Personnaliser les textes et les liens** (1 min 12 s)

<a href="https://www.youtube.com/watch?v=A14pGT_JXI4&list=PLTWNh4JNTik0&index=3"><img src="https://i.ytimg.com/vi/A14pGT_JXI4/mqdefault.jpg" width="320" alt="Regarder « Personnaliser les textes et les liens » sur YouTube"></a>

**04. Vérifier et copier le courriel** (1 min 03 s)

<a href="https://www.youtube.com/watch?v=MHYTWokbpJw&list=PLTWNh4JNTik0&index=4"><img src="https://i.ytimg.com/vi/MHYTWokbpJw/mqdefault.jpg" width="320" alt="Regarder « Vérifier et copier le courriel » sur YouTube"></a>

**05. Coller dans Outlook et faire un envoi de test** (1 min 39 s)

<a href="https://www.youtube.com/watch?v=TxzY27XAxFU&list=PLTWNh4JNTik0&index=5"><img src="https://i.ytimg.com/vi/TxzY27XAxFU/mqdefault.jpg" width="320" alt="Regarder « Coller dans Outlook et faire un envoi de test » sur YouTube"></a>

**06. Gérer et sauvegarder ses newsletters** (2 min 19 s)

<a href="https://www.youtube.com/watch?v=TfX_y0xHfo0&list=PLTWNh4JNTik0&index=6"><img src="https://i.ytimg.com/vi/TfX_y0xHfo0/mqdefault.jpg" width="320" alt="Regarder « Gérer et sauvegarder ses newsletters » sur YouTube"></a>

**07. Composer une newsletter à partir d’un plan** (3 min 39 s)

<a href="https://www.youtube.com/watch?v=mj9kPT3KX7I&list=PLTWNh4JNTik0&index=7"><img src="https://i.ytimg.com/vi/mj9kPT3KX7I/mqdefault.jpg" width="320" alt="Regarder « Composer une newsletter à partir d’un plan » sur YouTube"></a>

**08. Réutiliser ses modèles et son identité de service** (1 min 10 s)

<a href="https://www.youtube.com/watch?v=P_J23v0CoKw&list=PLTWNh4JNTik0&index=8"><img src="https://i.ytimg.com/vi/P_J23v0CoKw/mqdefault.jpg" width="320" alt="Regarder « Réutiliser ses modèles et son identité de service » sur YouTube"></a>

**09. Trouver de l’aide dans le guide** (24 s)

<a href="https://www.youtube.com/watch?v=9kOWFIG0KRc&list=PLTWNh4JNTik0&index=9"><img src="https://i.ytimg.com/vi/9kOWFIG0KRc/mqdefault.jpg" width="320" alt="Regarder « Trouver de l’aide dans le guide » sur YouTube"></a>

</details>

<details>
<summary><strong>Catalogue des composants</strong> (41 vidéos) : comment remplir chaque bloc, du haut au bas de la lettre</summary>

<details>
<summary>En-têtes (4)</summary>

**10. Pré-en-tête masqué** (25 s)

<a href="https://www.youtube.com/watch?v=u2M8iWf1Bg8&list=PLTWNh4JNTik0&index=10"><img src="https://i.ytimg.com/vi/u2M8iWf1Bg8/mqdefault.jpg" width="320" alt="Regarder « Pré-en-tête masqué » sur YouTube"></a>

**11. Lien vers la version en ligne** (19 s)

<a href="https://www.youtube.com/watch?v=ZSj0e0rIKUM&list=PLTWNh4JNTik0&index=11"><img src="https://i.ytimg.com/vi/ZSj0e0rIKUM/mqdefault.jpg" width="320" alt="Regarder « Lien vers la version en ligne » sur YouTube"></a>

**12. En-tête Marianne** (30 s)

<a href="https://www.youtube.com/watch?v=8ydlkQmkdy0&list=PLTWNh4JNTik0&index=12"><img src="https://i.ytimg.com/vi/8ydlkQmkdy0/mqdefault.jpg" width="320" alt="Regarder « En-tête Marianne » sur YouTube"></a>

**13. En-tête avec logo opérateur** (29 s)

<a href="https://www.youtube.com/watch?v=1Zyib9oYabQ&list=PLTWNh4JNTik0&index=13"><img src="https://i.ytimg.com/vi/1Zyib9oYabQ/mqdefault.jpg" width="320" alt="Regarder « En-tête avec logo opérateur » sur YouTube"></a>

</details>

<details>
<summary>Titres (7)</summary>

**14. Bannière de campagne** (21 s)

<a href="https://www.youtube.com/watch?v=_Yv4BtvEtO8&list=PLTWNh4JNTik0&index=14"><img src="https://i.ytimg.com/vi/_Yv4BtvEtO8/mqdefault.jpg" width="320" alt="Regarder « Bannière de campagne » sur YouTube"></a>

**15. Titre principal** (16 s)

<a href="https://www.youtube.com/watch?v=6zaJLnjBmhs&list=PLTWNh4JNTik0&index=15"><img src="https://i.ytimg.com/vi/6zaJLnjBmhs/mqdefault.jpg" width="320" alt="Regarder « Titre principal » sur YouTube"></a>

**16. Titre principal avec image** (19 s)

<a href="https://www.youtube.com/watch?v=mFMMNgtlJvY&list=PLTWNh4JNTik0&index=16"><img src="https://i.ytimg.com/vi/mFMMNgtlJvY/mqdefault.jpg" width="320" alt="Regarder « Titre principal avec image » sur YouTube"></a>

**17. Section et accroche** (21 s)

<a href="https://www.youtube.com/watch?v=9aLs48_5CrY&list=PLTWNh4JNTik0&index=17"><img src="https://i.ytimg.com/vi/9aLs48_5CrY/mqdefault.jpg" width="320" alt="Regarder « Section et accroche » sur YouTube"></a>

**18. Section** (18 s)

<a href="https://www.youtube.com/watch?v=i1wG-Vokv6w&list=PLTWNh4JNTik0&index=18"><img src="https://i.ytimg.com/vi/i1wG-Vokv6w/mqdefault.jpg" width="320" alt="Regarder « Section » sur YouTube"></a>

**19. Partie et accroche** (18 s)

<a href="https://www.youtube.com/watch?v=Bkz_znJV8pM&list=PLTWNh4JNTik0&index=19"><img src="https://i.ytimg.com/vi/Bkz_znJV8pM/mqdefault.jpg" width="320" alt="Regarder « Partie et accroche » sur YouTube"></a>

**20. Partie** (17 s)

<a href="https://www.youtube.com/watch?v=tPF2nGnk_Qg&list=PLTWNh4JNTik0&index=20"><img src="https://i.ytimg.com/vi/tPF2nGnk_Qg/mqdefault.jpg" width="320" alt="Regarder « Partie » sur YouTube"></a>

</details>

<details>
<summary>Textes (7)</summary>

**21. Texte de prévisualisation** (20 s)

<a href="https://www.youtube.com/watch?v=n4ODZFM9Tt4&list=PLTWNh4JNTik0&index=21"><img src="https://i.ytimg.com/vi/n4ODZFM9Tt4/mqdefault.jpg" width="320" alt="Regarder « Texte de prévisualisation » sur YouTube"></a>

**22. Chapô signé** (19 s)

<a href="https://www.youtube.com/watch?v=OgnyQer4e8I&list=PLTWNh4JNTik0&index=22"><img src="https://i.ytimg.com/vi/OgnyQer4e8I/mqdefault.jpg" width="320" alt="Regarder « Chapô signé » sur YouTube"></a>

**23. Chapô de service** (17 s)

<a href="https://www.youtube.com/watch?v=btPDpWDJ44s&list=PLTWNh4JNTik0&index=23"><img src="https://i.ytimg.com/vi/btPDpWDJ44s/mqdefault.jpg" width="320" alt="Regarder « Chapô de service » sur YouTube"></a>

**24. Paragraphe** (16 s)

<a href="https://www.youtube.com/watch?v=PafEHVfmWNY&list=PLTWNh4JNTik0&index=24"><img src="https://i.ytimg.com/vi/PafEHVfmWNY/mqdefault.jpg" width="320" alt="Regarder « Paragraphe » sur YouTube"></a>

**25. Liste de trois éléments** (19 s)

<a href="https://www.youtube.com/watch?v=d8utNCpRY7g&list=PLTWNh4JNTik0&index=25"><img src="https://i.ytimg.com/vi/d8utNCpRY7g/mqdefault.jpg" width="320" alt="Regarder « Liste de trois éléments » sur YouTube"></a>

**26. Liste de deux éléments** (16 s)

<a href="https://www.youtube.com/watch?v=rZk113YyTuM&list=PLTWNh4JNTik0&index=26"><img src="https://i.ytimg.com/vi/rZk113YyTuM/mqdefault.jpg" width="320" alt="Regarder « Liste de deux éléments » sur YouTube"></a>

**27. Titre et description** (16 s)

<a href="https://www.youtube.com/watch?v=npLOKRYtkCE&list=PLTWNh4JNTik0&index=27"><img src="https://i.ytimg.com/vi/npLOKRYtkCE/mqdefault.jpg" width="320" alt="Regarder « Titre et description » sur YouTube"></a>

</details>

<details>
<summary>Images (4)</summary>

**28. Image 16:9 et source** (51 s)

<a href="https://www.youtube.com/watch?v=786Le5Vq7Yo&list=PLTWNh4JNTik0&index=28"><img src="https://i.ytimg.com/vi/786Le5Vq7Yo/mqdefault.jpg" width="320" alt="Regarder « Image 16:9 et source » sur YouTube"></a>

**29. Image carrée et source** (19 s)

<a href="https://www.youtube.com/watch?v=pKAyzlXGGME&list=PLTWNh4JNTik0&index=29"><img src="https://i.ytimg.com/vi/pKAyzlXGGME/mqdefault.jpg" width="320" alt="Regarder « Image carrée et source » sur YouTube"></a>

**30. Partie illustrée avec sous-sections** (25 s)

<a href="https://www.youtube.com/watch?v=L2vWS409Py8&list=PLTWNh4JNTik0&index=30"><img src="https://i.ytimg.com/vi/L2vWS409Py8/mqdefault.jpg" width="320" alt="Regarder « Partie illustrée avec sous-sections » sur YouTube"></a>

**31. Partie illustrée** (22 s)

<a href="https://www.youtube.com/watch?v=IQVuPxMpBvY&list=PLTWNh4JNTik0&index=31"><img src="https://i.ytimg.com/vi/IQVuPxMpBvY/mqdefault.jpg" width="320" alt="Regarder « Partie illustrée » sur YouTube"></a>

</details>

<details>
<summary>Cartes (5)</summary>

**32. Article avec vignette** (27 s)

<a href="https://www.youtube.com/watch?v=RRBuHUHhr7s&list=PLTWNh4JNTik0&index=32"><img src="https://i.ytimg.com/vi/RRBuHUHhr7s/mqdefault.jpg" width="320" alt="Regarder « Article avec vignette » sur YouTube"></a>

**33. Article avec vignette et lien** (29 s)

<a href="https://www.youtube.com/watch?v=XQT3e_IXZ7g&list=PLTWNh4JNTik0&index=33"><img src="https://i.ytimg.com/vi/XQT3e_IXZ7g/mqdefault.jpg" width="320" alt="Regarder « Article avec vignette et lien » sur YouTube"></a>

**34. Appel à contribution** (19 s)

<a href="https://www.youtube.com/watch?v=6-uWoURvnq4&list=PLTWNh4JNTik0&index=34"><img src="https://i.ytimg.com/vi/6-uWoURvnq4/mqdefault.jpg" width="320" alt="Regarder « Appel à contribution » sur YouTube"></a>

**35. Appel à contribution et bouton** (23 s)

<a href="https://www.youtube.com/watch?v=BU3Iq39jmKE&list=PLTWNh4JNTik0&index=35"><img src="https://i.ytimg.com/vi/BU3Iq39jmKE/mqdefault.jpg" width="320" alt="Regarder « Appel à contribution et bouton » sur YouTube"></a>

**36. Deux cartes d’information** (30 s)

<a href="https://www.youtube.com/watch?v=y62KaPS5WfE&list=PLTWNh4JNTik0&index=36"><img src="https://i.ytimg.com/vi/y62KaPS5WfE/mqdefault.jpg" width="320" alt="Regarder « Deux cartes d’information » sur YouTube"></a>

</details>

<details>
<summary>Mises en avant (3)</summary>

**37. Chiffres clés et liste** (26 s)

<a href="https://www.youtube.com/watch?v=h0p6KD6kfus&list=PLTWNh4JNTik0&index=37"><img src="https://i.ytimg.com/vi/h0p6KD6kfus/mqdefault.jpg" width="320" alt="Regarder « Chiffres clés et liste » sur YouTube"></a>

**38. Mise en avant** (18 s)

<a href="https://www.youtube.com/watch?v=kpEh_T-kE4A&list=PLTWNh4JNTik0&index=38"><img src="https://i.ytimg.com/vi/kpEh_T-kE4A/mqdefault.jpg" width="320" alt="Regarder « Mise en avant » sur YouTube"></a>

**39. Chiffre clé et séparateur** (18 s)

<a href="https://www.youtube.com/watch?v=oIbonWiZSeA&list=PLTWNh4JNTik0&index=39"><img src="https://i.ytimg.com/vi/oIbonWiZSeA/mqdefault.jpg" width="320" alt="Regarder « Chiffre clé et séparateur » sur YouTube"></a>

</details>

<details>
<summary>Contacts (1)</summary>

**40. Contact de service** (18 s)

<a href="https://www.youtube.com/watch?v=BZrRtKFapZk&list=PLTWNh4JNTik0&index=40"><img src="https://i.ytimg.com/vi/BZrRtKFapZk/mqdefault.jpg" width="320" alt="Regarder « Contact de service » sur YouTube"></a>

</details>

<details>
<summary>Actions (5)</summary>

**41. Bouton primaire** (29 s)

<a href="https://www.youtube.com/watch?v=gW-kK_CDX6w&list=PLTWNh4JNTik0&index=41"><img src="https://i.ytimg.com/vi/gW-kK_CDX6w/mqdefault.jpg" width="320" alt="Regarder « Bouton primaire » sur YouTube"></a>

**42. Bouton secondaire** (17 s)

<a href="https://www.youtube.com/watch?v=Q6cM1PVE4_M&list=PLTWNh4JNTik0&index=42"><img src="https://i.ytimg.com/vi/Q6cM1PVE4_M/mqdefault.jpg" width="320" alt="Regarder « Bouton secondaire » sur YouTube"></a>

**43. Bouton tertiaire** (17 s)

<a href="https://www.youtube.com/watch?v=s5ejwxZJI60&list=PLTWNh4JNTik0&index=43"><img src="https://i.ytimg.com/vi/s5ejwxZJI60/mqdefault.jpg" width="320" alt="Regarder « Bouton tertiaire » sur YouTube"></a>

**44. Liens d’action et de texte** (22 s)

<a href="https://www.youtube.com/watch?v=M2K45oT-sZM&list=PLTWNh4JNTik0&index=44"><img src="https://i.ytimg.com/vi/M2K45oT-sZM/mqdefault.jpg" width="320" alt="Regarder « Liens d’action et de texte » sur YouTube"></a>

**45. Invitation à devenir partenaire** (18 s)

<a href="https://www.youtube.com/watch?v=tdmLkOVD_t8&list=PLTWNh4JNTik0&index=45"><img src="https://i.ytimg.com/vi/tdmLkOVD_t8/mqdefault.jpg" width="320" alt="Regarder « Invitation à devenir partenaire » sur YouTube"></a>

</details>

<details>
<summary>Pieds de page (5)</summary>

**46. Pied de page Marianne** (35 s)

<a href="https://www.youtube.com/watch?v=iIi1OmpAXyE&list=PLTWNh4JNTik0&index=46"><img src="https://i.ytimg.com/vi/iIi1OmpAXyE/mqdefault.jpg" width="320" alt="Regarder « Pied de page Marianne » sur YouTube"></a>

**47. Pied de page avec logo opérateur** (34 s)

<a href="https://www.youtube.com/watch?v=sD-CbZjLinU&list=PLTWNh4JNTik0&index=47"><img src="https://i.ytimg.com/vi/sD-CbZjLinU/mqdefault.jpg" width="320" alt="Regarder « Pied de page avec logo opérateur » sur YouTube"></a>

**48. Lien de désabonnement** (22 s)

<a href="https://www.youtube.com/watch?v=hoJd9xQB0DA&list=PLTWNh4JNTik0&index=48"><img src="https://i.ytimg.com/vi/hoJd9xQB0DA/mqdefault.jpg" width="320" alt="Regarder « Lien de désabonnement » sur YouTube"></a>

**49. Gestion des abonnements** (28 s)

<a href="https://www.youtube.com/watch?v=iGc562eZKGs&list=PLTWNh4JNTik0&index=49"><img src="https://i.ytimg.com/vi/iGc562eZKGs/mqdefault.jpg" width="320" alt="Regarder « Gestion des abonnements » sur YouTube"></a>

**50. Texte de clôture** (16 s)

<a href="https://www.youtube.com/watch?v=DaJwEbj_gZ8&list=PLTWNh4JNTik0&index=50"><img src="https://i.ytimg.com/vi/DaJwEbj_gZ8/mqdefault.jpg" width="320" alt="Regarder « Texte de clôture » sur YouTube"></a>

</details>

</details>

<!-- PDG-LARGE-FILE-JUSTIFICATION: les distributions HTML incorporent le moteur, le catalogue et les ressources pour le premier démarrage hors connexion ; le gabarit amont est conservé intégralement comme référence vérifiable. Les sources applicatives restent modulaires. -->

<!-- PDG-BINARY-ASSET-JUSTIFICATION: quatre images amont et les icônes locales rendent la génération et la distribution indépendantes du réseau. -->
