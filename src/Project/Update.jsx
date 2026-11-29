// import axios from "axios"
// import { useState } from "react"

// function Update(){
//     const [edit,setEdit]=useState({
//      name: "",
//     Company: "",
//     Role: "",
//     Experience: "",
//     Status: "Active"
//     })
//     const handleEdit=(event)=>{
//         setEdit({
//             ...edit,
//             [event.target.name]:event.target.value
//         })
//     }
//     const amarEdit=async(event)=>{
//          event.preventDefault();
//         try {
//             await axios.put("http://localhost:3000/employees",employee)
//             alert("Employee Upadte Sucessfully")
//             setEdit({
//         name: "",
//         Company: "",
//         Role: "",
//         Experience: "",
//         Status: "Active"
//       });

//         } catch (error) {
//             console.log(error)
//             alert("Employee is not Upadted")
//         }
//     }
//     return(
//         <div className="container mt-4">
//              <h2>Edit Employee</h2>
//             <form onSubmit={amarEdit}>
//  <input className="form-control mb-3"type="text"name="name" placeholder="Employee Name" value={edit.name}onChange={handleEdit}required/>
//  <input className="form-control mb-3" type="text"name="Company"placeholder="Company Name"value={edit.Company}onChange={handleEdit}required/>
//  <input
//           className="form-control mb-3"
//           type="text"
//           name="Role"
//           placeholder="Employee Role"
//           value={edit.Role}
//           onChange={handleEdit}
//           required
//         />

//             <input
//           className="form-control mb-3"
//           type="text"
//           name="Experience"
//           placeholder="Experience"
//           value={edit.Experience}
//           onChange={handleEdit}
//           required
//         />

//         <button className="btn btn-primary" type="submit">
//           Edit Emplyoee
//         </button>
//             </form>
//         </div>
//     )
// }
// export default Update


import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function Update() {
  const { id } = useParams();

  const [edit, setEdit] = useState({
    name: "",
    Company: "",
    Role: "",
    Experience: "",
    Status: "Active"
  });

  // GET Employee Data
  useEffect(() => {
    const getEmployee = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/employees/${id}`
        );

        setEdit(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    getEmployee();
  }, [id]);

  // Input Handle
  const handleEdit = (event) => {
    setEdit({
      ...edit,
      [event.target.name]: event.target.value
    });
  };

  // Update Employee
  const amarEdit = async (event) => {
    event.preventDefault();

    try {
      await axios.put(
        `http://localhost:3000/employees/${id}`,
        edit
      );

      alert("Employee Updated Successfully");
    } catch (error) {
      console.log(error);
      alert("Employee is not Updated");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Edit Employee</h2>

      <form onSubmit={amarEdit}>
        <input
          className="form-control mb-3"
          name="name"
          placeholder="Employee Name"
          value={edit.name}
          onChange={handleEdit}
          required
        />

        <input
          className="form-control mb-3"
          name="Company"
          placeholder="Company Name"
          value={edit.Company}
          onChange={handleEdit}
          required
        />

        <input
          className="form-control mb-3"
          name="Role"
          placeholder="Employee Role"
          value={edit.Role}
          onChange={handleEdit}
          required
        />

        <input
          className="form-control mb-3"
          name="Experience"
          placeholder="Experience"
          value={edit.Experience}
          onChange={handleEdit}
          required
        />

        <select
          className="form-control mb-3"
          name="Status"
          value={edit.Status}
          onChange={handleEdit}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button className="btn btn-primary" type="submit">
          Edit Employee
        </button>
      </form>
    </div>
  );
}

export default Update;
