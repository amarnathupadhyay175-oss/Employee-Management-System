import { useState } from "react"

function True(){
    const[display,setDisplay]=useState(true)
return(
    <div>
        <h1>Togle is true in java script</h1>
        {
            display? <h2>Amar Upadhyay</h2>:null
        }
        <button onClick={()=>setDisplay(!display)}>function</button>
    </div>
)
}
export default True