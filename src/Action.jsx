// import { useActionState } from "react"
// // import Action3 from "./Action3";
// function Action(){
// const handleSubmit=async(prevoiusData,formData)=>{
// let name=formData.get('name');
// let password=formData.get('password')

import { useActionState } from "react"

//     await new Promise(res=>setTimeout(res,2000))
//     // console.log("handleSubmit called",name,password)
//     if(name && password){
//         return{message:'Data submit'}
//     }else{
//         return{error:'Failed to submit. Enter a proper data'}
//     }
// }

//     const[data,action,pending]=useActionState(handleSubmit,undefined)
//     console.log(data)
//     return(         
//         <div>
//             <h1>
//                 Welcome in react js
//                 </h1>
//                 <form action={action}>
//                     <input type="text"placeholder="Enter a name"name="name" />
//                     <br />
//                     <input type="password"placeholder="Enter apassword"name="password" />
//                 <br />
//                 <br />
//                 <button disabled={pending}>Submit Data</button>
               
//                 </form>
//                  {
//                     data?.error && <span style={{color:'red'}}>{data?.error}</span>
//                 }
//                 {
//                     data?.message && <span style={{color:'green'}}>{data?.message}</span>
//                 }
//                 <h3>Name:{data?.Name}</h3>
//                  <h3>password:{data?.password}</h3>
            
//         </div>
//     )
    
// }
// export default Action

function Action(){
    const amarHandle=async(prevoiusData,formData)=>{
        let name=formData.getData('name')
        let password=formData.getData('password')
        await new Promise(res=>setTimeout(res,2000))
        if(name && password){
            return{message :' Data submit'}
        }else{
            return{message:'Data is not submit on Specific task'}
        }
    }
    
    const [data,pendig,action]=useActionState(amarHandle,undefined)
    return(
        <div>
            <h1>
                Welcome to react js
            </h1>
            <form action={action}>
                <input type="text"placeholder="enter a name"name="name" />
            <br />
            <input type="password"placeholder="enter a password"name="password" />
            <br />
            <br />
            <button disabled={pendig}>Submit</button>
            </form>
            
                  {
                     data?.error && <span style={{color:'red'}}>{data?.error}</span>
                 }
                 {
                    data?.message && <span style={{color:'green'}}>{data?.message}</span>
                 }
                <h3>Name:{data?.Name}</h3>
                <h3>password:{data?.password}</h3>
        </div>
    )
}
export default Action