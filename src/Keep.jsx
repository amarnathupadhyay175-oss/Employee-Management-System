import Enter from "./Enter"

function Keep(){
    return(
        <div>
            <h1>Keepping your component</h1>
            <Counter count={1}/>
             <Counter count={2}/>
             <Counter count={3}/>
             <Counter count={4}/>
             <Counter count={5}/>
            
        </div>
    )
}
const Counter=({count})=>{
    return(
        <div>
            <h1>Counter{count}</h1>
        </div>
    )
}
export default Keep