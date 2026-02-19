// Constants for localStorage keys
export const STORAGE_KEYS = {
    USERS: 'netflix_users',
    AUTH_USER: 'netflix_auth_user',
    IS_AUTHENTICATED: 'isAuthenticated'
}

/**
 * Get all registered users from localStorage
 */
export const getUsers = () => {
    const users = localStorage.getItem(STORAGE_KEYS.USERS)
    return users ? JSON.parse(users) : []
}

/**
 * Save a new user to localStorage
 */
export const saveUser = (user) => {
    const users = getUsers()
    users.push(user)
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users))
}

/**
 * Find a user by email
 */
export const findUserByEmail = (email) => {
    const users = getUsers()
    return users.find(user => user.email === email)
}

/**
 * Validate user credentials
 */
export const validateCredentials = (email, password) => {
    const user = findUserByEmail(email)
    if (user && user.password === password) {
        return user
    }
    return null
}

/**
 * Check if email already exists
 */
export const emailExists = (email) => {
    const user = findUserByEmail(email)
    return user !== undefined
}

/**
 * Set authentication status
 */
export const setAuthStatus = (isAuthenticated, user = null) => {
    localStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, isAuthenticated.toString())
    if (user) {
        localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user))
    } else {
        localStorage.removeItem(STORAGE_KEYS.AUTH_USER)
    }
}

/**
 * Get currently logged in user
 */
export const getAuthUser = () => {
    const user = localStorage.getItem(STORAGE_KEYS.AUTH_USER)
    return user ? JSON.parse(user) : null
}

/**
 * Logout - clear auth data
 */
export const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.IS_AUTHENTICATED)
    localStorage.removeItem(STORAGE_KEYS.AUTH_USER)
}
