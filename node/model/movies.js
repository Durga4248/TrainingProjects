const mongoose=require('mongoose');

const movies=mongoose.Schema({
    MovieName:{
        type:String,
        
    },
    ReleaseDate:{
        type:String
    }
})

const movie = mongoose.model('movies',movies);

module.exports = movie;