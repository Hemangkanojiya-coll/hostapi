const mongoose = require('mongoose');

const connectDB = async (url) => {
  try {
    console.log("Connecting to the database...");
    await mongoose.connect(url, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
       
    });
    console.log("Database connected!");
  } catch (err) {
    console.error("Database connection failed:", err);
    process.exit(1);
  }
};

module.exports = connectDB;
