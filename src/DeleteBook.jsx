
import axios from "axios";
import { useState } from "react";

function DeleteBook() {
  const [id, setId] = useState("");

  const deleteBook = async () => {
    if (!id.trim()) {
      alert("Please enter Book ID");
      return;
    }

    try {
      await axios.delete(`http://localhost:3000/books/${id}`);

      alert("Book Deleted Successfully!");
      setId("");
    } catch (error) {
      console.error(error);
      alert("Book not found or Delete Failed!");
    }
  };

  return (
    <div className="form-card">
      <h2>Delete Book</h2>

      <input type="text" placeholder="Enter Book ID" value={id}onChange={(e) => setId(e.target.value)}/>

      <button className="form-button" onClick={deleteBook}> Delete Book</button>
    </div>
  );
}

export default DeleteBook;
