import { useParams } from "react-router"
import { useEffect,useState } from 'react'
import { IMAGE_URL } from '../api/tmdb.js';
import { getMovieDetails } from '../api/tmdb.js';
export default function MoviePage(){
    const { id } = useParams();
    const [movie,setMovie]=useState([null]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState(null);
    useEffect(()=>{
        getMovieDetails(id)
        .then((data)=>setMovie(data))
        .catch((err)=>setError(err.message))
        .finally(()=>setLoading(false));
      },[id])
      if (loading) return <p >Loading...</p>;
if (error) return <p>{error}</p>;
    return <>
<h1>Movie page {id}</h1>
<h1>{movie.title}</h1>
<img src={`${IMAGE_URL}${movie.poster_path}`} alt={movie.title} />
    </>
}