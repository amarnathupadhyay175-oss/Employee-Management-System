import { NavLink, Outlet } from "react-router-dom";

export default function Col (){
    return <div className="college" style={{textAlign:'center'}}>
        <h1>Collge page</h1>
        {/* <h3><Link to="/">go back to hame</Link></h3> */}
        <NavLink className="link" to="/ student">Student</NavLink>
           <NavLink className="link" to="/department">Department</NavLink>
              <NavLink className="link"to="/details">College details  </NavLink>
              
    </div>
} 