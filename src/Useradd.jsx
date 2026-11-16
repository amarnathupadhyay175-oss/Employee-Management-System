import { useState } from "react"

function Useradd(){
const[name,setName]=useState('')
const[gmail,setGmail]=useState('')
const[age,setAge]=useState('')
const creatUser=async()=>{
    console.log(name,gmail,age)
    const url="http://localhost:3000/users"
    let response= await fetch(url ,{
        method:'Post',
        body:JSON.stringify({name,gmail,age})
    })
    response = await response.json()
    if(response ){
        alert("Add New User")
    }
}
    return(
            <div style={{textAlign:"center",backgroundColor:"pink"}}>
                <input type="text" onChange={(event)=>setName(event.target.value)}placeholder="Enter a Name" />
                <br /><br />
            <input type="text"onChange={(event)=>setGmail(event.target.value)}placeholder="Enter a gmail" />
            <br /><br />
            <input type="text"onChange={(event)=>setAge(event.target.value)}placeholder="Enter a age" />
            <br /><br />
            <button onClick={creatUser}>Submit</button>
            </div>
    )
}
export default Useradd