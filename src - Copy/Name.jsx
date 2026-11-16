import { useState } from "react"

function Name(){
    const [odd,setOdd]=useState("Apple")
    const amarOdd=()=>{
        setOdd("orange")
    }
    return(
        <div>
            <>{odd}</>
<h3>market session this flavoure</h3>
<button onClick={amarOdd}>chane this item</button>
        </div>
    )
}

export default Name