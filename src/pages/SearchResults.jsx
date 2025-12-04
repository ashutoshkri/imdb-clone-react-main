import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { searchMovies } from "../api/tmdb";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

function SearchResults() {
  const { query } = useParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // 🆕

  useEffect(() => {
    document.title = `IMDB Search - ${query}`; // 🆕

    const fetchResults = async () => {
      try {
        const data = await searchMovies(query);
        setResults(data);
      } catch (err) {
        console.error("Search error:", err);
        setError("Something went wrong while searching.");
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  if (loading) return <Loader />;
  if (error)
    return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h2 style={{ textAlign: "center" }}>🔍 Search Results for: "{query}"</h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          marginTop: "2rem",
        }}
      >
        {results.length === 0 ? (
          <h3 style={{ textAlign: "center", color: "#666" }}>
            No results found.
          </h3>
        ) : (
          results.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        )}
      </div>
    </div>
  );
}

export default SearchResults;
