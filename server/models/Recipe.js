const mongoose = require("mongoose");
const Household = require("./Household");
const { validate, create } = require("./User");

const ingredientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please enter the ingredient name"],
    trim: true,
    minLength: [2, "Ingredient name must be at least 2 characters"],
    maxLength: [80, "Ingredient name cannot exceed 50 characters"],
  },
  quantity: {
    type: String,
    default: "0",
    min: 0,
  },
  unit: {
    type: String,
    enum: ["g", "kg", "ml", "l", "tsp", "tbsp", "cup", "pcs", ""],
    default: "",
  },
  category: {
    type: String,
    enum: ["Produce", "Dairy", "Meat", "Bakery", "Pantry", "Frozen", "Other"],
    default: "Other",
  },
});

const recipeSchema = new mongoose.Schema(
  {
    household: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Household",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 100,
      trim: true,
      index: true,
    },
    description: {
      type: String,
      trim: true,
    },
    // tags: {
    //   type: [String],
    //   default: [],
    // },
    cuisin: {
      type: String,
      trim: true,
    },
    prepMinutes: {
      type: Number,
      min: 0,
    },
    cookMinutes: {
      type: Number,
      min: 0,
    },
    servings: {
      type: Number,
      min: 1,
    },
    ingredients: {
      type: [ingredientSchema],
      validate: [
        (arr) => arr.length > 0,
        "At least one ingredient is required",
      ],
    },
    steps: {
      type: [String],
      default: [],
    },
    image: {
      type: String,
      default: "",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

//search index
recipeSchema.index({ title: "text"});


module.exports = mongoose.model("Recipe", recipeSchema);
