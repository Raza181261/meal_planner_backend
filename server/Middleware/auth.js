const catchAsyncError = require('./catchAsyncError')
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ErrorHandler = require('../utilis/ErrorHandler');
require("dotenv").config();


exports.isAuthenticated = catchAsyncError(async(req,res,next) => {
    const {accessToken} = req.cookies; // accessToken name same as write in jwt.js

    if(!accessToken){
        return next(new ErrorHandler('Please login to access this resource', 401));
    }

    const decoded = jwt.verify(accessToken, process.env.ACCESS_TOKEN);
    req.user = await User.findById(decoded.id);
    next();
})