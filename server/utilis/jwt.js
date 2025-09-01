

require("dotenv").config();
const jwt = require("jsonwebtoken");

const sendToken = (user, res, statusCode = 200) => {
  // Generate Access Token
  const accessToken = jwt.sign(
    { id: user._id },
    process.env.ACCESS_TOKEN,
    { expiresIn: `${process.env.ACCESS_TOKEN_EXPIRE}m` }
  );

  // Generate Refresh Token
  const refreshToken = jwt.sign(
    { id: user._id },
    process.env.REFRESH_TOKEN,
    { expiresIn: `${process.env.REFRESH_TOKEN_EXPIRE}d` }
  );

  res.cookie("accessToken", accessToken, {
  httpOnly: true,
  sameSite: "lax",
  maxAge: process.env.ACCESS_TOKEN_EXPIRE * 60 * 1000, // minutes → ms
});

  res.cookie("refreshToken",refreshToken, {
    httpOnly: true,
    sameSite: "lax", // Adjust as needed
    maxAge: process.env.REFRESH_TOKEN_EXPIRE * 24 * 60 * 60 * 1000, // Convert days to milliseconds
  })

  // Send response
  res.status(statusCode).json({
    success: true,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    accessToken,
  });
};

module.exports = sendToken;
