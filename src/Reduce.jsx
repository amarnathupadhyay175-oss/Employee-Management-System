

const emptyData={
  name:'',
  password:'',
  pin:''
}
const reducer=(data,action)=>{
   return {
     ...data, [action.type]: action.val,
   };
  }

function Reduce(){
    const[state,dispatch]=useReducer(reducer,emptyData)
    return(
        <div>
             <h1>useReducer In React js </h1>
    <br /><br />
    <input type="text"onChange={(event)=>dispatch({val:event.target.value,type:'name'})}placeholder="Enter a Name" />
  <br />
  <br />
      <input type="text"placeholder="Enter a password"onChange={(event)=>dispatch({val:event.target.value,type:'password'})} />
      <br /><br />
      <input type="text"onChange={(event)=>dispatch({val:event.target.value,type:'pin'})}placeholder="Enter a  pin" />
      <br /><br />
        <ul>
          <li>Name:{state.name}</li>
          <li>Password:{state.password}</li>
          <li>pin:{state.pin}</li>

          
        </ul>
    <button onClick={()=>console.log(state)}>Login </button>

        </div>
    )
   
}
 export default Reduce