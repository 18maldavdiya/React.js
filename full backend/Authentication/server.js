require('dotenv').config(); // it is used for env import file
const app = require("./src/app");
const connectDB = require("./src/db/db")

connectDB();

app.listen(3000,(req,res)=>{
    console.log("server is runing in the port number 3000");
})