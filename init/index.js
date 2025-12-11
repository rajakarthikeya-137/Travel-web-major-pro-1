const mongoose =require("mongoose");
mongoose.set('strictQuery', false);
const initData=require("./data.js");
const listing=require("../models/listing.js");


const MONGO_URL ="mongodb://127.0.0.1:27017/wanderlust";

main()
.then(()=>{
    console.log("Connected to db");
})
.catch((err)=>{
    console.log(err);
});


async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDb = async ()=>{
    await listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({
        ...obj,
        owner:"692b6ca2bb5666b8daa7d7f9",
    }));
    await listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDb();