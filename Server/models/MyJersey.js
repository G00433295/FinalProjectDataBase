const mongoose = require("mongoose");

const myJerseySchema = new mongoose.Schema({
  county: String,
  type: String,
  image: String,
  size: String,
  price: Number
});

module.exports = mongoose.model("MyJersey", myJerseySchema);