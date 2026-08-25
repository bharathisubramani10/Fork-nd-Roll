import React, { useEffect, useState } from "react";
import MovieGrid from "../components/MovieGrid.jsx";
import movies from "../data/movies.js";

function Watchlist() {
  const [watchlist, setWatchlist] = useState([]);

  function loadWatchlist() {
    const savedWatchlist =
      JSON.parse(localStorage.getItem("watchlist")) || [];

    setWatchlist(savedWatchlist);
  }

  useEffect(() => {
    loadWatchlist();

    window.addEventListener("storage", loadWatchlist);

    return () => {
      window.removeEventListener("storage", loadWatchlist);
    };
  }, []);

  const watchlistMovies = movies.filter((movie) =>
    watchlist.includes(movie.id)
  );

  return (
    <section className="watchlist-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Your Collection</p>
          <h2>My Watchlist</h2>
        </div>

        <span className="watchlist-count">
          {watchlistMovies.length}{" "}
          {watchlistMovies.length === 1
            ? "Movie"
            : "Movies"}
        </span>
      </div>

      {watchlistMovies.length === 0 ? (
        <div className="empty-state">
          <h3>Your watchlist is empty</h3>

          <p>
            Add movies to your watchlist and they will
            appear here.
          </p>
        </div>
      ) : (
        <MovieGrid movies={watchlistMovies} />
      )}
    </section>
  );
}

export default Watchlist;