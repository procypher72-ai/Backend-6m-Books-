const mongoose = require("mongoose");

async function connectDB(){
    mongoose.connect("mongodb+srv://procypher72_db_user:C70fRVM02anI2deJ@cluster0.py9eiif.mongodb.net/books")
    .then(()=>{
        console.log("MongoDB Connected...")
    })
    .catch((err)=>{
        console.log('Error', err)
    })
}

module.exports = connectDB;