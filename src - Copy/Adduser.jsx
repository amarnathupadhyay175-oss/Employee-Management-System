
// function Adduser({setUser}){
//     // const[user,setUser]=useState('')
//     return(
//         <div>
//             Add user
//             <input type="text"onChange={(event)=>setUser(event.target.value)}placeholder="Enter a Name" /><hr />

// import { useState } from "react"

           
//         </div>
//     )
// }
// export default Adduser

// function Adduser({setUser}){
//     // const[user,setUser]=useState('')
//     return(
//         <div>
//             <h1>
//                 Enter a user name
//             </h1>
//             <input type="text"onChange={(event)=>setUser(event.target.value)}placeholder="Enter a name" />
//         </div>
//     )
// }

// export default Adduser



function Adduser({setAmar}){
    return(
        <div>
            <h1>
              
                Enter  a user Name
            </h1>
            <input type="text"onChange={(event)=>setAmar(event.target.value)}placeholder="Enter a name a password"/>
        </div>
    )
}
export default Adduser