const express=require('express');
const router=express.Router();
const authController=require('../controllers/auth.controller');

const multer=require('multer')

// temp keep image before change t0 64 
const upload=multer({storage:multer.memoryStorage()})

router.post('/register',upload.single("image"),authController.userRegister)
router.post('/login',authController.userLogin)



module.exports=router;