
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_KEY = "4a3b711b";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function getDetails() {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
      );

      const data = await response.json();

      setMovie(data);
    }

    getDetails();
  }, [id]);

  if (!movie) {
    return <h2 className="container">Loading...</h2>;
  }

  return (
    <div className="details container">
      <img src={movie.Poster} alt={movie.Title} />

      <div>
        <h1>{movie.Title}</h1>

        <p><strong>Year:</strong> {movie.Year}</p>
        <p><strong>Genre:</strong> {movie.Genre}</p>
        <p><strong>Director:</strong> {movie.Director}</p>
        <p><strong>Actors:</strong> {movie.Actors}</p>
        <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
        <p><strong>Language:</strong> {movie.Language}</p>
        <p><strong>Plot:</strong> {movie.Plot}</p>
      </div>
    </div>
  );
}

export default MovieDetails;
