const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect("mongodb://localhost:27017/demoAccount")
        console.log( "Connected to MongoDB successfully");
    } catch (error) {
        console.log(error)
        
    }   
}

module.exports = connectDB