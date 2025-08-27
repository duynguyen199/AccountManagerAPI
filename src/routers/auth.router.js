const express = require("express")  
const authRouter = express.Router()
const { login, register } = require("../controllers/auth.controller")       
const asyncMiddleWare = require("../middleware/async.middleware")

authRouter.route("/login" ,(req,res,next) =>{
    console.log("Accont logined")
    next()
},asyncMiddleWare(login))
authRouter.route("/register", asyncMiddleWare(register))      
module.exports = authRouter