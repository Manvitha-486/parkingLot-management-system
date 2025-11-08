"use client";
import { useEffect, useState } from "react";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: "", author: "", category: "" });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const res = await fetch("/api/books");
    const data = await res.json();
    setBooks(data);
  };

  const addBook = async (e) => {
    e.preventDefault();
    await fetch("/api/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ title: "", author: "", category: "" });
    fetchBooks();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📚 Library Books</h1>

      <form onSubmit={addBook} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Author"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          required
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border p-2 rounded"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add
        </button>
      </form>

      <ul>
        {books.map((book) => (
          <li
            key={book._id}
            className="border-b py-2 flex justify-between items-center"
          >
            <div>
              <strong>{book.title}</strong> by {book.author} —{" "}
              <em>{book.category}</em>
            </div>
            <span
              className={`px-2 py-1 rounded ${
                book.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
            >
              {book.available ? "Available" : "Borrowed"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
