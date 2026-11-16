
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Edituser() {
  const [name, setName] = useState("");
  const [gmail, setGmail] = useState("");
  const [age, setAge] = useState("");

  const { id } = useParams();
  const navigate = useNavigate();

  const url = "http://localhost:3000/users/" + id;

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    let response = await fetch(url);
    response = await response.json();

    console.log(response);

    setName(response.name);
    setGmail(response.gmail);
    setAge(response.age);
  };

  const updateUserData = async () => {
    console.log(name, gmail, age);

    let response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        gmail,
        age,
      }),
    });

    response = await response.json();

    console.log(response);

    if (response) {
      alert("Data Updated");
      navigate("/list");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>User Edit Page</h1>

      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter a name"
      />

      <br />
      <br />

      <input
        type="text"
        value={gmail}
        onChange={(event) => setGmail(event.target.value)}
        placeholder="Enter a gmail"
      />

      <br />
      <br />

      <input
        type="text"
        value={age}
        onChange={(event) => setAge(event.target.value)}
        placeholder="Enter an age"
      />

      <br />
      <br />

      <button onClick={updateUserData}>
        Update User
      </button>
    </div>
  );
}

export default Edituser;

