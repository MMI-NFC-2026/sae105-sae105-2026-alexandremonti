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
