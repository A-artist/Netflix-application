import { Navigate } from 'react-router-dom'

/**
 * ProtectedRoute - Protects routes that require authentication
 * @param {ReactNode} children - Child components to render if authenticated
 * @param {boolean} isAuthenticated - Authentication status
 */
const ProtectedRoute = ({ children, isAuthenticated }) => {
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return children
}

export default ProtectedRoute
