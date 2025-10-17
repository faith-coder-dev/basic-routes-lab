import React from "react";
import { movies } from "../data.js";
import MovieCard from "../components/MovieCard.jsx";

export default function Home() {
  return (
    <div className="page-container">
      <h1>Home Page</h1>
      <div className="movie-list">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
