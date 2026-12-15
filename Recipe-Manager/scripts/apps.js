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
  // const dialogWindow = document.getElementById("addRecipeDialog");
  dialog.close();
}

// add ingredient
function addIngredient(id1, id2, msg){
  const ingredientName = id1;
  const ingredientAmt = id2;

  if (ingredientName === ""){
    msg.textContent = "Name of ingredient needed.";
    return false;
  } else if (ingredientAmt === ""){
    msg.textContent = "Measurement needed.";
    return false
  } else {
    ingredientsList.push({ingredient: ingredientName, amount: ingredientAmt});
    msg.textContent = "Ingredient added.";
    return true;
  }
}

// reset ingredients form
const resetIngredientsForm = () => {
  const dialog = document.getElementById('addRecipeDialog');
  const directions = document.getElementById("recipeDirections");
  const notes = document.getElementById("recipeNotes");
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

function displayRecipe(recipe){
  if(!recipe) return;

  const overview = document.getElementById("recipe-overview");
  const ingredients = document.getElementById("recipe-ingredients");
  const steps = document.getElementById("recipe-steps");
  const notes = document.getElementById("recipe-notes");
  clearTabs();

  const h3 = document.createElement("h3");
  h3.textContent = recipe.name;
  const p3 = document.createElement("p");
  p3.textContent = "Cook time: " + recipe.time;
  const p4 = document.createElement("p");
  p4.textContent = "Cook temp: " + recipe.temp;
  overview.append(h3, p3, p4);

  const ul = document.createElement("ul");
  recipe.ingredients.forEach((list) => {
    const li = document.createElement("li");
    li.textContent = list.ingredient + ": " + list.amount;
    ul.append(li);
  })
  ingredients.append(ul);

  const p1 = document.createElement("p");
  p1.textContent = recipe.directions;
  steps.append(p1);
  
  const p2 = document.createElement("p");
  
  if(recipe.notes === ""){
    p2.textContent = "No notes.";
  } else {
    p2.textContent = recipe.notes;
  }
  notes.append(p2);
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

// Recipes as objects ??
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