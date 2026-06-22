const express = require("express")

const app = express()
const notes =[]

app.get("/notes", ( res, req) => {
    
})

app.post("/notes" , (req , res) =>{
   console.log(req.body)
   res.send("notes created")

   app.push(req.body)
})


module.exports = app