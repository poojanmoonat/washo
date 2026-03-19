import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useBookings } from '../hooks/useData'
import ServiceCard from '../components/ServiceCard'
import BookingCard from '../components/BookingCard'
import BottomNav from '../components/BottomNav'
import './Home.css'

const services = [
    { icon: '🚗', name: 'Car Wash', price: 199, duration: '45 min' },
    { icon: '🏍️', name: 'Bike Wash', price: 99, duration: '30 min' },
    { icon: '✨', name: 'Deep Clean', price: 799, duration: '90 min' },
    { icon: '🛡️', name: 'Ceramic Coating', price: 2999, duration: '3 hrs' },
]

const stats = [
    { label: 'Total Washes', value: '12', icon: '🧽' },
    { label: 'Water Saved', value: '480L', icon: '💧' },
    { label: 'Rating', value: '4.9★', icon: '⭐' },
]

export default function Home() {
    const navigate = useNavigate()
    const { displayName, isDemoMode } = useAuth()
    const { bookings } = useBookings()

    // Get time-based greeting
    const hour = new Date().getHours()
    const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening'

    // Most recent booking
    const recentBooking = bookings.length > 0 ? bookings[0] : null

    return (
        <div className="page home-page">
            {/* Demo Mode Banner */}
            {isDemoMode && (
                <div className="demo-banner">
                    🧪 Demo Mode — Connect Supabase for live data
                </div>
            )}

            {/* Header */}
            <div className="home-header animate-fade-in">
                <div>
                    <p className="greeting-label">{greeting} 👋</p>
                    <h1 className="greeting-name">{displayName}</h1>
                </div>
                <button className="notif-btn" onClick={() => navigate('/notifications')}>
                    🔔
                    <span className="notif-badge">3</span>
                </button>
            </div>

            {/* Promo Banner */}
            <div className="promo-banner glass-card animate-fade-in-up stagger-1" onClick={() => navigate('/book')}>
                <div className="promo-content">
                    <span className="promo-tag">LIMITED OFFER</span>
                    <h3 className="promo-title">First Wash Free!</h3>
                    <p className="promo-code">Use code <strong>WASHO50</strong></p>
                </div>
                <div className="promo-icon">🎉</div>
            </div>

            {/* Services */}
            <section className="home-section animate-fade-in-up stagger-2">
                <div className="section-header">
                    <h2>Our Services</h2>
                    <button className="see-all" onClick={() => navigate('/book')}>See All →</button>
                </div>
                <div className="services-grid">
                    {services.map((s, i) => (
                        <ServiceCard
                            key={i}
                            icon={s.icon}
                            name={s.name}
                            price={s.price}
                            duration={s.duration}
                            onClick={() => navigate('/book')}
                        />
                    ))}
                </div>
            </section>

            {/* Stats */}
            <section className="home-section animate-fade-in-up stagger-3">
                <h2 className="mb-md">Your Impact</h2>
                <div className="stats-row">
                    {stats.map((s, i) => (
                        <div key={i} className="stat-item glass-card">
                            <span className="stat-icon">{s.icon}</span>
                            <span className="stat-value">{s.value}</span>
                            <span className="stat-label">{s.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Recent Booking */}
            {recentBooking && (
                <section className="home-section animate-fade-in-up stagger-4">
                    <div className="section-header">
                        <h2>Recent Booking</h2>
                        <button className="see-all" onClick={() => navigate('/history')}>View All →</button>
                    </div>
                    <BookingCard booking={recentBooking} onClick={() => navigate('/tracking')} />
                </section>
            )}

            <BottomNav />
        </div>
    )
}
