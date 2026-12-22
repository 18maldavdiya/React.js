// create a schema 
const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({ // this is used for the creating the schema in database
    title : String,   //string s data type
    description : String,
})

const noteModel = mongoose.model('node',noteSchema)



module.exports = noteModel

// we create notemodule to perform the CURD oprations , it mate eassy to make cured 

//in title and description we write string if we want to staore the age than we have to write age = number or for dob er use date