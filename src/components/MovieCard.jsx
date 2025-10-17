import React from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`} className="movie-link">
        <h2>{movie.title}</h2>
      </Link>
      <p>{movie.time}</p>
      <div className="genres">
        {movie.genres.map((genre, i) => (
          <span key={i}>{genre}</span>
        ))}
      </div>
    </div>
  );
}
