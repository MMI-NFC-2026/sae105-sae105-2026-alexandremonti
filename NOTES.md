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
