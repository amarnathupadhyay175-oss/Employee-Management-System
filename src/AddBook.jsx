import axios from "axios";
import { useState } from "react";

function AddBook(){
   const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [subject, setSubject] = useState("");
  const [chapter, setChapter] = useState(" ")
    const addData= async()=>{
    try {
            const response = await axios.post("http://localhost:3000/books",
        {
          name: name,
          author: author,
          subject: subject,
          chapter: chapter,
          status: "Available",
        }
      );

      console.log(response.data);

      setName("");
      setAuthor("");
      setSubject("");
      setChapter("");

      alert("Book Added Successfully!");

    } catch (error) {
        console.log(error)
        alert(" book is not add")
        
    }
    }
    return(
      
  <div className="form-card">
    <h2>Add Book</h2>

    <div className="input-grid">
      <input type="text"placeholder="Book Name"value={name}onChange={(e) => setName(e.target.value)} />

      <input type="text"placeholder="Author Name"value={author} onChange={(e) => setAuthor(e.target.value)} />
      <input type="text"placeholder="Subject" value={subject}onChange={(e) => setSubject(e.target.value)} />

      <input type="text"placeholder="Chapter" value={chapter}onChange={(e) => setChapter(e.target.value)}/>
    </div>

    <button className="form-button" onClick={addData}>
      Add Book
    </button>
  </div>
);
    
}
export default AddBook;