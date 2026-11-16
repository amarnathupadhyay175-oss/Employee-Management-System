import { Link, Outlet } from "react-router-dom"
import './style.css'
export default function Nav(){
    return <div>
          <div className="header">
             <div>
                <Link className="link"><h2>Logo</h2></Link>
             </div>
             <ul>
                <li><Link className="link"to="/">Home</Link></li>
                 <li><Link className="link"to="/login">Login</Link></li>
                  <li><Link className="link"to="/about">About</Link></li>
                   <li><Link className="link"to="/col">College</Link></li>
             </ul>
        </div>
        <Outlet/>
    </div>
}