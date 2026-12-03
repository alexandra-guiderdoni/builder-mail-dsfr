# Utiliser l’atelier de courriels

Ouvrir `app/distribution/portable.html` dans Firefox ou un navigateur compatible. Conserver une copie du fichier et exporter vos newsletters avant de changer de poste, de profil ou d’emplacement. La [recette](RECETTE-APPLICATION.md) indique les environnements effectivement éprouvés.

## Composer

À la première visite, et après « Tout effacer », l’accueil guide en trois étapes : créer sa première newsletter depuis un exemple ou un plan vide, garder une copie (export, ou « Restaurer une sauvegarde » pour qui possède déjà un fichier), puis installer l’atelier, étape facultative absente du portable. Dès la première newsletter enregistrée, l’accueil habituel la remplace.

1. L’accueil « Mes newsletters » présente les éditions déjà conservées. Ouvrir une entrée, ou choisir un point de départ puis « Créer une newsletter ». Plusieurs newsletters peuvent coexister. Sous la liste, « Exemples » propose quatre newsletters déjà remplies avec un contenu fictif : information de service, lettre d’information, invitation et revue de presse. « Prévisualiser » les montre en lecture seule ; « Créer à partir de cet exemple » en ajoute une copie à Mes newsletters, l’exemple restant inchangé. Les exemples font partie de l’atelier : ils fonctionnent hors connexion, ne sont pas touchés par « Tout effacer » et n’entrent pas dans les sauvegardes. Avant la copie ou le téléchargement du courriel, le contrôle signale les textes d’exemple restés tels quels, les liens de démonstration et « Votre service » : les remplacer avant l’envoi.
2. Modifier le nom de la newsletter et l’objet du courriel. L’objet est conservé dans le fichier de travail ; le reporter dans la messagerie lors de la reprise. Si l’objet reste vide, le nom de la newsletter devient le titre du HTML exporté et apparaît dans son onglet ; aucun objet de messagerie n’est rempli automatiquement.
3. Sélectionner un bloc dans la liste, puis modifier ses textes, liens et alternatives. Les liens doivent être des URL HTTPS complètes ; les pieds de page acceptent aussi une adresse `mailto:` avec un objet facultatif.
4. Dans « Ajouter un composant », rechercher une famille ou une variante puis l’ajouter. Les boutons du bloc permettent de le déplacer, de le dupliquer ou de le retirer au clavier. Après un retrait, « Annuler le retrait du bloc », sous le résumé de la composition, le rétablit à sa place avec ses textes, images et liens, sans effacer les saisies faites depuis. Seul le dernier retrait de chaque composition est conservé, en mémoire, jusqu’au retrait suivant dans cette composition ou à la fermeture de l’atelier.
5. Contrôler l’aperçu et l’indication « Newsletters enregistrées dans ce navigateur ».

Le catalogue conserve les structures et les styles du modèle de courriel épinglé. Les variantes encadrent la présentation ; aucun HTML libre n’est interprété. Le texte ressemblant à une balise reste du texte. Le lien source facultatif d’un bloc est conservé après duplication et dans les sorties HTML et texte.

La liste des blocs, le catalogue ouvert, les champs de texte et l’aperçu s’allongent dans la page. Utiliser le défilement normal de la page pour atteindre la fin du courriel. Depuis les champs, « Revenir au bloc sélectionné » rouvre sa liste et replace le focus sur le bloc, même lorsqu’un champ doit encore être corrigé. « Voir ce bloc dans l’aperçu », en tête des champs, fait défiler la page jusqu’au bloc et l’encadre ; « Revenir au champ », en bas de la fenêtre, ou la touche Échap, ramène au dernier champ quitté avec sa sélection. La zone technique d’import JSON reste compacte avec son défilement interne ; le dialogue de gestion des newsletters et la page SNUM gardent leur fonctionnement.

Pour personnaliser « Consulter la source », sélectionner le bloc, renseigner « Lien source facultatif du bloc », puis **« Intitulé du lien source »**, par exemple « Lire le dossier complet ». Un intitulé vide garde le texte par défaut. Sans URL, le lien est absent du courriel et l’intitulé reste disponible pour la prochaine saisie d’URL. Les liens déjà intégrés aux composants possèdent leurs propres champs de texte et d’adresse.

Pour les liens intégrés aux composants, le champ **« Intitulé du lien (obligatoire) »** doit contenir du texte. Une saisie vide est signalée et ne remplace pas la valeur enregistrée. Si un ancien fichier contient déjà des intitulés vides, son aperçu affiche les liens à renseigner sans les activer. La copie et le téléchargement HTML sélectionnent le premier champ à corriger. Corriger les champs progressivement ; l’export JSON de sauvegarde reste possible. Dans SNUM, le message indique le bloc et le champ : exporter le JSON puis l’importer dans le builder pour le corriger.

Dans l’atelier, **« Article sans vignette, avec lien »** figure dans la liste des composants,
juste après **« Article avec vignette et lien »**. Il ajoute ce même article,
vignette déjà retirée. Un article avec vignette et lien peut aussi devenir
**« Article sans vignette, avec lien »** avec le bouton « Retirer la vignette ». Le titre porte
directement son lien ; les autres textes restent éditables dans ce même bloc.
Charger une nouvelle vignette rétablit la présentation avec vignette.

De même, **« Article sans vignette »** suit **« Article avec vignette »** dans la liste
et ajoute cet article vignette déjà retirée. Un article avec vignette peut aussi
le devenir avec le bouton « Retirer la vignette », que l’image vienne de
l’ordinateur ou d’une adresse en ligne. Son titre reste sans lien ; surtitre,
auteur, date et lien source facultatif sont conservés. Charger une nouvelle
vignette rétablit la présentation avec vignette.

Le composant **« Gestion des abonnements »** accepte deux liens supplémentaires
avec « Ajouter un lien ». Ils suivent le premier lien, séparés par une barre
verticale, avec le cadre, la police et la couleur du pied de page du catalogue.
Les actions sont regroupées sur une ligne lorsque l’espace le permet et
reviennent à la ligne sur petit écran, y compris avec un intitulé long. Les
adresses et intitulés se règlent séparément ; retirer le dernier lien
supplémentaire rétablit le rendu initial. Un intitulé vide bloque la copie et
le téléchargement HTML.

Ces variantes sont prises en charge par cette version de l’atelier. Conserver
l’export JSON avec les compositions concernées : une ancienne version peut
refuser ces nouveaux cas à l’import.

## Gérer Mes newsletters

Chaque entrée de l’accueil est une newsletter indépendante, par exemple « Lettre du service — octobre ». Son titre ouvre l’éditeur ; « Retour à Mes newsletters » revient à la liste après la fin de la sauvegarde en cours ; si elle a échoué, le travail reste en mémoire. « Reprendre » ouvre la newsletter ouverte. Un rechargement du programme revient à l’accueil en conservant vos newsletters.

Les actions d’une entrée visent cette entrée, même si une autre composition est active :

- « Renommer » change son nom de travail ; son objet reste conservé.
- « Dupliquer » crée une copie indépendante avec ses blocs et images.
- « Exporter » télécharge cette composition JSON avec ses images.
- « Supprimer » demande confirmation ; annuler laisse la composition intacte. Si la dernière entrée est retirée, une nouvelle composition avec les six blocs de départ est créée pour poursuivre.

« Tout effacer », en bas de l’accueil dans « Repartir de zéro », supprime toutes les newsletters, modèles et identités de ce navigateur et ramène l’atelier à l’état d’une première ouverture. La fenêtre de confirmation propose d’exporter d’abord vos newsletters. Rien n’est récupérable ensuite dans l’atelier, pas même par « Restaurer l’état précédent ». L’atelier installé et son fonctionnement hors connexion sont conservés.

Le cache web conserve le programme, tandis que le stockage du navigateur conserve vos newsletters. **Changer d’édition ne nécessite aucun nettoyage du cache.** Pour transporter ou sauvegarder les newsletters, utiliser « Exporter Mes newsletters » dans « Sauvegarde et import », disponible depuis l’accueil et l’éditeur. Vos newsletters restent propres au navigateur et à son origine ; elle n’est pas synchronisée entre postes.

## Images et identité du service

Chaque champ image offre deux sources : « Depuis mon ordinateur » conserve le fonctionnement local, et « Depuis une adresse en ligne » accepte une URL HTTPS directe sans identifiants. Saisir l’adresse puis « Appliquer l’adresse » (ou Entrée). La saisie seule ne lance aucune requête et reste un brouillon qui empêche copie/export tant qu’elle n’est pas appliquée ou annulée en revenant au mode local. Une réponse qui arrive après une autre saisie ne remplace pas la source.

Le contrôle constate seulement le chargement et les dimensions dans ce navigateur. Il ne démontre ni le type MIME, ni le poids distant, ni la disponibilité future, ni la réception en messagerie. Une erreur laisse la source enregistrée inchangée ; certaines causes (authentification, redirection, réseau, ressource non-image) ne sont pas distinguables ici. L’adresse, pas l’image téléchargée, est conservée dans les exports et la copie. Le fichier local antérieur reste conservé : choisir de nouveau « Depuis mon ordinateur » le rétablit sans recompression.

L’hébergeur reçoit des requêtes lors de l’application et de l’affichage, y compris après import et ouverture d’une composition. L’atelier demande de ne pas envoyer de référent ; il ne sert pas de mandataire et n’archive pas ces images dans son service hors connexion. Le cache ordinaire du navigateur peut intervenir. Préférer un hébergement stable et autorisé ; une URL privée, temporaire ou dépendante d’une session peut échouer chez les destinataires. Les messageries peuvent bloquer ou récupérer elles-mêmes les images. Aucun hébergement n’est fourni par l’atelier. Si le fichier distant change ou disparaît à la même adresse, les anciens courriels qui la référencent peuvent changer ou perdre cette image : une URL n’est pas une archive.

Les fichiers avec références distantes portent la version 2 ; les anciennes versions du builder les refusent explicitement. Les fichiers entièrement locaux restent en version 1. Conserver une copie locale pour un usage hors connexion ; un fichier avec URL ne devient pas autonome. La réception Outlook/Mélissa dans ce mode reste **NOT_EXECUTED** (#13/#52).

Charger les logos et visuels depuis des fichiers locaux PNG, JPEG, GIF ou WebP. Ils sont incorporés dans le fichier de travail et le HTML. Attendre la fin du chargement avant un export. Renseigner une alternative pour une image porteuse d’information ; une image décorative peut avoir une alternative vide.

Une nouvelle image locale est réduite dans le navigateur, sans envoi ni service extérieur. Sa largeur passe au plus à deux fois sa largeur d’affichage, c’est-à-dire la plus grande largeur que le gabarit lui donne sur ordinateur ou sur mobile, dans la limite de 1 200 pixels ; la hauteur reste proportionnelle et une image plus étroite n’est pas agrandie. Une image opaque est enregistrée en JPEG de qualité 0,82, une image avec transparence en PNG ; un WebP est toujours converti. Un GIF animé est gardé tel quel jusqu’à 1 Mio et refusé au-delà. Au-delà de 300 Kio après compression, un avertissement s’affiche avec le poids obtenu. Le fichier choisi reste limité à 10 Mio, 8192 pixels par côté et 16 777 216 pixels au total. L’aide de chaque champ d’image rappelle ces valeurs et la largeur retenue. Les images déjà présentes dans la bibliothèque ou dans un fichier de travail importé ne sont jamais recompressées.

Certains en-têtes comportent deux images, pour les modes clair et sombre : personnaliser les deux emplacements. Les valeurs de démonstration et liens `exemple.invalid` doivent être remplacés avant tout usage réel.

« Identités de service » enregistre les en-têtes et pieds de page de la composition active, avec leurs images et textes. « Appliquer » remplace les en-têtes et pieds de la composition choisie et conserve son contenu central. Si l’un des blocs remplacés ne porte plus les valeurs initiales de son composant (textes, images, liens, source ou liens supplémentaires), une confirmation liste ces blocs avant tout remplacement ; « Annuler » laisse la composition inchangée. Chaque application est une copie : modifier une composition ne met pas à jour les autres.

## Modèles et sauvegarde

« Mes modèles » enregistre une copie réutilisable de la composition. Créer depuis un modèle ajoute une nouvelle composition indépendante. Retirer un modèle ou une identité laisse intactes les compositions déjà créées depuis cet élément.

L’enregistrement est automatique dans le navigateur. « Enregistrer maintenant dans ce navigateur » permet de réessayer après une erreur temporaire. Une sauvegarde désigne un fichier exporté. Mes newsletters regroupe les newsletters, modèles et identités ; rien n’est synchronisé entre postes, navigateurs ou origines.

Sous l’indicateur de sauvegarde, un encart rappelle où sont les données (« dans ce navigateur, sur ce poste »), la date du dernier export complet proposé et l’engagement du navigateur à les conserver. Seul « Exporter Mes newsletters » date l’export ; l’export d’une newsletter seule ou un export de secours ne le date pas. Le navigateur ne confirme pas qu’un téléchargement a abouti : l’encart parle d’export « proposé ». Après 7 jours de modifications sans export complet, un rappel propose d’exporter ; ouvrir une newsletter n’est pas une modification. À la première modification enregistrée, l’atelier demande au navigateur une conservation durable : selon sa réponse, l’encart indique qu’il s’engage à conserver les données, qu’il peut les effacer s’il manque d’espace (exporter alors régulièrement), que la demande n’est pas possible ou qu’elle a échoué. « Tout effacer » efface aussi la date ; « Restaurer une sauvegarde » la conserve et remet le rappel à zéro.

Dans « Sauvegarde et import » :

- « Exporter la newsletter ouverte » produit un fichier de travail JSON avec ses images.
- « Exporter Mes newsletters » transporte l’ensemble, modèles et identités compris.
- Importer un fichier ajoute ses éléments aux éléments existants, avec de nouveaux identifiants. Un fichier du prototype est converti en composition de l’atelier.
- « Restaurer une sauvegarde » remplace toutes les newsletters, modèles et identités par ceux d’une sauvegarde exportée, après confirmation. La fenêtre propose d’exporter d’abord vos newsletters actuelles : c’est la seule façon de les garder. « Restaurer l’état précédent » ne les rend que jusqu’au prochain enregistrement, automatique ou manuel, y compris « Enregistrer maintenant » ou l’ouverture d’une autre newsletter. Une newsletter seule, des données enregistrées brutes ou un fichier d’un autre catalogue sont refusés sans rien changer. En cas d’échec d’écriture, vos newsletters actuelles restent affichées et enregistrées.

Le HTML téléchargé est une sortie pour la messagerie ; conserver aussi le JSON pour reprendre l’édition. L’import ne reconstruit pas une composition à partir d’un HTML arbitraire.

## Importer du JSON générique

Dans « Importer du JSON », coller une newsletter ou une sauvegarde, puis choisir « Ajouter à Mes newsletters ». Le téléchargement d’un exemple fournit une newsletter valide sans modifier le travail courant. Le même format est accepté par l’import de fichier.

Le [format générique](FORMAT-JSON.md) décrit les blocs et leurs champs ; son schéma et ses exemples servent à préparer du contenu depuis un autre outil. Un paquet métier brut n’est pas une composition et doit être converti auparavant.

## Collecte SNUM dans sa page dédiée

Ouvrir [snum.html](../app/distribution/snum.html) par double-clic, coller le paquet JSON V519 ou le bloc complet de Collecte, puis « Convertir et afficher l’aperçu ». La page fonctionne dès sa première ouverture hors connexion. Elle suit le format de la revue de presse (#222) : en-tête, titre « Revue de presse », ligne « L’essentiel de l’actualité · date » et introduction fixe, puis les rubriques non vides dans l’ordre du courriel, numérotées, avec un bloc « Article sans vignette, avec lien » par article. Les onze rubriques, dans cet ordre : Intelligence artificielle (IA) ; Administration électronique ; DSI, méthode, métier ; Économie numérique ; Infrastructure, réseaux ; Sécurité informatique ; Applications et développement ; Droit, informatique et libertés ; Achat public ; Ressources humaines et nominations ; Vie de Bercy. Une collecte archivée à cinq thématiques reste convertible : sa thématique « Numérique » vient après les onze. Le titre de l’article est son lien ; suivent « source, JJ/MM/AAAA » puis la ligne à retenir. Le fait, l’intérêt SNUM, les mots-clés et la mention « Essentiel » restent dans le paquet. Le courriel se termine par la signature de l’équipe, puis le pied Marianne, qui referme le cadre avec la mention de diffusion et le lien « Nous contacter », et enfin, sous le cadre, la gestion des abonnements. Les textes et les trois liens mailto sont ceux du courriel réel de la revue de presse du SNUM, sans autre lien. L’objet suit la forme « Revue de presse du SNUM - <Jour> <J> <mois> <AAAA> ».

Le nom du service, la signature et les adresses de gestion des abonnements sont des valeurs fictives du dépôt public (« Service », `exemple.invalid`). Avant un envoi réel, importer la composition dans le builder, appliquer l’identité locale de l’équipe (en-tête et pieds de page) et corriger la signature à la main.

« Exporter la composition JSON » fournit le fichier à importer dans le builder pour poursuivre l’édition. La page propose aussi le téléchargement du HTML et la copie du courriel. Modifier la collecte désactive ces sorties jusqu’à une nouvelle conversion réussie ; l’aperçu précédent reste visible avec un avertissement.

Les remarques de collecte restent dans le paquet source, hors du courriel. Conserver ce paquet si elles doivent être reprises : cette page ne sauvegarde pas automatiquement la saisie. Le rendu est un assemblage des composants génériques de l’atelier, distinct du gabarit historique de newsletter.

## Récupérer le courriel

Le composant « Pré-en-tête masqué » (mail-00) n’apparaît pas dans le courriel : son texte est masqué par la technique usuelle des messageries et sert d’aperçu dans la boîte de réception. Quelle que soit la position du bloc dans la composition, le pré-en-tête est placé en tête du corps du courriel. Si la composition en contient plusieurs, seul le premier est utilisé et un avertissement le signale. L’affichage réel de l’aperçu en boîte de réception n’est pas vérifié. La copie par Chromium peut supprimer entièrement ce pré-en-tête, même s’il est présent dans le HTML produit par l’atelier ; le texte brut peut encore le contenir. Une relecture technique non assainie ne prouve pas ce qui est effectivement collé.

« Copier le courriel » écrit le HTML et une version texte dans le presse-papiers, si le navigateur l’autorise. Coller dans un nouveau message, reporter l’objet, vérifier les liens, les images et les variantes. Si la copie est refusée, « Télécharger le HTML » fournit le fichier autonome pour la reprise selon les possibilités du poste.

Pour Outlook, le chemin pris en charge est « Copier le courriel » puis Ctrl+V dans un nouveau message. La hauteur des images de largeur fixe et la plupart des adaptations au moteur de Word d’Outlook classique ne sont faites que par la copie. Un utilisateur qui se servait du fichier téléchargé comme papier à lettres dans Outlook classique y a vu les articles sans image décalés et le logo étiré.

Après la copie, l’atelier rappelle de **faire un envoi de test** et de vérifier les liens et les images.

Tant que le courriel reste sous le repère de 90 Kio, l’atelier n’affiche aucune information de poids. À partir de ce repère, un seul message s’affiche sous le bouton : « Courriel lourd : Gmail risque de n’en afficher qu’une partie », suivi d’un conseil pour alléger. Ce message est repris dans la fenêtre de vérification avant copie ou téléchargement, avec l’image ou le texte à alléger. Le détail technique est alors dans l’aide dépliable « Comprendre le poids du courriel et les repères ». Ce détail porte sur le **HTML préparé pour la copie**. Il donne les octets UTF-8 et les Kio (1 Kio = 1 024 octets), puis répartit exactement le total entre les styles de tête, les données d’images incorporées (URL `data:` et Base64 compris) et les textes, le balisage et les styles inline. Une image répétée compte à chaque occurrence, même s’il n’existe qu’un fichier distinct ; les variantes clair et sombre des logos sont voulues par le gabarit. Le calcul attend une pause de saisie et se refait à chaque copie. Le convertisseur SNUM conserve le même détail après conversion.

Les repères locaux restent 90 Kio (92 160 octets) et 102 Kio (104 448 octets) : ils ne bloquent jamais la copie, et le message visible est le même aux deux niveaux. L’aide précise aussi qu’avec Chromium, la copie peut supprimer le pré-en-tête et les variantes d’images masquées. Le repère des prestataires porte sur environ **102 000 octets de HTML reçu**, pas sur notre HTML local ; [AWeber précise cette unité](https://docs.aweber.com/message-editors/messages/why-is-my-message-clipped-in-gmail), [Mailchimp décrit la troncature](https://mailchimp.com/help/gmail-is-clipping-my-email/). Gmail ne publie pas de limite. La messagerie peut extraire les images dans des parties MIME et retirer des styles : le poids reçu n’est pas mesuré ici. Faites un envoi de test avant diffusion ; la réception Outlook/Mélissa reste à qualifier (#13/#52).

Le conseil suit la catégorie dominante : alléger les illustrations si les images dominent, **en conservant les logos de charte**, ou revoir les textes et le nombre de blocs si le reste du HTML domine. Le renvoi de confirmation désigne alors l’image incorporée la plus lourde ou le champ texte le plus long, sans prétendre mesurer le bloc le plus lourd. Le téléchargement nomme le **HTML préparé pour le téléchargement** et pèse son propre contenu : son poids peut différer de la copie. Les images existantes, la copie et les exports ne sont pas modifiés.

Le repère de 300 Kio dans l’aide de chaque image concerne le fichier binaire obtenu après préparation, et non le courriel. Son incorporation en Base64 augmente le poids et chaque occurrence s’ajoute au HTML local ; il n’y a donc aucune garantie qu’une image sous 300 Kio produise un courriel sous 90 ou 102 Kio.

Avant la copie ou le téléchargement du HTML, l’atelier contrôle la composition sans aucun accès au réseau. Une composition sans composant est refusée, comme un intitulé de lien manquant. Une composition saine se copie directement. Sinon, une fenêtre liste les points à vérifier, dans une liste fermée :

- lien vers un domaine de démonstration : `.invalid`, `.example`, `.test` ou `example.*` ;
- texte ou adresse de lien égal à la valeur par défaut du catalogue ;
- image d’illustration, vignette ou logo d’opérateur restés à l’image d’exemple du catalogue. Les logos Marianne fournis par le catalogue ne sont jamais signalés, pas plus qu’une image remplacée ou une vignette retirée ;
- poids au-delà de 90 Kio ;
- intitulé qui affiche un autre domaine que la destination réelle du lien ;
- caractère de contrôle bidirectionnel dans l’adresse ;
- domaine qui mélange plusieurs alphabets, par exemple des lettres cyrilliques et latines. Un domaine accentué écrit dans un seul alphabet, comme `société.fr`, n’est jamais signalé.

Chaque point propose « Aller au bloc », qui ferme la fenêtre et place le curseur dans le champ concerné. « Copier quand même » ou « Télécharger quand même » confirme pour cette seule sortie : la copie suivante refait le contrôle. « Annuler » ou Échap ne copie rien. À l’ouverture, le focus est placé sur le titre de la fenêtre, avant la liste. Le convertisseur SNUM ne propose pas ce contrôle.

Dans Gmail ou Mélissa, utiliser la rédaction enrichie du nouveau message. Cliquer dans le corps puis coller avec `⌘V` sur Mac ou `Ctrl+V` sur Windows. La copie sans mise en forme retire les tableaux, couleurs et images. Il faut copier depuis le bouton du builder, sans coller le code source HTML comme du texte. Ajouter le pied de page dans la composition avant la copie.

La copie ajoute des bornes de largeur pour les clients qui retirent les styles de tête ou figent les tableaux en pixels. Les groupes de contenu à deux colonnes utilisent alors des largeurs égales et gardent leur gouttière ; les filets décoratifs gardent leur épaisseur. L’export HTML et l’aperçu conservent les proportions du gabarit et ses modes clair/sombre, avec une adaptation accessible dérivée. Le HTML téléchargé ajoute ses propres bornes, sans effet tant que les styles de tête sont lus. Affiché sans ces styles dans un navigateur, comme le ferait une messagerie qui les retire, il tient dans une fenêtre étroite : une colonne qui porte une image de largeur fixe garde sa largeur et la colonne voisine se resserre, deux colonnes sans image fixe se partagent la place, et seul le logo pour fond clair s’affiche. Une messagerie qui ignore aussi la fonction CSS `min()` garde les largeurs fixes d’origine. Ce comportement n’est pas encore vérifié dans une messagerie. Les styles de tête, indications Office et variantes d’images masquées peuvent être retirés pendant la copie Chromium ; deux variantes d’images et le pré-en-tête ont disparu dans la recette du 28 octobre 2026. Cette observation sous Chromium ne qualifie pas Edge sous Windows. Une contre-épreuve Firefox natif visible a conservé ces éléments dans le presse-papiers système, sans prouver le rendu reçu. Contrôler le message reçu dans le client réellement utilisé.

Les images locales sont incorporées ; leur présence dans le fichier ne démontre pas leur conservation par Outlook ou Mélissa. La [recette opérateur](RECETTE-APPLICATION.md#recette-sur-le-poste-métier) vérifie le message reçu. Aucune connexion à une messagerie ni aucun envoi n’est automatisé.

## Erreurs et récupération

### Bibliothèque ancienne avec une adresse HTTPS abrégée (#193)

Une ancienne version acceptait des adresses comme `https:exemple.fr/page`, dont la destination peut dépendre du contexte de collage. Elles ne sont plus autorisées. Si une bibliothèque déjà enregistrée en contient, l’écran « Retrouver vos newsletters » présente ses compositions, modèles et identités avec leur contenu textuel, puis les champs concernés. Il ne remplace pas vos données par la composition de départ et ne devine pas la destination des liens.

1. Choisir **« Exporter une copie de diagnostic »** pour conserver le relevé exact lu au démarrage. Ce téléchargement ne contient pas les corrections en cours ; il reste attaché à l’original même si une autre fenêtre modifie ensuite le stockage.
2. Corriger chaque destination complète en `https://` après l’avoir vérifiée. Un lien source facultatif peut être retiré ; un lien requis doit être corrigé. Les règles existantes des liens `mailto` de pied de page restent applicables.
3. Choisir **« Restaurer les newsletters corrigées »**. Avant ce clic, aucune correction n’est enregistrée et aucune copie/export de courriel n’est autorisée. L’atelier valide toute la bibliothèque et conserve l’original comme état précédent dans la même transaction. Cet état précédent sera remplacé par la sauvegarde suivante : garder le téléchargement brut pour une conservation durable.

Si une autre fenêtre a enregistré la bibliothèque entre-temps, la récupération est refusée sans écraser son travail. Conserver la copie brute et les destinations choisies, puis recharger pour repartir des données courantes. Si une autre erreur que ces seules URL est présente, l’atelier conserve son refus habituel ; il ne tolère pas les formats inconnus, images invalides ou protocoles interdits.

Pour un **ancien fichier JSON importé**, l’import reste non destructif : un message indique les adresses et emplacements à corriger. Conserver le fichier original, travailler sur une copie, vérifier les destinations et remplacer uniquement les valeurs signalées par des adresses complètes. Réimporter ensuite la copie : l’import normal ajoute les compositions sans remplacer la bibliothèque courante. Un export brut du stockage est une enveloppe de diagnostic : son champ `library` contient la bibliothèque, mais l’enveloppe n’est pas directement importable.

### Autres erreurs

Un champ invalide est signalé et sa nouvelle valeur n’est pas enregistrée. Corriger ce champ ou utiliser « Annuler les champs invalides » avant de changer de composition ou d’exporter. Un import refusé conserve les compositions existantes.

Si la sauvegarde échoue, le travail reste en mémoire : exporter la bibliothèque avant de fermer. Le message nomme la cause (stockage indisponible, bibliothèque locale inaccessible, espace de stockage saturé ou autre fenêtre) et le bouton « Exporter les newsletters de cette fenêtre » le suit directement. Si une autre fenêtre a enregistré des changements, voir « Plusieurs fenêtres » ci-dessous.

Après un échec, l’accueil et l’éditeur restent accessibles : ces changements de vue conservent le travail en mémoire, sans l’enregistrer. Le rechargement et l’application d’une mise à jour restent refusés jusqu’à une sauvegarde réussie.

Un retour à l’accueil n’est refusé que pour un champ invalide ou un fichier en cours de lecture : les champs restent affichés. Corriger le champ signalé ou attendre la lecture en cours ; ne pas effacer les données du navigateur pour changer de newsletter.

Si le navigateur avertit lors d’une fermeture pendant la sauvegarde, annuler le départ et attendre l’indication de sauvegarde réussie avant de fermer à nouveau.

« Restaurer l’état précédent » relit la sauvegarde précédant la dernière écriture réussie ; ce n’est pas un historique illimité ni une annulation de chaque frappe. Exporter d’abord le travail à conserver. Si le navigateur a refusé l’ouverture de la bibliothèque au démarrage, « Restaurer l’état précédent » n’écrit rien : la page propose d’exporter le travail temporaire, puis de recharger l’atelier pour relire la bibliothèque enregistrée (aucun faux conflit de fenêtre, et le contrôle de conflit reste actif). « Exporter une copie de diagnostic » produit une copie de secours pour le diagnostic ; ce format brut n’est pas un fichier de composition importable.

Après une mise à jour de l’atelier qui ne change que la présentation du courriel, les newsletters enregistrées, les exports et les sauvegardes d’une version antérieure s’ouvrent normalement ; un message indique qu’ils ont été mis à jour vers le modèle courant. Une version ou un catalogue inconnu n’est pas réinterprété : conserver le fichier d’origine et demander une migration. Si la bibliothèque stockée ne peut pas être relue, l’atelier préserve le stockage existant ; le travail temporaire doit être exporté. Le message ne propose « Restaurer l’état précédent » que si une sauvegarde précédente lisible a été trouvée.

## Plusieurs fenêtres

Une seule fenêtre de l’atelier enregistre à la fois dans la bibliothèque de ce navigateur. Quand une autre fenêtre a enregistré entre-temps, ou a repris la main, cette fenêtre passe en lecture seule : un bandeau l’indique, la saisie est désactivée et rien n’y est plus enregistré. Le bandeau propose deux actions :

- « Exporter les newsletters de cette fenêtre » : le fichier contient le travail de cette fenêtre, y compris ses modifications non enregistrées ;
- « Reprendre la main » : l’atelier relit la bibliothèque enregistrée, la conserve telle quelle et y ajoute en copies les compositions, modèles et identités modifiés dans cette fenêtre, suffixés de l’heure, par exemple « Lettre d’octobre · copie à 14 h 32 ». Rien n’est fusionné ni remplacé : comparer les deux versions, puis supprimer celle qui ne sert plus. Une suppression faite dans cette fenêtre n’est pas reportée. L’autre fenêtre passe à son tour en lecture seule ; selon le navigateur, elle peut ne le découvrir qu’à sa prochaine modification.

Si l’enregistrement échoue pendant la reprise, rien n’est écrit : la fenêtre reste en lecture seule et son travail doit être exporté.

Après une mise à jour appliquée dans une autre fenêtre, ou si la bibliothèque a été enregistrée par une autre version de l’atelier, la fenêtre reste en lecture seule sans proposer la reprise : exporter la bibliothèque en mémoire, puis choisir « Recharger cette page ». Le rechargement est refusé tant qu’un travail non enregistré n’a pas été exporté. Après le rechargement, importer le fichier exporté pour retrouver ce travail en copies.

## Variante web et mises à jour

La variante web doit être ouverte depuis une origine HTTPS autorisée. Attendre « Version web · disponible hors connexion ». Le bouton d’installation n’apparaît que si le navigateur propose cette possibilité ; l’absence du bouton ne doit pas être interprétée comme une installation réussie. Sans bouton, une phrase sous l’en-tête propose le menu du navigateur ou l’atelier portable. Le lien « Télécharger l’atelier portable » enregistre le fichier `atelier-courriels-portable.html`, à ranger dans ses documents et à ouvrir dans le navigateur. Le portable n’est pas gardé dans le cache du site : la phrase à côté du lien rappelle que le téléchargement demande une connexion. L’aide repliable « Comprendre : installé, disponible hors connexion, sauvegardé » distingue ces trois états et donne l’état technique du cache.

Si une ressource ne peut pas être mise en cache, l’atelier le dit sous l’en-tête au lieu de rester sur « Ouverture de l’atelier… » : le hors connexion n’est jamais annoncé sans que le cache contienne toutes les ressources. Pour une première installation, le message renvoie à l’atelier portable, téléchargeable par le lien sous l’en-tête. Ses newsletters sont séparées de celles de la page web : exporter vos newsletters (bouton du message), puis les importer dans le fichier portable. Pour une mise à jour en échec, l’état affiche « Mise à jour reportée » ; la version précédente reste en place et n’est présentée comme disponible hors connexion que si son cache est complet. Les newsletters restent enregistrées dans le navigateur dans tous les cas.

Avant de quitter le réseau, éprouver la réouverture avec les contenus et images nécessaires. Le cache du programme et la bibliothèque de travail ont des fonctions distinctes. Effacer les données du navigateur peut retirer les deux.

Quand « Appliquer la mise à jour » apparaît, l’atelier exige une sauvegarde réussie avant son rechargement. Exporter auparavant la bibliothèque, surtout avant un changement de version. Le parcours humain d’installation et les règles du parc restent à qualifier.

Les liens dans les aperçus sont volontairement inactifs pour conserver leur isolation. Pour vérifier une destination, retrouver son adresse dans le champ du bloc ; contrôler ensuite les liens dans le message de recette reçu. Ne pas conclure d’un clic sans effet dans l’aperçu que le lien exporté est invalide.
