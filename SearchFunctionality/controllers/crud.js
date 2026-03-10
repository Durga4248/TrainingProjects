
const user= require('../model/crud');

exports.all=(req,res)=>{
    
    const allUsers=user.find().then(users=>res.send(users)).catch((err)=>res.send('something went wrong'))
    
}

exports.post=(req,res)=>{
    try{
       const NewUser= new user({
        name:req.body.name,
        city:req.body.city
        })
        NewUser.save().then(()=>res.send('saved successfully')).catch((err)=>res.send(err))
        }catch(err){
        res.status(400).send(err)
    }
}

exports.findOne=(req,res)=>{
    try{
        user.findOne({name:req.body.name}).then(users=>res.send(users.city)).catch((err)=>res.send('something went wrong'))
       
    }catch(err){
        res.status(400).send(err);
    }
}

exports.findbyId=(req,res)=>{
    try{
        user.findById(req.params.id).then(users=>res.send(users)).catch((err)=>res.send('something went wrong'))
    }catch(err){
        res.status(400).send(err)
    }
}

exports.findbyIdAndUpdate=(req,res)=>{
    try{
       user.findByIdAndUpdate(req.params.id,{
           subject:req.body.subject
       }).then(()=>res.send('updated successfully')).catch((err)=>res.send('something went wrong'))
    }catch(err){
      res.status(400).send('unable to update')
    }
}

exports.findbyIdAndDelete=(req,res)=>{
    try{
        user.findByIdAndRemove(req.params.id).then(()=>res.send('removed successfully')).catch((err)=>res.send('something went wrong')) 
    }catch(err){
        res.status(400).send('unable to remove')
    }
}