// Importing mongoose package.
// Mongoose helps Node.js connect with MongoDB
// and provides methods to work with MongoDB.
const mongoose = require('mongoose');


// Creating a schema using mongoose.Schema().
// Schema defines the structure of documents
// that will be stored in the MongoDB collection.
const userSchema = new mongoose.Schema({

    // username field: Stores the user's name.
    // String means the value must be a string.
    username: String,

    // email field: Stores the user's email address.
    email: String,

    // password field: Stores the user's password.
    password: String

});


// Creating a model named 'user' using the userSchema.
// Model allows us to perform CRUD operations
// (Create, Read, Update, Delete) on the users collection.
const userModel = mongoose.model('user', userSchema);


// Exporting the model so we can use it
// in other files like routes or controllers.
module.exports = userModel;