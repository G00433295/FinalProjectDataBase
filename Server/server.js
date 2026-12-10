const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Jersey = require("./models/Jersey");
const MyJersey = require("./models/MyJersey");
const MysteryOrder = require("./models/MysteryOrder");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(error => console.log(error));

app.get("/", (req, res) => {
  res.send("GAA Jersey Server is running");
});

app.get("/api/jerseys", async (req, res) => {
  res.json(await Jersey.find().sort({ county: 1, type: -1 }));
});

app.get("/api/myjerseys", async (req, res) => {
  res.json(await MyJersey.find());
});

app.post("/api/myjerseys", async (req, res) => {
  res.json(await MyJersey.create(req.body));
});

app.delete("/api/myjerseys/:id", async (req, res) => {
  await MyJersey.findByIdAndDelete(req.params.id);
  res.json({ message: "Jersey removed" });
});

app.post("/api/mystery", async (req, res) => {
  const { size, province, type, countyToAvoid, budget } = req.body;

  const filter = {};

  if (province !== "Any") filter.province = province;
  if (type !== "Any") filter.type = type;
  if (countyToAvoid) filter.county = { $ne: countyToAvoid };

  let extra = 0;

  if (size === "M") extra = 5;
  if (size === "L") extra = 10;
  if (size === "XL") extra = 15;
  if (size === "XXL") extra = 20;

  filter.price = { $lte: budget - extra };

  const jerseys = await Jersey.find(filter);

  if (jerseys.length === 0) {
    return res.status(404).json({
      message: "No matching jerseys found"
    });
  }

  const selected = jerseys[Math.floor(Math.random() * jerseys.length)];

  await MysteryOrder.create({
    size,
    province,
    type,
    countyToAvoid,
    budget,
    selectedJersey: selected._id
  });

  res.json({ message: "Mystery Jersey ordered!" });
});

app.get("/api/mysteryorders", async (req, res) => {
  res.json(await MysteryOrder.find().select("-selectedJersey"));
});

app.delete("/api/mysteryorders/:id", async (req, res) => {
  await MysteryOrder.findByIdAndDelete(req.params.id);
  res.json({ message: "Mystery Jersey removed" });
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});