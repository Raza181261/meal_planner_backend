const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// const { generateAccessToken, generateRefreshToken } = require("../utilis/jwt");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, `Please enter your name`],
      minlength: [3, `Name must be at least 3 characters`],
      maxlength: [30, `Name cannot exceed 30 characters`],
    },
    email: {
      type: String,
      required: [true, `Please enter your email`],
      unique: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        `Please enter a valid email`,
      ],
    },
    password: {
      type: String,
      required: [true, `Please enter your password`],
      minlength: [6, `Password must be at least 6 characters`],
      select: false,
    },
    households: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Household",
      },
    ],
  },
  {
    timestamps: true,
  }
);

//Hash password before saving to database
userSchema.pre("save", async function (next) {
    if(!this.isModified("password")){
        return next()
    }
    this.password  = await bcrypt.hash(this.password, 10);
})

//Method to compare password
userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
}

// // Access token generation
// userSchema.methods.getAccessToken = function () {
//     return generateAccessToken(this);
// }

// // Refresh token generation
// userSchema.methods.getRefreshToken = function (){
//     return generateRefreshToken(this);
// }


const User = mongoose.model("User", userSchema);
module.exports = User;


