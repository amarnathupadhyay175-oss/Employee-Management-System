import { useState } from "react"

function Li(){
    const [amar,setAmar]=useState("input type in react js " )
    return(
        <div>
            <h3> Input type script in React js</h3>
            <hr />
            <input type="text   " onChange={(event)=>setAmar(event.target.value)}placeholder="Enter a  Name" />
            <h2>{amar}</h2>
            <hr />
            <button value={amar} onClick={()=>setAmar("")}>submit</button>
        
            
        </div>
    )
}
export default Li