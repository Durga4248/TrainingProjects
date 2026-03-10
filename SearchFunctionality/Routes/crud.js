var express= require('express');
var router=express.Router();
var userController=require('../controllers/crud')

router.get('/all',userController.all)
router.post('/post',userController.post)
router.get('/find',userController.findOne)
router.get('/findbyId/:id',userController.findbyId)
router.put('/findbyIdAndUpdate/:id',userController.findbyIdAndUpdate)
router.delete('/findbyIdAndDelete/:id',userController.findbyIdAndDelete)
module.exports=router