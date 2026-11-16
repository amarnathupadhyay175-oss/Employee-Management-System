import { useState } from "react"

function Counter(){
    const [count,setCount]=useState(0)
    const[rcount,setRcount]=useState(50)
    return(
        <div>
           
            <h1>count the number</h1>
             <h1>{count};{rcount}</h1>

            <button onClick={()=>setCount(count+1)}>Update Counter</button>
            <button onClick={()=>setRcount(rcount-1)}>less then</button>
        </div>
    )
}

export default Counter