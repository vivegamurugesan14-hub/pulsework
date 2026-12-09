import { useEffect, useState } from "react";
import { Button } from "./ui/button"
function Counter (){
    const[count,setcount]=useState(0);
    function increase(){
        setcount(count+1)
    }
    function decrease(){
        setcount(count-1)
    }
    useEffect(()=>{
        console.log("count updated");
    },[count]);
    return(
   <>
    <h3> Counter App </h3>

    <p>{count}</p>
    <h2>          </h2>
    <Button onClick={increase}>incremet</Button>

    <Button onClick={decrease}> decrement</Button>

   </>
    )
}
export default Counter 
