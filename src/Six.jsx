import { useEffect, useState } from "react"

const Clock=()=>{
    const[amar,setAmar]=useState(0);
    useEffect(()=>{
        setInterval(() => {
          setAmar(new Date().toLocaleTimeString())  ;
        }, 1000);
    },[])
    return(
        <div>
            <h1>
                Time Management;
                {amar}
            </h1>
        </div>
    )
}
export default Six