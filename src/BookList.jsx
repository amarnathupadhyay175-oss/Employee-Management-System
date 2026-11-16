

function BookList({ books = [] }) {
  return (
    <div className="book-list">

      {books.map((item) => (
        <div className="book-card" key={item.id}>

          <h2>{item.name}</h2>

          <p>
            <strong>Book ID:</strong> {item.id}
          </p>

          <p>
            <strong>Author:</strong> {item.author}
          </p>

          <p>
            <strong>Subject:</strong>{" "}
            {Array.isArray(item.subject)
              ? item.subject.join(", ")
              : item.subject}
          </p>

          <p>
            <strong>Chapters:</strong>{" "}
            {Array.isArray(item.chapter)
              ? item.chapter.join(", ")
              : item.chapter}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            <span
              className={
                item.status === "Available"
                  ? "available"
                  : "issued"
              }
            >
              {item.status}
            </span>
          </p>

        </div>
      ))}

    </div>
  );
}

export default BookList;
