import { useState } from "react";

function Nix(){
    const[roll,setRoll]=useState("")
    const[cap,setCap]=useState("")
    const[loc,setLoc]=useState("")
    return(
        <div>
            <h1>
                Controlled Componenet

            </h1>
            <form action="">
                <input type="text"value={roll}onChange={(event)=>setRoll(event.target.value)}placeholder="Enter a Rool No" />
                <br />
                <input type="text"value={cap}onChange={(event)=>setCap(event.target.value)}placeholder="Enter a captcha code" />
                <br />
                <input type="text"value={loc}onChange={(event)=>setLoc(event.target.value)}placeholder="Enter a Location" />
            </form>
            <button onClick={()=>{setRoll(""),setCap(""),setLoc("")}}>Submit</button>
            <h2>
                {roll}
                {cap}
                {loc}
            </h2>
        </div>
    )
}
export default Nix;
