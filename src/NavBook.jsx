
import { Link, NavLink } from "react-router-dom";


function NavBook() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
         LibraryHub
      </Link>
<br />
      <div className="navbar-links">
        <NavLink to="/" end>Home</NavLink>
<br />
        <NavLink to="/books"> Books</NavLink>
            <br />
        <NavLink to="/add-book"> Add Book</NavLink>
        <br />
        <NavLink to="/update-book">Update Book</NavLink>
        <br />
      <NavLink to="/delete-book">Delete Book</NavLink>
        <br />
        <NavLink to="/about"> About</NavLink>
      </div>
    </nav>
  );
}

export default NavBook;