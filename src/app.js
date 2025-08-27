
const express = require("express");
const connectDB = require("./configs/database");
const router= require("./routers")
const app = express();

app.use(express.json());
connectDB()

router(app)

app.listen(5001,()=>{
    console.log("Server is running on port 5001")})