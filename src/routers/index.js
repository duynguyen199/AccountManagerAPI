
const accountRouter = require("./account.router")
const authRouter = require("./auth.router")
const productRouter = require("./product.router")

module.exports= (app)=>{
    app.use('/api/account',accountRouter)
    app.use('api.auth',authRouter)
    app.use('/api/product',require(productRouter))
    // app.use('/api/post',postRouter)
}