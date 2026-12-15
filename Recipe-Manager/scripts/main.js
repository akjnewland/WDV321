let ingredientsList = [];
let selectedId = null;

// Add Ingredients Buttons
document.getElementById('addIngredientBtn').addEventListener("click", () => {
  let ingredientName = document.getElementById('ingredientName');
  let trimmedIngredName = ingredientName.value.trim();
  let ingredientAmt = document.getElementById('ingredientAmt');
  let trimmedIngredAmt = ingredientAmt.value.trim();

  const allClear = addIngredient(trimmedIngredName, trimmedIngredAmt, msg1);
  if (allClear){
    ingredientName.value = "";
    ingredientAmt.value = "";
  }
});

document.getElementById('addIngredientBtn2').addEventListener("click", () => {
  let ingredientName = document.getElementById('editIngredientName');
  let trimmedIngredName = ingredientName.value.trim();
  let ingredientAmt = document.getElementById('editIngredientAmt');
  let trimmedIngredAmt = ingredientAmt.value.trim();

  const allClear = addIngredient(trimmedIngredName, trimmedIngredAmt, msg2);
  if (allClear){
    ingredientName.value = "";
    ingredientAmt.value = "";
  }
});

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
  const recipeTime = document.getElementById("cookTime").value;
  const recipeTemp = document.getElementById("cookTemp").value;
  const recipeDirections = document.getElementById("recipeDirections").value;
  const recipeNotes = document.getElementById("recipeNotes").value;


  if (recipeName === ""){
    const msg = document.getElementById("finalAlerts");
    msg.textContent = "Please type the name of the recipe.";
  } else {

  const addedRecipe = new Recipe(recipeName, recipeTime, recipeTemp, ingredientsListDup, recipeDirections, recipeNotes)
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
  const edittedTime = document.getElementById("editTime").value;
  const edittedTemp = document.getElementById("editTemp").value;
  const edittedDirections = document.getElementById("editDirections").value;
  const edittedNotes = document.getElementById("editNotes").value;

  const edittedRecipe = savedRecipes.recipes.find((i) => String(i.id) === selectedId);
  if (!edittedRecipe) return;

  edittedRecipe.name = edittedName;
  edittedRecipe.time = edittedTime;
  edittedRecipe.temp = edittedTemp;
  edittedRecipe.ingredients = ingredientsListDup;
  edittedRecipe.directions = edittedDirections;
  edittedRecipe.notes = edittedNotes;

  localStorage.setItem("savedRecipes", JSON.stringify(savedRecipes));

  const editDialog = document.getElementById("editRecipeDialog");

  displayRecipe(edittedRecipe);
  listRecipes();
  closeDialog(editDialog);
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
  document.getElementById("editTime").value = match.time;
  document.getElementById("editTemp").value = match.temp;
  document.getElementById("editDirections").value = match.directions;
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

class Recipe {
  constructor(name, time, temp, ingredients, directions, notes) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.time = time;
    this.temp = temp;
    this.ingredients = ingredients;
    this.directions = directions;
    this.notes = notes;
  }
}

const starterRecipes = { recipes: [
  {
    id: 1,
    name: "White Chocolate Pecan Clusters", 
    time: "15 minutes",
    temp: "n/a",
    ingredients: [ 
      {ingredient: "Chips", amount: "16 oz."}, 
      {ingredient: "Pecans", amount: "1 cup"}, 
      {ingredient: "Almond Bark", amount: "24 oz."}
      ],
    directions: "Mash potato chips into smaller pieces. Toast pecans. Melt almond bark. Combine ingredients once almond bark is melted, then drop teaspoonfuls onto wax or parchment paper. Can chill to set.",
    notes: ""
  },
  {
    id: 2,
    name: "Slow Cooker Asian Zing Noodles",
    time: "3hrs",
    temp: "low",
    ingredients: [
      {ingredient: "Buffalo Wilds' Asian Zing Sauce", amount: "12 oz"}, 
      {ingredient: "skinless boneless chicken thighs", amount: "1 1/2 lbs"}, 
      {ingredient: "fresh lo mein noodles", amount: "16 oz"}, 
      {ingredient:"green onions", amount:"1 bunch"}
      ],
    directions:"Place chicken thighs in slow cookers. Pour sauce over chicken and cover. Cook for 3 hours. Shred the chicken using two forks. Boil noodles until tender to bite (40 seconds to 3 minutes). Drain and add to crockpot. Combine and top with green onion for garnish.",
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