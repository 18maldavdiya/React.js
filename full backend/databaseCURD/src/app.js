const express = require('express')
const noteModel =require("./models/node.model")
const app = express();
app.use(express.json());

app.post('/notes',async(req,res)=>{
    const data = req.body //{title , description}
    await noteModel.create({
        title : data.title,
        description : data.description
    })
    res.status(201).json({
        message :"data is feach sucssesfully"
    })
})

module.exports =app