const accountRouter = require("./account.router")
const postRouter = require("./post.router")

module.exports= (app)=>{
    app.use('/api/account',accountRouter)
    app.use('/api/post',postRouter)
}