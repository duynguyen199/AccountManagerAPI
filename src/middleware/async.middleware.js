function asyncMiddleWare(fn){
    return async(req,resizeBy,next)=>{
        try {
            await fn(req,res,next)
        } catch (error) {
            next(error)
        }
    }
}
module.exports= asyncMiddleWare