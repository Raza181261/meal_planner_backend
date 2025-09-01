const mongoose = require("mongoose")

const mealPlanSchema = new mongoose.Schema({
    household:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Household",
        required: true,
        index: true,
    },
    weekIso:{
        type:String,
        required:true, //e.g. 2023-W25
    },
    entries:[
        {
            day:{
                type: String,
                enum: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
                required: true,
            },
            meal:{
                type: String,
                enum: ["Breakfast","Lunch","Dinner","Snack"],
                required: true,
            },
            type:{
                type: String,
                enum: ["recipe","freeform"],
                required: true,
            },
            recipe:{
                type: mongoose.Schema.Types.ObjectId,
                ref: "Recipe", //only if type is recipe
            },
            freeform:{
                name: String,
                quantity: Number,
                unit: String,
                category: String,
                //only if type is freeform
            },
        },
    ],
    isActive:{
        type: Boolean,
        default: true
    },
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    }
}, {timestamps:true})

//only one active plan per week per household
mealPlanSchema.index({household:1, weekIso:1,isActive:1}, {unique:true});

module.exports = mongoose.model("MealPlan", mealPlanSchema)