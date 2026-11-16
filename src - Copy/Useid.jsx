import { useId } from "react"

function Useid(){
    const name=useId()
    const password=useId()
    const skill=useId()
    const term=useId()
    return(
        <div>
            
        </div>
    )
}
function userForm(){
    const name=useId()
    const password=useId()
    const skill=useId()
    const term=useId()
    return(
        <div>
            <form action="Enter a name">
                <label htmlFor="name">Enter user name</label>
                <input id="name"type="text"placeholder="Enter a name" />
               
            </form>
        </div>
    )
}
export default Useid