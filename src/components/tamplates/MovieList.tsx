import { useMovieContext } from '../../hooks/useMovieContext'
import MovieCard from './MovieCard'

const MovieList = () => {
    const { movies, selectMovies } = useMovieContext()
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 p-4">
            {movies.map((movie: Movie) => (
                <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                    onClick={() => {
                        selectMovies(movie.imdbID)
                    }}
                />
            ))}
        </div>
    )
}

export default MovieList
