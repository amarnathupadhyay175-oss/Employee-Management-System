import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav className="navbar navbar-dark bg-dark p-3">
      <h3 className="text-white">Employee Management</h3>

      <div className="d-flex gap-2">
        <Link to="/" className="btn btn-success">
          Home
        </Link>

        <Link to="/add" className="btn btn-primary">
          Add Employee
        </Link>
        <Link to="/dashboard" className="btn btn-info">
  Dashboard
</Link>
      </div>
    </nav>
  );
}

export default Nav; 