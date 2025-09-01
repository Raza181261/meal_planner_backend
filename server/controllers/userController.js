const express = require("express");
const User = require("../models/User");
const { isAuthenticated } = require("../Middleware/auth");
const router = express.Router();
const ErrorHandler = require("../utilis/ErrorHandler");
const catchAsyncError = require("../Middleware/catchAsyncError");
const sendToken = require("../utilis/jwt");
const jwt = require("jsonwebtoken");

router.post(
  "/register",
  catchAsyncError(async (req, res, next) => {
    const { name, email, password } = req.body;
    const userEmail = await User.findOne({ email });
    if (userEmail) {
      return next(new ErrorHandler("User already exists", 400));
    }

    const user = await User.create({
      name: name,
      email: email,
      password,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
    });
  })
);

// User Login
router.post(
  "/login-user",
  catchAsyncError(async (req, res, next) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return next(new ErrorHandler("Please enter email and password", 400));
      }
      const user = await User.findOne({ email }).select("+password");
      if (!user) {
        return next(new ErrorHandler("User does't exits", 401));
      }
      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return next(new ErrorHandler("Invalid email or password", 401));
      }
      sendToken(user, res, 200);
    } catch (error) {
      return next(new ErrorHandler("Login failed", 500));
    }
  })
);

//update access token
router.post(
  "/refresh-token",
  catchAsyncError(async (req, res, next) => {
    const { refreshToken } = req.cookies;
    if (!refreshToken) {
      return next(new ErrorHandler("Please provide a refresh token", 400));
    }
    try {
      const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN);
      const user = await User.findById(decoded.id);
      if (!user) {
        return next(new ErrorHandler("User not found", 404));
      }
      // Generate new access token
      const accessToken = jwt.sign({ id: user._id }, process.env.ACCESS_TOKEN, {
        expiresIn: `${process.env.ACCESS_TOKEN_EXPIRE}m`,
      });

      res.status(200).json({
        success: true,
        accessToken,
      });
    } catch (error) {
      console.log("error:", error.message);
      return next(new ErrorHandler("Invalid or expired refresh token", 500));
    }
  })
);

module.exports = router;
