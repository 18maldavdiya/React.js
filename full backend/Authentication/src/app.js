const express = require('express')
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth.routes')
const app = express()

app.use(express.json());

app.use('/api/auth', authRoutes)
// jo bhi api tumne create ki he routes me vo acces krne ke liye hme api/auth prefix lgana pdta he
module.exports =app;