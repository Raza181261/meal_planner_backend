const express = require("express");
const User = require("../models/User");
const Household = require("../models/Household");
const { isAuthenticated } = require("../Middleware/auth");
const router = express.Router();
const ErrorHandler = require("../utilis/ErrorHandler");
const catchAsyncError = require("../Middleware/catchAsyncError");
const sendToken = require("../utilis/jwt");
const jwt = require("jsonwebtoken");

// create household
router.post(
  "/create-household",
  isAuthenticated,
  catchAsyncError(async (req, res, next) => {
    try {
      const { name } = req.body;

      const household = await Household.create({
        name: name,
        owner: req.user._id,
        collaborators: [req.user._id], //Ower in always include
      });

      //update User with household id
      await User.findByIdAndUpdate(
        req.user._id,
        { $push: { households: household._id } },
        { new: true, runValidators: true }
      );

      //send response
      res.status(201).json({
        success: true,
        message: "Household created successfully",
        household: household,
      });
    } catch (error) {
      console.log("error:", error.message);
      return next(new ErrorHandler("Failed to create household", 500));
    }
  })
);

// get all households for current user
router.get(
  "/getHouseholds",
  isAuthenticated,
  catchAsyncError(async (req, res, next) => {
    try {
      const households = await Household.find({
        $or: [{ owner: req.user._id }, { collaborators: req.user._id }],
      }).populate("owner collaborators", "name email");

      res.json({
        success: true,
        households: households,
      });
    } catch (error) {
      return next(new ErrorHandler("Failed to fetch households", 500));
    }
  })
);

// add collaborators ---> only owner can add collaborators
router.post(
  "/add-collaborator/:id",
  isAuthenticated,
  catchAsyncError(async (req, res, next) => {
    try {
      const { id } = req.params; // household id
      const { userId } = req.body; // userId of the collaborator to be added

      const household = await Household.findById(id);
      if (!household) {
        return next(new ErrorHandler("Household not found", 404));
      }
      if (household.owner.toString() !== req.user._id.toString()) {
        return next(new ErrorHandler("Only owner can add collaborators", 403));
      }

      const alreadyExists = household.collaborators.some(
        (collab) => collab.toString() === userId.toString()
      );

      if (alreadyExists) {
        return next(new ErrorHandler("User already exists in household", 400));
      }

      household.collaborators.push(userId); // if not then push
      await household.save();

      res.status(200).json({
        success: true,
        message: "Collaborator added successfully",
        household: household,
      });
    } catch (error) {
      // console.log("error:", error.message);
      return next(new ErrorHandler("Failed to add collaborator", 500));
    }
  })
);

// remove collaborator ---> only owner can remove collaborators
router.delete(
  "/remove-collaborator/:id/:userId",
  isAuthenticated,
  catchAsyncError(async (req, res, next) => {
    try {
      const { id, userId } = req.params;

      const household = await Household.findById(id);

      if (!household) {
        return next(new ErrorHandler("Household not found", 404));
      }

      if (household.owner.toString() !== req.user._id.toString()) {
        return next(
          new ErrorHandler("Only owner can remove collaborators", 403)
        );
      }

      household.collaborators = household.collaborators.filter(
        (c) => c.toString() !== userId.toString()
      );
      await household.save();

      res.json({
        success: true,
        message: "Collaborator removed successfully",
        household: household,
      });
    } catch (error) {
      return next(new ErrorHandler("Failed to remove collaborator", 500));
    }
  })
);

module.exports = router;
