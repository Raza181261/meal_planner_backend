const express = require("express");
const User = require("../models/User");
const { isAuthenticated } = require("../Middleware/auth");
const router = express.Router();
const ErrorHandler = require("../utilis/ErrorHandler");
const catchAsyncError = require("../Middleware/catchAsyncError");
const recipeService = require("../services/recipeService");

// create recipe
router.post(
  "/households/:householdId/create-recipe",
  isAuthenticated,
  catchAsyncError(async (req, res, next) => {
    try {
      const recipe = await recipeService.createRecipe(
        req.params.householdId,
        req.user._id,
        req.body
      );

      res.status(201).json({
        success: true,
        message: "Recipe created successfully",
        recipeData: recipe,
      });
    } catch (error) {
      console.log("Error is", error.message);
      return next(new ErrorHandler("Failed to create recipe", 500));
    }
  })
);

// get recipes with search and pagination
router.get(
  "/households/:householdId/get-recipe",
  isAuthenticated,
  catchAsyncError(async (req, res, next) => {
    try {
      const result = await recipeService.getRecipes(
        req.params.householdId,
        req.query
      );
      res.status(200).json({
        success: true,
        message: "Recipes fetched successfully",
        data: result,
      });
    } catch (error) {
      console.log("error is: ", error.message);
      return next(new ErrorHandler("Failed to fetch recipes", 500));
    }
  })
);

// get single recipe by ID
router.get(
  "/recipe/:recipeId",
  isAuthenticated,
  catchAsyncError(async (req, res, next) => {
    try {
      const recipe = await recipeService.getRecipeById(req.params.recipeId);
      if (!recipe) {
        return next(new ErrorHandler("Recipe not found", 404));
      }
      res.status(200).json({
        success: true,
        message: "Recipe fetched successfully",
        recipeData: recipe,
      });
    } catch (error) {
      console.log("Error is", error.message);
      return next(new ErrorHandler("Failed to fetch recipe", 500));
    }
  })
);

// update recipe
router.put(
  "/recipe/:recipeId",
  isAuthenticated,
  catchAsyncError(async (req, res, next) => {
    try {
      const recipe = await recipeService.updateRecipe(
        req.params.recipeId,
        req.body,   
        req.user._id
       
      );

      if (!recipe) {
        console.log(recipe)
        return next(
          new ErrorHandler(
            "Recipe not found or you are not authorized to update it",
            404
          )
        );
      }
      res.status(200).json({
        success: true,
        message: "Recipe updated successfully",
        recipeData: recipe,
      });
    } catch (error) {
      console.log("Error is", error.message);
      return next(new ErrorHandler("Failed to update recipe", 500));
    }
  })
);

//delete recipe
router.delete("/recipe/:recipeId", isAuthenticated,catchAsyncError(async (req,res,next) => {
    try {
        const recipe = await recipeService.deleteRecipe(
            req.params.recipeId,
            req.user._id
        );
        if (!recipe) {
            return next(new ErrorHandler("Recipe not found or you are not authorized to delete it", 404));
        }
        res.status(200).json({
            success: true,
            message: "Recipe deleted successfully",
        });
    } catch (error) {
        return next(new ErrorHandler("Failed to delete recipe", 500))
    }
}))

module.exports = router;
