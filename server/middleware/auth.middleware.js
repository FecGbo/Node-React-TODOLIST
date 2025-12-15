const {
generateAccessToken,
generateRefreshToken,
verifyAccessToken,
verifyRefreshToken

}=require('../services/auth.service')



const {users}=require('../models');
const jwt=require('jsonwebtoken');
const { where } = require('sequelize');

module.exports=async(req,res,next)=>{
    try{

        const  authHeader=req.headers.authorization;
        if(!authHeader)return res.status(401).json({
            message:"Token is Required!"
        })

        const [type,accessToken]=authHeader.split(" ");
        if(type !== "Bearer" || !accessToken) return res.status(401).json({
            message:"Invalid Token!"
        })

        // verify token

        try {
            const decoded=await verifyAccessToken(accessToken);
            req.user=decoded;
            return next();
        } catch (error) {

            if(error.name !== "TokenExpiredError"){
                return res.status(403).json({
                    message:"Invalid Access Token"
                })
            }

        }

        // access token is expired -> decode payload to verify user

        const decodedExpired=jwt.decode(accessToken);
        if(!decodedExpired || !decodedExpired.id) return res.status(401).json({
               message:"Cannot Decode Access Token"
        })

        // if access token is epired then check refresh token is expired or not

        const user=await users.findOne({where:{id:decodedExpired.id}});

        if(!user || !user.refreshToken) return res.status(401).json({
            message:"Refresh Token Not Found"
        })


        try {
           await verifyRefreshToken(user.refreshToken);
        } catch (error) {
            try {
                user.refreshToken=null;
                await user.save();
            } catch (error) {
                return res.json({message:error.message})
            }
            return res.status(403).json({
                message:"Refresh Token is Expired. Please Login Again!"
            })
        }

        // So refresh token is not expired yet . Generate new Token for Token Rotation

        const payload={id:user.id,name:user.name,email:user.email};

        
        const newAccessToken=await generateAccessToken(payload);
        const newRefreshToken= await generateRefreshToken(payload);

        // Save to database
        user.accessToken=newAccessToken;
        user.refreshToken=newRefreshToken;



        try {
            await user.save();
        } catch (error) {
            console.error("DB Save Error during token Refresh: ",error);
            return res.status(500).json({
                message:"System error during session up."
            })
            
        }


        res.setHeader('x-new-access-token',newAccessToken);
        res.setHeader('Access-Control-Expose-Headers','x-new-access-token');


        return next();



    }catch(e){
        console.log(e);
        return res.status(500).json({message:e.message})
    }
}