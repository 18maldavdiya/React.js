// it is used to create a schema in database
const mongoose = require("mongoose");
const postSchema = new mongoose.Schema({
    image: String,
    caption: String,
})
//post is the name of the collection only 
const postModel = mongoose.model("post" , postSchema)

module.exports = postModel;