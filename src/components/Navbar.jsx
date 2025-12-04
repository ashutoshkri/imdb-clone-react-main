import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <nav
      style={{
        backgroundColor: "var(--nav-bg)",
        padding: "1rem 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "var(--text)",
      }}
    >
      <Link to="/" style={{ textDecoration: "none", color: "var(--text)" }}>
        <h2 style={{ margin: 0 }}>🎬 IMDB Clone</h2>
      </Link>

      <button
        onClick={toggleTheme}
        style={{
          background: "transparent",
          border: "1px solid var(--text)",
          borderRadius: "5px",
          padding: "0.4rem 0.8rem",
          color: "var(--text)",
          cursor: "pointer",
        }}
      >
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>
    </nav>
  );
}

export default Navbar;
