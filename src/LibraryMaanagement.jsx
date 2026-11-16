import axios from "axios";
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import AddBook from "./AddBook.jsx";
import BookList from "./BookList.jsx";
import NavBook from "./NavBook.jsx";
import DeleteBook from "./DeleteBook.jsx";
import UpadateBook from "./UpadateBook.jsx";

import "./Lib.css";
// import UpadateBook from "./UpadateBook.jsx";npx json-server db.json

function Home() {
  return (
    <div className="page-content" id="home">
     <marquee behavior="" direction=""> <h1>Welcome to Library Management System Using in React js Creat by Amar Upadhyay</h1></marquee>
      <p>Manage your library books easily.</p>
       <img
        src="https://tse1.mm.bing.net/th/id/OIP.TcOHF0IdWzYuvJIqjR9pRgHaE8?r=0&pid=Api&h=220&P=0"
        alt="Library Books"
        
      />
    </div>
  );
}

function About() {
  return (
    <div className="page-content" id="about">
      <h1>About LibraryHub</h1>
      <p>
        A Library Management System to manage books, authors and subjects.
      </p>
    </div>
  );
}

function BooksPage({
  load,
  search,
  setSearch,
  RefreshBooks,
  booksToShow,
}) {
  return (
    <div className="page-content" id="books">
      <h1>All Books</h1>

      <div className="delete-id">
        <input
          type="text"
          value={search}
          placeholder="Enter a Book Subject"
          onChange={(event) => setSearch(event.target.value)}
        />

        <button onClick={RefreshBooks}>Refresh Books</button>
      </div>

      {load && <p>{load}</p>}

      {!load && booksToShow.length === 0 && (
        <p>No books found.</p>
      )}

      {!load && <BookList books={booksToShow} />}
    </div>
  );
}

function LibraaryMaanagement() {
  const [books, setBooks] = useState([]);
  const [load, setLoad] = useState("");
  const [search, setSearch] = useState("");

  const DataLib = async () => {
    try {
      setLoad("Loading books...");
      const response = await axios.get("http://localhost:3000/books");
      setBooks(response.data);
      setLoad("");
    } catch (error) {
      console.error(error);
      setLoad("Unable to load books. Please try again.");
    }
  };

  useEffect(() => {
    DataLib();
  }, []);

  const filteredBooks = books.filter((item) => {
    const subject = Array.isArray(item.subject)
      ? item.subject.join(" ")
      : String(item.subject ?? "");

    return subject
      .toLowerCase()
      .includes(search.trim().toLowerCase());
  });

  const RefreshBooks = () => {
    setSearch("");
    DataLib();
  };
  return (
    <>
      <NavBook />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/books"
          element={
            <BooksPage
              load={load}
              search={search} 
              setSearch={setSearch}
              RefreshBooks={RefreshBooks}
              booksToShow={filteredBooks}
            />
          }
        />
        <Route path="/add-book" element={<AddBook/>} />
        <Route path="/update-book" element={<UpadateBook/>} />
        <Route path="/delete-book" element={<DeleteBook />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<h2>Page Not Found</h2>} />
      </Routes>
    </>
  );
}

export default LibraaryMaanagement;