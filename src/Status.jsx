import { useState, useTransition } from "react";

function Status(){
    const[pending,startTransition]=useTransition();
    
    const amarButton=()=>{
        startTransition(async()=>{
             await new Promise(res=>setTimeout(res,2000));
        
        })
    
    }

    return(
        <div><h1>        
            Status Hook in React JS
            </h1>
            {
             pending && <h2> Loading...</h2>
             
            }
            <button disabled={pending} onClick={amarButton}>click me</button>
            </div>
    )
}
export default Status;