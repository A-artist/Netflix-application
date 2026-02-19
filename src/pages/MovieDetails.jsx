import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getMovieDetails } from '../utils/api'

/**
 * MovieDetails - Shows detailed information about a movie
 */
const MovieDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [movie, setMovie] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // Fetch movie details
    useEffect(() => {
        const fetchMovieDetails = async () => {
            setLoading(true)
            setError(null)

            try {
                const result = await getMovieDetails(id)

                if (result.Response === 'True') {
                    setMovie(result)
                } else {
                    setError(result.Error || 'Movie not found')
                }
            } catch (err) {
                setError('Failed to fetch movie details. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        if (id) {
            fetchMovieDetails()
        }
    }, [id])

    // Handle go back
    const handleGoBack = () => {
        navigate(-1)
    }

    // Handle missing poster
    const posterSrc = movie?.Poster && movie.Poster !== 'N/A'
        ? movie.Poster
        : 'https://via.placeholder.com/400x600/1a1a1a/666666?text=No+Poster'

    // Loading State
    if (loading) {
        return (
            <div className="min-h-screen bg-netflix-black flex items-center justify-center">
                <div className="spinner"></div>
            </div>
        )
    }

    // Error State
    if (error) {
        return (
            <div className="min-h-screen bg-netflix-black flex items-center justify-center p-4">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 mb-4">
                        <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Oops!</h3>
                    <p className="text-gray-400 mb-4">{error}</p>
                    <button
                        onClick={handleGoBack}
                        className="btn-netflix"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-netflix-black">
            {/* Back Button */}
            <div className="fixed top-20 left-4 z-50">
                <button
                    onClick={handleGoBack}
                    className="flex items-center space-x-2 text-white hover:text-netflix-red transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>Back</span>
                </button>
            </div>

            {/* Hero Background */}
            <div className="relative">
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/50 to-transparent z-10"></div>

                {/* Backdrop */}
                {movie?.Poster && movie.Poster !== 'N/A' && (
                    <div className="absolute inset-0 overflow-hidden">
                        <img
                            src={movie.Poster}
                            alt={movie.Title}
                            className="w-full h-full object-cover blur-xl scale-110 opacity-30"
                        />
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="relative z-20 pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Poster */}
                    <div className="md:col-span-1">
                        <div className="rounded-lg overflow-hidden shadow-2xl">
                            <img
                                src={posterSrc}
                                alt={movie.Title}
                                className="w-full"
                            />
                        </div>
                    </div>

                    {/* Details */}
                    <div className="md:col-span-2">
                        {/* Title */}
                        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
                            {movie.Title}
                        </h1>

                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-4 mb-6">
                            {movie.Year && (
                                <span className="text-gray-300">{movie.Year}</span>
                            )}
                            {movie.Runtime && movie.Runtime !== 'N/A' && (
                                <>
                                    <span className="text-gray-600">•</span>
                                    <span className="text-gray-300">{movie.Runtime}</span>
                                </>
                            )}
                            {movie.Genre && movie.Genre !== 'N/A' && (
                                <>
                                    <span className="text-gray-600">•</span>
                                    <div className="flex flex-wrap gap-2">
                                        {movie.Genre.split(', ').map((genre, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-full"
                                            >
                                                {genre}
                                            </span>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Rating */}
                        {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                            <div className="flex items-center space-x-2 mb-6">
                                <div className="flex items-center space-x-1 px-3 py-1 bg-yellow-500/10 rounded">
                                    <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                    <span className="text-yellow-500 font-semibold">{movie.imdbRating}</span>
                                </div>
                                <span className="text-gray-400 text-sm">IMDB Rating</span>
                            </div>
                        )}

                        {/* Plot */}
                        {movie.Plot && movie.Plot !== 'N/A' && (
                            <div className="mb-6">
                                <h2 className="text-xl font-semibold text-white mb-2">Plot</h2>
                                <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>
                            </div>
                        )}

                        {/* Additional Info */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {movie.Director && movie.Director !== 'N/A' && (
                                <div>
                                    <h3 className="text-sm text-gray-500 mb-1">Director</h3>
                                    <p className="text-white">{movie.Director}</p>
                                </div>
                            )}
                            {movie.Writer && movie.Writer !== 'N/A' && (
                                <div>
                                    <h3 className="text-sm text-gray-500 mb-1">Writer</h3>
                                    <p className="text-white">{movie.Writer}</p>
                                </div>
                            )}
                            {movie.Actors && movie.Actors !== 'N/A' && (
                                <div>
                                    <h3 className="text-sm text-gray-500 mb-1">Cast</h3>
                                    <p className="text-white">{movie.Actors}</p>
                                </div>
                            )}
                            {movie.Language && movie.Language !== 'N/A' && (
                                <div>
                                    <h3 className="text-sm text-gray-500 mb-1">Language</h3>
                                    <p className="text-white">{movie.Language}</p>
                                </div>
                            )}
                            {movie.Country && movie.Country !== 'N/A' && (
                                <div>
                                    <h3 className="text-sm text-gray-500 mb-1">Country</h3>
                                    <p className="text-white">{movie.Country}</p>
                                </div>
                            )}
                            {movie.Released && movie.Released !== 'N/A' && (
                                <div>
                                    <h3 className="text-sm text-gray-500 mb-1">Release Date</h3>
                                    <p className="text-white">{movie.Released}</p>
                                </div>
                            )}
                            {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                                <div>
                                    <h3 className="text-sm text-gray-500 mb-1">Box Office</h3>
                                    <p className="text-white">{movie.BoxOffice}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Back to Dashboard Link */}
                <div className="mt-12 text-center">
                    <Link
                        to="/dashboard"
                        className="inline-flex items-center space-x-2 text-netflix-red hover:text-red-400 transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                        </svg>
                        <span>Back to Dashboard</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default MovieDetails
