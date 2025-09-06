import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

  email: {
    type: String,
    required: true,
    unique: true,
  },
  fullName: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
    minLength: 6,
  },
  profilePic: {
    type: String,
    default: "",
  },
},
  { timestamps: true, } // Automatically manage createdAt and updatedAt fields
);
const User = mongoose.model("User", userSchema);// Create a User model based on the schema

export default User;
