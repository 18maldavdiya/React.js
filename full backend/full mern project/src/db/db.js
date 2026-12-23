const mongoose = require("mongoose")

async function connectDB(){
    await mongoose.connect("Process.env.MONGO_URI")
    console.log("db connected")
}
module.exports = connectDB