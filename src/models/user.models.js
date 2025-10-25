import mongoose , {Schema} from "mongoose";
import bcrypt from "bcrypt";
// import jwt, {sign}  from "jsonwebtoken"
import pkg from 'jsonwebtoken';
const { sign } = pkg;
import crypto from "crypto";
  

// export const userSchema = new Schema(
//   {
//     Avatar: {
//       type : { user: String, url: String, path: String },
//       //initial
//       default: {
//         url: `https://placeholder.com/200x200.jpg`,
//         path: '',
//         user : ''
//       },
//     },
export const userSchema = new Schema({
  Avatar: {
    type: {
      user: { type: String },
      url: { type: String },
      path: { type: String },
    },
    default: {
      user: '',
      url: 'https://placeholder.com/200x200.jpg',
      path: '',
    }
  },



    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    fullName: {
      type: String,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required from user.models for Schema'],
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    refreshToken: {
      type: String,
    },
    forgotPasswordToken: {
      typr: String,
    },
    forgotPasswordExpiry: {
      type: Date,
    },
    emailVerificationToken: {
      type: String,
    },
    emailVerificationExpiry: {
      type: Date,
    },
  },
  // now other class after avatar
  {
    timestamps: true,
  }
);

userSchema.pre("save" , async function (next){
    if(!this.isModified("password")) return next() ;
    this.password = await bcrypt.hash(this.password , 10);
    next();
})

userSchema.methods.isPasswordCorrect = async function (password){
    return await bcrypt.compare(password , this.password);
}

userSchema.methods.generateAccessToken = function  (){
    return jwt.sign({
        _id : this._id ,
        email : this.email ,
        username : this.username
    },
    process.env.ACCESS_TOKEN_SECRET,
    {expiresIn : process.env.ACCESS_TOKEN_EXPIRY}
)
}

userSchema.methods.generateRefreshToken = function (){
    return jwt.sign({
      _id: this._id,
      email: this.email,
      username: this.username,
    },
    process.env.REFRESH_TOKEN_SECRET,
    {expiresIn : process.env.REFRESH_TOKEN_EXPIRY}
);
}

// userSchema.methods.generateTemporaryToken = function (){
// //   const { createHmac } = require('node:crypto');

//   const secret = 'abcdefg';
//   const unHashedToken = crypto
//     .createHash('sha256', secret)
//     .update(unHashedToken)
//     .digest('hex');
//   console.log(hash);
//   // Prints:
//   //   c0fa1bc00531bd78ef38c628449c5102aeabd49b5dc3a2a516ea6ea959d6658e
//   const tokenExpiry = Date.now() + (20*60*1000) // 20 min
//   return { unHashedToken, hashedToken , tokenExpiry}
// In your user.models.js file

//by gemini of above
userSchema.methods.generateTemporaryToken = function () {
    // 1. Create a simple, random, un-hashed token. This is what you send to the user.
    const unHashedToken = crypto.randomBytes(20).toString("hex");

    // 2. Create a secure, hashed version of the token. This is what you save in the database.
    const hashedToken = crypto
        .createHash("sha256")
        .update(unHashedToken)
        .digest("hex");

    const tokenExpiry = Date.now() + 20 * 60 * 1000; // 20 mins expiry

    // 3. Return all three values
    return { unHashedToken, hashedToken, tokenExpiry };
};
// }
export const User =mongoose.model("User", userSchema);    