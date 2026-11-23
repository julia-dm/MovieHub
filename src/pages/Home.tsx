import { getPopularMovies,getTopRatedMovies,getUpcomingMovies } from '../api/tmdb.js';
import MovieRow from '../components/MovieRow/MovieRow'
export default function Home(){
    return <>
    <main>
     <MovieRow title="Popular" fetchMovies={getPopularMovies} />
     <MovieRow title="Top Rated" fetchMovies={getTopRatedMovies} />
     <MovieRow title="Upcomig Soon" fetchMovies={getUpcomingMovies} />
   
  </main>
    
    </>
}