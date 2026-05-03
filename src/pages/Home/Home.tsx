import MovieList from '../../components/tamplates/MovieList'
import MovieModal from '../../components/tamplates/MovieModal'
import SearchBar from '../../components/tamplates/SearchBar'
import { useMovieContext } from '../../hooks/useMovieContext'

const Home = () => {
    const { movies, selectedMovie } = useMovieContext()
    return (
        <div className="flex flex-col min-h-screen bg-black text-white">
            <SearchBar />
            <MovieList />

            {movies.length > 0 ? (
                <MovieList />
            ) : (
                <h1 className="flex justify-center items-center text-2xl font-normal">
                    No Movies Found
                </h1>
            )}

            {selectedMovie && <MovieModal />}
        </div>
    )
}

export default Home
