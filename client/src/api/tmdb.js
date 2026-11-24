const API_URL = import.meta.env.VITE_API_URL;

export const IMAGE_URL = 'https://image.tmdb.org/t/p/w300';

async function request(path) {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) {
    throw new Error("Couldn't load movies");
  }
  return res.json();
}

export async function getPopularMovies() {
  return request('/movies/popular');
}

export async function getTopRatedMovies() {
  return request('/movies/top-rated');
}

export async function getUpcomingMovies() {
  return request('/movies/upcoming');
}

export async function getMovieDetails(id) {
  return request(`/movies/${id}`);
}

export async function searchMovie(query) {
  return request(`/movies/search?query=${encodeURIComponent(query)}`);
}