const mongoose = require("mongoose");
const Jersey = require("./models/Jersey");
require("dotenv").config();

const counties = [
  ["Antrim", "Ulster", "AntrimH.jpg", ""],
  ["Armagh", "Ulster", "ArmaghH.avif", "ArmaghA.avif"],
  ["Carlow", "Leinster", "CarlowH.jpg", "CarlowA.jpg"],
  ["Cavan", "Ulster", "CavanH.jpg", "CavanA.avif"],
  ["Clare", "Munster", "ClareH.avif", ""],
  ["Cork", "Munster", "CorkH.jpg", "CorkA.jpg"],
  ["Derry", "Ulster", "DerryH.avif", "DerryA.jpg"],
  ["Donegal", "Ulster", "DonegalH.jpg", "DonegalA.jpg"],
  ["Down", "Ulster", "DownH.jpg", "DownA.jpg"],
  ["Dublin", "Leinster", "DublinH.jpg", "DublinA.jpg"],
  ["Fermanagh", "Ulster", "FermanaghH.jpg", "FermanaghA.jpg"],
  ["Galway", "Connacht", "GalwayH.avif", "GalwayA.png"],
  ["Kerry", "Munster", "KerryH.jpg", "KerryA.avif"],
  ["Kildare", "Leinster", "KildareH.jpg", "KildareA.jpg"],
  ["Kilkenny", "Leinster", "KilkennyH.jpg", "KilkennyA.jpg"],
  ["Laois", "Leinster", "LaoisH.jpg", "LaoisA.jpg"],
  ["Leitrim", "Connacht", "LeitrimH.jpeg", "LeitrimA.avif"],
  ["Limerick", "Munster", "LimerickH.jpg", "LimerickA.jpg"],
  ["London", "Connacht", "LondonH.avif", "LondonA.jpg"],
  ["Longford", "Leinster", "LongfordH.jpg", "LongfordA.jpg"],
  ["Louth", "Leinster", "LouthH.jpg", "LouthA.jpg"],
  ["Mayo", "Connacht", "MayoH.jpg", "MayoA.avif"],
  ["Meath", "Leinster", "MeathH.jpg", ""],
  ["Monaghan", "Ulster", "MonaghonH.avif", "MonaghonA.jpg"],
  ["Offaly", "Leinster", "OffalyH.jpg", "OffalyA.jpg"],
  ["Roscommon", "Connacht", "RoscommonH.jpg", "RoscommonA.jpg"],
  ["Sligo", "Connacht", "SligoH.jpg", "SligoA.jpeg"],
  ["Tipperary", "Munster", "TipperaryH.jpg", "TipperaryA.avif"],
  ["Tyrone", "Ulster", "TyroneH.jpg", "TryoneA.jpg"],
  ["Waterford", "Munster", "WaterfordH.avif", "WaterfordA.avif"],
  ["Westmeath", "Leinster", "WestmeathH.avif", "WestmeathA.avif"],
  ["Wexford", "Leinster", "WexfordH.png", ""]
];

const jerseys = [];

for (const county of counties) {
  jerseys.push({
    county: county[0],
    province: county[1],
    type: "Home",
    image: "/Images/" + county[2],
    price: 60
  });

  if (county[3] !== "") {
    jerseys.push({
      county: county[0],
      province: county[1],
      type: "Away",
      image: "/Images/" + county[3],
      price: 60
    });
  }
}

async function seedDatabase() {
  await mongoose.connect(process.env.MONGO_URI);

  await Jersey.insertMany(jerseys);

  console.log(jerseys.length + " jerseys added");

  await mongoose.disconnect();
}

seedDatabase().catch(error => console.log(error));