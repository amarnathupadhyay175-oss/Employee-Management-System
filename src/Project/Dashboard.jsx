
// import axios from "axios";
// import { useEffect, useState } from "react";

import axios from "axios";
import { useEffect, useState } from "react";

function Dashboard() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    getEmployees();
  }, []);

  const getEmployees = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/employees"
      );

      setEmployees(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Total Employees
  const totalEmployees = employees.length;

  // Active Employees
  const activeEmployees = employees.filter(
    (emp) =>
      (emp.Status || emp[" Status"] || "")
        .trim()
        .toLowerCase() === "active"
  ).length;

  // Inactive Employees
  const inactiveEmployees = employees.filter(
    (emp) =>
      (emp.Status || emp[" Status"] || "")
        .trim()
        .toLowerCase() === "inactive"
  ).length;

  // Total Companies
  const totalCompanies = new Set(
    employees
      .map((emp) => emp.Company?.trim())
      .filter(Boolean)
  ).size;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Employee Dashboard</h2>

      <div className="row g-3">

        <div className="col-md-3">
          <div className="card bg-primary text-white p-3 shadow">
            <h5>Total Employees</h5>
            <h2>{totalEmployees}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-success text-white p-3 shadow">
            <h5>Active Employees</h5>
            <h2>{activeEmployees}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-danger text-white p-3 shadow">
            <h5>Inactive Employees</h5>
            <h2>{inactiveEmployees}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-warning text-dark p-3 shadow">
            <h5>Total Companies</h5>
            <h2>{totalCompanies}</h2>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;


// function Dashboard(){
//   const [employees, setEmployees] = useState([]);
//   useEffect(()=>{

//   },[])
//   const  getEmployees=()=>{
//     try {
//       const response=axios.get( "http://localhost:3000/employees");
//       setEmployees(response.data)
//     } catch (error) {
//       console.log(error)
//     }
//   }
//   const totalEmployees = employees.length;

//   const activeEmployees = employees.filter(
//     (emp) =>
//       (emp.Status || emp[" Status"] || "")
//         .trim()
//         .toLowerCase() === "active"
//   ).length;

//   const InactiveEmployees=employees.filter((emp)=>
//   (emp.Status||emp["Status"]||"").trim().toLowerCase() === "inactive"
//   ).length
//   // const totalCompanies = new Set(employees.map(()=>emp.Company?.trim()).filter(Boolean)).size
//   const totalCompanies = new Set(employees.map((emp)=>emp.company?.trim()).filter(Boolean)).size
//   return(
//    <div className="container mt-4">
//       <h2 className="mb-4">Employee Dashboard</h2>

//       <div className="row g-3">

//         <div className="col-md-3">
//           <div className="card bg-primary text-white p-3 shadow">
//             <h5>Total Employees</h5>
//             <h2>{totalEmployees}</h2>
//           </div>
//         </div>

//         <div className="col-md-3">
//           <div className="card bg-success text-white p-3 shadow">
//             <h5>Active Employees</h5>
//             <h2>{activeEmployees}</h2>
//           </div>
//         </div>

//         <div className="col-md-3">
//           <div className="card bg-danger text-white p-3 shadow">
//             <h5>Inactive Employees</h5>
//             <h2>{inactiveEmployees}</h2>
//           </div>
//         </div>

//         <div className="col-md-3">
//           <div className="card bg-warning text-dark p-3 shadow">
//             <h5>Total Companies</h5>
//             <h2>{totalCompanies}</h2>
//           </div>
//         </div>

//       </div>
//     </div>

//   )
// }
// export default Dashboard