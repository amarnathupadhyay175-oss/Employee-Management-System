import { useTransition } from "react";
import Shagun from "./Shagun";

function Hand() {
const[pending,startTransition]=useTransition();
const kbitmButton=()=>{
    startTransition(async()=>{
        await new Promise(res=>setTimeout(res,2000));
    })
}

  return (
    <div>
      <h2>Hand Class in React js</h2>
      <h1>{
        pending && <h2>Loading...</h2>
        }</h1>
      <button disabled={pending} onClick={kbitmButton}>
        Submit
      </button>
      <Shagun/>
    </div>
  )
}
export default Hand;


// function Status(){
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
// export default Status;