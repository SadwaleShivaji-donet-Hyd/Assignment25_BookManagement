import { useState } from "react";
import axios from "./ApiUrl";

export default function PostBook() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    price: ""
   
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/Books", form);
      console.log(response.data);
      setMessage("Book added successfully!");

      // clear form
      setForm({
        title: "",
        author: "",
        price: ""
        
      });

    } catch (err) {
      console.error(err);
      setMessage("Failed to add book");
    }
  };

  return (
  <div className="container" style={{ width: "600px",height:"400px" }}>
      <h2 className="text-center mb-4">Add New Book</h2>

      {message && <div className="alert alert-info">{message}</div>}

      <div className="card ">
        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Author</label>
            <input
              type="text"
              className="form-control"
              name="author"
              value={form.author}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Price</label>
            <input
              type="number"
              className="form-control"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>

         
          

          <button className="btn btn-secondary w-100">Save Book</button>
        </form>
      </div>
    </div>
  );
}
