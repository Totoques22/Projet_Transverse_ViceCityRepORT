const listeCategorie = document.getElementById("categorie");
const listeSousCategorie = document.getElementById("sousCategorie");
const informationCategorie = document.getElementById("informationCategorie");

// Récupérer les données du référentiel grace a fetch
fetch("http://localhost:3000/api/referentiel")
    .then(response => {
        if (!response.ok) {
            throw new Error("Erreur lors de la récupération du référentiel");
        }

        return response.json();
    })
    .then(data => {
        console.log("Référentiel récupéré :", data);

        const categories = data.categories;

        // Remplir la liste des catégories
        categories.forEach(categorie => {
            const option = document.createElement("option");

            option.value = categorie.code;
            option.textContent = categorie.libelle;

            listeCategorie.appendChild(option);
        });

        //Partie sous-categorie
        // Détecter le changement de catégorie
        listeCategorie.addEventListener("change", function() {

            // Récupérer le code de la catégorie choisie
            const codeCategorie = listeCategorie.value;

            // Vider les anciennes sous-catégories
            listeSousCategorie.innerHTML = "";

            // Réinitialiser les informations
            informationCategorie.innerHTML = "";

            // Chercher la catégorie correspondante
            let categorieChoisie = null;
            categorieChoisie = categories.find(categorie =>
                categorie.code === codeCategorie
            );

            // Si aucune catégorie n'est choisie
            if (!categorieChoisie) {
                listeSousCategorie.disabled = true;
                listeSousCategorie.innerHTML =
                    '<option value="">Choisir d\'abord une catégorie</option>';
                return;
            }

            // Activer la liste des sous-catégories
            listeSousCategorie.disabled = false;

            // Ajouter une première option
            listeSousCategorie.innerHTML =
                '<option value="">Choisir une sous-catégorie</option>';

            // Ajouter les sous-catégories correspondantes
            categorieChoisie.sousCategories.forEach(sousCategorie => {

                const option = document.createElement("option");

                option.value = sousCategorie.code;
                option.textContent = sousCategorie.libelle;

                listeSousCategorie.appendChild(option);
            });

        });
        //Ne gere actuellment pas les saisons

    })
    .catch(erreur => {
        console.error("Erreur :", erreur);
        listeCategorie.innerHTML = '<option value="">Impossible de charger les catégories</option>';
    });