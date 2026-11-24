import styles from './MovieCard.module.css';
import { IMAGE_URL } from '../../api/tmdb';
import { Link } from 'react-router'
export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className={styles.card}>
  
     <img src={`${IMAGE_URL}${movie.poster_path}`} alt={movie.title} className={styles.poster} />
      <h3 className={styles.title}>{movie.title}</h3>
      <p className={styles.rating}>⭐ {movie.vote_average.toFixed(1)}</p>
      <p className={styles.year}>{movie.release_date.slice(0, 4)}</p>
    </Link>
  );
}