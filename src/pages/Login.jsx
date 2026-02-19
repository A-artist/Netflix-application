import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { validateCredentials, setAuthStatus } from '../utils/auth'

/**
 * Login - Login page for user authentication
 * @param {Function} setAuth - Function to set authentication status in parent
 */
const Login = ({ setAuth }) => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [apiError, setApiError] = useState('')

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
        setApiError('')
    }

    // Validate form
    const validateForm = () => {
        const newErrors = {}

        // Email validation
        if (!formData.email) {
            newErrors.email = 'Email is required'
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address'
        }

        // Password validation
        if (!formData.password) {
            newErrors.password = 'Password is required'
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        setIsSubmitting(true)

        try {
            // Validate credentials against localStorage
            const user = validateCredentials(formData.email, formData.password)

            if (user) {
                // Set auth status and user data
                setAuthStatus(true, user)
                setAuth(true)
                navigate('/dashboard')
            } else {
                setApiError('Invalid email or password. Please try again.')
            }
        } catch (error) {
            setApiError('An error occurred. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="min-h-screen bg-netflix-black flex items-center justify-center p-4">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-transparent to-black pointer-events-none"></div>

            {/* Login Card */}
            <div className="w-full max-w-md bg-netflix-dark/80 backdrop-blur-sm p-8 rounded-lg shadow-2xl relative z-10">
                {/* Logo */}
                <div className="text-center mb-8">
                    <img
                        src="/netflix-icon.svg"
                        alt="Netflix"
                        className="w-16 h-16 mx-auto mb-4"
                    />
                    <h1 className="text-3xl font-bold text-white">Sign In</h1>
                    <p className="text-gray-400 mt-2">Welcome back! Please sign in to continue.</p>
                </div>

                {/* Error Message */}
                {apiError && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded text-red-400 text-sm">
                        {apiError}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Email Field */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`input-netflix ${errors.email ? 'border-red-500' : ''}`}
                            placeholder="Enter your email"
                        />
                        {errors.email && (
                            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                        )}
                    </div>

                    {/* Password Field */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className={`input-netflix ${errors.password ? 'border-red-500' : ''}`}
                            placeholder="Enter your password"
                        />
                        {errors.password && (
                            <p className="mt-1 text-sm text-red-500">{errors.password}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-netflix py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                    >
                        {isSubmitting ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                {/* Sign Up Link */}
                <p className="mt-6 text-center text-gray-400">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-netflix-red hover:text-red-400 font-medium">
                        Sign up now
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Login
