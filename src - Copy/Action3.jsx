import { error } from "console"
import { useActionState } from "react"
 const handleClick=async(previousData,formData)=>{
let name=formData.get('name')
let  password=formData.get('password')
await new Promise(res=>setTimeout(res,2000))
// if (name && password){
//     return{message:'Data click'}
// }else{
//     return{error:'submit data . Enter a proper data' }
// }
 }
function Action3(){
    const[data,action,pending]=useActionState(handleClick,undefined)
    console.log(data)
    return(
        <div>
            <h1>
                Welcome in rect js 3
            </h1>
            <form action="action">
            <input type="text"placeholder="Enter a Name"name="name" />
            <br />
            <input type="password"placeholder="Enter a password"name="password" />
            <br />
            <button disabled={pending}>click me</button>
             </form>
             {/* {
                    data?.error && <span style={{color:'red'}}>{data?.error}</span>
                }
                {
                    data?.message && <span style={{color:'green'}}>{data?.message}</span>
                } */}
        </div>
       
    )
}
export default Action3