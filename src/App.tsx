import { getPopularMovies,getTopRatedMovies,getUpcomingMovies } from './api/tmdb';
import MovieRow from './components/MovieRow/MovieRow.jsx'
import Header from './components/Header/Header'
function App() {
 
  return (
 
     <div>
<Header/>
<main>
     <MovieRow title="Popular" fetchMovies={getPopularMovies} />
     <MovieRow title="Top Rated" fetchMovies={getTopRatedMovies} />
     <MovieRow title="Upcomig Soon" fetchMovies={getUpcomingMovies} />
   
  </main>
  </div>
  )
}

export default App
