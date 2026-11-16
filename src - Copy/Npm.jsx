import { useState } from "react"

function Npm(){
    const [val,setVal]=useState("xxxxx")
    return(
        <div>
            <h2>
                {val}
            </h2>
            <input type="text" value={val}onChange={(event)=>setVal(event.target.value)}placeholder="Enter a Name" />
            <button onClick={(val)=>setVal("")}>click me</button>
        </div>
    )
}
export default Npm