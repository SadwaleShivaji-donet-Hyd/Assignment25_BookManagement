import { useState } from "react";
import axios from "./ApiUrl";
import ErrorAlert from "./ErrorAlert";

export default function DeleteBook({ onDelete }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [id, setId] = useState("");

  const handleDelete = async () => {
    if (!id) {
      setMessage("Please enter a valid Book ID.");
      return;
    }

    const confirmDelete = window.confirm("Are you sure you want to delete this book?");
    if (!confirmDelete) return;

    try {
      setLoading(true);
      setMessage("");

      await axios.delete(`/api/Books/${id}`);

      setMessage("Book deleted successfully!");

      setId(""); // clear input

      if (onDelete) onDelete(); // refresh book list

    } catch (err) {
      console.error(err);
      setMessage("Failed to delete book");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-3">
      {message && <ErrorAlert message={message} />}

      <label className="form-label">Enter Book ID to Delete</label>
      <input
        type="number"
        className="form-control mb-2"
        placeholder="Book ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      <button
        className="btn btn-danger w-100"
        onClick={handleDelete}
        disabled={loading}
      >
        {loading ? "Deleting..." : "Delete Book"}
      </button>
    </div>
  );
}
