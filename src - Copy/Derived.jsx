import { useState } from "react"

function Derived(){
    const[users,setUsers]=useState([]);
    const[user,setUser]=useState('')
    const handleAddusers=()=>{
        setUsers([...users,user])
    }
    const total=users.length
    const last=users[users.length-1];
    const unique= [...new Set(users)].length
    return(
        <div>
            <h1>
                Total User{total}
            </h1>
             <h1>
                Last  User{last}
            </h1>
             <h1>
                Unicqe User{unique}
            </h1>
            
            <h1>
                New prompt in React jd From Derived
                <h3>
                    <input type="text"onChange={(event)=>setUsers(event.target.value)}placeholder="Add new user" />
                    <br />
                  <h5> <button onClick={handleAddusers}>Add user</button></h5>  
                </h3>
               
            </h1>
         {
            users.map((item,index)=>{
                <h4 key={index}>{item}</h4>
            })
         }
        </div>
    )
}
export default Derived