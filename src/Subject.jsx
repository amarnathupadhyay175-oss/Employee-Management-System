// import { useContext } from "react"
// import {SubjectContext}from"react"

import { SubjectContext } from "./ContextData"

function Subject(){
    // const subject=useContext(SubjectContext)
    const subject=udeContext(SubjectContext)
    return(
        <div style={{backgroundColor:"pink",padding:10}}>
            <h1>
                Subject Name:{subject}
            </h1>
           
            
        </div>
    )
}
 export default Subject