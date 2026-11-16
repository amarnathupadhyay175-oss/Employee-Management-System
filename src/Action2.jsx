import { useActionState } from "react"

function Action2(){
    const handleSubmit=async(previousData,formData)=>{
        let name=formData.get('name')
        let password=formData.get('passoword')
        await new Promise(res=>setTimeout(res,2000))
        if(name && password){
        return{message:'Data submit'}
    }else{
        return{error:'Failed to submit. Enter a proper data'}
    }

    }
    const[data,action,pending]=useActionState(handleSubmit,undefined)
    console.log(data)
    return(
        <div>
            <h1>
                New From login page;
            </h1>
        <form action={action}>
            <input type="text"placeholder="Enter a name"name="name"/>
            <input type="password"placeholder="Enter a password"name="password" />
            <button disabled={pending}>Submit</button>
        </form>
        </div>
    )
}

export default Action2