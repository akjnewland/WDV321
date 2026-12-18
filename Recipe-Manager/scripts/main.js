let ingredientsList = [];
let selectedId = null;
let currentRecipe = null;
let multiplier = 1;

// Add Ingredients Buttons
document.getElementById('addIngredientBtn').addEventListener("click", () => {
  let ingredientName = document.getElementById('ingredientName');
  let trimmedIngredName = ingredientName.value.trim();
  let ingredientQty = document.getElementById('ingredientQty');
  let trimmedIngredQty = ingredientQty.value.trim();
  let ingredientUnit = document.getElementById("ingredientUnit").value;

  const allClear = addIngredient(trimmedIngredQty,ingredientUnit, trimmedIngredName, msg1);
  if (allClear){
    ingredientName.value = "";
    ingredientQty.value = "";
  }
});

document.getElementById('addIngredientBtn2').addEventListener("click", () => {
  let ingredientName = document.getElementById('editIngredientName');
  let trimmedIngredName = ingredientName.value.trim();
  let ingredientQty = document.getElementById('editIngredientQty');
  let trimmedIngredQty = ingredientQty.value.trim();
  let ingredientUnit = document.getElementById("editIngredientUnit").value;

  const allClear = addIngredient(trimmedIngredQty, ingredientUnit, trimmedIngredName, msg2);
  if (allClear){
    ingredientName.value = "";
    ingredientQty.value = "";
  }
});

// Scaling buttons
document.querySelectorAll("#recipe-meas-btns button").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!currentRecipe) return;
    multiplier = Number(btn.dataset.factor);
    document.querySelectorAll("#recipe-meas-btns button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    buildIngredients(currentRecipe, multiplier)
  })
})

// Form Keydown
document.getElementById("newRecipeForm").addEventListener("keydown", (e) => {
  blockEnter(e);
})

document.getElementById("editRecipeForm").addEventListener("keydown", (e) => {
  blockEnter(e);
})

// Form Submits
document.getElementById("newRecipeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  let ingredientsListDup = [...ingredientsList];

  const recipeName = document.getElementById("recipeName").value;
  const recipeImage = document.getElementById("recipeImage").value;
  const recipeDifficulty = Number(document.getElementById("recipeDifficulty").value);
  const recipeTime = document.getElementById("cookTime").value;
  const recipeTemp = document.getElementById("cookTemp").value;
  const recipeDirections = document.getElementById("recipeDirections").value;
  const splitDirections = recipeDirections.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s !== "");
  const recipeServings = Number(document.getElementById("recipeServings").value);
  const recipeNotes = document.getElementById("recipeNotes").value;

  const msg = document.getElementById("finalAlerts");
  msg.textContent = "";

  if (recipeName === ""){
    msg.textContent = "Please type the name of the recipe.";
  } else if (recipeServings < 1) {
    msg.textContent = "Must have at least 1 serving.";
  } else {

  const addedRecipe = new Recipe(recipeName, recipeImage, recipeDifficulty, recipeTime, recipeTemp, ingredientsListDup, splitDirections, recipeServings, recipeNotes)
  savedRecipes.recipes.push(addedRecipe);

  localStorage.setItem("savedRecipes", JSON.stringify(savedRecipes));

  const addDialog = document.getElementById("addRecipeDialog");

  listRecipes();
  closeDialog(addDialog);
  }
})

document.getElementById("editRecipeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  let ingredientsListDup = [...ingredientsList];

  const edittedName = document.getElementById("editName").value;
  const edittedImage = document.getElementById("editImage").value;
  const edittedDifficulty = Number(document.getElementById("editRecipeDifficulty").value);
  const edittedTime = document.getElementById("editTime").value;
  const edittedTemp = document.getElementById("editTemp").value;
  const edittedDirections = document.getElementById("editDirections").value;
  const edittedSplitDirections = edittedDirections.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s !== "");
  const edittedServings = Number(document.getElementById("editRecipeServings").value);
  const edittedNotes = document.getElementById("editNotes").value;

  const msg = document.getElementById("finalEditAlerts");
  msg.textContent = "";

  if (edittedName === ""){
  msg.textContent = "Please type the name of the recipe.";
  } else if (edittedServings < 1) {
    msg.textContent = "Must have at least 1 serving.";
  } else {

  const edittedRecipe = savedRecipes.recipes.find((i) => String(i.id) === selectedId);
  if (!edittedRecipe) return;

  edittedRecipe.name = edittedName;
  edittedRecipe.image = edittedImage;
  edittedRecipe.difficulty = edittedDifficulty;
  edittedRecipe.time = edittedTime;
  edittedRecipe.temp = edittedTemp;
  edittedRecipe.ingredients = ingredientsListDup;
  edittedRecipe.directions = edittedSplitDirections;
  edittedRecipe.servings = edittedServings;
  edittedRecipe.notes = edittedNotes;

  localStorage.setItem("savedRecipes", JSON.stringify(savedRecipes));

  const editDialog = document.getElementById("editRecipeDialog");

  displayRecipe(edittedRecipe);
  listRecipes();
  closeDialog(editDialog);
  }
})

// Edit Buttons
document.querySelectorAll(".editBtn").forEach((btn) => {
  btn.addEventListener("click", () => {
  if (!selectedId) return;

  const editDialog = document.getElementById("editRecipeDialog");
  showPage(editDialog, 0);
  
  const match = savedRecipes.recipes.find(b => String(b.id) === selectedId);
  if (!match) return;

  document.getElementById("editName").value = match.name;
  document.getElementById("editImage").value = match.image;
  document.getElementById("editRecipeDifficulty").value = match.difficulty;
  document.getElementById("editTime").value = match.time;
  document.getElementById("editTemp").value = match.temp;
  document.getElementById("editDirections").value = match.directions.join("\n");
  document.getElementById("editRecipeServings").value = match.servings;
  document.getElementById("editNotes").value = match.notes;

  ingredientsList = match.ingredients.map((item) => ({...item}));

  editDialog.showModal();
  })
})

// Delete Buttons
document.getElementById("delete-btn1").addEventListener("click", () => {
  if (selectedId === null) return;
  savedRecipes.recipes = savedRecipes.recipes.filter((recipes) => String(recipes.id) !== selectedId);

  localStorage.setItem("savedRecipes", JSON.stringify(savedRecipes));
  listRecipes();

  selectedId = null;
  currentRecipe = null;
  clearTabs();
})

// Search Bar
document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const searchInput = document.getElementById("searchbar").value;
  const searchResults = filterSearch(savedRecipes.recipes, searchInput)
  let searchAlert = document.getElementById("searchAlert");
  
  if (searchResults.length === 0){
    searchAlert.textContent = "Recipe not found.";
    return;
  }

  searchAlert.textContent = "";
  listRecipes(searchResults);
});

//curr Recipes
const currRecipeList = document.getElementById('currRecipeList');

currRecipeList.addEventListener("click", (e) => {
  const card = e.target.closest("p.recipeSet");
  if(!card) return;

  selectedId = card.dataset.id;
  const match = savedRecipes.recipes.find(b => String(b.id) === selectedId);
  if (match) displayRecipe(match);
})

class Recipe { //need to add/change: ingredients: numeric qty, unit, name
  constructor(name, image = "", difficulty, time, temp, ingredients = [], directions = [], servings, notes = "") {
    this.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    this.name = name;
    this.image = image;
    this.difficulty = difficulty;
    this.time = time;
    this.temp = temp;
    this.ingredients = ingredients;
    this.directions = Array.isArray(directions) ? directions : [];
    this.servings = Number(servings) || 1;
    this.notes = notes;
  }
}

const starterRecipes = { recipes: [
  {
    id: 1,
    name: "White Chocolate Pecan Clusters", 
    image: "media/desserts.png",
    difficulty:1,
    time: "15 minutes",
    temp: "n/a",
    ingredients: [ 
      {qty: 16, unit: "oz", name: "Chips"}, 
      {qty: 1, unit: "cup", name: "Pecans"}, 
      {qty: 24, unit: "oz", name: "Almond Bark",}
      ],
    directions: [
      "Mash potato chips into smaller pieces.", 
      "Toast pecans.", 
      "Melt almond bark.", 
      "Combine ingredients once almond bark is melted, then drop teaspoonfuls onto wax or parchment paper.", 
      "Can chill to set."
    ],
    servings:1,
    notes: ""
  },
  {
    id: 2,
    name: "Slow Cooker Asian Zing Noodles",
    image: "media/salad.png",
    difficulty:2,
    time: "3hrs",
    temp: "low",
    ingredients: [
      {qty: 12, unit: "oz", name: "Buffalo Wilds' Asian Zing Sauce"}, 
      {qty: 1.5, unit: "lbs", name: "skinless boneless chicken thighs"}, 
      {qty: 16, unit: "oz", name: "fresh lo mein noodles"}, 
      {qty:1, unit:"bunch", name:"green onions"}
      ],
    directions: [
      "Place chicken thighs in slow cookers.", 
      "Pour sauce over chicken and cover. Cook for 3 hours.", 
      "Shred the chicken using two forks.", 
      "Boil noodles until tender to bite (40 seconds to 3 minutes).", 
      "Drain and add to crockpot.", 
      "Combine and top with green onion for garnish."
    ],
    servings:4,
    notes:""
  }
]}

if (localStorage.getItem("savedRecipes") === null){
  localStorage.setItem("savedRecipes", JSON.stringify(starterRecipes))
}

const rawRecipe = localStorage.getItem("savedRecipes");
let savedRecipes = rawRecipe ? JSON.parse(rawRecipe) : { recipes: [] };

// Featured Recipes
document.getElementById("starterRecipe1").addEventListener("click", () => {
  displayRecipe(savedRecipes.recipes.find(x => x.id === 1));
})

document.getElementById("starterRecipe2").addEventListener("click", () => {
  displayRecipe(savedRecipes.recipes.find(x => x.id === 2));
})

listRecipes();