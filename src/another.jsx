import { useEffect, useState } from "react";

const App = () => {
  const [movies, setMovies] = useState([]);

  const [input, setInput] = useState({
    title: "", director: "", year: "", genre: ""
  })


  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    const res = await fetch("http://localhost:3000/movies");
    const data = await res.json();
    setMovies(data);
  };

  const handleChange = (e) => {
    setForm({
      ...form, [e.target.name]: e.target.value, });
  };

  const handleAddMovie = async (e) => {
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

    fetchMovies();

    setForm({ title: "", director: "", year: "", genre: "", });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-center mb-8">
          🎬 Movie Manager
        </h1>

        <form
          onSubmit={handleAddMovie}
          className="bg-gray-800 p-6 rounded-2xl shadow-lg mb-10"
        >
          <h2 className="text-xl font-semibold mb-4">Add New Movie</h2>

          <div className="grid md:grid-cols-2 gap-4">
            <input type="text" name="title" placeholder="Title"
              value={form.title} onChange={handleChange}
              className="p-2 rounded bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />

            <input type="text" name="director" placeholder="Director"
              value={form.director} onChange={handleChange}
              className="p-2 rounded bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />

            <input type="number" name="year" placeholder="Year"
              value={form.year} onChange={handleChange}
              className="p-2 rounded bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />

            <input type="text" name="genre" placeholder="Genre"
              value={form.genre} onChange={handleChange}
              className="p-2 rounded bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <button type="submit"
            className="mt-5 w-full bg-blue-600 hover:bg-blue-700 transition duration-300 py-2 rounded-lg font-semibold"  >
            ➕ Add Movie
          </button>
        </form>

        <h2 className="text-2xl font-semibold mb-4">Movies List</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="bg-gray-800 p-4 rounded-xl shadow-md hover:scale-105 transition"
            >
              <h3 className="text-xl font-bold">{movie.title}</h3>
              <p className="text-gray-300">{movie.director}</p>
              <p className="text-sm text-gray-400">
                {movie.year} • {movie.genre}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default App;