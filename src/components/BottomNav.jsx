import { NavLink, useLocation } from 'react-router-dom'
import './BottomNav.css'

const navItems = [
    { path: '/home', label: 'Home', icon: '🏠' },
    { path: '/book', label: 'Book', icon: '📅' },
    { path: '/history', label: 'History', icon: '📋' },
    { path: '/profile', label: 'Profile', icon: '👤' },
]

export default function BottomNav() {
    const location = useLocation()
    const hiddenPaths = ['/', '/onboarding', '/login', '/splash']

    if (hiddenPaths.includes(location.pathname)) return null

    return (
        <nav className="bottom-nav">
            <div className="bottom-nav-inner">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                        {location.pathname === item.path && <span className="nav-indicator" />}
                    </NavLink>
                ))}
            </div>
        </nav>
    )
}
