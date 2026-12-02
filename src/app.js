const express = require("express");
const app = express()
const bookModel = require("./models/books.model")
//books
app.use(express.json())
app.post("/book",async(req, res)=>{
    
    
    const bookData = req.body
    console.log(bookData)
    const book = await bookModel.create({
        name : req.body.name,
        author : req.body.author
    })
    res.status(201).json({
        message : "Books created successfully",
    })
})
module.exports = app;