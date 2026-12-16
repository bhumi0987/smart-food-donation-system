const express=require('express');
const route=express.Router();
const User=require('./../models/user')
const jwtModule=require('./../jwt')
const jwtAuthMiddleware = jwtModule.jwtAuthMiddleware || (jwtModule.default && jwtModule.default.jwtAuthMiddleware);
const generateToken = jwtModule.generateToken || (jwtModule.default && jwtModule.default.generateToken);
route.post('/signup',async(req,res)=>{
    try{
        const { name, email, password } = req.body || {};
        if (
            typeof name !== 'string' || !name.trim() ||
            typeof email !== 'string' || !email.trim() ||
            typeof password !== 'string' || !password
        ) {
            return res.status(400).json({ error: 'name, email and password are required' });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(400).json({ error: 'User with the same email already exists' });
        }
        const newUser = new User({ name: name.trim(), email: normalizedEmail, password });
        const response = await newUser.save();
        const payload={
            _id:response._id,
            id:response._id,
            name:response.name
        }
        const token=generateToken(payload);
        res.status(201).json({
            user: {
                id: response._id,
                name: response.name,
                email: response.email
            },
            token
        });
    }catch(err){
        if (err.name === 'ValidationError') {
            return res.status(400).json({ error: err.message });
        }
        console.error(err);
        res.status(500).json({error:"Unable to create account"});
    }
  })




route.post('/signin',async(req,res)=>{
    try{
        const { username, password } = req.body || {};
        if (typeof username !== 'string' || !username.trim() || typeof password !== 'string' || !password) {
            return res.status(400).json({error:'username and password are required' });
        }
        const identifier = username.trim();
        const user = await User.findOne({
            $or: [
                { email: identifier.toLowerCase() },
                { name: identifier }
            ]
        });
        if(!user||!(await user.comparePassword(password))){
            return res.status(401).json({error:"invalid data"})
        }
        const payload={
            _id:user._id,
            id:user._id,
            name:user.name
        }
        const token=generateToken(payload)
        res.json({ token });
    }catch(err){
        console.error(err);
        res.status(500).json({error:"Internal server error"});
    }       
})


route.put('/profile/password',jwtAuthMiddleware,async(req,res)=>{
    try{
        const userId=req.user._id || req.user.id;
        const {currentPassword,newPassword}=req.body;
        if (!currentPassword||!newPassword) {
            return res.status(400).json({error:'Both currentPassword and newPassword are required' });
        }
        const user=await User.findById(userId);
        if(!user||!(await user.comparePassword(currentPassword))){
            return res.status(401).json({error:"invalid data"})
        }
        user.password=newPassword;
        await user.save();
        console.log("password updated");
        res.status(200).json({message:"password updated"});
    }catch(err){
        console.log(err)
        res.status(500).json({err:"internal server error"})
    }
})


route.put('/profile/role',jwtAuthMiddleware,async(req,res)=>{
    try{
        const userId=req.user._id || req.user.id;
        const {newRole}=req.body;
        if (!newRole) {
            return res.status(400).json({error:'newRole are required' });
        }
        const user=await User.findById(userId);
        if (!user) {
            return res.status(404).json({error:"User not found"});
        }
        user.role=newRole;
        await user.save();
        console.log("role updated");
        res.status(200).json({message:"role updated"});
    }catch(err){
        console.log(err)
        res.status(500).json({err:"internal server error"})
    }
})



route.get('/profile',jwtAuthMiddleware,async(req,res)=>{
    try{
        const userData=req.user
        const userId=userData._id || userData.id
        const user=await User.findById(userId).select('-password')
        if (!user) {
            return res.status(404).json({error:"User not found"});
        }
        res.status(200).json({user})
    }catch(err){
        console.log(err);
        res.status(500).json({ err: "internal server error" });
    }

})

module.exports=route