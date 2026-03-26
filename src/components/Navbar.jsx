import { NavLink, Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition duration-300 ${
      isActive
        ? "text-white bg-gradient-to-r from-indigo-500 to-purple-600"
        : "text-gray-300 hover:text-white hover:bg-gray-800"
    }`;

  return (
    <nav className="bg-gray-950 text-white shadow-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        <Link to="/"
          className="text-2xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
          CineScope
        </Link>

        <div className="hidden md:flex space-x-6 absolute left-1/2 transform -translate-x-1/2">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/movies" className={linkClass}>
            Movies
          </NavLink>
          <NavLink to="/add-movie" className={linkClass}>
            Add Movie
          </NavLink>
        </div>

        <div className="hidden md:flex items-center space-x-3">
          <button className="px-4 py-2 text-sm border border-gray-600 rounded-lg hover:bg-gray-800 transition">
            Login
          </button>
          <button className="px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 transition">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;