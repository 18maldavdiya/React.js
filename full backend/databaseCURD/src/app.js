const express = require('express')
const noteModel =require("./models/node.model")
const app = express();
app.use(express.json());

app.post('/notes',async(req,res)=>{
    const data = req.body //{title , description , async and await is used becose data come from the server we dont know who much kime it take to come data from server}
    await noteModel.create({
        title : data.title,
        description : data.description
    })
    res.status(201).json({
        message :"data is feach sucssesfully"
    })
})

app.get('/notes',async(req,res)=>{
    const notes = await noteModel.find() // find() is create a empty array to stor the data
    //finfOne() => it is used to fide 1 single thing in an array example it used title : "develpoer" it if exist than its ok othervise it return null array

    res.status(200).json({
        message: "Notes feaches successfuly",
        notes : notes
    })
})

app.delete('/notes/:id',async(req,res)=>{
    const id =req.params.id

    await noteModel.findOneAndDelete({
        _id :id
    })
    res.status(200).json({
        message : "note deleted sucssesfully"
    })
})

app.patch('/notes/:id',async(req,res)=>{
    const id = req.params.id
    const description = req.body.description
    await noteModel.findOneAndUpdate({_id:id},{description:description})
// findoneand pdate is the method which is used to find the data and update it dive 2 parameters one is at which place we have to apdate and one is what we have to update
    res.status(200).json({
        message:"Note is updates sucssefully"
    })
})

module.exports =app