// import { useTransition } from "react";

import { promises } from "node:dns"

// function Shagun(){
//  const[lip,startTransition]=useTransition()
//  const amarButton=()=>{
//     startTransition(async()=>{
//         await new Promise(res=>setTimeout(res,2000))
//     })
//  }


 
//     return(
//         <div>
//             <h1>
//                 Comeing new Event handling in 2026  future demond of fronted devloper in ract js
//             </h1>
//             <h1>
//             {
//                 lip && <h2>comeing...</h2>
//             }
//             </h1>
//             <button disabled={lip} onClick={amarButton}>click me</button>
//         </div>
//     )
// }
// export default Shagun


function Shagun(){
    const[amar,startTransition]=useTransition()
    const amarButton=()=>{
    startTransition(async()=>{
        await nwePromise(res=>setTimeout(res,5000))

        })
    }
    
  
    return(
        <div>
            <h1>
                Welcome to React js in KBITM
            </h1>
         <h1>
            {

                amar && <h2> Loading</h2>
            }
            
     </h1> 
     {/* <button disabled={amar} onClick={amarButton}>Clear me</button> */}
        </div>
    )
}
export default Shagun