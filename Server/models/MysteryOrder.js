const mongoose = require("mongoose");

const mysteryOrderSchema = new mongoose.Schema({
  userId: String,
  size: String,
  province: String,
  type: String,
  countyToAvoid: String,
  budget: Number,
  selectedJersey: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Jersey"
  }
});

module.exports = mongoose.model("MysteryOrder", mysteryOrderSchema);