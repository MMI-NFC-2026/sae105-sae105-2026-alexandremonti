// *** ACCORDÉON *** (repris de mon R112 TP4)
// Quand on ouvre un bloc, on ferme les autres : un seul bloc ouvert à la fois.
const accordeon = document.querySelector(".accordeon");

// Ajout : on vérifie que la page contient un accordéon,
// car ce fichier pourra être chargé sur des pages qui n'en ont pas.
if (accordeon) {
  accordeon.querySelectorAll("summary").forEach((summary) => {
    summary.addEventListener("click", () => {
      accordeon.querySelectorAll("details").forEach((det) => {
        if (det !== summary.parentElement) {
          det.open = false;
        }
      });
    });
  });
}


// *** CARROUSEL *** (repris de mon R112 TP3)
// Les boutons font défiler la liste d'une carte avec scrollBy().
const carrousel = document.querySelector(".cartes--carrousel");

// Comme pour l'accordéon : on vérifie que la page a un carrousel
if (carrousel) {
  const commandes = document.querySelector(".carrousel__commandes");
  const boutonPrecedent = document.querySelector(".carrousel__bouton--precedent");
  const boutonSuivant = document.querySelector(".carrousel__bouton--suivant");

  // Le JS marche : on affiche les boutons (cachés avec hidden dans le HTML)
  commandes.hidden = false;

  // Si la personne a demandé moins d'animations, pas de défilement « smooth »
  const sansAnimation = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const comportement = sansAnimation ? "auto" : "smooth";

  // Largeur d'une carte + l'espace entre deux cartes.
  // Changement par rapport au TP3 : on la calcule au moment du clic,
  // pour qu'elle reste juste si on tourne le téléphone ou change la taille de la fenêtre.
  function largeurCarte() {
    const premiereCarte = carrousel.querySelector("li");
    const espace = parseFloat(getComputedStyle(carrousel).gap) || 0;
    return premiereCarte.clientWidth + espace;
  }

  boutonPrecedent.addEventListener("click", () => {
    carrousel.scrollBy({ left: -largeurCarte(), behavior: comportement });
  });

  boutonSuivant.addEventListener("click", () => {
    carrousel.scrollBy({ left: largeurCarte(), behavior: comportement });
  });

  // Ajout : on grise « Précédent » au début et « Suivant » à la fin.
  // aria-disabled plutôt que disabled : un bouton disabled perd le focus,
  // et la personne au clavier se retrouverait renvoyée en haut de la page.
  // (Au bout de la liste, scrollBy ne fait de toute façon plus rien.)
  function mettreAJourBoutons() {
    const fin = carrousel.scrollWidth - carrousel.clientWidth;
    boutonPrecedent.setAttribute("aria-disabled", carrousel.scrollLeft <= 1);
    boutonSuivant.setAttribute("aria-disabled", carrousel.scrollLeft >= fin - 1);
  }

  carrousel.addEventListener("scroll", mettreAJourBoutons);
  mettreAJourBoutons();
}


// *** FILTRES DES COURS *** (page cours.html)
// Sans JS, c'est le CSS (:has) qui cache les cartes dès qu'on change une liste.
// Le JS ajoute : le compteur à jour, et le filtrage sans recharger la page.
const filtres = document.querySelector(".filtres");

if (filtres) {
  const cartes = document.querySelectorAll(".cartes__item");
  const compteur = document.querySelector(".compteur");
  const listePublic = document.querySelector("#public");
  const listeNiveau = document.querySelector("#niveau");

  function filtrer() {
    const publicChoisi = listePublic.value;
    const niveauChoisi = listeNiveau.value;
    let nombre = 0;

    cartes.forEach((carte) => {
      // data-public peut contenir plusieurs mots (« ados adultes ») : split(" ") en fait une liste
      const bonPublic = publicChoisi === "tous" || carte.dataset.public.split(" ").includes(publicChoisi);
      const bonNiveau = niveauChoisi === "tous" || carte.dataset.niveau === niveauChoisi;
      const visible = bonPublic && bonNiveau;
      carte.hidden = !visible; // hidden : la carte disparaît (et le lecteur d'écran ne la lit plus)
      if (visible) {
        nombre++;
      }
    });

    // Le compteur s'adapte : « 1 cours », « 3 cours », ou aucun
    if (nombre === 0) {
      compteur.textContent = "Aucun cours ne correspond à ces choix.";
    } else {
      compteur.textContent = nombre + " cours cette saison";
    }
  }

  // Au clic sur « Filtrer » : on filtre au lieu de recharger la page,
  // et on met les choix dans l'adresse (pour pouvoir partager le lien)
  filtres.addEventListener("submit", (event) => {
    event.preventDefault();
    filtrer();
    const choix = new URLSearchParams(new FormData(filtres));
    history.replaceState(null, "", "?" + choix.toString());
  });

  // Le CSS filtre déjà dès qu'on change une liste (:has) : le JS met le compteur à jour en même temps
  listePublic.addEventListener("change", filtrer);
  listeNiveau.addEventListener("change", filtrer);

  // Si l'adresse contient déjà des choix (cours.html?public=enfants…), on les applique
  const adresse = new URLSearchParams(window.location.search);
  if (adresse.has("public")) listePublic.value = adresse.get("public");
  if (adresse.has("niveau")) listeNiveau.value = adresse.get("niveau");
  filtrer();
}
