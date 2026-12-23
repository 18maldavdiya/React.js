const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken")

// Async function to handle user registration
async function registerUser(req,res) {
     // Extract username, email and password from request body
    const {username,email,password} = req.body;

// Create a new user document in MongoDB
    const user = await userModel.create({
        username,email,password
    })

}

module.exports = {registerUser}