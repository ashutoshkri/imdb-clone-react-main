import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie, onFavorite, isFavorite }) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/200x300?text=No+Image";

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "200px",
        border: "1px solid var(--text)", // for dynamic border color
        borderRadius: "10px",
        overflow: "hidden",
        textAlign: "center",
        backgroundColor: "var(--card-bg)", // ✅ dark/light theme bg
        color: "var(--text)", // ✅ text color
        flex: "1 1 160px",
        position: "relative",
        transition:
          "transform 0.2s, background-color 0.3s ease, color 0.3s ease",
      }}
    >
      {/* Movie Details Link */}
      <Link
        to={`/movie/${movie.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <img
          src={imageUrl}
          alt={movie.title || "Movie Poster"}
          style={{ width: "100%", height: "300px", objectFit: "cover" }}
        />
        <h3
          style={{
            padding: "0.5rem",
            fontSize: "1rem",
            fontWeight: "bold",
          }}
        >
          {movie.title}
        </h3>
      </Link>

      {/* ❤️ Favorite Toggle Button */}
      {onFavorite && (
        <button
          onClick={() => onFavorite(movie)}
          style={{
            position: "absolute",
            bottom: "10px",
            right: "10px",
            background: "transparent",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
            color: isFavorite ? "red" : "#aaa",
          }}
          title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        >
          ❤️
        </button>
      )}
    </div>
  );
}

export default MovieCard;
