import { useEffect } from "react";

const Trimax=({count})=>{

    const handleCounter=()=>{
        console.log("handleCounter is called")
        useEffect(()=>{
            handleCounter();
        })
    }
    
    return(
        <div>
            <h1>
                Counter Component
            </h1>
        </div>
    )
}
export default Trimax;