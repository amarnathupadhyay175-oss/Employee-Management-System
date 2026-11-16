import { useState } from "react";

function Display(){
    const [folder,setFolder]=useState(true)



    return(
        <div>
            <h2>
                Loal React Toggle in java 
                {
                    folder?<h2>simple code</h2>:null
                }
            </h2>
            <button onClick={()=>setFolder(!folder)}>click me </button>
        </div>
    )
}
export default Display