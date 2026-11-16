// import axios from "axios"
// import { useEffect, useState } from "react"
// import { Card } from "react-bootstrap";

import axios from "axios";

// function Movi(){
//     const[data,setData]=useState([])
    
// useEffect(()=>{
//     getMovi();
// },[])
//     const getMovi=async()=>{
//     const Api='https://www.bollywoodhungama.com/movie/'
//  try {
//       const res= await axios.get(Api)
//       console.log(res.data.Search)
//       setData(res.data.Search)
//  } catch (error) {
//     console.log(error)
    
//  }
//     }
//     return(
//         <ul>
//              {
//             data.map((curElem)=>{
//                 return (
//                     <h1 key={curElem.id}>{getMovi.curElem}</h1>
//                 )
//             })
//         }
//         </ul>
       
       
//     )
// }
// export default Movi


const api=axios.create({
    baseURL:'https://jsonplaceholder.typicode.com'
})

export const getPost=()=>{
    return api.get("/posts")
}