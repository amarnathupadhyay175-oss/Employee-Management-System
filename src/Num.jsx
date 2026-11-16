// import { useState } from "react"

import { useState } from "react"


// function Num(){
//     const [count,setCount]=useState(0)
//     return(
//         <div>
//             <h1>
//                 Counter{count }
//             </h1>
//             <button onClick={()=>setCount(count + 1)}>Increement</button>
//         </div>
//     )
// }
// export default Num
// function Num(){
//     const [count,setCount]=useState(0)
//     const [sub,setSub]=useState(100)
//     return(
//         <div>
//             <h1>
//                 count number
//                 {sub}
//             </h1>
//             {count}
//             <button onClick={()=>setCount(count +1)}>click me 2</button>
//             <button onClick={()=>setSub(sub -1)}>click me 3</button>
//         </div>
//     )
// }
// export default Num


    function Num(){
        const [count,setCount]=useState(0)
        const[recount,setRecount]=useState(100)
        return(
            <div>
                <h1>
                    Increement Number
                    <hr />
                    {count}
                    <hr />
                    {recount}
                </h1>
                <button onClick={()=>setCount(count +1)}>++1</button>
                <button onClick={()=>setRecount(recount -1)}>--1</button>
            </div>
        )
    }
    export default Num