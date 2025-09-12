const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://kunalrcciit:JgX59OPATjB34JPH@cluster0.h1dhjzt.mongodb.net/DevTinder"
  );
};

module.exports = {
  connectDB,
};
