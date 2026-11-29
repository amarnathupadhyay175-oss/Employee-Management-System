
import axios from "axios";

function Delete({ id, onEmployeeDeleted }) {

  const handleData = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:3000/employees/${id}`
      );

      alert("Employee Deleted Successfully!");

      onEmployeeDeleted();

    } catch (error) {
      console.log(error);
      alert("Employee Not Deleted!");
    }
  };

  return (
    <div>
      <button
        className="btn btn-danger"
        onClick={handleData}
      >
        Delete Employee
      </button>
    </div>
  );
}

export default Delete;
