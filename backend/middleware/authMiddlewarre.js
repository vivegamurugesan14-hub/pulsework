import jwt from "jsonwebtoken"


const authMiddleware=(req,res,next)=>{

     const token=req.cookies.token;
     
     
     if(!token){
        return res.status(401).json({message:"please login first"});
     }
     try{
        const decode=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decode;
        next();
     }
     catch(err){
        return res.status(401).json({message:"invalid token"});
     }

    }
    export default authMiddleware;