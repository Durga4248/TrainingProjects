const mongoose=require('mongoose');

const mongooseSchema= new mongoose.Schema({
   Email: {
         type:String,
          minlength:5,
         maxlength:30,
         unique:true
        },
    Password: {
            type:String,
             minlength:8,
            maxlength:20
           },
    Phone : {
        type:String,
        unique:true,
        minlength:10,
        maxlength:10
    },
    Booked_Movies:[{
        Movie_Name:String,
        No_Tickets: Number,
        City:String,
        Theatre:String
    }],
    Canceled_Movies:[{
        Movie_Name:String,
        No_Tickets: Number,
        City:String,
        Theatre:String
    }]
   });

module.exports=mongoose.model('Post',mongooseSchema);