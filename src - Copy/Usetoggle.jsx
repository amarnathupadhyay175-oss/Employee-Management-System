import { useState } from "react"

function Usetoggle(defaultVal){

    const[value,setValue]=useState(defaultVal)
    function toggleValue(Val){
        if(typeof Val!='boolean'){
            setValue(!value)
        }else{
            setValue(Val)
        }
        
    }
    return[value,toggleValue]
} 
export default Usetoggle