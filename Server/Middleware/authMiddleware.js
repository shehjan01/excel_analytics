const jwt=require('jsonwebtoken');
const User=require('../Models/User');

const protect = async(req,res,next) => {
    let token;

    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        try{
            token=req.headers.authorization.split(' ')[1];
            const decode=jwt.verify(token,process.env.JWT_SECRET)

            req.user=await User.findById(decode.id).select('-password');
            next();
        }catch(err){
            console.error(err);
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }
    if(!token){
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
}

const admin=(req,res,next)=>{
    if(req.user && req.user.role==='admin'){
        next();
    }else{
        res.status(403).json({ message: 'Not authorized as an admin' });
    }
}

module.exports={protect,admin}