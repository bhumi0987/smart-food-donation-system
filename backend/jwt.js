const path=require("path");
const jwt=require("jsonwebtoken");
require('dotenv').config({ path: path.join(__dirname, '.env') });

const jwtAuthMiddleware=(req,res,next)=>{
    const authorization=req.headers.authorization;
    
    if(!authorization){
        return res.status(401).json({error:'Token not found'});
    }
    const token=req.headers.authorization.split(' ')[1];
    if(!token){
        return res.status(401).json({error:'unauthorized'});
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        req.user=decoded
        next();
    }
    catch(err){
        console.log(err);
        res.status(401).json({error:'invalid token'});
    }
}

const generateToken=(userData)=>{
    return jwt.sign(userData,process.env.JWT_SECRET);
}

exports.jwtAuthMiddleware = jwtAuthMiddleware;
exports.generateToken = generateToken;