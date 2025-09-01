const Recipe = require("../models/Recipe");

// create recipe
async function createRecipe(householdId, UserId, data) {
  const recipe = new Recipe({
    household: householdId, //household comes from model and householdId is parameter
    createdBy: UserId,
    ...data,
  });

  return await recipe.save();
}

// Get recipes with search + pagination
async function getRecipes(householdId, { page = 1, limit = 10, q, tags }) {
  const query = { household: householdId };

  if (q) {
    query.$text = { $search: q }; // search text on title
  }

  if (tags) {
    query.tags = { $in: tags.split(",") };
  }

  const skip = (page - 1) * limit;

  const [recipes, total] = await Promise.all([
    Recipe.find(query).skip(skip).limit(limit).sort({ createdAt: -1 }),
    Recipe.countDocuments(query),
  ]);

  if((q || tags) && total === 0 ){
    return {message: "No recipes found for the given search criteria."};
  }

  return {
    recipes,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
}

// get single recipe by ID
async function getRecipeById(recipeId) {
  return await Recipe.findById(recipeId).populate("createdBy", "name email");
}

// update recipe
async function updateRecipe(recipeId, data, userId) {
   return await Recipe.findOneAndUpdate({ _id: recipeId, createdBy: userId}, data, {
    new: true,
  });
}

// delete recipe
async function deleteRecipe(recipeId, userId) {
  return await Recipe.findOneAndDelete({
    _id: recipeId,
    createdBy: userId,
  });
}

module.exports = {
  createRecipe,
  getRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
};
