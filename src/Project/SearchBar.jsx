
// import { useState } from "react";

// function SearchBar({ data }) {
//   const [search, setSearch] = useState("");

//   const filterData = data.filter((emp) =>
//     emp.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div>
//       <input type="text"value={search} onChange={(event) => setSearch(event.target.value)}placeholder="Search an employee name"  />
//       {filterData.map((emp) => (
//         <div key={emp.id}>
//           <h3>{emp.name}</h3>
//           <p>{emp.Company}</p>
//           <p>{emp.Role}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default SearchBar;


import { useState } from "react";
import { Link } from "react-router-dom";
import Delete from "./Delete";

function SearchBar({ data, onEmployeeDeleted }) {
  const [search, setSearch] = useState("");
  const [company,setCompany]=useState("all")
  const [status,setStatus]=useState("all")
  const [sort,setSort]=useState("none")
  

  // const filterData = data.filter((emp) =>
  //   emp.name?.toLowerCase().includes(search.toLowerCase())
  
  // );
  const filterData = data.filter((emp) => {
  const matchName = emp.name?.toLowerCase().includes(search.toLowerCase());

  const matchCompany =
    company === "all" || emp.Company === company;

  const matchStatus =
    status === "all" || (emp.Status || emp[" Status"]) === status;

  return matchName && matchCompany && matchStatus;
});
  const sortedData = [...filterData].sort((a, b) => {
  if (sort === "low") {
    return Number(a.Experience) - Number(b.Experience);
  }

  if (sort === "high") {
    return Number(b.Experience) - Number(a.Experience);
  }

  return 0;
});
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Employee List</h2>

      <input
        type="text"
        className="form-control mb-3"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search Employee Name"
      />

      {filterData.map((emp) => (
        <div className="card p-3 mb-3 shadow-sm" key={emp.id}>
          <h4>{emp.name}</h4>

          <p>Company: {emp.Company}</p>
          <p>Role: {emp.Role}</p>
          <p>Experience: {emp.Experience}</p>
          <p>Status: {emp.Status || emp[" Status"]}</p>

          <div className="d-flex gap-2">
            <Link
              to={`/update/${emp.id}`}
              className="btn btn-primary btn-sm"
            >
              Edit Employee
            </Link>

            <Delete
              id={emp.id}
              onEmployeeDeleted={onEmployeeDeleted}
            />
          </div>
          <div>
            <select
  className="form-control mb-3"
  value={company}
  onChange={(event) => setCompany(event.target.value)}
>
  <option value="all">All Companies</option>
  <option value="Google">Google</option>
  <option value="Microsoft">Microsoft</option>
  <option value="Amazon">Amazon</option>
</select>
<select
  className="form-control mb-3"
  value={status}
  onChange={(event) => setStatus(event.target.value)}
>
  <option value="all">All Status</option>
  <option value="Active">Active</option>
  <option value="Inactive">Inactive</option>
</select>
          </div>
        </div>
      ))}

      {filterData.length === 0 && (
        <p className="text-center text-danger">No Employee Found</p>
      )}
      <select
  className="form-control mb-3"
  value={sort}
  onChange={(event) => setSort(event.target.value)}
>
  <option value="none">Sort by Experience</option>
  <option value="low">Low to High</option>
  <option value="high">High to Low</option>
</select>
    </div>
  );
}

export default SearchBar;