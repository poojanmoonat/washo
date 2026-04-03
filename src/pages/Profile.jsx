import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useProfile, useVehicles } from '../hooks/useData'
import BottomNav from '../components/BottomNav'
import './Profile.css'

const menuItems = [
    { icon: '📍', label: 'Saved Addresses', action: 'addresses' },
    { icon: '💳', label: 'Payment Methods', action: 'payments' },
    { icon: '🎁', label: 'Referral Program', action: 'referral' },
    { icon: '⚙️', label: 'Settings', action: 'settings' },
    { icon: '📞', label: 'Help & Support', action: 'support' },
    { icon: '📄', label: 'Terms & Conditions', action: 'terms' },
]

export default function Profile() {
    const navigate = useNavigate()
    const { signOut, isDemoMode } = useAuth()
    const { profile, loading: profileLoading } = useProfile()
    const { vehicles, loading: vehiclesLoading } = useVehicles()

    const handleLogout = async () => {
        await signOut()
        navigate('/')
    }

    const handleCopyReferral = () => {
        if (profile?.referral_code) {
            navigator.clipboard?.writeText(profile.referral_code)
        }
    }

    if (profileLoading) {
        return (
            <div className="page profile-page">
                <div className="loading-screen">
                    <div className="loading-spinner" />
                </div>
                <BottomNav />
            </div>
        )
    }

    return (
        <div className="page profile-page">
            {/* Profile Header */}
            <div className="profile-header glass-card">
                <div className="profile-avatar">
                    <span>{(profile?.name || 'U').charAt(0)}</span>
                </div>
                <div className="profile-info">
                    <h2 className="profile-name">{profile?.name || 'User'}</h2>
                    <p className="profile-phone">{profile?.email || profile?.phone || ''}</p>
                    <div className="profile-stats">
                        <span className="profile-stat">12 washes</span>
                        <span className="profile-dot">·</span>
                        <span className="profile-stat">Since Jan 2026</span>
                    </div>
                </div>
            </div>

            {/* Referral */}
            {profile?.referral_code && (
                <div className="referral-card glass-card">
                    <div className="referral-info">
                        <span className="referral-label">Your Referral Code</span>
                        <span className="referral-code">{profile.referral_code}</span>
                    </div>
                    <button className="btn btn-secondary copy-btn" onClick={handleCopyReferral}>
                        Copy
                    </button>
                </div>
            )}

            {/* Vehicles */}
            <section className="profile-section">
                <div className="section-header">
                    <h3>My Vehicles</h3>
                    <button className="add-btn">+ Add</button>
                </div>
                <div className="vehicles-list">
                    {vehicles.map((v, i) => (
                        <div key={v.id || i} className="vehicle-item glass-card">
                            <div className="vehicle-icon-box" style={{ background: v.type === 'car' ? 'rgba(59,130,246,0.12)' : 'rgba(245,158,11,0.12)' }}>
                                {v.type === 'car' ? '🚗' : '🏍️'}
                            </div>
                            <div className="vehicle-info">
                                <span className="vehicle-name">{v.brand} {v.model}</span>
                                <span className="vehicle-plate">{v.plate_number}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Menu */}
            <section className="profile-section">
                <div className="profile-menu">
                    {menuItems.map((item, i) => (
                        <button key={i} className="menu-item">
                            <span className="menu-icon">{item.icon}</span>
                            <span className="menu-label">{item.label}</span>
                            <span className="menu-arrow">›</span>
                        </button>
                    ))}
                </div>
            </section>

            {/* Logout */}
            <button className="btn btn-secondary btn-full logout-btn" onClick={handleLogout}>
                🚪 Logout
            </button>

            <BottomNav />
        </div>
    )
}
