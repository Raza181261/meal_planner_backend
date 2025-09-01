const Household = require("../models/Household");
const MealPlan = require("../models/MealPlan");

// create plan
async function createMealPlan(householdId, data, userId) {
  const plan = new MealPlan({
    household: householdId,
    createdBy: userId,
    weekIso: data.weekIso,
    entries: data.entries || [],
  });

  return await plan.save();
}

//get plan
async function getPlan(householdId, weekIso) {
  const query = { household: householdId };
  if (weekIso) query.weekIso = weekIso;
  else query.isActive = true;

  return await MealPlan.findOne(query).populate(
    "entries.recipe",
    "title serevings ingredients"
  );
}

//update meal plan
async function updatePlan(planId,updates){
    return await MealPlan.findByIdAndUpdate(planId,updates,{new:true});
}

// delete plan 
async function deletePlan(planId){
    return await MealPlan.findByIdAndDelete(planId);
}


module.exports = {
    createMealPlan,
    getPlan,
    updatePlan,
    deletePlan
}
