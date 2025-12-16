const mongoose = require("mongoose");

const connectDB = async () => {
  // console.log("Connecting to MongoDB...", process.env.MONGOOSE_URL);
  await mongoose.connect(process.env.MONGOOSE_URL);
};

module.exports = {
  connectDB,
};
