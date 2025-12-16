const express = require("express");
require("dotenv").config();
require("./config/database");
const { connectDB } = require("./config/database");
const User = require("./models/user");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const {
  validateSignUp,
  validateLogin,
  authenticateUser,
} = require("./middleware");

const app = express();

// middleware to parse JSON bodies, provided by express, it autometically parse the
// incoming request body if it is in JSON format and add this to the req object
app.use(express.json());
app.use(cookieParser());

// ==================== AUTH ROUTES ====================

//Signup API to enter data into database
app.post("/signUp", validateSignUp, async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  const passwordHash = await bcrypt.hash(password, 10);
  const user = new User({
    firstName,
    lastName,
    email,
    password: passwordHash,
  });
  try {
    await user.save();
    res.status(201).send({ message: "User created successfully", user });
  } catch (error) {
    // console.error(error);
    res.status(500).send("Internal Server Error: " + error.message);
  }
});

//Login API to verify user credentials
app.post("/login", validateLogin, async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email });
    if (!user) {
      throw new Error("Credential not correct");
    }

    const isPwdCorrect = await bcrypt.compare(password, user.password);
    if (isPwdCorrect) {
      res.cookie("token", "sdjkdjkbKJHJKHdkbskjbjkbdjkbd100023333");
      res.status(200).send({ message: "Logged in successfully", user });
    } else {
      throw new Error("Credential not correct");
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error: " + error.message);
  }
});

// ==================== USER ROUTES ====================

//API to get data from database by email and age
app.get("/user", authenticateUser, async (req, res) => {
  const email = req.body.email;
  const age = req.body.age;

  try {
    // const user = await User.findOne({ email: email, age: age });
    const user = await User.find({ email: email, age: age });
    if (!user) {
      res.status(404).send("User not found");
    } else {
      res.status(200).send(user);
    }
  } catch (error) {
    console.error(error);
  }
});

//API to get all users data from database
app.get("/feed", async (req, res) => {
  /*  const email = req.body.email;
  const age = req.body.age; */

  try {
    const user = await User.find({});
    if (!user) {
      res.status(404).send("User not found");
    } else {
      res.status(200).send(user);
    }
  } catch (error) {
    console.error(error);
  }
});

//API to delete user from database by id
app.delete("/user", async (req, res) => {
  const id = req.body._id;
  try {
    const user = await User.findByIdAndDelete(id);
    res.status(200).send("User Deleted Successfully");
  } catch (error) {
    res.status(500).send("Internal Server Error: " + error.message);
  }
});

//API to update user from database by id
app.patch("/user/:userId", async (req, res) => {
  const id = req.params?.userId;
  const data = req.body;
  try {
    const ALLOWED_FIELDS = [
      "gender",
      "mobile",
      "city",
      "age",
      "about",
      "skills",
    ];
    const isAllowed = Object.keys(data).every((field) =>
      ALLOWED_FIELDS.includes(field)
    );
    if (!isAllowed) {
      throw new Error("Updates not allowed!");
    }
    const user = await User.findByIdAndUpdate(id, data, {
      runValidators: true,
    });
    console.log(user);
    res.status(300).send("User Updated Successfully");
  } catch (error) {
    res.status(500).send("Internal Server Error: " + error.message);
  }
});

app.get("/profile", async (req, res) => {
  const cookie = req.cookies;
  console.log(cookie);
  res.send("Cookie Parsed");
});

connectDB()
  .then(() => {
    console.log("Database connected successfully");
    app.listen(7777, () => {
      console.log("Server is running on port 7777");
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });
