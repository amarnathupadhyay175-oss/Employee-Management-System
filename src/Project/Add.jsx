
// import axios from "axios";
// import { useState } from "react";

// function Add() {

//     const [employee, setEmployee] = useState({
//         name: "",
//         Company: "",
//         Role: "",
//         Experience: "",
//         Status: "Active"
//     });

//     const handleChange = (event) => {
//         setEmployee({
//             ...employee,
//             [event.target.name]: event.target.value
//         });
//     };

//     const handleSubmit = async (event) => {
//         event.preventDefault();

//         try {
//             await axios.post(
//                 "http://localhost:3000/employees",
//                 employee
//             );

//             alert("Employee Added Successfully!");

//             setEmployee({
//                 name: "",
//                 Company: "",
//                 Role: "",
//                 Experience: "",
//                 Status: "Active"
//             });

//         } catch (error) {
//             console.log(error);
//         }
//     };

//     return (
//         <div>
//             <h1>Add Employee</h1>

//             <form onSubmit={handleSubmit}>
//                 <input type="text"name="name" placeholder="Employee Name" value={employee.name}onChange={handleChange}/>

//                 <input type="text"name="Company"placeholder="Company Name" value={employee.Company}onChange={handleChange}/>

//                 <input type="text"name="Role"placeholder="Employee Role"value={employee.Role} onChange={handleChange}/>

//                 <input type="text"name="Experience" placeholder="Experience" value={employee.Experience}onChange={handleChange}/>

//                 <button type="submit">Add Employee</button>
//             </form>
//         </div>
//     );
// }

// export default Add;

import axios from "axios";
import { useState } from "react";

function Add({ onEmployeeAdded }) {

  const [employee, setEmployee] = useState({
    name: "",
    Company: "",
    Role: "",
    Experience: "",
    Status: "Active"
  });

  const handleChange = (event) => {
    setEmployee({
      ...employee,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await axios.post(
        "http://localhost:3000/employees",
        employee
      );

      alert("Employee Added Successfully!");

      setEmployee({
        name: "",
        Company: "",
        Role: "",
        Experience: "",
        Status: "Active"
      });

      onEmployeeAdded();

    } catch (error) {
      console.log(error);
      alert("Employee Not Added!");
    }
  };

  return (
    <div className="container mt-4">

      <h2>Add Employee</h2>
 
      

      <form onSubmit={handleSubmit}>
<input className="form-control mb-3"type="text"name="name" placeholder="Employee Name" value={employee.name}onChange={handleChange}required/>

<input className="form-control mb-3" type="text"name="Company"placeholder="Company Name"value={employee.Company}onChange={handleChange}required/>

        <input
          className="form-control mb-3"
          type="text"
          name="Role"
          placeholder="Employee Role"
          value={employee.Role}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-3"
          type="text"
          name="Experience"
          placeholder="Experience"
          value={employee.Experience}
          onChange={handleChange}
          required
        />

        <button className="btn btn-primary" type="submit">
          Add Employee
        </button>

      </form>
    </div>
  );
}

export default Add;

