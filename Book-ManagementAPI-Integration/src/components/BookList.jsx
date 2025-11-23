import { useState, useEffect } from "react";
import axios from "./ApiUrl.jsx"; // keep relative path as per your project
import LoadingSpinner from "./LoadingSpinner";
import ErrorAlert from "./ErrorAlert";
export default function BookList() {
  const [books, setBooks] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false); // <-- loading state

  useEffect(() => {
    getBooks();
  }, []);

  const getBooks = async () => {
    setLoading(true); // show spinner
    setMessage("");
    try {
      const response = await axios.get("/api/Books");
      setBooks(response.data || []);
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch Books");
      setBooks([]);
    } finally {
      setLoading(false); // hide spinner regardless of success/failure
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Book List</h2>

      {message && <ErrorAlert message={message} />}

      {/* Show spinner while loading */}
      {loading ? (
        <div className="d-flex justify-content-center">
          <LoadingSpinner size="md" message="Fetching books..." />
        </div>
      ) : (
        <div className="row g-4">
          {books.length === 0 ? (
            <div className="col-12">
              <div className="alert alert-info">No books available.</div>
            </div>
          ) : (
            books.map((b) => (
              <div className="col-md-4" key={b.bookId ?? b.id ?? b.title}>
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <h5 className="card-title">{b.title}</h5>
                    <h6 className="card-subtitle mb-2 text-muted">
                      Author: {b.author}
                    </h6>
                    <p className="card-text">
                      <strong>Price:</strong> ₹{b.price}
                    </p>
                  </div>
                  <div className="card-footer bg-white">
                    <button className="btn btn-primary btn-sm">View</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
