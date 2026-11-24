import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { searchMovie } from '../../api/tmdb.js';
import MovieCard from '../../components/MovieCard/MovieCard';
import styles from './SearchPage.module.css';

export default function SearchPage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query') || '';

  useEffect(() => {
    if (!query.trim()) {
      setMovies([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const timerId = setTimeout(() => {
      searchMovie(query)
        .then((data) => setMovies(data))
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }, 400);

    return () => clearTimeout(timerId);
  }, [query]);

  if (!query.trim()) return <p className={styles.message}>Start typing to search</p>;
  if (loading) return <p className={styles.message}>Searching...</p>;
  if (error) return <p className={styles.message}>{error}</p>;
  if (movies.length === 0) {
    return <p className={styles.message}>Nothing found for "{query}"</p>;
  }

  return (
    <main className={styles.page}>
      <h2 className={styles.title}>
        Results for "{query}" <span className={styles.count}>{movies.length}</span>
      </h2>

      <div className={styles.grid}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </main>
  );
}