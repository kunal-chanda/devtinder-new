const express = require("express");
require("./config/database");
const { connectDB } = require("./config/database");
const User = require("./models/user");

const app = express();

app.post("/signUp", async (req, res) => {
  try {
    const user = new User({
      firstName: "Virat",
      lastName: "Kohli",
      email: "virat@kohli.com",
      password: "virat12345",
      age: 36,
      gender: "male",
      mobile: 1234567890,
      city: "Delhi",
    });
    await user.save();
    res.status(201).send({ message: "User created successfully", user });
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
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
