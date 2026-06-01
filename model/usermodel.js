import mongoose  from "mongoose";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
    image: {
        type: String,
        default: null,
    },
    discribition: {
        type: String,     
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
},
},{timestamps: true})


userSchema.methods.genratewebtoken = function () {
  return jwt.sign(
    { id: this._id },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRE 
    }
  );
};



const User = mongoose.model("User" ,  userSchema);
export default User;