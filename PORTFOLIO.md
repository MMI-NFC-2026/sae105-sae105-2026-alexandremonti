# Portfolio de compétences — SAÉ 105

**Étudiant :** Alexandre MONTI  
**Formation :** BUT MMI 1 — Groupe B1  
**Année universitaire :** 2026-2027  
**Date :** 11 décembre 2026  
**Projet :** Dévers — Charte « Naturel »

## 1. Bilan personnel

Je suis satisfait du résultat de cette SAÉ et de ma progression en développement web. J'ai réussi à mobiliser les connaissances et les codes de mes anciens TP (menu, carrousel, accordéon, formulaire) pour produire un site complet de huit pages et répondre à deux demandes du client.

J'ai adapté et relu l'ensemble du code du projet, et je sais expliquer chaque partie grâce aux commentaires que j'ai conservés dans les fichiers. J'ai utilisé l'intelligence artificielle comme un outil d'accompagnement, comme indiqué dans la partie « L'IA » de mon `NOTES.md`.

J'ai également assuré la gestion du dépôt GitHub, les modifications de la maquette, les tests, la validation W3C des huit pages et la mise en ligne du site. J'ai réalisé moi-même l'ensemble des commits et pris les décisions nécessaires à l'avancement du projet (par exemple garder la séance d'essai à 10 €, ou conserver la vidéo actuelle en notant sa limite).

Le développement du site est terminé et celui-ci est accessible sur Netlify. La seule étape restante concerne le nom de domaine personnel, que je n'avais pas pu créer lors du cours prévu à cet effet. L'indisponibilité d'Infomaniak au moment du rendu m'a empêché de finaliser cette dernière étape.

## 2. Autoévaluation des apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 — Exploiter de manière autonome un environnement de développement efficace et productif | Fait seul | Utilisation autonome de GitHub Desktop, organisation du dépôt et réalisation de tous les commits. Commits `059f7d5` (« closes #2 »), `6ea5925` (« closes #3 ») et tag `rendu` sur `1ad7bad`. `.gitignore`, ligne 4 : exclusion de la vidéo d'origine de 157 Mo. |
| AC14.02 — Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Fait avec aide | `index.html`, lignes 70 à 97 : structure sémantique, image WebP et séparateur SVG décoratif. `NOTES.md`, lignes 11 à 18 : organisation du CSS, réutilisation des acquis des TP et prise en compte de l'accessibilité. Le CSS est la partie que j'ai le mieux comprise. |
| AC14.03 — Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide | `cours.html`, lignes 130 à 245 : attributs `data-public` et `data-niveau` utilisés pour filtrer les cours. `NOTES.md`, lignes 24 à 26 : réutilisation et adaptation des interactions JavaScript issues de mes anciens TP. |
| AC14.04 — Mettre en ligne une application Web en utilisant une solution d'hébergement standard | Fait seul | `README.md`, ligne 15 : adresse du site que j'ai déployé en reliant mon dépôt GitHub à Netlify. Le raccordement du nom de domaine personnel reste à finaliser. |

## 3. Développement d'une trace

### La réalisation des formes organiques en CSS

**Situation**

Mercredi après-midi, sur la page d'accueil (`index.html`), j'ai travaillé sur les formes organiques imposées par la charte « Naturel », notamment les séparateurs ondulés entre les sections et les coins asymétriques des cartes.

**Argumentation**

J'ai mobilisé les connaissances acquises durant mes anciens TP, notamment les variables CSS, la méthodologie BEM et les propriétés de mise en forme.
J'ai rencontré une difficulté concernant les couleurs des séparateurs ondulés, car j'avais inversé les propriétés `background-color` et `color`.
Avec l'aide de l'IA, j'ai compris l'origine de cette erreur et retenu le fonctionnement de ces deux propriétés : le fond reprend la couleur de la section du dessus, la vague celle de la section du dessous. Je pourrai reproduire cette technique lors de futurs projets.
Les vagues sont marquées `aria-hidden="true"`, car elles sont purement décoratives et n'ont pas à être lues par un lecteur d'écran.
Si je devais refaire ce travail, je testerais chaque composant indépendamment avant de l'intégrer à l'ensemble du site.

**Composante essentielle illustrée :** respecter les normes et les bonnes pratiques du Web, notamment en matière d'accessibilité.

**Preuves :** `index.html`, lignes 89 à 93 (séparateur ondulé), `css/style.css`, lignes 331 à 356 (`.vague--vers-…`), et `NOTES.md`, lignes 11 à 18 et ligne 35.

## 4. Perspectives de progression

Cette SAÉ m'a permis de prendre conscience de ma progression depuis le début de l'année. Je suis désormais capable de mobiliser les connaissances acquises dans plusieurs TP pour les appliquer à un projet web complet.

Je considère le CSS comme la compétence que j'ai le mieux comprise durant cette SAÉ. Je souhaite gagner en autonomie dans ce domaine et améliorer mes compétences en HTML et en JavaScript.

Mon objectif est de devenir progressivement capable de réaliser des projets web plus complexes en utilisant l'intelligence artificielle comme un outil complémentaire, plutôt que comme une solution systématique.
