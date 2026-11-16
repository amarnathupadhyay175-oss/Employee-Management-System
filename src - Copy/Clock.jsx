// import { useEffect, useState } from "react"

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

const Clock=()=>{
    const[time,setTime]=useState(0)
    useEffect(()=>{
        setInterval(()=>{
            setTime(new Date().toLocaleTimeString())
        },1000)
    },[])   
    return(
        <div>
            <h2>Welcome to react</h2>
            

            <h2>{time}</h2>
        </div>
    )
}
export default Clock