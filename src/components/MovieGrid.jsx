import MovieCard from './MovieCard'

/**
 * MovieGrid - Displays movies in a responsive grid layout
 * @param {Array} movies - Array of movie objects
 */
const MovieGrid = ({ movies }) => {
    if (!movies || movies.length === 0) {
        return null
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {movies.map((movie, index) => (
                <div
                    key={`${movie.imdbID}-${index}`}
                    className="fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                >
                    <MovieCard movie={movie} />
                </div>
            ))}
        </div>
    )
}

export default MovieGrid
