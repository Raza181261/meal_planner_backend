const app = require("./app");
const connectDatabase = require("./db/Database");
require("dotenv").config();

//Handling uncaught exceptions
process.on("uncaughtException",(err) => {
    console.log(`Error: ${err.message}`);
    console.log("Shutting down the server due to uncaught exception");
    process.exit(1);
})

connectDatabase();

// crreate server
const server = app.listen(process.env.PORT,() => {
    console.log(`Server is running on http://localhost:${process.env.PORT}`);
})


//Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
    console.log(`Shutting down the server due to Error: ${err.message}`);
    console.log("Shutting down the server due to unhandled promise rejection");
    server.close(() => {
        process.exit(1);
    });
})