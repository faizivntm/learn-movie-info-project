import { useState } from 'react'
import { getMovieDetails } from '../api/getMovieDetails'
import { searchMovies } from '../api/searchMovies'
import { MovieContext } from '../context/MovieContext'

type MovieProviderProps = {
    children: React.ReactNode
}

export const MovieProvider = ({ children }: MovieProviderProps) => {
    const [movies, setMovies] = useState<Movie[]>([])

    const [selectedMovie, setSelectedMovie] = useState<MovieDetail | null>(null)

    const searchMoviesHandler = async (query: string) => {
        const result = await searchMovies(query)
        setMovies(result || [])
    }

    const selectMoviesHandler = async (id: string) => {
        const movieDetail = await getMovieDetails(id)
        setSelectedMovie(movieDetail)
    }

    const closeMovieHanlder = () => {
        setSelectedMovie(null)
    }

    return (
        <MovieContext.Provider
            value={{
                movies,
                selectedMovie,
                searchMovies: searchMoviesHandler,
                selectMovies: selectMoviesHandler,
                closeMovie: closeMovieHanlder,
            }}
        >
            {children}
        </MovieContext.Provider>
    )
}
