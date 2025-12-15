const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
require('dotenv').config();


const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;


const ACCESS_EXP = process.env.ACCESS_TOKEN_EXP;
const REFRESH_EXP = process.env.REFRESH_TOKEN_EXP;


const hashPassword = (password) => {
    return bcrypt.hash(password, 10);
}


const comparePassword = (password, hash) => {
    return bcrypt.compare(password, hash);
}

const generateRefreshToken = (payload) => {
    return new Promise((resolve, reject) => {
        jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_EXP }, (err, token) => {
            if (err) return reject(err);
            resolve(token);
        });
    });
}

const generateAccessToken = (payload) => {
    return new Promise((resolve, reject) => {
        jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_EXP }, (err, token) => {
            if (err) return reject(err);
            resolve(token);
        });
    });
}


// For verify token is expire or not

const verifyRefreshToken = (refreshToken) => {
    return new Promise((resolve, reject) => {
        jwt.verify(refreshToken, REFRESH_SECRET, (err, decoded) => {
            if (err) return reject(err);
            resolve(decoded);
        });
    });
}

const verifyAccessToken=(accessToken)=>{
    return new Promise((resolve,reject)=>{
        jwt.verify(accessToken,ACCESS_SECRET,(err,decoded)=>{
            if(err) return reject(err);
            resolve(decoded);
        });
    });
}

module.exports = {
    hashPassword,
    comparePassword,
    generateRefreshToken,
    generateAccessToken,
    verifyRefreshToken,
    verifyAccessToken
}