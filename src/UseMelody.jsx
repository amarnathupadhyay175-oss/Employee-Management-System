// import { useState } from "react"

import { useState } from "react"
import { isExportDeclaration } from "typescript"

// const Usetoggle=(defaultVal)=>{
// const[value,setValue]=useState(defaultVal)
// function toogleValue(val){
//     if(typeof val!='boolean'){
//         setValue(!value)
//     }else{
//         setValue(val)
//     }
// }
// return[value,toogleValue]
// }
// export default Melody




// const useMelody=()=>{
//     const[count,setCount]=useState(0)
//     const increement=()=>{
//         setCount(count+1)
//     }
//     const decreement=()=>{
//         setCount(count-1)
//     }
//     return{
//         increement,
//         decreement,count,
//     }
        
    
// }
// export default useMelody

const useMelody=()=>{
    const[data,setData]=useState(0);
    const not=()=>{
        setData(data+1);
    }
    const doubt=()=>{
        setData(data-1)
    }
    return{
        not,
        data,
        doubt
    }
}
export default useMelody
