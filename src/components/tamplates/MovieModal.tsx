import { useMovieContext } from '../../hooks/useMovieContext'

const MovieModal = () => {
    const { selectedMovie, closeMovie } = useMovieContext()

    if (!selectedMovie) return null
    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 text-white p-6 rounded max-w-lg w-full max-h-[90vh] overflow-y-auto">
                <img
                    className="w-full h-auto rounded-lg mb-4 max-h-60 object-cover"
                    src={selectedMovie.Poster}
                    alt={selectedMovie.Title}
                />

                <div className="flex justify-end">
                    <button
                        onClick={closeMovie}
                        className="bg-red-600 rounded px-5 py-2 text-sm hover:cursor-pointer hover:bg-red-600/70"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    )
}

export default MovieModal
