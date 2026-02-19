import { useState, useEffect, useCallback } from 'react'
import Navbar from '../components/Navbar'
import MovieGrid from '../components/MovieGrid'
import { searchMovies, getDefaultMovies } from '../utils/api'

/**
 * Dashboard - Main movie browsing page with search functionality
 */
const Dashboard = () => {
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [searched, setSearched] = useState(false)

    // Fetch movies function
    const fetchMovies = useCallback(async (query) => {
        setLoading(true)
        setError(null)

        try {
            let result
            if (query) {
                result = await searchMovies(query)
                setSearched(true)
            } else {
                result = await getDefaultMovies()
                setSearched(false)
            }

            if (result.Response === 'True') {
                setMovies(result.Search || [])
            } else {
                setMovies([])
                setError(result.Error || 'No movies found')
            }
        } catch (err) {
            setError('Failed to fetch movies. Please try again.')
            setMovies([])
        } finally {
            setLoading(false)
        }
    }, [])

    // Initial load - fetch default movies
    useEffect(() => {
        fetchMovies('')
    }, [fetchMovies])

    // Handle search from navbar
    const handleSearch = useCallback((query) => {
        setSearchQuery(query)
        fetchMovies(query)
    }, [fetchMovies])

    return (
        <div className="min-h-screen bg-netflix-black">
            {/* Navbar */}
            <Navbar onSearch={handleSearch} />

            {/* Main Content */}
            <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                {/* Hero Section */}
                <div className="relative mb-8 py-12 px-6 rounded-xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-900/30 to-transparent"></div>
                    <div className="relative z-10">
                        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
                            {searched ? `Search Results for "${searchQuery}"` : 'Popular Movies'}
                        </h1>
                        <p className="text-gray-400 text-lg">
                            {searched
                                ? `Found ${movies.length} movies`
                                : 'Discover the latest and greatest movies'}
                        </p>
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="flex items-center justify-center py-20">
                        <div className="spinner"></div>
                    </div>
                )}

                {/* Error State */}
                {error && !loading && (
                    <div className="text-center py-20">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 mb-4">
                            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Oops!</h3>
                        <p className="text-gray-400">{error}</p>
                        <button
                            onClick={() => fetchMovies(searchQuery)}
                            className="mt-4 btn-netflix"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && movies.length === 0 && (
                    <div className="text-center py-20">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-800 mb-4">
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">No movies found</h3>
                        <p className="text-gray-400">
                            {searched
                                ? `We couldn't find any movies matching "${searchQuery}". Try a different search term.`
                                : 'No movies available at the moment.'}
                        </p>
                    </div>
                )}

                {/* Movie Grid */}
                {!loading && !error && movies.length > 0 && (
                    <MovieGrid movies={movies} />
                )}
            </main>

            {/* Footer */}
            <footer className="border-t border-gray-800 py-8 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <p className="text-gray-500 text-sm">
                        Powered by OMDb API
                    </p>
                    <p className="text-gray-600 text-xs mt-2">
                        This is a demo project. Not affiliated with Netflix.
                    </p>
                </div>
            </footer>
        </div>
    )
}

export default Dashboard
