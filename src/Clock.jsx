// import { useEffect, useState } from "react"

import { use } from "react"
import { useEffect, useState } from "react"

// i
// const Clock=()=>{
//     const[time,setTime]=useState()
//     useEffect(()=>{
//         setInterval(()=>{
//             setTime(new Date().toLocaleTimeString())
//         },1000)
//     },[])
//     return(
//         <div >
//             <h2>
//                 smart watch

//             </h2>
//             <h2>{time}</h2>
//         </div>
//     )
// }
// export default Clock

// const Clock=()=>{
//     const[time,setTime]=useState(0)
//     const[apna,setApna]=useState(0)
//     useEffect(()=>{
//         setInterval(()=>{
//             setTime(new Date().toLocaleDateString())
//         },1000)
//     },[])
//      useEffect(()=>{
//         setInterval(() => {
//             setApna(new Date().toLocaleTimeString)
//         }, 1000);
//     },[])
//     return(
//         <div>
//             <h1>Digital watch</h1>
//             <h2>{time}</h2>
//             <hr />
//             <h2>{apna}</h2>
//         </div>
//     )
// }
// export default Clock 



// const Clock=()=>{
//     const[time,setTime]=useState(0)
//     useEffect(()=>{
//         setInterval(()=>{
//             setTime(new Date().toLocaleTimeString())
//         },1000)
//     },[])
//     return(
//         <div>
//             <h3>React componenet</h3>
//             <h2>{time}</h2>
//         </div>
//     )
// }
// export default Clock

// const Clock=({count,data})=>{
//     useEffect(()=>{
//         console.log("called mount")
//     },[])
//     useEffect(()=>{
//         console.log("update  unmount")
//     },[count])
//     useEffect(()=>{
//         return()=>{
//             console.log("Upadate unmount case in React js")
//         }
//     },[])
//     return(
//         <div>
//             <h1>
//                 Life Cycle in React js
//             </h1>
//         </div>
//     )
// }
// export default Clock

// const Clock=({count,data})=>{
//     useEffect(()=>{
//         console.log("Called function")
//     },[])
//         useEffect(()=>{
//             console.log("not called")
//         },[data])
//         useEffect(()=>{
//             return()=>{
//                 console.log("All function called")
//             }
//         })
//     return(
//         <div>
//            <h2> In react js </h2>
//         </div>
//     )
// }
// export default Clock

// const Clock=({amar,ram})=>{
//     useEffect(()=>{
//         console.log("cat")
//     },[ram])
//     useEffect(()=>{
//         console.log("dog")
//     },[amar])
//     useEffect(()=>{
//         return()=>{

       
//         console.log("all animal")
//         }
//     })
//     return(
//         <div>
//             <h2>props hide and show and toogle in react js</h2>
//         </div>
//     )
// }
// export default Clock

const Clock=()=>{
    const ramRef=useRef(null);
    const inputAmar=()=>{
        console.log(ramRef);
        ramRef.current.focus()
        
    }
    
    return(
        <div>
            <h1>useRef in react js component</h1>
        </div>
    )
}
export default App;
