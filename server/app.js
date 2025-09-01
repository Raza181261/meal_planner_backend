const express = require("express")
const cors = require("cors")
const cookieParser = require("cookie-parser")



const app = express()
app.use(cors())
app.use(express.json())
app.use(cookieParser())

app.use(
    cors({
        origin: "http://localhost:3000",
        credentials: true,
    })
)

const user = require("./controllers/userController")
const household = require("./controllers/householdController")
const recipe = require("./controllers/recipeController");
const mealPlan = require("./controllers/mealPlanController");


app.use("/api/v1", user)
app.use("/api/v1", household)
app.use("/api/v1", recipe);
app.use("/api/v1", mealPlan)



module.exports = app