const express=require('express');
const router=express.Router();
const postcontroller=require('../controllers/post');

router.get('/',postcontroller.getpost);
router.post('/post',postcontroller.createpost);

module.exports=router