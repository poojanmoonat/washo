import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './DesktopNav.css'

const navItems = [
    { path: '/home', label: 'Home', icon: '🏠' },
    { path: '/book', label: 'Book', icon: '📅' },
    { path: '/history', label: 'History', icon: '📋' },
    { path: '/profile', label: 'Profile', icon: '👤' },
]

export default function DesktopNav() {
    const location = useLocation()
    const navigate = useNavigate()
    const { isAuthenticated, isDemoMode, displayName, signOut } = useAuth()

    // Hide on splash/onboarding/login pages
    const hiddenPaths = ['/', '/onboarding', '/login']
    if (hiddenPaths.includes(location.pathname)) return null

    const handleLogout = async () => {
        await signOut()
        navigate('/')
    }

    const firstName = displayName?.split(' ')[0] || 'User'

    return (
        <nav className="desktop-nav">
            <div className="desktop-nav-inner">
                {/* Logo */}
                <div className="desktop-nav-logo" onClick={() => navigate('/home')}>
                    <span className="logo-text">Wash<span className="text-gradient">O</span></span>
                </div>

                {/* Nav Links */}
                <div className="desktop-nav-links">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `desktop-nav-item ${isActive ? 'active' : ''}`}
                        >
                            <span className="desktop-nav-icon">{item.icon}</span>
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </div>

                {/* User Section */}
                <div className="desktop-nav-user">
                    {(isAuthenticated || isDemoMode) ? (
                        <>
                            <span className="desktop-nav-greeting">Hi, {firstName} 👋</span>
                            <button className="desktop-nav-logout" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <button className="desktop-nav-login" onClick={() => navigate('/login')}>
                            Login
                        </button>
                    )}
                </div>
            </div>
        </nav>
    )
}
