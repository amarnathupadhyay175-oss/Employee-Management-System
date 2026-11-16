// import { useState } from "react"

import { useState } from "react"

// function Sanajan (){
//     const[disply,setDisply]=useState(true)
//     return(
//         <div>
//             <h1>
//             Toggle and Hide in react js
//             </h1>
//             <h2>
//                 {
//                     disply? <h1>Amar Upadhyay</h1>:null
//                 }
//             </h2>
//             <button onClick={()=>setDisply(!disply)}>Change</button>
//         </div>
//     )
// }
// export default Sanajan

// function Sanajan (){
//     const [display,setDisplay]=useState(true)

//     return(
//         <div>
//             <h1> Hide and Toggle </h1>
//             <h1>
//                 {
//                     display?<h2>Amar Upadhyay</h2>:null
//                 }
//             </h1>
//             <button onClick={()=>setDisplay(!display)}>change</button>
//              </div>
//     )
// }
// export default Sanajan
// function Sanajan(){
//     const [display,setDisplay]=useState(true)
//     return(
//         <div>
//             <h1>
//                 Hide and Toogle in React js
//             </h1>
//             {display}
//             <h2>
//                 {
//                     display?<h3>Name is mostpowerful</h3>:null
//                 }
//             </h2>
//             <button onClick={()=>setDisplay(!display)}>chnage </button>
//         </div>
//     )
// }
// export default Sanajan
function Sanajan(){
    const[count,setCount]=useState(0)
return(
    <div>
        <h1>
            {count}
            Multiple Condition
        </h1>
        {
            count==0?<h2>Condition 1</h2>:      
            count==1?<h2>Condition 2 </h2>:      
            count==2?<h2>Condition 3</h2>:      
            count==3?<h2>Condition 4</h2>:      
            count==4?<h2>Other condition  5</h2>:null      
              }
              <h1><button onClick={()=>setCount(count +1)}>check </button></h1>
    </div>
)
}
export default Sanajan