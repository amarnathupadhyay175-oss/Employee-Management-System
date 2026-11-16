import { useState } from "react"

function Derive(){
    const[yes,setYes]=useState([]);
    const[normal,setNormal]=useState();

    return(
        <div>
            <h1>
                Derived in React js
            </h1>
            <br />
            <h2>
                <input type="text"onChange={(event)=>setNormal(event.target.value)}placeholder="Add new user Custmor in react js" />
            </h2>
            <h3>
                <button onClick={handleUser}>click me</button>
                <h2>
                    {yes}
                </h2>
                <h2>{normal}</h2>
            </h3>
        </div>
    )
}
export default Derive