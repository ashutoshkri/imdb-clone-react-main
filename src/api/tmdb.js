import axios from "axios";

const API_KEY = "4edb01711c81f30c9594c99a97c7795f"; // <-- yaha apna API key daalna
const BASE_URL = "https://api.themoviedb.org/3";

// Popular Movies
export const fetchPopularMovies = async () => {
  const response = await axios.get(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`
  );
  return response.data.results;
};

// Movie Details by ID
export const fetchMovieDetails = async (id) => {
  const response = await axios.get(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
  );
  return response.data;
};
// Add this at bottom 👇
export const searchMovies = async (query) => {
  const response = await axios.get(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
  );
  return response.data.results;
};
