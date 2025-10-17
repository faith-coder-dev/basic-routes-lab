import React from "react";
import { actors } from "../data.js";

export default function Actors() {
  return (
    <div className="page-container">
      <h1>Actors Page</h1>
      {actors.map((actor) => (
        <article key={actor.id} className="article-card">
          <h2>{actor.name}</h2>
          <ul>
            {actor.movies.map((movie, i) => (
              <li key={i}>{movie}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
