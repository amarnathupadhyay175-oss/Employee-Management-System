import { useState } from "react"

function Nokia(){
    const [fd,setFd]=useState("")
return(
    <div>
        {fd}
        <h1> My first Project In React</h1>
        
        <input type="text"value={fd}onChange={(event)=>setFd(event.target.value)}placeholder="hye mera dil" />
        <button onClick={()=>setFd("")}>cut</button>
    </div>
)
}
export default Nokia