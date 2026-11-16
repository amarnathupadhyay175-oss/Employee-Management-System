// import { useState } from "react"

// function UpdateArray(){
//      const[data,setData]=useState([
//         'amar','sam','peter','tony'
//      ])
//      const hnadleUser=(name)=>{
//         data[data.length-1]=name;
//         console.log(data)
//         setData([...data])
//      }
//     return(
//         <div>
//             <h1>Hi Write a program in react  js </h1>
//             <input type="text"placeholder="Enter a last name"onChange={(e)=>hnadleUser(e.target.value)} />
//             {
//                 data.map((item,index)=>{
//                     <h3 key={index}>{item}</h3>
//                 })
//             }
//         </div>
//     )
// }
// export default UpdateArray

import { useState } from "react"

function UpdateArray(){
     const [data, setData] = useState([
        'amar','sam','peter','tony','simple'
     ])

     const handleUser = (name) => {
        const newData = [...data];
        newData[newData.length - 1] = name;
        setData(newData);
     }

    return(
        <div>
            <h1>Hi Write a program in react js</h1>

            <input 
                type="text" 
                placeholder="Enter a last name"
                onChange={(e)=>handleUser(e.target.value)} 
            />

            {
                data.map((item,index)=>(
                    <h3 key={index}>{item}</h3>
                ))
            }
        </div>
    )
}

export default UpdateArray