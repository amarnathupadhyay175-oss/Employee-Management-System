import { useState } from "react"

function Sunil(){
    const [amar,setAmar]=useState("")
    return(
        <div>
            <h1>I am student from BCA</h1>
            <h2>{amar}</h2>
            <input type=""value={amar}onChange={(event)=>setAmar(event.target.value)}placeholder="cancil" />
            <button onClick={()=>setAmar("")}>Cancil</button>
        </div>
    )
}
export default Sunil