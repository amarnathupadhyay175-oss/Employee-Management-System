function Update_component(){
  // const[name,setName]=useState('Amarnath Upadhyay')
  const[data,setData]=useState({
    name:'Ram ji',
    address:{
      city:'Delhi',
      country:'India'
    }
  })
  const handleName=(val)=>{
    data.name=val
    console.log(val)
    setData({...data})
  }
  const handleCity=(city)=>{
    data.address.city=city;
    
    console.log(city);
    setData({...Adduser,address:{...data.address,city}})
  }
  return(
    <div>
      <h1>Upadate Component in React js</h1>
      <input type="text"placeholder="upadate Name"onChange={(event)=>handleName(event.target.value)} />
            <input type="text"placeholder="upadate City"onChange={(event)=>handleCity(event.target.value)} />
      <h2>Name:{data.name}</h2>
      <h2>City:{data.address.city}</h2>
      <h2>Country:{data.address.country}</h2>
    </div>
  )
}
export default Update_component
