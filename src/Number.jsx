import { useState } from "react"

let Number=()=>{
    let [sum,setSum]=useState(0)
    let [min,setMin]=useState(20)
    return(
<div>
    <h1>{min}</h1>
    <h1>{sum}</h1>
    <h1>postive number</h1>
    <button onClick={()=>setSum(sum+1)}>ok</button>
    <button onClick={()=>setMin(min-1 )}>yes</button>

</div>
    )
}

export default Number