
// import { useEffect, useState } from "react";

import { useEffect, useState } from "react"

// import { fstat } from "node:fs";
// import { useEffect, useState } from "react"

// function Api(){
//     const [count,setCount]=useState([])
//     const [amar,setAmar]=useState(false)


    
//     useEffect(()=>{
//         setAmar(true)
//         userData();

//     },[])
//     const userData=async()=>{
//         const url="http://localhost:3000/user"
//         let response= await fetch(url);
//         response=  await  response.json();
//         console.log(response)
//         setCount(response)
//         setAmar(false)
//     }
//     return(
//         <div>
//             <h2>Welcome to React js  </h2>
//             {!amar?
//             count.map((count)=>{
//                 return(
//                     <ul className="count-list"key={count.id}>
//                         <li>{count.name}</li>
//                          <li>{count.class}</li>
//                           <li>{count.city}</li>
//                     </ul>
//             )
//             }) :<h1>Data Loading...</h1>}
//         </div>
//     )
// }
// export default Api


// function Api(){
//     const[data,setData]=useState([])
//     const[load,setLoad]=useState(false)
//     useEffect(()=>{
//         setLoad(true)
//         userData();
//     },[])
//     const userData=async()=>{
//     const url='https://dummyjson.com/users'
//         let response= await fetch(url)
//         response= await response.json()
//         console.log(response);
//         setData(response.users);
//         setLoad(false)
//     }
//     return(
//         <div>
//             <h1>
//                 Api Calling in react js 
//             </h1>
//             {!load?data.map((data)=>{
//                 return(
//                     <h1 key={data.id} style={{color:'yellowgreen'}}> {data.firstName}{data.age}{data.lastName}</h1>
//                 )
//             }):<h1>Data Loading..</h1>

//             }
//         </div>
//     )
// }
// export default Api

// function Api(){
//     const[data,setData]=useState([]);
//     const[load,setLoad]=useState(false)

//     useEffect(()=>{
//         setLoad(true)
//     amarData()
//     },[])
//     const amarData=async()=>{
//         const url='https://dummyjson.com/users';
//         let response=await fetch(url);
//         response=await response.json(true)
//         console.log(response)
//         setData(response.users)
//         setLoad(false)
//     }
//     return(
//         <div>
//             <h1>
//                 Api Use in react Js Calling in react js
//                 <hr />
//                 {!load?data.map((data)=>{
//                     return(
//                         <ul key={data.id}>
//                             <li>{data.firstName}</li>
//                              <li>{data.age}</li>
//                              <li>{data.lastName}</li>
//                         </ul>
//                     )
//                 }):<h2>...Data Loading</h2>

//                 } 
//             </h1>
//         </div>
//     )
// }
// export default Api


// function Api(){
//     const[time,setTime]=useState('')
//     useEffect(()=>{
//         setInterval(()=>{
//             setTime(new Date().toLocaleTimeString())
//         },1000)
// },[])
//     return(
//         <div>
//             <h1>Digital Watch</h1>
//             <hr />
//             <h1 style={{backgroundColor:'aqua'}}>Rohit:{time}</h1>
//         </div>

//     )
// }
// export default Api