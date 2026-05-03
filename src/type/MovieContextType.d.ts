interface Movie {
    Title: string
    Year: string
    Poster: string
    imdbID: string
}

interface MovieDetail extends Movie {
    Plot: string
    Genre: string
    Director: string
    Released: string
    Actor: string
    imdbRating: string
}

interface MovieContextType {
    movies: Movie[]
    selectedMovie: MovieDetail | null
    searchMovies: (query: string) => Promise<void>
    selectMovies: (id: string) => Promise<void>
    closeMovie: () => void
}
