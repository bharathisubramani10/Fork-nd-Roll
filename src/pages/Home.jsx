import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import MovieGrid from "../components/MovieGrid.jsx";
import movies from "../data/movies.js";

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchTerm = searchParams.get("search") || "";
  const genre = searchParams.get("genre") || "";
  const sort = searchParams.get("sort") || "";

  const featuredMovie =
    movies.find((movie) => movie.featured) || movies[0];

  // Filter movies based on search and genre
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesGenre =
      genre === "" || movie.genre === genre;

    return matchesSearch && matchesGenre;
  });

  // Sort movies based on rating
  const sortedMovies = [...filteredMovies].sort((a, b) => {
    if (sort === "high") {
      return b.rating - a.rating;
    }

    if (sort === "low") {
      return a.rating - b.rating;
    }

    return 0;
  });

  function handleSearchChange(event) {
    const value = event.target.value;

    if (value.trim() === "") {
      setSearchParams({});
      return;
    }

    setSearchParams({
      search: value,
      ...(genre ? { genre } : {}),
      ...(sort ? { sort } : {}),
    });
  }

  function handleGenreChange(event) {
    const value = event.target.value;

    setSearchParams({
      ...(searchTerm ? { search: searchTerm } : {}),
      ...(value ? { genre: value } : {}),
      ...(sort ? { sort } : {}),
    });
  }

  function handleSortChange(event) {
    const value = event.target.value;

    setSearchParams({
      ...(searchTerm ? { search: searchTerm } : {}),
      ...(genre ? { genre } : {}),
      ...(value ? { sort: value } : {}),
    });
  }

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Featured Movie</p>

          <h1>{featuredMovie.title}</h1>

          <p className="hero-description">
            {featuredMovie.description}
          </p>

          <div className="hero-details">
            <span>{featuredMovie.genre}</span>
            <span>★ {featuredMovie.rating}</span>
          </div>

          <Link
            className="button"
            to={`/movies/${featuredMovie.id}`}
          >
            View Details
          </Link>
        </div>

        <img
          src={featuredMovie.poster}
          alt={`${featuredMovie.title} poster`}
        />
      </section>

      <section className="section-heading" id="movies">
        <div>
          <p className="eyebrow">Movie Collection</p>
          <h2>Explore Movies</h2>
        </div>

        <div className="movie-filters">

          {/* Genre Filter */}
          <label className="movie-filter">
            <span>Filter by genre</span>

            <select
              value={genre}
              onChange={handleGenreChange}
            >
              <option value="">All Genres</option>
              <option value="Action">Action</option>
              <option value="Comedy">Comedy</option>
              <option value="Drama">Drama</option>
              <option value="Sci-Fi">Sci-Fi</option>
              <option value="Thriller">Thriller</option>
              <option value="Animation">Animation</option>
            </select>
          </label>

          {/* Rating Sort */}
          <label className="movie-filter">
            <span>Sort by rating</span>

            <select
              value={sort}
              onChange={handleSortChange}
            >
              <option value="">Default</option>
              <option value="high">
                Highest Rating
              </option>
              <option value="low">
                Lowest Rating
              </option>
            </select>
          </label>

        </div>
      </section>

      {/* Display filtered + sorted movies */}
      <MovieGrid movies={sortedMovies} />
    </>
  );
}

export default Home;