import { useEffect, useState } from "react";
function Api2(){
    const[data,setData]=useState([])
    const [fun,setFun]=useState(false)
    useEffect(()=>{
        setFun(true)     
        userRam();   
    },[])
    const userRam=async()=>{
         const url = "http://localhost:3000/user";
         response= await fetch(url);
        response= await response.json()
        console.log(response)
        setData(response)
        setFun(false)
    }
    return(
        <div>
            <h1>
                MY data Sharing profile in React js 
            </h1>
            {
                !data?
            data.map((data)=>{
                return
                <ul className="data-list"key={data.id}>
                    <li>{data.name}</li>
                   <li>{data.class}</li>
                <li>{data.city}</li>
                </ul>
            }):<h1>Data Loading...</h1>
            }
        </div>
    )
}
export default Api2