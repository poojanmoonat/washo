import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Login.css'

export default function Login() {
    const [view, setView] = useState('login') // 'login' | 'signup' | 'forgot'
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const { signIn, signUp, signInWithGoogle, resetPassword } = useAuth()

    const handleLogin = async (e) => {
        e.preventDefault()
        if (!email || !password) return
        setError('')
        setLoading(true)

        const result = await signIn(email, password)
        setLoading(false)

        if (result.success) {
            navigate('/home')
        } else {
            setError(result.error || 'Login failed')
        }
    }

    const handleSignUp = async (e) => {
        e.preventDefault()
        if (!name || !email || !password) return
        if (password.length < 6) {
            setError('Password must be at least 6 characters')
            return
        }
        setError('')
        setLoading(true)

        const result = await signUp(email, password, name)
        setLoading(false)

        if (result.success) {
            if (result.demo) {
                navigate('/home')
            } else {
                setSuccess('Account created! Check your email to verify, then sign in.')
                setView('login')
            }
        } else {
            setError(result.error || 'Sign up failed')
        }
    }

    const handleForgotPassword = async (e) => {
        e.preventDefault()
        if (!email) return
        setError('')
        setLoading(true)

        const result = await resetPassword(email)
        setLoading(false)

        if (result.success) {
            setSuccess('Password reset link sent! Check your email.')
        } else {
            setError(result.error || 'Failed to send reset link')
        }
    }

    const handleGoogle = async () => {
        setError('')
        const result = await signInWithGoogle()
        if (result.demo) {
            navigate('/home')
        } else if (!result.success) {
            setError(result.error || 'Google sign-in failed')
        }
        // If success with real Supabase, it will redirect to Google
    }

    const switchView = (newView) => {
        setView(newView)
        setError('')
        setSuccess('')
    }

    return (
        <div className="login-page">
            <div className="login-glow" />

            <div className="login-card">
                {/* Header */}
                <div className="login-header">
                    <h1 className="login-title">
                        {view === 'login' && <>Welcome back to <span className="text-gradient">WashO</span></>}
                        {view === 'signup' && <>Join <span className="text-gradient">WashO</span></>}
                        {view === 'forgot' && <>Reset your <span className="text-gradient">password</span></>}
                    </h1>
                    <p className="login-subtitle">
                        {view === 'login' && 'Sign in to book your next doorstep wash'}
                        {view === 'signup' && 'Create an account to get started'}
                        {view === 'forgot' && 'Enter your email and we\'ll send you a reset link'}
                    </p>
                </div>

                {/* Messages */}
                {error && <div className="login-error">{error}</div>}
                {success && <div className="login-success">{success}</div>}

                {/* Login Form */}
                {view === 'login' && (
                    <form className="login-form animate-fade-in" onSubmit={handleLogin}>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="input-field"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoFocus
                                id="login-email"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="input-field"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                id="login-password"
                            />
                        </div>
                        <button className="forgot-link" type="button" onClick={() => switchView('forgot')}>
                            Forgot password?
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg btn-full"
                            disabled={!email || !password || loading}
                            id="login-submit"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>

                        <div className="login-divider">
                            <span>or continue with</span>
                        </div>

                        <button type="button" className="google-btn" onClick={handleGoogle} id="google-signin">
                            <svg className="google-icon" viewBox="0 0 24 24" width="20" height="20">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                            Sign in with Google
                        </button>

                        <p className="login-toggle">
                            Don't have an account?{' '}
                            <button type="button" className="toggle-link" onClick={() => switchView('signup')}>Sign Up</button>
                        </p>
                    </form>
                )}

                {/* Sign Up Form */}
                {view === 'signup' && (
                    <form className="login-form animate-fade-in" onSubmit={handleSignUp}>
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                className="input-field"
                                placeholder="Poojan Moonat"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                autoFocus
                                id="signup-name"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="input-field"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                id="signup-email"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="input-field"
                                placeholder="At least 6 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                id="signup-password"
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg btn-full"
                            disabled={!name || !email || !password || loading}
                            id="signup-submit"
                        >
                            {loading ? 'Creating account...' : 'Create Account'}
                        </button>

                        <div className="login-divider">
                            <span>or continue with</span>
                        </div>

                        <button type="button" className="google-btn" onClick={handleGoogle} id="google-signup">
                            <svg className="google-icon" viewBox="0 0 24 24" width="20" height="20">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                            Sign up with Google
                        </button>

                        <p className="login-toggle">
                            Already have an account?{' '}
                            <button type="button" className="toggle-link" onClick={() => switchView('login')}>Sign In</button>
                        </p>
                    </form>
                )}

                {/* Forgot Password Form */}
                {view === 'forgot' && (
                    <form className="login-form animate-fade-in" onSubmit={handleForgotPassword}>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="input-field"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoFocus
                                id="forgot-email"
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg btn-full"
                            disabled={!email || loading}
                            id="forgot-submit"
                        >
                            {loading ? 'Sending...' : 'Send Reset Link'}
                        </button>
                        <p className="login-toggle">
                            <button type="button" className="toggle-link" onClick={() => switchView('login')}>← Back to Sign In</button>
                        </p>
                    </form>
                )}

                <p className="login-terms">
                    By continuing, you agree to our <a href="#">Terms</a> & <a href="#">Privacy Policy</a>
                </p>
            </div>
        </div>
    )
}
