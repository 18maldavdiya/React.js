const express = require('express');

const app = express() //app is a variable in which we create instance of an server and instence is saved in the app, server create ho rha he per start nhi ho rha he.

app.get('/', (req,res)=>{
    res.send("Hello world")// req is is used to take data from the frentend, res => responce it  is used to send the responce of the data from the backend part
})

app.get('/about',(req,res)=>{
    res.send("About page")
})
app.listen(3000) //listen is a method which is used to start the server 