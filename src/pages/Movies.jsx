import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    const res = await fetch("http://localhost:3000/movies");
    const data = await res.json();
    setMovies(data);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-8">
      
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">🎬 Movies Collection</h1>

        <button
          onClick={() => navigate("/add-movie")}
          className="px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 transition"
        >
          ➕ Add Movie
        </button>
      </div>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="bg-gray-900 rounded-2xl p-5 shadow-lg hover:scale-105 transition duration-300 border border-gray-800"
          >
            <h2 className="text-xl font-semibold mb-2">
              {movie.title}
            </h2>

            <p className="text-gray-400 mb-1">
              🎬 {movie.director}
            </p>

            <p className="text-gray-500 text-sm">
              {movie.year} • {movie.genre}
            </p>
            <div className="flex justify-end mt-4 gap-2">
              <button className="text-sm px-3 py-1 bg-red-600 rounded hover:bg-red-700">
                Delete
              </button>
              <button className="text-sm px-3 py-1 bg-yellow-500 rounded hover:bg-yellow-600">
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
      {movies.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No movies found. Add some 🎬
        </p>
      )}
    </div>
  );
};

export default Movies;