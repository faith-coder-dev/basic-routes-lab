import React from "react";
import { directors } from "../data.js";

export default function Directors() {
  return (
    <div className="page-container">
      <h1>Directors Page</h1>
      {directors.map((director) => (
        <article key={director.id} className="article-card">
          <h2>{director.name}</h2>
          <ul>
            {director.movies.map((movie, i) => (
              <li key={i}>{movie}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
