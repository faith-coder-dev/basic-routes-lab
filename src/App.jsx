import React from "react";
import { Outlet, NavLink } from "react-router-dom";

export default function App() {
  return (
    <div>
      <header>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/directors">Directors</NavLink>
          <NavLink to="/actors">Actors</NavLink>
        </nav>
      </header>

      <main className="page-container">
        <Outlet />
      </main>
    </div>
  );
}
