const { where } = require('sequelize');
const { users } = require('../models');
const {
    hashPassword,
    comparePassword,
    generateAccessToken,
    generateRefreshToken
} = require('../services/auth.service');

const userRegister = async (req, res) => {
    try {
        let base64Image = null;

        // Convert uploaded image to base64
        if (req.file) {
            base64Image = req.file.buffer.toString("base64");
        }
        

        // Extract data from request body
        const { email, password} = req.body;
        

        // Merge into one object
        const data = { ...req.body, image: base64Image };

        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({ message: "EMAIL AND PASSWORD REQUIRE." });
        }

        // Check if email already exists
        const checkMail = await users.findOne({ where: { email } });
        if (checkMail) {
            return res.status(400).json({ message: "EMAIL ALREADY EXIST." });
        }

        // Hash password and create user
        const hashed = await hashPassword(password);
        const user = await users.create({ ...data, password: hashed });

        console.log("BODY:", req.body);
console.log("FILE:", req.file);


        // Return safe user data
        return res.status(201).json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                image:user.image,
            }
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};


const userLogin=async(req,res)=>{
    try {
        const {email,password}=req.body;
        const user=await users.findOne({where:{email}});
        if(!user) return res.status(401).json({message:"Email Is Not Register Yet!"});


        const match=await comparePassword(password,user.password);
        if(!match) return res.status(401).json({message:"INCORRECT PASSWORD"});

        const accessToken=await generateAccessToken({
            id:user.id,
            name:user.name,
            email:user.email
        })

        const refreshToken=await generateRefreshToken({
            id:user.id,
            name:user.name,
            email:user.email
        })

        user.accessToken=accessToken;
        user.refreshToken=refreshToken;

        await user.save();

        res.status(200).json({
            message:"Login Success",
            user
        })

    } catch (error) {
        return res.status(500).json({message:error.message})
    }
}


module.exports={
    userRegister,
    userLogin
}