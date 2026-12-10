import { getMovies } from "@/lib/tmdb"
import { MovieCards } from "./MovieCards"



export const MovieFeed = async() => {
    const movies = await getMovies();
  return (
    <div>
        {movies.map((movie: any) => (
            <MovieCards key={movie.id} movie={movie}/>
        ))}
    </div>
  )
}
