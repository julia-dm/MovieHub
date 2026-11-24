const BASE_URL = 'https://api.themoviedb.org/3';
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

export const IMAGE_URL = 'https://image.tmdb.org/t/p/w300';

async function request(path){
    const res= await fetch(`${BASE_URL}/movie/${path}?language=en-US`,{
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
if(!res.ok){
    throw new Error("Couldn't load any movie");
}
const data = await res.json();
return data.results;
}
export async function getPopularMovies() {
    return request('popular');
  }
  export async function getTopRatedMovies() {
    return request('top_rated');
  }
  export async function getUpcomingMovies() {
    return request('upcoming');
  }

  export async function getMovieDetails(id) {
    const res = await fetch(
      `${BASE_URL}/movie/${id}?language=en-US&append_to_response=videos,credits`,
      {
        headers: { Authorization: `Bearer ${TOKEN}` },
      }
    );
    if (!res.ok) {
      throw new Error("Couldn't load any movie details");
    }

    return res.json();
  }

  export async function searchMovie(query){
    const res = await fetch(
      `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&language=en-US`,
      { headers: { Authorization: `Bearer ${TOKEN}` } }
    );
  if(!res.ok){
      throw new Error("Couldn't load any movie");
  }
  const data = await res.json();
  return data.results;
  }