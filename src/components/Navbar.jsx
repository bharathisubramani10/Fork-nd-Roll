import React, { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const navigate = useNavigate();

  // Apply dark mode to the entire website
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark-mode");
      localStorage.setItem("darkMode", "true");
    } else {
      document.documentElement.classList.remove("dark-mode");
      localStorage.setItem("darkMode", "false");
    }
  }, [darkMode]);

  function handleSubmit(event) {
    event.preventDefault();

    navigate(
      `/?search=${encodeURIComponent(
        searchText.trim()
      )}`
    );

    setMenuOpen(false);
  }

  function toggleDarkMode() {
    setDarkMode((currentMode) => !currentMode);
  }

  return (
    <header className="navbar">
      <Link
        to="/"
        className="logo"
        onClick={() => setMenuOpen(false)}
      >
        <span className="logo-mark">C</span>
        <span>CineScope</span>
      </Link>

      <button
        className="menu-button"
        type="button"
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav
        className={
          menuOpen
            ? "nav-content show"
            : "nav-content"
        }
      >
        <div className="nav-links">
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/movies"
            onClick={() => setMenuOpen(false)}
          >
            Movies
          </NavLink>

          <NavLink
            to="/watchlist"
            onClick={() => setMenuOpen(false)}
          >
            Watchlist
          </NavLink>
        </div>

        <form
          className="nav-search"
          onSubmit={handleSubmit}
        >
          <input
            type="search"
            placeholder="Search movies"
            value={searchText}
            onChange={(event) =>
              setSearchText(event.target.value)
            }
          />

          <button type="submit">
            Search
          </button>
        </form>

        {/* Dark Mode Button */}
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleDarkMode}
          aria-label={
            darkMode
              ? "Switch to light mode"
              : "Switch to dark mode"
          }
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </nav>
    </header>
  );
}

export default Navbar;