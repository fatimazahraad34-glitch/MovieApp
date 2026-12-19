
import { useState } from "react";
import SearchForm from "../components/SearchForm";
import MovieCard from "../components/MovieCard";

const API_KEY = "4a3b711b";
function Movies() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  async function searchMovies(search) {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`
    );

    const data = await response.json();

    if (data.Response === "True") {
      setMovies(data.Search);
      setError("");
    } else {
      setMovies([]);
      setError(data.Error);
    }
  }

  return (
    <div className="container">
      <h1>Search Movies</h1>

      <SearchForm onSearch={searchMovies} />

      {error && <p className="error">{error}</p>}

      <div className="movies-container">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Movies;
