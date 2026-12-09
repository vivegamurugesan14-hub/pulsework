import jwt from "jsonwebtoken";

const socketAuth=(socket,next)=>{
    try{
        //get cookies from the connection request
        const cookieHeader=socket.handshake.headers.cookie;

        //find the token cookie
        const token = cookieHeader
            .split(";") 
            .find((item) => item.trim().startsWith("token="))
            ?.split("=")[1];
    
        //check token
        if(!token){
            return next(new Error("Authentication required"));
        }
    
        //verify JWT
        const decoded=jwt.verify(
            decodeURIComponent(token), 
            process.env.JWT_SECRET
        );

        //Store user details
        socket.user=decoded;

        next();

    }catch(error){
        next(new Error("Invalid or expired token"));
    }  
};

export default socketAuth;