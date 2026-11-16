import { useEffect } from "react"

const Ind=()=>{
    const handleInd=({count})=>{
        console.log("handleInd called")
    }
    useEffect(()=>{
    handleInd()
    },[])

    return(
        <div>
            <h1>
                INDIA is the big companay{count}
            </h1>
        </div>
    )
}
export default Ind