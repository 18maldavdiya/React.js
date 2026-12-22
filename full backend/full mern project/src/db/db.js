const mongoose = require("mongoose")

async function connectDB(){
    await mongoose.connect("mongodb://127.0.0.1:27017/crud_practice")
    console.log("db connected")
}
module.exports = connectDB