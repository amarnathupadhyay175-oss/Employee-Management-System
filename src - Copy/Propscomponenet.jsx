// import { defaultServerConditions } from "vite"

const Propsccomponent=()=>{
    const ramJi=()=>{
        alert("name")
    }
    return(

        <div>
            <h1>Props component</h1>
            <button onClick={()=>ramJi("Nidhi Upadhyay")}>click me</button>
            
        </div>
    )
}
export default Propsccomponent