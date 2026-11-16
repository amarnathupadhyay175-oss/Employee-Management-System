// import { useState } from "react"

import { useState } from "react"

function Derived(){
    const[users,setUsers]=useState([]);
    const[user,setUser]=useState('')
    const eventHandle=()=>{
        setUsers([...users,user])
    }
    const total=users.length;
    const last=users[users.length-1]
    const unicqe=[... new Set(users)].length
    return(
            <div>

                <h2>Total User:{total}</h2>
                <h2>Last User:{last}</h2>
                <h2>Unicqe User:{unicqe}</h2>
                <h1>User</h1>
                <h2><input type="text"onChange={(event)=>setUser(event.target.value)}placeholder="Add  a new user" /></h2>
                <button onClick={eventHandle}>Add user</button>
                {
                     users.map((item,index)=>{
                          <h4 key={index}>{item}</h4> 
                     })
                 }
            </div>
     )
 }
 export default Derived

// function Derived(){
//     const [users,setUsers]=useState([]);
//     const [user,setUser]=useState(' ');
//         const handleAmar=()=>{
//             setUsers([...users,user])
//             const total=users.length;
//             const last=users[users-1]
//             const unicq=[...new Set(users)].length
//         }
//     return(
//         <div>
//             <h1>
//                 User  in React js 
//             </h1>
//             <h2>
//                 <input type="text"onChange={(event)=>setUser(event.target.value)}placeholder="Add a New User" />
//             </h2>
//             <button onClick={handleAmar}>click me</button>
//             <h2>Total User:{total}</h2>
//             <h2>Last User:{last}</h2>
//             <h2>Unicq User:{unicq}</h2>
//             <h2>
//                 {user}
//             </h2>
//             {
//                 users.map((item,index)=>{
//                     <h3 key={index}>{item}</h3>
//                 })
//             }
//         </div>
//     )
// }
// export default Derived