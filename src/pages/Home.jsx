import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center text-white">
      <div className="absolute inset-0">
        <img src="https://www.rajhanscinemas.com/CinemaImages/s2.jpg"
          alt="cinema" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      <div className="relative text-center max-w-3xl px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
          Discover Your Next{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Favorite Movie
          </span>
        </h1>
        <p className="text-gray-300 text-lg mb-8">
          Explore, save, and manage your personal movie collection 🎥
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/movies")}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 transition font-semibold" >
            🎬 Browse Movies
          </button>

          <button onClick={() => navigate("/add-movie")}
            className="px-6 py-3 rounded-xl border border-gray-400 hover:bg-gray-800 transition" >
            ➕ Add Movie
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;