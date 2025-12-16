const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 40,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      required: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Invalid Email format");
        }
      },
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      validate(value) {
        if (!validator.isStrongPassword(value)) {
          throw new Error("Enter a strong password");
        }
      },
    },
    age: {
      type: Number,
      default: 18,
      validate(value) {
        if (value < 15) {
          throw new Error("Age must be at least 15");
        }
      },
    },
    gender: {
      type: String,
      default: "Male",
      validate(value) {
        if (!["male", "female", "other"].includes(value.toLowerCase())) {
          throw new Error("Gender must be male, female or other");
        }
      },
    },
    mobile: {
      type: Number,
      min: 6000000000,
      max: 9999999999,
      default: 9999999999,
    },
    city: {
      type: String,
      default: "Not specified",
    },
    photoURL: {
      type: String,
      default:
        "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-File.png",
      validate(value) {
        if (!validator.isURL(value)) {
          throw new Error("Invalid URL");
        }
      },
    },
    about: {
      type: String,
      maxlength: 500,
      default: "Hello! I am using DevTinder.",
    },
    skills: {
      type: [String],
      default: ["JavaScript", "HTML", "CSS", "ReactJS"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
