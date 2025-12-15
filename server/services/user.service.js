const db=require('../models');
const { generateAccessToken, generateRefreshToken,hashPassword } = require('./auth.service');

const getAlluser=async()=>{
    return db.users.findAll();
}


const getUserById=async(id)=>{
    const exist=await db.users.findByPk(id);
    if(!exist){
        const error = new Error("User Not Found!");
        error.status=404;
        throw error;
    }

    return exist;
}


const updateUser = async (id, data = {}, fileBuffer = null) => {
    const exist = await db.users.findByPk(id);
    if (!exist) {
        const error = new Error("User Not Found!");
        error.status = 404;
        throw error;
    }

    // image: keep existing type (Buffer vs base64 string)
    let imageValue = exist.image;
    if (fileBuffer) {
        const existingIsBuffer = Buffer.isBuffer(exist.image);
        imageValue = existingIsBuffer ? fileBuffer : fileBuffer.toString('base64');
    }

    // password: hash only if provided, otherwise preserve existing
    let passwordValue = exist.password;
    if (data.password) {
        passwordValue = await hashPassword(data.password);
    }

    // Merge existing values with incoming (incoming overrides)
    const updatePayload = {
        ...exist.toJSON(),
        ...data,
        password: passwordValue,
        image: imageValue
    };

    const updated = await exist.update(updatePayload);


    // regenarate tokens to matches update profiles

    const tokenPayload={
        id:updated.id,
        name:updated.name,
        email:updated.email
    };


    const accessToken=await generateAccessToken(tokenPayload);
    const refreshToken=await generateRefreshToken(tokenPayload);



  await updated.update({accessToken,refreshToken});
  await updated.reload();


  return updated;
   
}


const deleteUser=async(id)=>{
    const exist=await db.users.findByPk(id);

     if(!exist){
        const error = new Error("User Not Found!");
        error.status=404;
        throw error;
    }

    await exist.destroy();

    return {message:"User Delete Successful"}
}




module.exports={
    getAlluser,
    getUserById,
    updateUser,
    deleteUser,
}