import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { IMAGE_URL, getMovieDetails } from '../../api/tmdb.js';
import styles from "../MoviePage/MoviePage.module.css";

const BACKDROP_URL = 'https://image.tmdb.org/t/p/w1280';

export default function MoviePage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getMovieDetails(id)
      .then((data) => setMovie(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className={styles.message}>Loading...</p>;
  if (error) return <p className={styles.message}>{error}</p>;


  const year = movie.release_date?.slice(0, 4);
  const rating = movie.vote_average.toFixed(1);
  const hours = Math.floor(movie.runtime / 60);
  const minutes = movie.runtime % 60;
  const genres = movie.genres.map((genre) => genre.name).join(', ');

  const trailer = movie.videos?.results.find(
    (video) => video.site === 'YouTube' && video.type === 'Trailer'
  );
  const cast = movie.credits?.cast.slice(0, 8) ?? [];
  const director = movie.credits?.crew.find((person) => person.job === 'Director');
  console.log('crew:', movie.credits?.crew);
  console.log('director:', director);

  return (
    <div className={styles.page}>
      {movie.backdrop_path && (
        <div
          className={styles.backdrop}
          style={{ backgroundImage: `url(${BACKDROP_URL}${movie.backdrop_path})` }}
        />
      )}

      <section className={styles.hero}>
        <img
          src={`${IMAGE_URL}${movie.poster_path}`}
          alt={movie.title}
          className={styles.poster}
        />

        <div className={styles.info}>
          <h1 className={styles.title}>{movie.title}</h1>
          {movie.tagline && <p className={styles.tagline}>{movie.tagline}</p>}

          <p className={styles.meta}>
            {year}
            {movie.runtime > 0 && ` · ${hours} h ${minutes} min`}
            {' · '}
            <span className={styles.rating}>★ {rating}</span>
          </p>

          <p className={styles.genres}>{genres}</p>
          <p className={styles.overview}>{movie.overview}</p>

          {director && (
            <p className={styles.director}>
              Director: <span>{director.name}</span>
            </p>
          )}
        </div>
      </section>

      {trailer && (
        <section className={styles.section}>
          <h2>Trailer</h2>
          <iframe
            className={styles.trailer}
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title={trailer.name}
            allowFullScreen
          />
        </section>
      )}

      {cast.length > 0 && (
        <section className={styles.section}>
          <h2>Cast</h2>
          <ul className={styles.castList}>
            {cast.map((actor) => (
              <li key={actor.id} className={styles.actor}>
                {actor.profile_path ? (
                  <img
                    src={`${IMAGE_URL}${actor.profile_path}`}
                    alt={actor.name}
                    className={styles.actorPhoto}
                  />
                ) : (
                  <div className={styles.actorPlaceholder}>{actor.name[0]}</div>
                )}
                <p className={styles.actorName}>{actor.name}</p>
                <p className={styles.character}>{actor.character}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}