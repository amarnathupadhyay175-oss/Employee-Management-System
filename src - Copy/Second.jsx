import { useEffect, useState } from "react"

function Second(){
    const[bca,setBca]=useState(0)
    
    useEffect(()=>{
        setInterval(() => {
            setBca(new Date().getTime())
            
        }, 2000);

    },[])
    return(
        <div style={{color:'green',backgroundColor:'000',width:"200px ",margin:'100px',padding:"20px", }}>
            <h1>
                Time Sysytem
            </h1 >
            <select>
                <option value="red">Red</option>
                 <option value="green">Green</option>
                  <option value="yello">Yello</option>
                
            </select>
            {bca}
          
        </div>
    )
}
export default Second