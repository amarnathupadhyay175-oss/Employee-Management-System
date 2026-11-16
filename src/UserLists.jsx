
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserLists() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const url = "http://localhost:3000/users";

  useEffect(() => {
    setLoading(true);
    getuserData();
  }, []);

  const getuserData = async () => {
    let response = await fetch(url);
    response = await response.json();

    console.log(response);
    setData(response);
    setLoading(false);
  };

  const deleteUser = async (id) => {
    let response = await fetch(url + "/" + id, {
      method: "DELETE",
    });

    if (response.ok) {
      alert("Record deleted");
      getuserData();
    }
  };

  const editUser = (id) => {
    navigate("/edit/" + id);
  };

  return (
    <div style={{backgroundColor:"aqua"}}>
      <ul>
        <h3>
          <li>Name</li>
          <li>Gmail</li>
          <li>Age</li>
          <li>Action</li>
        </h3>
      </ul>

      {!loading ? (
        data.map((user) => (
          <ul className="user-list" key={user.id}>
            <li>{user.name}</li>
            <li>{user.gmail}</li>
            <li>{user.age}</li>

            <li>
              <button onClick={() => deleteUser(user.id)}>
                Delete
              </button>
            </li>

            <li>
              <button onClick={() => editUser(user.id)}>
                Edit
              </button>
            </li>
          </ul>
        ))
      ) : (
        <h1>Data Loading...</h1>
      )}
    </div>
  );
}

export default UserLists;
