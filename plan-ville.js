const API_URL = "http://localhost:3000/api";

// Récupération des signalements
async function chargerSignalements() {

    const liste = document.getElementById("liste-signalements");

    //Vider la variable du filtre
    let tousLesSignalements = [];

    try {

        // Appel de l'API
        const reponse = await fetch(API_URL + "/signalements");
        //test erreur
        console.log("Réponse du serveur :", reponse.status);
        if (!reponse.ok) {
            throw new Error("Erreur HTTP : " + reponse.status);
        }

        // Conversion de la réponse en JSON
        const resultat = await reponse.json();
        //test erreur
        console.log("Réponse complète de l'API :", resultat);
        console.log("Clés principales :", Object.keys(resultat));

        const signalements = resultat.donnees;

        //test nom variable 
        console.log("Premier signalement :", signalements[0]);
        console.log("Propriétés disponibles :", Object.keys(signalements[0]));

        console.log("Signalements récupérés :", signalements);
        // Récupération du tableau de signalements
        //const signalements = resultat.donnees.donnees;

        // Vider la liste
        liste.innerHTML = "";

        //Liste des signalements
         signalements.forEach(signalement => {
            const element = document.createElement("div");
            element.classList.add("signalement");

            const titre = document.createElement("h3");
            titre.textContent = signalement.reference;

            const categorie = document.createElement("p");
            categorie.textContent = "Catégorie : " + signalement.categorie;

            const description = document.createElement("p");
            description.textContent = "Description : " + signalement.description;

            const position = document.createElement("p");
            position.textContent = "Quartier : " + signalement.quartier;

            const statut = document.createElement("p");
            statut.textContent = "Statut : " + signalement.statut;

            element.appendChild(titre);
            element.appendChild(categorie);
            element.appendChild(description);
            element.appendChild(position);
            element.appendChild(statut);

            liste.appendChild(element);
        });

        // Aucun signalement
        if (signalements.length === 0) {
            liste.textContent = "Aucun signalement disponible.";
        }

    } catch (erreur) {
        console.error("Erreur lors du chargement :", erreur);
        liste.textContent = "Impossible de charger les signalements.";
    }
}

// Lancer le chargement au démarrage de la page
chargerSignalements();

document.getElementById("recherche-signalement").addEventListener("input", function() {

    const recherche = this.value.toLowerCase();

    const signalements = document.querySelectorAll(".signalement");

    signalements.forEach(signalement => {

        const contenu = signalement.textContent.toLowerCase();

        if (contenu.includes(recherche)) {
            signalement.style.display = "block";
        } else {
            signalement.style.display = "none";
        }

    });

});
