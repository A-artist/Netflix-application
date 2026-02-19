import axios from 'axios'

// OMDb API configuration
const API_KEY = '773f518c'
const BASE_URL = 'https://www.omdbapi.com/'

// Create axios instance
const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000
})

/**
 * Search movies by query
 * @param {string} query - Search query
 * @param {number} page - Page number (default 1)
 * @returns {Promise} - Promise with search results
 */
export const searchMovies = async (query, page = 1) => {
    try {
        const response = await api.get('/', {
            params: {
                apikey: API_KEY,
                s: query,
                page: page
            }
        })
        return response.data
    } catch (error) {
        console.error('Error searching movies:', error)
        throw error
    }
}

/**
 * Get movie details by IMDB ID
 * @param {string} imdbId - IMDB ID
 * @returns {Promise} - Promise with movie details
 */
export const getMovieDetails = async (imdbId) => {
    try {
        const response = await api.get('/', {
            params: {
                apikey: API_KEY,
                i: imdbId,
                plot: 'full'
            }
        })
        return response.data
    } catch (error) {
        console.error('Error fetching movie details:', error)
        throw error
    }
}

/**
 * Get default movies (Avengers)
 * @returns {Promise} - Promise with default movies
 */
export const getDefaultMovies = async () => {
    return searchMovies('Avengers')
}
