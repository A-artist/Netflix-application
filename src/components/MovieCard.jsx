import { useNavigate } from 'react-router-dom'

/**
 * MovieCard - Displays movie information in a card format
 * @param {Object} movie - Movie object from API
 */
const MovieCard = ({ movie }) => {
    const navigate = useNavigate()

    // Handle missing poster
    const posterSrc = movie.Poster && movie.Poster !== 'N/A'
        ? movie.Poster
        : 'https://via.placeholder.com/300x450/1a1a1a/666666?text=No+Poster'

    const handleClick = () => {
        navigate(`/movie/${movie.imdbID}`)
    }

    return (
        <div
            className="movie-card cursor-pointer bg-netflix-dark rounded-lg overflow-hidden shadow-lg"
            onClick={handleClick}
        >
            {/* Poster Image */}
            <div className="relative aspect-[2/3] bg-gray-800">
                <img
                    src={posterSrc}
                    alt={movie.Title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                        <span className="inline-block px-2 py-1 bg-netflix-red text-xs font-semibold rounded">
                            {movie.Type?.toUpperCase()}
                        </span>
                    </div>
                </div>
            </div>

            {/* Movie Info */}
            <div className="p-3">
                <h3 className="text-white font-semibold text-sm truncate" title={movie.Title}>
                    {movie.Title}
                </h3>
                <p className="text-gray-400 text-xs mt-1">
                    {movie.Year}
                </p>
            </div>
        </div>
    )
}

export default MovieCard
