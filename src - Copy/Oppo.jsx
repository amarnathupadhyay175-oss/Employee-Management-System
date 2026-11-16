import { useState } from "react"

function Oppo(){
    const [pen,setPen]=useState("Kbitm")
    return(
        
        <div>
            <h1>
                my self amar;{pen}
                
            </h1>
            <input type="text"value={pen}onChange={(event)=>setPen(event.target.value)}placeholder="cut" />
            <button onClick={()=>setPen("")}>cut</button>
        </div>
    )
}

export default Oppo