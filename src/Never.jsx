function Never({displayName,name}){

    return(
        <div>
            <h1>
                This is never component
               <h3> <button onClick={()=>displayName(name)}>click me</button></h3>
            </h1>
        </div>
    )
}
export default Never