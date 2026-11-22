import { getPopularMovies,getTopRatedMovies,getUpcomingMovies } from './api/tmdb';
import MovieRow from './components/MovieRow/MovieRow.jsx'
import styles from './App.module.css';
function App() {
 
  return (
    <section>
     <div>
     <MovieRow title="Popular" fetchMovies={getPopularMovies} />
     <MovieRow title="Top Rated" fetchMovies={getTopRatedMovies} />
     <MovieRow title="Upcomig Soon" fetchMovies={getUpcomingMovies} />
     </div>
  </section>
  )
}

export default App
