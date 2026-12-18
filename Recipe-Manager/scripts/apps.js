let msg1 = document.getElementById('dialogMsg1');
let msg2 = document.getElementById('dialogMsg2');

// Add Recipe Form
function showPage(area, num){
area.querySelectorAll('.modal-page').forEach(form => {
    form.classList.toggle('d-none', form.dataset.page !== String(num))
  })
}

document.querySelectorAll('.step').forEach(btn => {btn.addEventListener("click", () => {
  const btnChooser = btn.closest('dialog');
  showPage(btnChooser, btn.dataset.step)})});

document.querySelectorAll('#addRecipeDialog').forEach(box => {
  box.addEventListener("close", () => { 
    showPage(box, 0);
    resetIngredientsForm();
  })
});

document.querySelectorAll('#editRecipeDialog').forEach(box => {
  box.addEventListener("close", () => { 
    showPage(box, 0);
    resetIngredientsForm();
  })
});

// close dialog
function closeDialog(dialog){
  dialog.close();
}

// add ingredient
function addIngredient(qty, unit, title, msg){
  const itemQty = Number(qty);
  const itemUnit = unit;
  const itemName = title;

  if (itemName === ""){
    msg.textContent = "Name of ingredient needed.";
    return false;
  } else if (Number.isNaN(itemQty) || itemQty <= 0){
    msg.textContent = "Measurement needed.";
    return false
  } else {
    ingredientsList.push({qty: itemQty, unit: itemUnit, name: itemName});
    msg.textContent = "Ingredient added.";
    return true;
  }
}

// reset ingredients form
const resetIngredientsForm = () => {
  const dialog = document.getElementById('addRecipeDialog');
  const directions = document.getElementById("recipeDirections");
  const notes = document.getElementById("recipeNotes");
  document.getElementById("finalAlerts").textContent = "";
  document.getElementById("finalEditAlerts").textContent = "";
  
  showPage(dialog, 0);
  
  const inputs = document.querySelectorAll('.dialog input');
  inputs.forEach(fields => {
    fields.value = "";
  })

  msg1.textContent = "";
  msg2.textContent = "";
  directions.value = "";
  notes.value = "";

  ingredientsList = [];
}

function clearTabs(){
  const overview = document.getElementById("recipe-overview");
  overview.textContent = "";
  const ingredients = document.getElementById("recipe-ingredients");
  ingredients.textContent = "";
  const steps = document.getElementById("recipe-steps");
  steps.textContent = "";
  const notes = document.getElementById("recipe-notes");
  notes.textContent = "";
}

function displayRecipe(recipes){
  if(!recipes) return;

  selectedId = String(recipes.id);
  const overview = document.getElementById("recipe-overview");
  const steps = document.getElementById("recipe-steps");
  const notes = document.getElementById("recipe-notes");
  clearTabs();

  const difficultyLevels = ["","Very Easy", "Easy", "Moderate", "Hard", "Very Hard"];
  const difficultyText = difficultyLevels[recipes.difficulty];
  const p6 = document.createElement("p");
  p6.textContent = "Difficulty: " + difficultyText;

  if (recipes.image){
    const img = document.createElement("img");
    img.src = recipes.image;
    img.alt = recipes.name;

    overview.append(img)
  }

  const h3 = document.createElement("h3");
  h3.textContent = recipes.name;
  const p3 = document.createElement("p");
  p3.textContent = "Cook time: " + recipes.time;
  const p4 = document.createElement("p");
  p4.textContent = "Cook temp: " + recipes.temp;
  const p5 = document.createElement("p");
  p5.textContent = "Servings: " + recipes.servings;
  overview.append(h3, p6, p3, p4, p5);

  currentRecipe = recipes;
  multiplier = 1;

  const fullScale = document.getElementById("full-meas-btn");
  document.querySelectorAll("#recipe-meas-btns button").forEach((b) => b.classList.remove("active"));
  fullScale.classList.add("active");

  buildIngredients(currentRecipe, multiplier);

   const ol = document.createElement("ol");
  recipes.directions.forEach((step) => {
    const li = document.createElement("li");
    li.textContent = step;
    ol.append(li);
  })
 steps.append(ol);
  
  const p2 = document.createElement("p");
  
  if(recipes.notes === ""){
    p2.textContent = "No notes.";
  } else {
    p2.textContent = recipes.notes;
  }
  notes.append(p2);
}

function buildIngredients(current, scale){
  const ingredients = document.getElementById("recipe-ingredients");
  ingredients.textContent = "";

  const ul = document.createElement("ul");

  current.ingredients.forEach((item) => {
    const scaled = Math.round(item.qty * scale * 100) / 100;
    const addins = [scaled, item.unit, item.name].join(" ");
    const li = document.createElement("li");
    li.textContent = addins;
    ul.append(li);
  })
  ingredients.append(ul);
}

function blockEnter(e){
  
  if (e.key !== "Enter") return;

  const element = e.target.tagName;

  if(element === "INPUT"){
    e.preventDefault();
  }
}

function filterSearch(list, search){
  const trimmedSearch = search.trim().toLowerCase();
  return list.filter(recipe => recipe.name.toLowerCase().includes(trimmedSearch));
}

const listRecipes = (list = savedRecipes.recipes) => {
  let displayList = document.getElementById("currRecipeList");
  displayList.textContent = "";

  if (list.length === 0) {
    displayList.textContent = "No recipes yet.";
    return;
  }

  list.forEach((recipeSet) => {
    const namePara = document.createElement("p");
    namePara.classList.add("recipeSet");
    namePara.textContent = recipeSet.name;
    namePara.dataset.id = recipeSet.id;
    
    displayList.append(namePara);
  })
}