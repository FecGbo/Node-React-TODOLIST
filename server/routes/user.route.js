const userController=require('../controllers/user.controller')
const authMiddleware=require('../middleware/auth.middleware')
const express=require('express')
const router=express.Router();
const multer=require('multer')
const upload=multer({storage:multer.memoryStorage()})



router.get('/users',authMiddleware,userController.getAlluser)
router.get('/users/:id',userController.getUserById)
router.put('/users/:id',authMiddleware,upload.single('image'),userController.updateUser)
router.delete('/users/:id',authMiddleware,userController.deleteUser)


module.exports=router


