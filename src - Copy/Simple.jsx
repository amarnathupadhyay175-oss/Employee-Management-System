import { useState } from "react"

const Simple=()=>{
    const [count,setCount]=useState(0)
    const [recount,setRcount]=useState(100)
    return(
        <div>
        <h1> Interger Number</h1>
         <>{count}</>
        <>{recount}</>
      
        <button onClick={()=>setCount(count+1)}>Change Simple</button>
        <button onClick={()=>setRcount(recount-1)}>unchange</button>
        </div>
    )
}
export default Simple