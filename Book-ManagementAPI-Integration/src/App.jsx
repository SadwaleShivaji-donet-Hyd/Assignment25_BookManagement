import { useState } from 'react'

import './App.css'
import BookList from './components/BookList'
import PostBook from './components/AddProduct'
import Navbar from './components/navbar'
import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import DeleteBook from './components/Delete'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/add" element={<PostBook />} />
          <Route path="/delete" element={<DeleteBook />} />
        </Routes>
      </div>
    </BrowserRouter>
    </>
  )
}


export default App
