# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
J’ai choisi de partir de la maquette Figma fournie (charte « Naturel »), en mobile 360 px. J’ai relevé la charte : couleurs nommées par rôle (surface, texte, accent, bordure), polices Nunito (titres) et Nunito Sans (texte), espacements 4 à 64 px, rayons 4 à 999 px. En codant l’accueil, j’ai remarqué que les cartes n’ont pas un rayon de 24 px partout comme je le pensais : leurs coins sont asymétriques (32 px / 4 px).

## Le HTML
Les 8 pages (accueil, cours, 2 fiches, l'association, contact, mentions légales, 404) sont valides au W3C. J'ai choisi les balises selon le sens : nav + ol pour le fil d'Ariane (avec aria-current="page"), ol pour les étapes de la première séance, dl pour les infos pratiques d'un cours, figure + figcaption pour les photos, la vidéo, la citation et le plan, address pour les coordonnées, details + summary pour l'accordéon. Les formulaires reprennent ceux de mon R111 TP5 : label relié par for/id, le bon type de champ (email, tel, search), autocomplete, required. Difficulté : les descriptions de 5 photos dans CONTENU.md ne correspondaient pas aux images, j'ai réécrit les alt d'après les vraies photos. Même piège avec la vidéo : elle montre de l'escalade encordée, pas du bloc, j'ai corrigé la légende.

## Le CSS
Une seule feuille style.css, du général au particulier : variables (couleurs nommées par rôle, tailles en rem, espacements), bases, puis un bloc par composant et par page. Classes BEM en français (carte__titre, bouton--secondaire, page--erreur). Mise en page en Flexbox avec gap au lieu des marges. J'ai vérifié chaque page à 360 px à côté de la maquette Figma, puis fait un commit par page. Ce que j'ai retenu : changer une seule variable (--accent) change tous les boutons ; un modificateur BEM ne marche jamais seul, il complète la classe de base ; les balises address (italique) et fieldset (bordure) ont des styles par défaut qu'il faut enlever. Erreur corrigée : pour les vagues, j'avais inversé background-color (section du dessus) et color (section du dessous).

## Le défi de ma charte
Charte « Naturel », défi des formes organiques : image d'accroche et photo des fiches en arche (border-radius 156px 156px 8px 8px), petites arches dans la galerie (76 px), coins asymétriques 32/4 px sur les cartes, les filtres, les infos pratiques, la citation, les partenaires, la vidéo et le plan, et vagues SVG entre les sections (fill="currentColor"). Jeudi, j'ai vérifié le piège d'accessibilité de ce défi sur les 8 pages à 360 px : le contour de focus n'est pas coupé par overflow: hidden (dans les cartes, le padding de 16 px laisse la place au contour), aucun texte n'est coupé ni ne déborde quand on agrandit l'interligne et l'espacement des lettres (critère WCAG 1.4.12), et les vagues SVG sont décoratives donc en aria-hidden="true". Je n'utilise pas clip-path, donc rien n'est rogné.

## L’accessibilité
Contour visible au clavier (:focus-visible) sur les liens, boutons, champs et l'accordéon. Cibles de 48 px minimum (boutons, champs, menu). Bordure des champs bien contrastée. Page courante soulignée dans le menu, pas seulement en couleur. overflow-wrap: break-word pour le zoom 200 %. prefers-reduced-motion coupe les animations. Icônes décoratives en aria-hidden, logos des partenaires avec alt = leur nom. Vidéo sans lecture automatique, avec des sous-titres .vtt qui disent qu'elle est sans son et décrivent l'action.

## Le poids des pages
Photos converties en WebP (1280 px max, qualité 75) : 1 Mo pour les 11 photos au lieu de 4,3 Mo en JPG (l'accroche passe de 365 Ko à 64 Ko). width et height sur chaque image, et loading="lazy" sauf pour l'image d'accroche. Vidéo d'origine en 4K de 157 Mo (trop lourde pour GitHub, limite 100 Mo) réduite à 4,4 Mo en 1280 px, avec preload="none". Plan d'accès en WebP : 17 Ko au lieu de 69 Ko. CSS : 27 Ko, JS : 0,6 Ko.
Jeudi, j'ai supprimé les JPG d'origine du dossier medias : seuls les WebP sont utilisés, donc medias passe de 9,8 Mo à 5,5 Mo (les JPG restent dans l'historique Git).

## Le JavaScript
src/js/script.js reprend l'accordéon de mon R112 TP4 : details/summary marche sans JS, le script ferme seulement les autres blocs quand on en ouvre un. J'ai ajouté un if (accordeon) pour que le script ne plante pas sur les pages sans accordéon. Le menu n'a pas besoin de JS (popover du R112 TP2). Le carrousel des cours de l'accueil reprend mon R112 TP3 : en CSS, la liste défile de côté (flex, overflow-x et scroll-snap), et en JS, les boutons Précédent / Suivant la font défiler d'une carte avec scrollBy(). J'ai amélioré le code du TP : la largeur d'une carte est calculée au moment du clic (et pas une seule fois au chargement), le défilement n'est pas animé si la personne a demandé moins d'animations (prefers-reduced-motion), et les boutons sont grisés au début et à la fin avec aria-disabled (et pas disabled, qui ferait perdre le focus clavier). Les boutons ont l'attribut hidden dans le HTML et c'est le JS qui les affiche : sans JS, on peut quand même faire glisser les cartes. J'ai aussi corrigé les coquilles du TP (« 16px0 », « 1pxsolid »). Les filtres de cours.html marchent aussi en JS : chaque carte a des attributs data-public et data-niveau, le script cache (hidden) les cartes qui ne correspondent pas et met à jour le compteur (aria-live, pour que le lecteur d'écran l'annonce) ; sans JS, le formulaire recharge simplement la page.
La visionneuse des photos (ticket n° 3) est dans src/js/visionneuse.js, comme demandé par l'agence. Pour n'avoir qu'un seul dossier, j'ai aussi rangé script.js dans src/js/. Sans JS, chaque photo est un simple lien vers l'image. Avec JS, elle s'ouvre dans un <dialog> avec showModal() : le navigateur assombrit la page, ferme avec Échap et remet le focus sur la photo cliquée, donc on revient au même endroit. Précédente et Suivante font le tour des 3 photos (modulo %), et la légende ne s'affiche que si la photo a un figcaption.

## L’IA
- J’ai demandé à Claude de m’aider à résoudre mes problèmes d’export. Il m’a montré où cliquer à chaque étape. J’ai fait les manipulations et créé moi-même mes deux premiers commits.
- Claude a écrit le HTML de l’accueil à partir de ma maquette Figma et de `CONTENU.md`, en reprenant le menu `popover` de mon R112 TP2. J’ai relu le code, vérifié les chemins des images WebP et les icônes, puis testé la page dans le navigateur. Il me reste à valider le HTML au W3C et à préparer mon explication pour l’oral.
- Claude a écrit le HTML des mentions légales et de la page des cours à partir de `CONTENU.md` et `CREDITS.md`. Pour les filtres de `cours.html`, il a repris le formulaire `.filter` de mon R111 TP5 et ajouté `method="get"`, un `fieldset` et une `legend`.
- Pour les deux fiches de cours, Claude s’est appuyé sur `work.html` de mon R111 TP5. Je lui ai demandé de reprendre l’accordéon de mon R112 TP4, avec `details`, `summary` et mon script qui referme les autres panneaux. Il me reste à ajouter cet accordéon dans Figma.
- Claude a repéré cinq descriptions qui correspondaient mal aux photos. J’ai regardé les images et réécrit moi-même les cinq `alt` avec des détails plus précis.
- J’ai remarqué que la croix du menu ne tournait pas et j’ai demandé à Claude de modifier le CSS pour qu’elle tourne au survol.
- Mercredi après-midi, j’ai répondu à quatre questions de Claude sur les variables CSS, `:focus-visible`, les modificateurs BEM et les couleurs des vagues. J’avais inversé les couleurs de la vague. Après sa correction, j’ai retenu que `background-color` reprend le fond de la section du dessus et que `color` remplit le bas de la vague avec la couleur de la section du dessous.
- Claude a écrit le CSS des pages intérieures d’après les valeurs de Figma. J’ai testé la navigation au clavier, passé le CSS au validateur W3C et fait moi-même les commits page par page.
- J’ai choisi la vidéo sur Pexels. Je l'ai compressée avec FFmpeg, a écrit les sous-titres et a ajouté le fichier volumineux à `.gitignore`.
- Claude a dessiné les logos des partenaires en SVG à partir de la maquette. Pour le plan d’accès, j’ai fait la capture OpenStreetMap et il l’a intégrée avec un `alt`, une légende et le crédit.
- Jeudi matin, pour le ticket n° 2 (demande de Sarah Lopez), j'ai ajouté dans Figma les champs Âge, Jour souhaité et « A déjà grimpé » (boutons radio), puis le texte sur la séance d'essai. J'ai validé chaque étape avec Claude, puis il a codé la même chose dans contact.html (input number, select, fieldset + legend). J'ai fait le commit « closes #2 ».
- Claude a vérifié le piège d'accessibilité du défi sur les 8 pages (focus, espacement du texte, vagues décoratives) : il n'y avait rien à corriger.
- Claude a codé le carrousel de l'accueil à partir de mon R112 TP3, puis l'a reporté dans Figma, ainsi que l'accordéon des fiches, les logos des partenaires, l'image de la vidéo et le plan d'accès.
- Les commentaires dans le code (le texte gris que le navigateur ignore : `/* … */` en CSS, `<!-- … -->` en HTML, `//` en JavaScript) m'ont beaucoup aidé : ils expliquent ce que fait chaque ligne et d'où elle vient (quel TP), et grâce à eux je comprends beaucoup mieux mon code.
- Jeudi, j'ai demandé à Claude de relire tout le site et la maquette. Il a trouvé une contradiction (séance d'essai « offerte » sur l'accueil mais à 10 € dans la demande de la cliente), le « baudrier » qui n'a pas de sens en salle de bloc, les crochets [À compléter] restés dans les mentions légales de Figma et des filtres qui ne filtraient rien. Je lui ai demandé de tout corriger, dans le site et dans Figma.
- Ensuite, Claude a fait une 2e relecture puis une dernière vérification. Il a ajouté les filtres des cours en CSS avec `:has()` (ils marchent sans JavaScript), le favicon, le lien « Aller au contenu », les 2 cartes qui manquaient sur la page Cours de Figma et la description de la page 404. Il a aussi supprimé les JPG à ma demande. J'ai choisi de garder la vidéo actuelle, même si elle montre de l'escalade encordée, et j'ai validé les 8 pages au W3C moi-même.
- Vendredi, pour le ticket n° 3 (demande d'Antoine Mercier), je n'avais pas de TP sur la visionneuse

## À faire

### Contenus à fournir
- [x] Vidéo de L’association : la trouver sur Pexels (« bouldering gym climbing »), l’exporter légère, l’enregistrer en medias/seance-de-bloc.mp4.
- [x] Sous-titres de la vidéo : écrire medias/seance-de-bloc.vtt.
- [x] Crédit de la vidéo dans mentions-legales.html (« Vidéo : [auteur, Pexels] »).
- [x] Logos des 4 partenaires à dessiner (SVG), puis les mettre dans l-association.html avec un alt = nom du partenaire.
- [x] Plan d’accès de contact.html : une image à fournir (en .webp avec un alt) ; pour l’instant c’est un lien OpenStreetMap.
- [x] Hébergement dans mentions-legales.html : le site est sur Netlify, mentions mises à jour.
- [x] Compléter l’URL du site dans README.md dès la première mise en ligne (https://sae105alexandremonti.netlify.app/).

### Limites connues (pas de serveur)
- [ ] Le formulaire de contact a action="#" : sans serveur, il n'envoie rien. (La recherche de la page 404 passe maintenant par DuckDuckGo, limitée au site.) À brancher sur un service (par exemple Formspree) si le site est utilisé pour de vrai.
- [ ] Faire confirmer à la cliente : la séance d'essai à 10 € (l'accueil disait « offerte ») et le baudrier retiré de son texte (inutile en bloc).
- [ ] La vidéo de la page L'association montre de l'escalade encordée et non du bloc, faute de vidéo libre de droits adaptée. La légende (« Une séance d’escalade ») et les sous-titres décrivent bien ce qu'on voit, donc le texte reste juste. À remplacer si je trouve une vraie vidéo de bloc.

### Maquette Figma (elle reste la référence jusqu’au rendu)
- [x] Ajouter l’accordéon (« Ce qu’ils vont apprendre » / « À apporter ») sur les deux fiches de cours.
- [x] Reporter dans Figma toute autre modification faite dans le site.

### CSS (mercredi après-midi)
- [x] Remettre css/style.css (version de l’accueil) et le commiter.
- [x] Styler les nouvelles classes : fil d’Ariane, page, formulaires (filtres, contact), infos pratiques, accordéon, galerie, vidéo, citation, équipe, partenaires.
- [x] Page courante du menu soulignée (aria-current="page"), pas seulement par la couleur.

### Jeudi matin
- [x] Traiter la demande du client (ticket n° 2 sur mon dépôt) dans la maquette ET dans le site ; écrire « closes #2 » dans le message du commit.
- [x] Défi de la charte sur au moins une page, et vérifier son piège d’accessibilité (contour de focus coupé par overflow: hidden ou clip-path).
- [x] Carrousel de l’accueil (R112 TP3), en corrigeant les coquilles « 16px0 » et « 1pxsolid ».
- [x] Remplir les rubriques encore vides de ces notes (HTML, CSS, défi, accessibilité, poids, JavaScript).
- [x] Dernière vérification : les 8 pages sont valides au W3C (envoi par fichier, car le dépôt est privé), JPG supprimés, meta description ajoutée à la page 404.

### Vendredi
- [x] Ticket n° 3 : visionneuse des photos sur les deux fiches (site + état ouvert dans Figma), commit avec « closes #3 ».
