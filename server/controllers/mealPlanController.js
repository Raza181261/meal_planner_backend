const express = require("express");
const User = require("../models/User");
const { isAuthenticated } = require("../Middleware/auth");
const router = express.Router();
const ErrorHandler = require("../utilis/ErrorHandler");
const catchAsyncError = require("../Middleware/catchAsyncError");
const mealPlanService = require("../services/mealPlanService");

//create recipe
router.post(
  "/households/:householdId/plans",
  isAuthenticated,
  catchAsyncError(async (req, res, next) => {
    try {
      const plan = await mealPlanService.createMealPlan(
        req.params.householdId,
        req.body,
        req.user._id
      );
      res.status(201).json({
        success: true,
        message: "Meal plan created",
        plan,
      });
    } catch (error) {
      console.log("Error Is: ", error.message);
      return next(new ErrorHandler("Failed to create meal plan", 500));
    }
  })
);

//get meal plan
router.get(
  "/households/:householdId/get-plans", //weekIso=2025-W34
  isAuthenticated,
  catchAsyncError(async (req, res, next) => {
    try {
        const plan  = await mealPlanService.getPlan(
            req.params.householdId,
            req.query.weekIso
        )
        if(!plan){
            return next(new ErrorHandler("No meal plan found", 404));
        }
        res.status(200).json({
            success:true,
            plan,
        })
    } catch (error) {
        console.log("Error Is: ", error.message)
      return next(new ErrorHandler("Failed to fetch meal plan", 500));
    }
  })
);

//update meal plan
router.put("/plans/:planId", isAuthenticated,catchAsyncError(async(req,res,next) => {
    try {
        const updated = await mealPlanService.updatePlan(
            req.params.planId,
            req.body
        )
        if(!updated){
            return next(new ErrorHandler("Plan not found",404))
        }
        res.status(201).json({
           success:true,
           message:"Updated successfully",
           updated,
        })
    } catch (error) {
        console.log("Error Is: ", error.message)
        return next(new ErrorHandler("Failed to update meal plan", 500))
    }
}))

// delete meal plan
router.delete("/plans/:planId", isAuthenticated, catchAsyncError(async(req,res,next) => {
    try {
        const deleted = await mealPlanService.deletePlan(
            req.params.planId
        );
        if(!deleted){
            return next(new ErrorHandler("Plan not found",404))
        }
        res.status(200).json({
            success:true,
            message:"Deleted successfully",
        })
    } catch (error) {
        return next(new ErrorHandler("Failed to delete meal plan", 500))
    }
}))

module.exports = router;
