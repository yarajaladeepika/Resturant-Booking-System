const mongoose = require("mongoose");

const mongoDBURI =
  process.env.NODE_ENV === "development"
    ? "mongodb://localhost:27017/rst"
    : "mongodb://127.0.0.1:27017/restaurant";
async function createDbConnection() {
  try {
    await mongoose.connect(mongoDBURI);
    console.log("connection established !!!---");
  } catch (error) {
    console.log(error.message);
  }
}

module.exports = {
  createDbConnection,
};
