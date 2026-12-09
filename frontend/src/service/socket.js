import {io} from "socket.io-client"

// const socket=io("http://localhost:5000",{
//     withCredentials:true
// })
const socket=io(import.meta.env.VITE_SOCKET_URL,{
    withCredentials:true,
    autoConnect:false
})
 //Connect to backend
        socket.on("connect",()=>{
            console.log("connected to socket",socket.id);
        });

        //Check connection error
        socket.on("connect_error",(err)=>{
            console.log("Connection Error:",err.message);
        });
export default socket;