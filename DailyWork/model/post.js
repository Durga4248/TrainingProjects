const mongoose=require('mongoose');


const schema= mongoose.Schema({
    name:{
        type:String,
        required:"name is required",
        minlength:5,
        maxlength:15
    },
    city:{
        type:String,
        required:"city is required",
        minlength:4,
        maxlength:20
    }
})

module.exports=mongoose.model('details',schema);