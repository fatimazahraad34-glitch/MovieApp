
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const API_KEY = "4a3b711b";

const movieIds = [
  "tt0111161",
  "tt0068646",
  "tt0468569",
  "tt0167260"
];

function Home() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getMovies() {
      try {
        const results = await Promise.all(
          movieIds.map(async (id) => {
            const response = await fetch(
              `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
            );

            return response.json();
          })
        );

        if (results.some(movie => movie.Response === "False")) {
          setError(results.find(movie => movie.Response === "False").Error);
          return;
        }

        setMovies(results);
      } catch (err) {
        setError("Erreur de connexion avec API");
      }
    }

    getMovies();
  }, []);

  return (
    <div>
      <h1>Welcome to MovieApp</h1>
      <p>Discover the best movies</p>

      <h2>Trending Movies</h2>

      {error && <p>{error}</p>}

      <div>
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
