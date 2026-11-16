import { useState } from "react"

function Control(){
    const [name,setName]=useState("");
    const [gmail,setGmail]=useState("");
    const [password,setPassword]=useState("")
    return(
        <div >
            <h2  >Controlled Component</h2>
            <form action="">
                <input type=""value={name}onChange={(event)=>setName(event.target.value)}placeholder="Enter a Name" />
                <br />
                <input type="text"value={gmail}onChange={(event)=>setGmail(event.target.value)}placeholder="Enter a gamil" />
                <br />
                <input type="text"value={password}onChange={(event)=>setPassword(event.target.value)}placeholder="Enter a password" />
            </form>
            <button onClick={()=>{setName(""),setGmail(""),setPassword("")}}>Submit</button>
            <h2>
                {name}
                <br />
                {gmail}
                <br />
                {password}
            </h2>
        </div>
    )
}
export default Control