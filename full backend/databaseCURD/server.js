const app = require('./src/app')
const connectDb = require('./src/db/db')

connectDb()

app.listen(3000,(req,res)=>{
    console.log('port is listening at the post number 3000')
})