import { useState } from "react"

function Hari(){
    const[count,setCount]=useState(1)

    return(
        <div>
            my name is hari
            <h1>{count}</h1>
            <button onClick={()=>setCount(count+1)}>click me</button>
        </div>
    )
}
export default Hari