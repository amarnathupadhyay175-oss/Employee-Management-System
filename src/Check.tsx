import { useState } from "react"

function Check(){
    const [skil,setSkil]=useState([])
    const handlSkil=(event)=>{
        console.log(event.target.value.event.target.checked)
        if(event.target.checked){
            setSkil(event.target.value)
        }
    }
    return(
        <div>
            <h1>
                Custmoar
            </h1>
            <input onChange={handlSkil} type="checkbox" id="php"value="php" />
            <label htmlFor="php">Php</label>
            <br />
            <input onChange={handlSkil} type="checkbox"id="java"value="java" />
            <label htmlFor="java">java</label>
            <br />
            <input onChange={handlSkil} type="checkbox"id="Node"value="Node" />
            <label htmlFor="Node">Node</label>
            <br />
            <input onChange={handlSkil} type="checkbox"id="js"value="js" />
            <label htmlFor="js">js</label>
        {skil}
        </div>
    )
}
export default Check