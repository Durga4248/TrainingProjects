/* const express=require('express');
const routes=express.Router();
const validation=require('../validation')
const PostControllers=require('../controllers/post')

routes.get('/',PostControllers.getPost)
routes.post('/users',validation.createPostValidator,PostControllers.createPost)
//routes.delete('/usersDelete',PostControllers.deletePost)


module.exports=routes; */

/* const res = require("express/lib/response") */

 exports.page1=()=>{
    res.sendFile(__dirname,"./page1.html")
} 

//console.log(__dirname);


