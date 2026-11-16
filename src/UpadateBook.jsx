import axios from "axios";
import { useState } from "react";

function UpadateBook() {
  const [id, setId] = useState("");
  const [author, setAuthor] = useState("");
  const [subject, setSubject] = useState("");
  const [chapter, setChapter] = useState("");

  const updateBook = async () => {
    if (!id.trim()) {
      alert("Please enter Book ID");
      return;
    }

    try {
      const response = await axios.patch(`http://localhost:3000/books/${id}`, {
        author,
        subject,
        chapter,
      });

      console.log(response.data);
      alert("Book Updated Successfully!");

      setId("");
      setAuthor("");
      setSubject("");
      setChapter("");
    } catch (error) {
      console.error(error);
      alert("Book is not Updated");
    }
  };

  return (
    <div className="form-card">
      <h2>Update Book</h2>

      <div className="input-grid">
        <input  type="text"placeholder="Book ID"value={id}onChange={(e) => setId(e.target.value)}  />

        <input  type="text"placeholder="Author Name"value={author}onChange={(e) => setAuthor(e.target.value)} />

        <input type="text" placeholder="Subject"value={subject}onChange={(e) => setSubject(e.target.value)} />

        <input type="text" placeholder="Chapter"value={chapter} onChange={(e) => setChapter(e.target.value)}/>
      </div>

      <button className="form-button" onClick={updateBook}>
        {" "}
        Update Book{" "}
      </button>
    </div>
  );
}

export default UpadateBook;
