import { useEffect,useState } from 'react'
import MovieCard from '../MovieCard/MovieCard'
import styles from '../MovieRow/MovieRow.module.css'
function MovieRow({ title,fetchMovies }) {
  const [movies,setMovies]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(null);
useEffect(()=>{
  fetchMovies()
  .then((data)=>setMovies(data))
  .catch((err)=>setError(err.message))
  .finally(()=>setLoading(false));
},[])
if (loading) return <p className={styles.message}>Loading...</p>;
if (error) return <p className={styles.message}>{error}</p>;
  return (
    <section>
    <h2>{title}</h2>
  <div className={styles.list}>
  {movies.map((movie) => (
    <MovieCard key={movie.id} movie={movie} />
  ))}
</div>
</section>
  )
}

export default MovieRow
