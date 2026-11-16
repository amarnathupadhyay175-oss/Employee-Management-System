
/*import { startTransition } from "react";

function College(){
    const[pendig,startTranstion]=useTranstion();
    const ramMandir=()=>{
        startTransition(async()=>{
            await new Promise(res=>setTimeout(res,5000));
        })
    }
    return(
        <div>
            <h1>Welcome my college</h1>
            {
                pendig && <h2>Loading...</h2>
            }
            <button disabled={pendig} onClick={ramMandir}>push me</button>
        </div>
    )
}
    */
// export  default College;

// import { useState, useTransition } from "react";

// function Collge(){
//     const[pending,startTransition]=useTransition();
    
//     const amarButton=()=>{
//         startTransition(async()=>{
//              await new Promise(res=>setTimeout(res,2000));
        
//         })
    
//     }

//     return(
//         <div><h1>        
//             Status Hook in React JS
//             </h1>
//             {
//              pending && <h2> Loading...</h2>
             
//             }
//             <button disabled={pending} onClick={amarButton}>click me</button>
//             </div>
//     )
// }
// export default Collge;
import { useTransition } from "react";

function College() {

    const [isPending, startTransition] = useTransition();

    const ramMandir = () => {
        startTransition(() => {
            setTimeout(() => {
                console.log("Task complete");
            }, 5000);
        });
    };

    return (
        <div>
            <h1>Welcome my college</h1>

            {isPending && <h2>Loading...</h2>}

            <button disabled={isPending} onClick={ramMandir}>
                Push me
            </button>
        </div>
    );
}

export default College;