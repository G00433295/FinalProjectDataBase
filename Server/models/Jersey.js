const mongoose = require("mongoose");

const jerseySchema = new mongoose.Schema({
  county: String,
  province: String,
  type: String,
  image: String,
  price: Number
});

module.exports = mongoose.model("Jersey", jerseySchema);