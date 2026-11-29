
import axios from "axios";
import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import Add from "./Add";
import Nav from "./Nav";
import Update from "./Update";
import Dashboard from "./Dashboard";
import { Route, Routes } from "react-router-dom";

// function Home() {
//     const [data, setData] = useState([]);

//     useEffect(() => {
//         emp();
//     }, []);

//     const emp = async () => {
//         try {
//             const response = await axios.get( "http://localhost:3000/employees"  );

//             setData(response.data);
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     return (
//         <div>
//             <Add/>
//             <SearchBar data={data} />
             

//             {data.map((item) => (
//                 <div key={item.id}>
//                     <hr />
//                     <li>{item.name}</li>
                   
//                     <li>{item.Company}</li>
//                     <li>{item.Role}</li>
//                     <li>{item.Experience}</li>
//                     <li>{item.Status || item[" Status"]}</li>
//                 </div>
//             ))}

//             <div>
//                 <Nav/>
//                 <Routes>
//                      <Route  path="/"element={<SearchBar data={data} />} />
//                           <Route path="/add"element={<Add onEmployeeAdded={emp} />}/>
//                 </Routes>
//             </div>
//         </div>
//     );
// }

// export default Home;


// import axios from "axios";
// import { useEffect, useState } from "react";
// import SearchBar from "./SearchBar";
// import Add from "./Add";
// import Nav from "./Nav";
// import { Route, Routes } from "react-router-dom";

function Home() {
  const [data, setData] = useState([]);

  const emp = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/employees"
      );

      setData(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    emp();
  }, []);

  return (
    <div>
      <Nav  />

      <Routes>
        <Route
          path="/"
          element={<SearchBar data={data} onEmployeeDeleted={emp} />}
        />

        <Route
          path="/add"
          element={<Add onEmployeeAdded={emp} />}
        />
          <Route path="/update/:id" element={<Update />} />
           <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
  </div>
  );
}

export default Home;

