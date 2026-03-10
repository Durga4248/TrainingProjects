const PostSchema=require('../model/post');

 exports.getPost=(req,res)=>{
     res.json({
         StudentDetails:[
             {
                 'student':'durga'
             },
             {
                 'student':'manasa'
             }
         ]
     })
 }

 exports.createPost=(req,res)=>{
     /* req.json({
         'StudentName':'mounika',
         'City':'guntur'
     }) */
     const post=new PostSchema(req.body)
     console.log('creating post:',req.body)
     res.status(200).json({post:req.body})
    
 }
