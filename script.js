// ==========================
// Classe RecipeManager
// ==========================
class recipeManager {
  constructor() {
    this.recipes = [];
  }

  // Méthode pour ajouter une recette
  addRecipe(recipe) {
    try {
      if (!(recipe instanceof Object)) {
        throw new Error("recipe n'est pas un objet");
      } else {
        for (let value of this.recipes) {
          if (recipe.name == value.name) {
            throw new Error("Les recettes ne doivent pas avoir le même nom");
          }
        }
        this.recipes.push(recipe);
        showToast(`Recette : '${recipe.name}' ajouté avec succès`, "success");
        return true;
      }
    } catch (e) {
      console.log(e.message);
    } finally {
      console.log("Opération addRecipe terminé");
    }
  }

  // Supprimer une recette par nom
  removeRecipe(name) {
    let remove = false;
    try {
      for (let value of this.recipes) {
        if (value.name == name) {
          switch (this.recipes.indexOf(value)) {
            case 0:
              this.recipes.shift();
              break;
            case this.recipes.length - 1:
              this.recipes.pop();
              break;
            default:
              this.recipes.splice(this.recipes.indexOf(value),1);
              showToast(`Recette : '${name}' supprimée avec succès`, "warning");
              remove = true;
          }
        }
      }
      if (remove == false) {
        showToast(`Erreur lors de la suppression de la recette : '${name}'`, "danger");
      }
    } catch (e) {
      console.log(e.message);
    } finally {
      console.log("Opération removeRecipe terminé");
    }
  }

  // Modifier une recette
  updateRecipe(ancienNom, name, newRecipe) {
    let update = false;
    try {
      if (!(newRecipe instanceof Object)) {
        throw new Error("recipe n'est pas un objet");
      } else {
        for (let value of this.recipes) {
          if (newRecipe.name == value.name && ancienNom != newRecipe.name) {
            console.log("hehe");
            showToast(`Les recettes ne doivent pas avoir le même nom`, "warning");
          }
          if (value.name == name) {
            this.recipes.splice(this.recipes.indexOf(value), 1, newRecipe);
            showToast(`Recette : '${name}' modifiée avec succès`, "success");
            return true;
          }
        }
        return update;
      }
    } catch (e) {
      console.log(e.message);
    } finally {
      console.log("Opération updateRecipe terminé");
    }
  }

  // Afficher toutes les recettes
  listRecipes() {
    recipeContainer.innerHTML = "";
    try {
      if (this.recipes.length == 0) {
        throw new Error("Aucune recette à afficher");
      } else {
        for (let value of this.recipes) {
          // affichage HTML
          updateHTML(value);
        }
        return true;
      }
    } catch (e) {
      console.log(e.message);
    } finally {
      console.log("opération listRexipes terminé");
    }
  }

  // Recherche par nom
  findByName(name) {
    let find = false;
    let toLower, toUpper;
    recipeContainer.innerHTML = "";
    try {
      if (this.recipes.length == 0) {
        throw new Error("Aucun élément à afficher");
      } else {
        for (let value of this.recipes) {
          toLower = value.name.toLowerCase();
          toUpper = value.name.toUpperCase();
          if (name != "") {
            if (toLower.includes(name) || toUpper.includes(name) || value.name.includes(name)) {
              // Affichage HTML
              updateHTML(value);
              console.log("Element trouvé");
              find = true;
            }
          }
        }
        if (name == "") {
          this.listRecipes();
        }
        if (find == false) {
          recipeContainer.innerHTML = "Element introuvable";
        }
        return find;
      }
    } catch (e) {
      throw e;
    } finally {
      console.log("Opération findByName terminé");
    }
  }

  // Filtrer par catégorie
  filterByCategory(category) {
    recipeContainer.innerHTML = "";
    let find = false;
    try {
      if (this.recipes.length == 0) {
        throw new Error("Aucun élément à afficher");
      } else {
        for (let value of this.recipes) {
          if (value.type == category) {
            // Affichage HTML
            updateHTML(value);
            console.log("Catégorie trouvé");
            console.log(value.type);
            find = true;
          }
        }
        if (find == false) {
          recipeContainer.innerHTML = "Element introuvable";
        }
        return find;
      }
    } catch (e) {
      throw e;
    } finally {
      console.log("Opération filterByCategory terminé");
    }
  }

  // Filtrer par ingrédient
  filterByIngredient(ingredient) {
    //...
  }
}

// ==========================
// Initialisation DOM
// ==========================

// Formulaire ajout
let form = document.getElementById("addForm");
let recipeTitle = document.querySelector(".recipeTitle");
let recipeDesc = document.querySelector(".recipeDesc");
let recipeDiffc = document.querySelector(".recipeDiffc");
let recipeType = document.querySelector(".recipeType");
let recipeIngr = document.querySelector(".recipeIngr");
let recipeStep = document.querySelector(".recipeStep");
let recipeTime = document.querySelector(".recipeTime");
let urlImg = document.querySelector(".urlImg");

// Formulaire modification
let modifForm = document.getElementById("modifForm");
let modifrecipeTitle = document.querySelector(".modifrecipeTitle");
let modifrecipeDesc = document.querySelector(".modifrecipeDesc");
let modifrecipeDiffc = document.querySelector(".modifrecipeDiffc");
let modifrecipeType = document.querySelector(".modifrecipeType");
let modifrecipeIngr = document.querySelector(".modifrecipeIngr");
let modifrecipeStep = document.querySelector(".modifrecipeStep");
let modifrecipeTime = document.querySelector(".modifrecipeTime");
let modifurlImg = document.querySelector(".modifurlImg");

// Conteneur des recettes
let recipeContainer = document.querySelector(".recipeContainer");

// Barre de recherche et filtre
let findNameInput = document.querySelector(".findNameInput");
let filterByType = document.getElementById("filter-type");

// Initialisation du manager
let rm = new recipeManager();

// ==========================
// Événements
// ==========================

// Ajouter une nouvelle recette
form.addEventListener("submit", function (e) {
  e.preventDefault();
  rm.addRecipe(
    createObject(
      recipeTitle.value,
      recipeDesc.value,
      recipeDiffc.value,
      recipeType.value,
      recipeIngr.value,
      recipeStep.value,
      recipeTime.value,
      urlImg.value
    )
  );
  rm.listRecipes();
});

// Supprimer une recette
function deleteRecipe(name) {
  rm.removeRecipe(name);
  rm.listRecipes();
}

// Modifier une recette
let currentRecipeName = null;

modifForm.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!currentRecipeName) return;

  let newRecipe = createObject(
    modifrecipeTitle.value,
    modifrecipeDesc.value,
    modifrecipeDiffc.value,
    modifrecipeType.value,
    modifrecipeIngr.value,
    modifrecipeStep.value,
    modifrecipeTime.value,
    modifurlImg.value
  );

  rm.updateRecipe(currentRecipeName, currentRecipeName, newRecipe);
  rm.listRecipes();

  const modalEl = document.getElementById("modifRecipeModal");
  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
  modal.hide();

  currentRecipeName = null;
});

// Pré-remplir le formulaire de modification et ouvrir le modal
function modifyRecipe(name) {
  currentRecipeName = name;

  const recipe = rm.recipes.find((r) => r.name === name);
  if (!recipe) return;

  modifrecipeTitle.value = recipe.name;
  modifrecipeDesc.value = recipe.desc;
  modifrecipeDiffc.value = recipe.diffc;
  modifrecipeType.value = recipe.type;
  modifrecipeIngr.value = recipe.ingr.join(",");
  modifrecipeStep.value = recipe.step.join(",");
  modifrecipeTime.value = recipe.time;

  const modalEl = document.getElementById("modifRecipeModal");
  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
  modal.show();
}

// Recherche en temps réel
findNameInput.addEventListener("input", function () {
  filterByType.value = "";
  rm.findByName(findNameInput.value);
});

// Filtrer par type
filterByType.addEventListener("change", function () {
  rm.filterByCategory(filterByType.value);
});

// ==========================
// Fonctions utilitaires
// ==========================

function createObject(title, description, difficulte, typeRecette, strIngredients, strEtapes, tempsPrep, urlImg) {
  let ingredients = stringToTab(strIngredients);
  let etapes = stringToTab(strEtapes);
  return {
    name: title,
    desc: description,
    diffc: difficulte,
    type: typeRecette,
    ingr: ingredients,
    step: etapes,
    time: tempsPrep,
    img: urlImg,
  };
}

function stringToTab(string) {
  let tab = [];
  let j = 0;
  for (let i = 0; i < string.length; i++) {
    if (string[i] == ",") {
      tab.push(string.substring(j, i));
      j = i + 1;
    } else if (i == string.length - 1) {
      tab.push(string.substring(j, i + 1));
    }
  }
  return tab;
}

function showToast(message, type = "success") {
  let toastEl = document.getElementById("liveToast");
  let toastBody = document.querySelector(".toast-body");
  toastEl.className = `toast align-items-center text-bg-${type}`;
  let toast = new bootstrap.Toast(toastEl);
  toastBody.textContent = message;
  toast.show();
}

function updateHTML(value) {
  let ingrLi = "";
  for (let ingr of value.ingr) {
    ingrLi += `<li class="text-start">${ingr}</li>`;
  }
  let etapesLi = "";
  for (let step of value.step) {
    etapesLi += `<li class="text-start">${step}</li>`;
  }
  const safeId = value.name.replace(/\s+/g, "_").replace(/[^\w-]/g, "");

  const img = new Image();
  img.src = value.img;
  img.alt = "image";
  let card;

  img.onload = () => {
    card = `<div class="card recipe-card">
      <!-- Dropdown menu -->
      <div class="dropdown position-absolute top-0 end-0 m-2">
        <button class="btn btn-sm btn-dark rounded-circle" id="dropdown${safeId}" data-bs-toggle="dropdown" aria-expanded="false">
          <i class="bi bi-three-dots-vertical"></i>
        </button>
        <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="dropdown${safeId}">
          <li><a class="dropdown-item text-warning" href="#" data-bs-toggle="modal" data-bs-target="#modifRecipeModal" onclick='modifyRecipe("${value.name}")'><i class="bi bi-pencil-square me-2"></i>Modifier la recette</a></li>
          <li><a class="dropdown-item text-danger" href="#" onclick='deleteRecipe("${value.name}")'><i class="bi bi-trash me-2"></i>Supprimer la recette</a></li>
        </ul>
      </div>
      <img src="${value.img}" alt="image" class="img${value.name}" loading="lazy">
      <div class="card-body">
        <h5 class="card-title text-white mb-1">${value.name}</h5>
        <p class="card-text text-secondary small">${value.desc}</p>
        <button class="btn btn-outline-light btn-sm mt-2 rounded-pill px-3" data-bs-toggle="collapse" data-bs-target="#recipe${rm.recipes.indexOf(value)}"><i class="bi bi-eye me-1"></i>Voir la recette</button>
        <div id="recipe${rm.recipes.indexOf(value)}" class="collapse mt-3">
          <div class="p-3 rounded-3" style="background-color: #111;">
            <h6 class="text-danger mb-2"><i class="bi bi-list-ul me-1"></i> Ingrédients :</h6>
            <ul class="text-secondary small mb-3 ps-3">${ingrLi}</ul>
            <h6 class="text-danger mb-2"><i class="bi bi-clipboard-check me-1"></i> Préparation :</h6>
            <ol class="text-secondary small ps-3">${etapesLi}</ol>
            <div class="mt-3 text-secondary small">⏱ <strong>Durée :</strong>${value.time} &nbsp; | &nbsp; 🍽 <strong>Difficulté :</strong>${value.diffc}</div>
          </div>
        </div>
      </div>
    </div>`;
    try { recipeContainer.insertAdjacentHTML("beforeend", card); } catch (err) { console.error("❌ ERREUR DOM à l’insertion de :", value.name, err); }
  };

  img.onerror = () => {
    card = `<div class="card recipe-card p-4">
      <!-- Dropdown menu -->
      <div class="dropdown position-absolute top-0 end-0 m-2">
        <button class="btn btn-sm btn-dark rounded-circle" id="dropdown${safeId}" data-bs-toggle="dropdown" aria-expanded="false">
          <i class="bi bi-three-dots-vertical"></i>
        </button>
        <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="dropdown${safeId}">
          <li><a class="dropdown-item text-warning" href="#" data-bs-toggle="modal" data-bs-target="#modifRecipeModal" onclick='modifyRecipe("${value.name}")'><i class="bi bi-pencil-square me-2"></i>Modifier la recette</a></li>
          <li><a class="dropdown-item text-danger" href="#" onclick='deleteRecipe("${value.name}")'><i class="bi bi-trash me-2"></i>Supprimer la recette</a></li>
        </ul>
      </div>
      <div class="card-body text-center">
        <h5 class="card-title text-white mb-3 fw-bold">${value.name}</h5>
        <button class="btn btn-outline-light btn-sm rounded-pill px-4 py-2" data-bs-toggle="collapse" data-bs-target="#recipe${rm.recipes.indexOf(value)}"><i class="bi bi-eye me-1"></i>Voir la recette</button>
        <div id="recipe${rm.recipes.indexOf(value)}" class="collapse mt-4">
          <div class="p-3 rounded-4" style="background-color: #111;">
            <h6 class="text-danger mb-2"><i class="bi bi-list-ul me-1"></i> Ingrédients :</h6>
            <ul class="text-secondary small mb-3 ps-3">${ingrLi}</ul>
            <h6 class="text-danger mb-2"><i class="bi bi-clipboard-check me-1"></i> Préparation :</h6>
            <ol class="text-secondary small ps-3">${etapesLi}</ol>
            <div class="mt-3 text-secondary small">⏱ <strong>Durée :</strong> ${value.time} &nbsp; | &nbsp; 🍽 <strong>Difficulté :</strong> ${value.diffc}</div>
          </div>
        </div>
      </div>
    </div>`;
    try { recipeContainer.insertAdjacentHTML("beforeend", card); } catch (err) { console.error("❌ ERREUR DOM à l’insertion de :", value.name, err); }
  };
}

// ==========================
// Pré-remplissage de recettes
// ==========================
const initialRecipes = [
  { name: "Spaghetti Bolognese", desc: "Un classique italien...", diffc: "Moyenne", type: "Plat peincipal", ingr: ["spaghetti","viande hachée","tomate","oignon","ail","huile d'olive","sel","poivre"], step: ["Cuire les spaghetti selon instructions","Faire revenir l'oignon et l'ail","Ajouter la viande et cuire","Ajouter la tomate et mijoter 20 min","Assaisonner et servir sur les spaghetti"], time: "40 min", img:"spaghetti.jpg"},
  { name: "Salade César", desc: "Salade fraîche...", diffc: "Facile", type: "Entrée", ingr: ["laitue romaine","poulet grillé","parmesan","croûtons","sauce César"], step: ["Laver et couper la laitue","Ajouter le poulet grillé tranché","Ajouter parmesan et croûtons","Verser la sauce et mélanger"], time: "15 min", img: "cesar.jpg"},
  { name: "Poulet au curry", desc: "Poulet tendre...", diffc: "Moyenne", type: "Plat principal", ingr: ["poulet","lait de coco","pâte de curry","oignon","ail","huile","sel","poivre"], step: ["Faire revenir l'oignon et l'ail","Ajouter le poulet et saisir","Ajouter le curry et le lait de coco","Mijoter 25 min","Servir avec riz"], time: "35 min", img: "poulet.jpg"},
  { name: "Tarte aux pommes", desc: "Tarte classique...", diffc: "Facile", type: "Dessert", ingr: ["pâte brisée","pommes","sucre","beurre","cannelle"], step: ["Préchauffer le four à 180°C","Étaler la pâte dans un moule","Couper les pommes et disposer sur la pâte","Saupoudrer de sucre et cannelle","Enfourner 30-35 min"], time: "50 min", img: "https://images.unsplash.com/photo-1606755962778-87cda5ed1c9b?auto=format&fit=crop&w=800&q=80"},
  { name: "Smoothie Banane Fraise", desc: "Boisson saine...", diffc: "Facile", type: "Boisson", ingr: ["banane","fraises","yaourt nature","miel","glace"], step: ["Couper les fruits","Mixer avec yaourt et miel","Ajouter glace si désiré","Servir frais"], time: "5 min", img: "smoothie.jpg"},
  { name: "Omelette aux champignons", desc: "Omelette moelleuse...", diffc: "Facile", type: "Plat principal", ingr: ["œufs","champignons","oignon","beurre","sel","poivre"], step: ["Faire revenir champignons et oignons","Battre les œufs et verser sur les champignons","Cuire doucement jusqu'à consistance désirée","Servir chaud"], time: "10 min", img: "omelette.jpg"},
  { name: "Guacamole", desc: "Purée d’avocat...", diffc: "Facile", type: "Entrée", ingr: ["avocat","tomate","oignon","citron","sel","poivre"], step: ["Écraser les avocats","Ajouter tomates et oignon hachés","Assaisonner avec citron, sel et poivre","Servir avec chips ou pain"], time: "10 min", img: "guacamole.jpg"},
  { name: "Brownie au chocolat", desc: "Brownie fondant...", diffc: "Moyenne", type: "Dessert", ingr: ["chocolat noir","beurre","sucre","œufs","farine"], step: ["Préchauffer le four à 180°C","Faire fondre chocolat et beurre","Ajouter sucre et œufs","Incorporer farine","Enfourner 25-30 min"], time: "40 min", img: "https://images.unsplash.com/photo-1599785209707-4f4a3d2db13d?auto=format&fit=crop&w=800&q=80"},
  { name: "Salade Grecque", desc: "Salade fraîche...", diffc: "Facile", type: "Entrée", ingr: ["tomate","concombre","feta","olive","oignon rouge","huile d'olive","origan"], step: ["Couper légumes et feta","Mélanger avec olives et oignon","Assaisonner avec huile et origan","Servir frais"], time: "10 min", img: "https://images.unsplash.com/photo-1617196032572-0c9eab2e6b6e?auto=format&fit=crop&w=800&q=80"},
  { name: "Pizza Margherita", desc: "Pizza italienne...", diffc: "Moyenne", type: "Plat principal", ingr: ["pâte à pizza","tomate","mozzarella","basilic","huile d'olive","sel"], step: ["Préchauffer le four à 220°C","Étaler la pâte","Ajouter sauce tomate et mozzarella","Enfourner 12-15 min","Ajouter basilic frais avant de servir"], time: "30 min", img: "pizzaMargherita.jpg"}
];

// Injection dans le manager
for (let value of initialRecipes) {
  rm.addRecipe(value);
}
rm.listRecipes();
