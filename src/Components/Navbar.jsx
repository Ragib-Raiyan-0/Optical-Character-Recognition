// src/components/Navbar.jsx
import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);

  // Load theme from localStorage or system
  useEffect(() => {
    const savedTheme = localStorage.getItem("ocr-theme");
    if (savedTheme) {
      setIsDark(savedTheme === "dark");
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setIsDark(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    const theme = newTheme ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ocr-theme", theme);
  };

  const navLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-pink-400 font-semibold"
              : `${isDark ? "text-gray-300" : "text-black"} font-medium hover:text-pink-400 transition-colors duration-300`
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/About"
          className={({ isActive }) =>
            isActive
              ? "text-pink-400 font-semibold"
              : `${isDark ? "text-gray-300" : "text-black"} font-medium hover:text-pink-400 transition-colors duration-300`
          }
        >
          About
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/OCR_Convert"
          className={({ isActive }) =>
            isActive
              ? "text-pink-400 font-semibold"
              : `${isDark ? "text-gray-300" : "text-black"} font-medium hover:text-pink-400 transition-colors duration-300`
          }
        >
          OCR
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/OCR_History"
          className={({ isActive }) =>
            isActive
              ? "text-pink-400 font-semibold"
              : `${isDark ? "text-gray-300" : "text-black"} font-medium hover:text-pink-400 transition-colors duration-300`
          }
        >
          History
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive
              ? "text-pink-400 font-semibold"
              : `${isDark ? "text-gray-300" : "text-black"} font-medium hover:text-pink-400 transition-colors duration-300`
          }
        >
          Profile
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="sticky top-0 z-50 backdrop-blur-md bg-gradient-to-r from-purple-700 via-pink-600 to-purple-600 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center h-20">

        {/* Logo */}
        <Link
          to="/"
          className={`flex items-center gap-2 hover:scale-105 transition-transform duration-300 
          ${isDark ? "text-gray-200" : "text-black"}`}
        >
          <span className="text-3xl font-extrabold bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
            I TO T
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">{navLinks}</ul>

        {/* Right: SignIn + Theme Toggle */}
        <div className="flex items-center gap-4">
          <Link
            to="/SignIn"
            className={`btn hover:bg-white/30 border-none px-4 py-2 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all
            ${isDark ? "bg-white/20 text-gray-200" : "bg-white/70 text-black"}`}
          >
            SignIn
          </Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="relative w-12 h-6 rounded-full bg-white/20 border border-white/30 shadow-inner backdrop-blur-md transition-all duration-300 flex items-center p-1"
          >
            <span
              className={`absolute w-4 h-4 rounded-full bg-yellow-400 dark:bg-blue-400 shadow-md transform transition-transform duration-300 ${
                isDark ? "translate-x-6" : "translate-x-0"
              }`}
            ></span>
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div className="md:hidden dropdown">
          <label tabIndex={0} className={`${isDark ? "text-gray-200" : "text-black"} btn btn-ghost p-2`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className={`menu menu-sm dropdown-content mt-3 p-3 shadow-lg rounded-xl w-52 backdrop-blur-md border border-white/20 
            ${isDark ? "bg-gray-800 text-gray-200" : "bg-white text-black"}`}
          >
            {navLinks}
            <li>
              <NavLink
                to="/SignIn"
                className={`${isDark ? "text-gray-200" : "text-black"} font-medium hover:text-pink-400 transition-colors duration-300`}
              >
                SignIn
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
