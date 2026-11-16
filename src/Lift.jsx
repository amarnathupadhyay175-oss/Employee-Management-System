
function Lift({setUser}){
    
    return(
        <div>
            <input type="text"onChange={(event)=>setUser(event.target.value)}placeholder="Enter  a Name" />
            <h2>
                Use In Liftig React js 
                <hr />

            </h2>
        </div>
    )
}
export default  Lift