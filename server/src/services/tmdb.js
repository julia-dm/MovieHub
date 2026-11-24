const BASE_URL = 'https://api.themoviedb.org/3';

export async function tmdbRequest(path) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { Authorization: `Bearer ${process.env.TMDB_TOKEN}` },
  });

  if (!res.ok) {
    throw new Error(`TMDB error ${res.status}`);
  }

  return res.json();
}