import React from "react";
import { useParams } from "react-router-dom";
import { movies } from "../data.js";

export default function Movie() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) return <h1>Movie not found!</h1>;

  return (
    <div className="page-container">
      <h1>{movie.title}</h1>
      <p>Time: {movie.time}</p>
      <div className="genres">
        {movie.genres.map((genre, i) => (
          <span key={i}>{genre}</span>
        ))}
      </div>
    </div>
  );
}
