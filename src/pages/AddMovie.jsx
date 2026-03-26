import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddMovie = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    director: "",
    year: "",
    genre: "",
  });

  // ✍️ same logic as before
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ➕ same POST logic
  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:3000/movies", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...form,
        year: Number(form.year),
      }),
    });

    // 🔥 redirect after adding
    navigate("/movies");

    // optional reset (not necessary after redirect but good practice)
    setForm({
      title: "",
      director: "",
      year: "",
      genre: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-6">
      
      {/* 📦 Form Container */}
      <div className="w-full max-w-lg bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-800">
        
        <h1 className="text-2xl font-bold mb-6 text-center">
          ➕ Add New Movie
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <input
            type="text"
            name="title"
            placeholder="Movie Title"
            value={form.title}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="text"
            name="director"
            placeholder="Director Name"
            value={form.director}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="number"
            name="year"
            placeholder="Release Year"
            value={form.year}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="text"
            name="genre"
            placeholder="Genre"
            value={form.genre}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 transition font-semibold"
          >
            Add Movie 🎬
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMovie;