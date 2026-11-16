import axios from "axios";
import { useEffect, useState } from "react";

function Header() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((err) => {
        // setError("Error fetching data");
      });
  }, []);

  return (
    <div className="container">
      <h1>User Detail:</h1>
      {users.map((item, index) => {
        return (
          <div>
            <div style={{ margin: "20px" }}>
              <div>
                <b>Name:</b> {item.name}
              </div>
              <div>
                <b>Email:</b> {item.email}
              </div>
              <div>
                <b>Addres:</b> {item.address.city}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export default Header;
