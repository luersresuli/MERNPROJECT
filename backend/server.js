let express = require('express');
let app = express()

//Krijimi i nje API
app.use("/", (req,res)=>{
    res.send("Hello")
})


//Krijimi i serverit
app.listen(5000, ()=>{
    console.log("Server created")
})