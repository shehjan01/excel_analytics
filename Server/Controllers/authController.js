const asynchandler=require('express-async-handler');
const User=require('../Models/User');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');

const genrateToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:'30d'});
}

const register=asynchandler(async(req,res)=>{
    const {userName,email,password,role}=req.body;

    if(!userName || !email || !password){
        res.status(400).json({message:'User Already Exist'});
    }

    try{
        const salt = await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        const user=await User.create({
            userName,
            email,
            password:hashedPassword,
            role,
        })
     return res.status(201).json({message:'User Created Sucessfully',user:{id:user._id,userName:user.userName,email:user.email,role:user.role}});
    }catch(err){
        res.status(400).json({message:'Invalid User Data',error:err.message});
    }
});

const login=asynchandler(async(req,res)=>{
    const {email,password}=req.body;
    try{
    const user=await User.findOne({email});

    if(!user){
        return res.status(400).json({message:'There Will Be No User From This Email So Please Enater The Valid Email'})
    }

    const comparePassword=await bcrypt.compare(password,user.password);

    if(!comparePassword){
        return res.status(400).json({message:'Invalid Paasword'});
    }

    res.status(201).json({message:'User Login Sucessfully',token:genrateToken(user._id),user:{id:user._id,userName:user.userName,email:user.email,role:user.role}});
    }catch(err){
        res.status(400).json({message:'Invalid User Data',error:err.message});     
    }
});

const getMe=asynchandler(async(req,res)=>{
    res.status(200).json({
        id: req.user._id,
        username: req.user.username,
        email: req.user.email,
        role: req.user.role,
    })
});

module.exports={
    register,
    login,
    getMe
}