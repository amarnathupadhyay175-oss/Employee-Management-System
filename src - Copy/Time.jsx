import { useEffect, useState } from "react"

const Time=()=>{
    const[target,setTarget]=useState(0)
    useEffect(()=>{
    setInterval(() => {
        setTarget((new Date().toLocaleTimeString()))
    }, 1000);
    },[])
    return(
<div>
    <h1>
        {target}
        Perfact time 
    </h1>
</div>
    )

}
export default Time