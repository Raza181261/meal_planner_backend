const mongoose = require('mongoose');  
require("dotenv").config(); 


const connectDatabese = () => {
    mongoose.connect(process.env.MONGO_URI).then((data) => {
        console.log(`Database connected with server: ${data.connection.host}`);
    })
}

module.exports = connectDatabese