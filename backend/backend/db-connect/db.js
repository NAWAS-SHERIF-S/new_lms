const mongoose = require("mongoose");

exports.connect = async () => {
  try {
    const conn = await mongoose.connect(
      "mongodb://localhost:27017/new_lms"
    );
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (e) {
    console.log("Error in connecting to the db");
    console.error(e.message);
  }
};
