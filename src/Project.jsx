import UserAdd from "./UserAdd";
import UserLists from "./UserLists";
import { Routes, Route, NavLink } from "react-router-dom";
import "./style.css";
import Edituser from "./Edituser";
function Project() {
  return (
    <div>
        <ul className='nav-list'>
          <li>
            <NavLink to="/list">Home</NavLink>
          </li>
          <li> <NavLink to="/add">Add User</NavLink></li>
        </ul>
      <Routes>
        <Route path="/list" element={<UserLists />} />
        <Route path="/add" element={<UserAdd />} />
          <Route path="/edit/:id" element={<Edituser />} />
      </Routes>
    </div>
  );
}
export default Project;
