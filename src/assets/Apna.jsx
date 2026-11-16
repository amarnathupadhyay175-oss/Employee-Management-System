import { useState } from "react"

const Apna=()=>{
    const [x,setX]=useState(0)
    return(
        <div>
            {x}
            {
                x===1?<h2>yes</h2>:
                  x===2?<h2>yes</h2>:
                    x===3?<h2>yes</h2>:
                      x===4?<h2>yes</h2>:
                        x===5?<h2>no</h2>:null
            }
            <button onClick={()=>setX(x+1)}>count</button>
        </div>
    )
}
export default Apna