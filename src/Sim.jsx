
import { useState } from "react";
function Sim(){
    const [name,setName]=useState('')
  const [err,setErr]=useState('')
  const [pass,setPass]=useState('')
  const [passerr,setPasserr]=useState('')
  const eventHandle=()=>{
    console.log(event.target.value)
    if(event.target.value.length>5){
      setErr("Please enter a valid  username 5 charactor allowed")
    }else{
      setErr()
    }
  }
  const samarHandle=()=>{
   let regex=/^[A-Z0-9]+$/i;
    if(regex.test(event.target.value)){
      setPasserr()
  
  }else{
      setPasserr("do not special sybmbols allow this olny Number and alphabet can use this pawssword in react js ")
  }
  }
  return(
    <div>
      <h1>Simple Validatation in React js</h1>
      <input type="text" onChange={eventHandle}placeholder="Enter a name" />
      <span>{err && err}</span>
    <br /><br />
    <input type="text"onChange={samarHandle} placeholder="Enter a Password" />
    <br />{passerr&&passerr}<br />
    <button disabled={passerr ||err}>Submit</button>
    </div>
  )
}
export default Sim