import React from "react";
import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <nav>
      <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
        Home
      </NavLink>
      <NavLink to="/directors" className={({ isActive }) => isActive ? "active" : ""}>
        Directors
      </NavLink>
      <NavLink to="/actors" className={({ isActive }) => isActive ? "active" : ""}>
        Actors
      </NavLink>
    </nav>
  );
}
