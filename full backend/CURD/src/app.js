// server ko create krna

const express = require('express')
const app = express()
app.use(express.json())  //middle ware jab hme data req.body me chiye hota he tab hme ye use krna hota he 

const notes =[]

// title , description
// post api is created api ka name /node he
app.post('/notes',(req,res)=>{
    notes.push(req.body); // push at the empty arry notes which is creates 

    res.status(201).json({
        message : "note created successfully"
    })
    // res.send("hi this side is hanish!")
})

app.get('/notes',(req,res)=>{
    res.status(200).json({
        message :"notes fetch successfully",
        notes : notes
    })
})
// delete/notes/:index

app.delete('/notes/:index',(req,res)=>{
    const index = req.params.index
    delete notes[index]
    res.status(200).json({
        message: "note deleted successfully"
    })
})
module.exports =app