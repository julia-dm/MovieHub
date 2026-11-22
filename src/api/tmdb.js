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