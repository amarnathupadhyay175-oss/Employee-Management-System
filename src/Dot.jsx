import { useId } from "react"

function Dot(){
   
    return(
        <div>
            <form action="">
                <UserForm/>
               
            </form>
        </div>
    )
}
function UserForm(){
    const name=useId();
    const password=useId();
    const term=useId();
    const skills=useId();
    return(
        <div>
            <form action="">
                <label htmlFor={name}> Enter Uaer Name</label>
                <input id={name} type="text"placeholder="Enter a Name" />
                <br />
                <br />
                <label htmlFor={password}> Enter Uaer password</label>
                <input id={password} type="text"placeholder="Enter a password" />
                <br /><br />
                <label htmlFor={skills}> Enter Uaer skils</label>
                <input id={skills} type=""placeholder="Enter a skills" />
                <br /><br />
                    <label htmlFor={term}> Enter Uaer Term and condition</label>
                <input id={term} type="checkbox"placeholder="Enter a Conditon" />
            </form>
        </div>
    )
}

export default Dot