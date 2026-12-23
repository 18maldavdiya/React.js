const express = require('express')
const multer = require('multer')
// multer is a middleware which is used for file and image sharing in req.body
const uploadFile = require('./services/storage.service')
const app = express();
app.use(express.json());

const upload = multer({storage : multer.memoryStorage()}) // it is the middleware we use for the uplofing files 

app.post('/create-post',upload.single('image') ,async(req,res)=>{
    console.log(req.body);
    console.log(req.file);
})


module.exports =app