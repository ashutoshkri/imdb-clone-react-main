import React, { useEffect, useState } from "react";
import { fetchPopularMovies, searchMovies } from "../api/tmdb";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  // ❤️ Favorites stored in localStorage
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    document.title = "IMDB Clone - Popular Movies";
    fetchInitial();
  }, []);

  const fetchInitial = async () => {
    setLoading(true);
    const data = await fetchPopularMovies();
    setMovies(data);
    setLoading(false);
  };

  const handleSearch = async (e) => {
    const text = e.target.value;
    setQuery(text);

    if (text.trim().length === 0) {
      fetchInitial(); // Reset to popular
      return;
    }

    setLoading(true);
    const data = await searchMovies(text);
    setMovies(data);
    setLoading(false);
  };

  // ❤️ Add/remove favorites
  const handleFavorite = (movie) => {
    let updated;
    if (favorites.find((fav) => fav.id === movie.id)) {
      updated = favorites.filter((m) => m.id !== movie.id);
    } else {
      updated = [...favorites, movie];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "2rem" }}>
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search movies..."
        style={{
          padding: "0.5rem 1rem",
          marginBottom: "1rem", // 👈 reduced from 2rem
          width: "100%",
          maxWidth: "400px",
          fontSize: "1rem",
          display: "block",
          marginLeft: "auto",
          marginRight: "auto",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />

      {loading ? (
        <Loader />
      ) : (
        <>
          <h1
            style={{
              textAlign: "center",
              marginBottom: "1.5rem", // optional: reduce this too
              color: "var(--text)",
            }}
          >
            🎥 {query ? "Search Results" : "Popular Movies"}
          </h1>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "20px",
            }}
          >
            {movies.length === 0 ? (
              <h3 style={{ color: "#888" }}>No movies found</h3>
            ) : (
              movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onFavorite={handleFavorite}
                  isFavorite={favorites.some((fav) => fav.id === movie.id)}
                />
              ))
            )}
          </div>

          {/* ❤️ Favorite List */}
          {favorites.length > 0 && (
            <div style={{ marginTop: "3rem" }}>
              <h2 style={{ textAlign: "center" }}>❤️ Your Favorites</h2>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "20px",
                  marginTop: "1rem",
                }}
              >
                {favorites.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onFavorite={handleFavorite}
                    isFavorite={true}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Home;
