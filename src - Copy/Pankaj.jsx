import { useEffect, useState } from "react"

const Pankaj=()=>{
    const[bca,setBca]=useState("")
    useEffect(()=>{
        setInterval(()=>{
            setBca(new Date().getUTCMilliseconds())
        },1000)
    },[])
    return(
        <div>
            <h1>
                Month
            </h1>
            {bca}
        </div>
    )
}
export default Pankaj