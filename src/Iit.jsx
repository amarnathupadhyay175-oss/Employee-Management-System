import { useState } from "react"

function Itx(){
    const [kb,setKb]=useState("22")
    return(
        <div>
            <h1>
                Welcome my react page;{kb}
            </h1>
            <input type="text"value={kb}onChange={(event)=>setKb(event.target.value)}placeholder="Enter a number" />
            <button onClick={()=>setKb("")}>click me</button>      
        </div>
    )
}
export default Itx