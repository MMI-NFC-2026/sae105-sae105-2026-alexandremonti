# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
J’ai choisi de partir de la maquette Figma fournie (charte « Naturel »), en mobile 360 px. J’ai relevé la charte : couleurs nommées par rôle (surface, texte, accent, bordure), polices Nunito (titres) et Nunito Sans (texte), espacements 4 à 64 px, rayons 4 à 999 px. En codant l’accueil, j’ai remarqué que les cartes n’ont pas un rayon de 24 px partout comme je le pensais : leurs coins sont asymétriques (32 px / 4 px).

## Le HTML

## Le CSS

## Le défi de ma charte

## L’accessibilité

## Le poids des pages

## Le JavaScript

## L’IA
- J’ai demandé à Claude de m’aider à résoudre mes problèmes d’export. Il m’a guidé étape par étape en me montrant où cliquer. J’ai suivi les étapes moi-même et j’ai créé deux commits dans mon dépôt.
- Accueil (index.html) : le HTML a été écrit par Claude (IA) à partir de ma maquette Figma et de CONTENU.md, en reprenant la structure du menu popover de mon R112 TP2. Je l'ai relu, j'ai vérifié les chemins des images WebP et les icônes, et je l'ai testé dans le navigateur. Ce qu'il me reste à faire moi-même : le valider au W3C et le comprendre assez pour l'expliquer à l'oral.
- Mentions légales et page des cours : HTML écrit par Claude à partir de CONTENU.md et CREDITS.md. Le formulaire de filtres de cours.html reprend le formulaire .filter de mon R111 TP5 (works.html) ; Claude a ajouté method="get", un fieldset et une legend.
- Fiches de cours (petits-grimpeurs.html, technique-lecture-bloc.html) : HTML écrit par Claude, sur le modèle de la page work.html de mon R111 TP5. L’IA n’avait pas prévu d’accordéon car il n’était pas dans la maquette : je lui ai demandé de reprendre celui de mon R112 TP4 (details + summary, et mon script qui ferme les autres blocs). Je dois encore l’ajouter dans Figma.
- Claude a remarqué que les descriptions de 5 photos dans CONTENU.md ne correspondaient pas aux images et a proposé des alt. J’ai regardé les photos et réécrit moi-même les 5 alt, plus précis que les siens.
- Je lui ai aussi fait corriger la croix du menu : avec la méthode de mon TP2 elle ne tournait pas, et je voulais une rotation au survol.

## À faire


### Contenus à fournir
- [ ] Vidéo de L’association : la trouver sur Pexels (« bouldering gym climbing »), l’exporter légère, l’enregistrer en medias/seance-de-bloc.mp4.
- [ ] Sous-titres de la vidéo : écrire medias/seance-de-bloc.vtt.
- [ ] Crédit de la vidéo dans mentions-legales.html (« Vidéo : [auteur, Pexels] »).
- [ ] Logos des 4 partenaires à dessiner (SVG), puis les mettre dans l-association.html avec un alt = nom du partenaire.
- [ ] Plan d’accès de contact.html : une image à fournir (en .webp avec un alt) ; pour l’instant c’est un lien OpenStreetMap.
- [ ] Hébergement dans mentions-legales.html : vérifier que c’est bien GitHub Pages, sinon mettre le vrai hébergeur.
- [ ] Compléter l’URL du site dans README.md dès la première mise en ligne.

### Maquette Figma (elle reste la référence jusqu’au rendu)
- [ ] Ajouter l’accordéon (« Ce qu’ils vont apprendre » / « À apporter ») sur les deux fiches de cours.
- [ ] Reporter dans Figma toute autre modification faite dans le site.

### CSS (mercredi après-midi)
- [ ] Remettre css/style.css (version de l’accueil) et le commiter.
- [ ] Styler les nouvelles classes : fil d’Ariane, page, formulaires (filtres, contact), infos pratiques, accordéon, galerie, vidéo, citation, équipe, partenaires.
- [ ] Page courante du menu soulignée (aria-current="page"), pas seulement par la couleur.

### Jeudi matin
- [ ] Traiter la demande du client (issue n° 1) dans la maquette ET dans le site ; écrire « closes #1 » dans le message du commit.
- [ ] Défi de la charte sur au moins une page, et vérifier son piège d’accessibilité (contour de focus coupé par overflow: hidden ou clip-path).
- [ ] Carrousel de l’accueil (R112 TP3), en corrigeant les coquilles « 16px0 » et « 1pxsolid ».
- [ ] Remplir les rubriques encore vides de ces notes (HTML, CSS, défi, accessibilité, poids, JavaScript).
