import { Link, useNavigate } from 'react-router-dom'
import { logout, getAuthUser } from '../utils/auth'

/**
 * Navbar - Top navigation bar with logo, search, and logout
 * @param {Function} onSearch - Search callback function
 */
const Navbar = ({ onSearch }) => {
    const navigate = useNavigate()
    const user = getAuthUser()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    const handleSearch = (e) => {
        if (e.key === 'Enter' && onSearch) {
            onSearch(e.target.value)
        }
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-netflix-black/95 backdrop-blur-sm border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/dashboard" className="flex items-center space-x-2">
                        <img
                            src="/netflix-icon.svg"
                            alt="Netflix"
                            className="w-8 h-8"
                        />
                        <span className="text-netflix-red font-bold text-xl">NETFLIX</span>
                    </Link>

                    {/* Search Bar */}
                    <div className="flex-1 max-w-md mx-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search movies..."
                                className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-netflix-red focus:ring-1 focus:ring-netflix-red transition-all duration-200"
                                onKeyDown={handleSearch}
                            />
                            <svg
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                        </div>
                    </div>

                    {/* Right side - User info and Logout */}
                    <div className="flex items-center space-x-4">
                        {user && (
                            <div className="hidden sm:flex items-center text-gray-300">
                                <span className="text-sm">Welcome, {user.name}</span>
                            </div>
                        )}
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 bg-netflix-red text-white rounded font-medium hover:bg-red-700 transition-colors duration-200"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
