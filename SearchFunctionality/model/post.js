const mongoose=require('mongoose');

/* var userSchema = new mongoose.Schema({
    name: String,
    email:String
});

//var userModel=mongoose.model('users',userSchema);

module.exports = mongoose.model('users',userSchema); */
/* var imageSchema=new mongoose.Schema({
    Name:String,
    Hero:String,
    img:{
        data:Buffer,
        content_type:String
    }
})
  
//Image is a model which has a schema imageSchema
  
module.exports = new mongoose.model('ImageUpload', imageSchema); */

const imageSchema = new mongoose.Schema({
    Name: {
      type: String,
      required: true,
    },
    Hero: {
      type: String,
      required: true,
    },
    img: {
      type: String,
      default: 'placeholder.jpg',
    }
  });

  module.exports = mongoose.model('imageModel', imageSchema);
