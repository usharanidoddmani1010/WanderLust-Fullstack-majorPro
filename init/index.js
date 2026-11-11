const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  // delete if any existsing data
  await Listing.deleteMany({});
  // here we initalize, before that i can add the owner
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "6ae76dfbb4325baeeedb1f0b",
  })); //map create the new array
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();
