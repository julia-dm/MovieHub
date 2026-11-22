import { useEffect,useState } from 'react'
import { getPopularMovies,getTopRatedMovies,getUpcomingMovies } from './api/tmdb';
import MovieCard from '../src/components/MovieCard/MovieCard'
import styles from './App.module.css';
function App() {
  const [movies,setMovies]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(null);
useEffect(()=>{
  getPopularMovies()
  .then((data)=>setMovies(data))
  .catch((err)=>setError(err.messqge))
  .finally(()=>setLoading(false));
})
if (loading) return <p className={styles.message}>Loading...</p>;
if (error) return <p className={styles.message}>{error}</p>;
  return (
    <div className={styles.list}>
    {movies.map((movie) => (
      <MovieCard key={movie.id} movie={movie} />
    ))}
  </div>
  )
}

export default App
