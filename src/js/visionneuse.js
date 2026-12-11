// *** VISIONNEUSE DES PHOTOS *** (ticket n° 3 — interaction R112, comme le menu et le carrousel)
// On touche une photo de la fiche : elle s'ouvre en grand, par-dessus la page,
// avec « Précédente », « Suivante », « Fermer » et sa légende quand elle en a une.
//
// Pages où on la voit :
//   https://mmi-nfc-2026.github.io/sae105-sae105-2026-alexandremonti/petits-grimpeurs.html
//   https://mmi-nfc-2026.github.io/sae105-sae105-2026-alexandremonti/technique-lecture-bloc.html
// (adresse GitHub Pages habituelle d'un dépôt de l'organisation : à vérifier à la mise en ligne)
//
// Pas de TP « visionneuse » reçu : code écrit avec Claude (IA),
// dans le même style que mon carrousel (R112 TP3).

const visionneuse = document.querySelector(".visionneuse");

// On vérifie que la page a une visionneuse (comme pour l'accordéon et le carrousel)
if (visionneuse) {
  // Toutes les photos qui s'ouvrent en grand : la grande photo puis celles de la galerie.
  // [...] transforme la liste du querySelectorAll en vrai tableau (pour indexOf)
  const liens = [...document.querySelectorAll(".visionneuse__lien")];

  const image = visionneuse.querySelector(".visionneuse__image");
  const legende = visionneuse.querySelector(".visionneuse__legende");
  const compteur = visionneuse.querySelector(".visionneuse__compteur");
  const boutonPrecedent = visionneuse.querySelector(".visionneuse__bouton--precedent");
  const boutonSuivant = visionneuse.querySelector(".visionneuse__bouton--suivant");
  const boutonFermer = visionneuse.querySelector(".visionneuse__fermer");

  // Numéro de la photo affichée (0 = la première)
  let position = 0;

  // Affiche la photo n° « numero » dans la visionneuse
  function afficher(numero) {
    // % (modulo) : après la dernière photo on revient à la première, et inversement
    position = (numero + liens.length) % liens.length;

    const lien = liens[position];
    const miniature = lien.querySelector("img");

    // La photo en grand : l'adresse du lien, le même alt et les mêmes dimensions
    image.src = lien.href;
    image.alt = miniature.alt;
    image.width = miniature.getAttribute("width");
    image.height = miniature.getAttribute("height");

    // La légende : le figcaption de la photo s'il y en a un (la grande photo),
    // sinon rien, et on cache la zone (les photos de la galerie n'en ont pas)
    const figcaption = lien.closest("figure")?.querySelector("figcaption");
    legende.textContent = figcaption ? figcaption.textContent : "";
    legende.hidden = !figcaption;

    compteur.textContent = "Photo " + (position + 1) + " sur " + liens.length;
  }

  // Clic sur une photo : on ouvre la visionneuse au lieu de suivre le lien
  liens.forEach((lien, numero) => {
    lien.addEventListener("click", (event) => {
      event.preventDefault();
      afficher(numero);
      // showModal() : la fenêtre passe par-dessus la page, le reste n'est plus cliquable,
      // et Échap la referme (sans une ligne de JS en plus)
      visionneuse.showModal();
    });
  });

  boutonPrecedent.addEventListener("click", () => {
    afficher(position - 1);
  });

  boutonSuivant.addEventListener("click", () => {
    afficher(position + 1);
  });

  // close() : le navigateur remet le focus sur la photo cliquée,
  // donc on revient à la fiche au même endroit
  boutonFermer.addEventListener("click", () => {
    visionneuse.close();
  });

  // Bonus clavier : les flèches gauche et droite changent de photo
  visionneuse.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      afficher(position - 1);
    } else if (event.key === "ArrowRight") {
      afficher(position + 1);
    }
  });

  // Clic sur le fond sombre (pas sur la photo ni sur un bouton) : on referme aussi
  visionneuse.addEventListener("click", (event) => {
    if (event.target === visionneuse) {
      visionneuse.close();
    }
  });
}
