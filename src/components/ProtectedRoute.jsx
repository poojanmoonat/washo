import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * Wrapper for routes that require authentication.
 * In demo mode (no Supabase configured), allows access.
 * With Supabase configured, redirects to /login if not authenticated.
 */
export default function ProtectedRoute({ children }) {
    const { isAuthenticated, loading, isDemoMode } = useAuth()

    if (loading) {
        return (
            <div className="loading-screen">
                <div className="loading-spinner" />
                <p>Loading...</p>
            </div>
        )
    }

    // Demo mode — always allow access
    if (isDemoMode) return children

    // Auth mode — require authentication
    if (!isAuthenticated) return <Navigate to="/login" replace />

    return children
}
