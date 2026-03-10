var mongoose=require('mongoose');

var crud=new mongoose.Schema({
    name:{
        required:true,
        type:String,
        minlength:3,
        maxlength:20
    },
    city:{
        required:true,
        type:String,
        minlength:5,
        maxlength:15
    }
})

module.exports=mongoose.model('CrudOperation',crud);