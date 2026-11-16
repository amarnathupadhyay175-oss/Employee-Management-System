function Uncontrolled(){
  const userRef=useRef();
  const passswordref=useRef();


  const handleForm=(event)=>{
    event.preventDefault();
    const user=document.querySelector('#user').value;
        const passord=document.querySelector('#password').value;

    console.log(user);
    console.log(passord);
  }
  const handleFormRef=(event)=>{
    event.priventDefault();
    const user=userRef.current.value; 
    console.log("userRef",user);
    const password=passswordref.current.value;
    console.log("passwordRef",password);
  }
  return(
    <div>
      <h1>
        Uncontroled comoponenet in React js
      </h1>
      <form action=""method="post" onSubmit={handleForm}>
        <input type="text" ref={userRef} id="nameRef" placeholder="Enter a name" />
        <br />
        <input type="password" ref={passswordref} id="passwordRef" placeholder="Enter a password" />
      </form>
      <button>Submit with Ref</button>

      <hr />
      <h1>
        Uncontroled comoponenet with useRef in React js
      </h1>
      <form action=""method="post" onSubmit={handleFormRef}>
        <input type="text"id="name" placeholder="Enter a name" />
        <br />
        <input type="password"id="password" placeholder="Enter a password" />
      </form>
      <button>Submit</button>

    </div>
  )
}
export default Uncontrolled  