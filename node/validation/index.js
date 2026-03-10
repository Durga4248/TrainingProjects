exports.createPostValidator=(req,res,next)=>{
    req.check('StudentName','Enter name').notEmpty()
    req.check('StudentName','Enter name between 5 t0 30 characters').isLength({
        min:5,
        max:30
    })

    req.check('City','Enter city').notEmpty()
    req.check('City','Enter city name between 5 t0 20 characters').isLength({
        min:5,
        max:20
    })

    const error=req.validationErrors()
    if(error){
        const firstError=error.map(error=>error.msg)
        return res.status(400).json({error: firstError})
    }
    next()
}