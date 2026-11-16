import { useState } from "react"

function Vivo(){
     const [amar,setAmar]=useState("55")
    return(
               <div>
            
            <h1>Custmoar;{amar}</h1>
            <input type="text"value={amar}onChange={(event)=>setAmar(event.target.value)}placeholder="Enter a number" />
            <button onClick={()=>setAmar("")}>Edit</button>
        </div>
    )
}
export default Vivo


