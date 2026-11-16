// function App() {
//     const name = "Amarnath";
//     let x=5;
//     let y=10;
//     return(
//         <div>
//             <h1>Welcome to My React App</h1>
//             {name}
//            <button on onClick={()=>(alert(x+y))}>click me</button>
//         </div>
//     )
// }
//     export default App;
// 
// function App(){
//     const nameUser="Amarnath Upadhayay"
//     return(
//         <div>
//             <h3> React is also call function</h3>
//             <button onClick={()=>alert(nameUser)}>click me</button>
//         </div>
//     )
// }
// export default App

// import { useState } from "react"
// import China from "./China"
// import Cool from "./Cool"
// import Game from "./Game"
// import Wrapper from "./Wrapper"
// import Li from "./Li"
// import Npm from "./Npm"
// import Control from "./Control"
// import Nix from "./Nix"
import { useEffect, useState } from "react";
import Clock from "./Clock.jsx";
import Drop from "./Doog.jsx"
import Li from "./Li.jsx";
import { use } from "react";
import Trimax from "./Trimax.jsx";

// import Game from "./Game"
// // import Props from "./Props"

// import { useState } from "react";
// import Sanajan from "./Sanajan";

// import { useState } from "react"
// import Num from "./Num"
// import Sanajan from "./Sanajan"

// function App(){
//     const name="Amar Upadhyay"
//     let x=10;
//     let y=52;
//     function fruit(){
//         return"Apple"
//     }
//     function sum(a,b){
//         return a+b
//     }

//     return(
//         <div>
//             <h1>
//                 welcome in react js fronred devloper
//                 <br />
//                 {name}
//                 {x*y}
//             </h1>
//             {fruit()}
//             {sum(100,20)}
//         </div>
//     )
// }
// export default App;
// function App(){
//     function callFun(){
//         alert("called the function")
//     }
//     const fruit=(name)=>{
//         alert(name)
//     }
//     return(
//         <div>
//             <h1>
//                 Call the function
//             </h1>
//             <button onClick={()=>fruit("Apple")}>click me</button>
//             <button onClick={()=>fruit("Banana")}>push me</button>
//         </div>
//     )
// }
// export default App
// function App(){
//     function callFun(){
//         alert("CallbyVallue")
//     }
//     const fruit=(name)=>{
//         alert(name)
//     }
//     return(
//         <div>
//             <h1>
//                 All function called in React js
//             </h1>
//             <button onClick={()=>fruit("Apple")}>call me</button>
//             <button onClick={()=>callFun("mango")}>click me</button>
//             <button onClick={()=>fruit("Banana")}>submit</button>
//         </div>
//     )
// }
// export default App;
// function App(){
//     const[fruit,setFruit]=useState("pineApple")
//     const[veg,setVeg]=useState("culiflowers")
//     const amarFruit=()=>{
//         setFruit("payaya")
//     }
//     const eventVeg=()=>{
//         setVeg("Patoto")
//     }
//     return(
//         <div>
//             <h1>
//                 Use in State in React js
//                 <hr />
//                 {fruit}
//             </h1>
//             <button onClick={amarFruit}>click me</button>
//             <Num/>
//             <hr />
//             <h1>Vegitable name </h1>
//             {veg}
//             <button onClick={eventVeg}>push me</button>
//             <hr />
//             <Sanajan/>
//         </div>
//     )
// }
// export default App;
// function App(){
//     const [fruit,setFruit]=useState("Banana")
//     var [veg,setVeg]=useState("patato")
//     const amarNath=()=>{
//         setFruit("Apple")
//     }
//     var eventFun=()=>{
//         setVeg("Brinjal")
//     }
//     return(
//         <div>
//             <h1>
//                 Fruit Name
//                 {fruit}
//             </h1>
//             <button onClick={()=>amarNath(fruit)}>click me</button>
//             <hr />
//             {veg}
//             <button onClick={()=>eventFun(veg)}>click me</button>
//             <Sanajan></Sanajan>
//         </div>
//     )
// }
// export default App;
// function App(){
    // let userName="AmarUpadhyay"
    // let age=20;
    // let email="amarnathUpadhyay@175gmail.com"
//     let userObject={
//         name:"Amar Upadhyaya",
//         age:"20",
//         email:"amarnath@123gmail.com"
//     }
    
    
//     return(
//         <div>
//             <h1>
//                 Coponent in use in react js
//             </h1>
            
//            <Game name={userObject}/>
//         </div>
//     )
// }
// export default App

// function App(){

//     let userName={
//         name:"Amar Upadhyay",
//         contect:"8957748675",
//         villge:"Nand Nagar",
//         distric:"Basti"
//     }

    

//     return(
//         <div>
//             <h1>
//                 element of use in reat js
//             </h1>
            
            
//         </div>
//     )
// }
// export default App

// function App(){
//     return(
//         <div>
//             <h1>
//                 Welcome Tp React Props
//             </h1>
//             {/* <China name={"Amar Upadhyay"} />
//              <China name={"AMar"}/>
//                <China />
//                               <China />

//                <China />

//                <China /> */}
//             <Wrapper/>
//         </div>
//     )
// }
// export default App
// function App(){
//     // const [val,setVal]=useState("Amar Upadhyay")
//     return(
//         <div>
//             <h1>
//                 {/* Get Input field value */}

//             </h1>
//             {/* <input type="text" onChange={(event)=>setVal(event.target.value)}placeholder="Enter a Name" /> */}
//             {/* <h2>{val}</h2>
//             <Li/>
//             <Npm/> */}
//             <Control/>
//             <br />
//             <Nix/>
//             {/* <Drop/> */}
//         </div>
//     )
// }
// export default App


    // function App(){
    //     const userName=[{
    //         Name:"amar ",
    //         id:1,
    //         email:"amarna@123.gmail.com",
    //         Age:20
    //     },
    //     {
    //         Name:"same ",
    //         id:2,
    //         email:"same@123.gmail.com",
    //         Age:22

    //     },
    //     {
    //         Name:"Nikku ",
    //         id:3,
    //         email:"nikku@123.gmail.com",
    //         Age:23

    //     },
    //     {
    //         Name:"piter ",
    //         id:4,
    //         email:"piter@123.gmail.com",
    //         Age:20
    //     }
    // ]
    //     return(
    //         <div>
    //             <h1>
    //                 Use in Loop Statement
    //             </h1>
    //             <table border={"1"}>
    //                 <thead>
    //                     <tr>
    //                         <td>id</td>
    //                         <td>Name</td>
    //                         <td>email</td>
    //                         <td>Age</td>
    //                     </tr>
    //                 </thead>
    //                 <tbody>
    //                     {
    //                         userName.map((userName)=>(
    //                             <tr key={userName.id}>
    //                         <td>userName.id</td>
    //                         <td>userName.Name</td>
    //                         <td>userName.email</td>
    //                         <td>userName.Age</td>
    //                     </tr>
                                
    //                         ))
    //                     }
    //                 </tbody>

    //             </table>
    //         </div>
    //     )
    // }
    // export default App  
    
// function App() {
//   const userName = [
//     {
//       Name: "amar",
//       id: 1,
//       email: "amarna@123.gmail.com",
//       Age: 20
//     },
//     {
//       Name: "same",
//       id: 2,
//       email: "same@123.gmail.com",
//       Age: 22
//     },
//     {
//       Name: "Nikku",
//       id: 3,
//       email: "nikku@123.gmail.com",
//       Age: 23
//     },
//     {
//       Name: "piter",
//       id: 4,
//       email: "piter@123.gmail.com",
//       Age: 20
//     }
//   ];

//   return (
//     <div>
//       <h1>Use in Loop Statement</h1>

//       <table border={"1"}>
//         <thead>
//           <tr>
//             <td>id</td>
//             <td>Name</td>
//             <td>email</td>
//             <td>Age</td>
//           </tr>
//         </thead>

//         <tbody>
//           {userName.map((userName) => (
//             <tr key={userName.id}>
//               <td>{userName.id}</td>
//               <td>{userName.Name}</td>
//               <td>{userName.email}</td>
//               <td>{userName.Age}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       <Li />
//     </div>
//   );
// }

// export default App;
// // function App(){
// //   return(
// //     <div>
// //       <h1>Welcome to props in React js</h1>
// //       <Doog/>
// //     </div>
// //   )
// // }
// // export default App

// function App(){
//   const[counter,setCounter]=useState(0)
//   const[data,setData]=useState(0)
//   useEffect(()=>{
//     //callFun
//     countData();
//   },[counter,data])
//   function countData(){
//     console.log("called function ",counter)
//   }

//   const callFun=()=>{
//     console.log("called once the function")
//   }
  
//   return(
//     <div>
//       <h1>
//         Use useEffect in multiple items
//         <h2>{counter}</h2>
//         <button onClick={(counter)=>setCounter(counter +1)}>counter</button>
//          <button onClick={(data)=>setData(data +1)}>counter</button>
//       </h1>
//     </div>
//   )
// }
// export default App
// function App(){
//   const[counter,setCounter]=useState(0)
//   const[data,setData]=useState(0)
//   useEffect(()=>{
//     // callOnce();
//     counterFun()
//   },[counter])
//   useEffect(()=>{
//     callOnce
//   },[])
//   function callOnce(){
//     console.log("callOnce function called");
//   }
//    counterFun()
//   function counterFun(){
//     console.log(counter)
//   }
  
//   return(
//     <div>
//       <h2>Use in useEffect</h2>
//       <button onClick={()=>setCounter(counter+1)}> counter{counter}</button>
//       <button onClick={()=>setData(data+1)}>data{data}</button>
//     </div>
//   )
// }
// export default App

function App(){
  const[count,setCount]=useState(0)
  return(
    <div>
      <h2>handle use props side Efect in useEffect in react js</h2>
      {/* <h2>{count}</h2> */}
      <button onClick={()=>setCount(count+1)}>count</button>
      <Trimax count={count}/>
    </div>
  )
}
export default App