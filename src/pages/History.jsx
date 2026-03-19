import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BookingCard from '../components/BookingCard'
import BottomNav from '../components/BottomNav'
import './History.css'

const bookings = [
    {
        id: 1,
        service: 'Premium Car Wash',
        vehicle: 'Honda City — MH 12 AB 1234',
        date: '25 Feb',
        time: '10:00 AM',
        status: 'completed',
        amount: 399,
    },
    {
        id: 2,
        service: 'Basic Bike Wash',
        vehicle: 'Royal Enfield — MH 12 CD 5678',
        date: '22 Feb',
        time: '2:00 PM',
        status: 'completed',
        amount: 99,
    },
    {
        id: 3,
        service: 'Deep Clean',
        vehicle: 'Honda City — MH 12 AB 1234',
        date: '18 Feb',
        time: '9:00 AM',
        status: 'completed',
        amount: 799,
    },
    {
        id: 4,
        service: 'Premium Car Wash',
        vehicle: 'Honda City — MH 12 AB 1234',
        date: '26 Feb',
        time: '10:00 AM',
        status: 'confirmed',
        amount: 399,
    },
    {
        id: 5,
        service: 'Ceramic Coating',
        vehicle: 'Honda City — MH 12 AB 1234',
        date: '15 Feb',
        time: '11:00 AM',
        status: 'cancelled',
        amount: 2999,
    },
]

const filters = ['All', 'Upcoming', 'Completed', 'Cancelled']

export default function History() {
    const navigate = useNavigate()
    const [activeFilter, setActiveFilter] = useState('All')

    const filteredBookings = bookings.filter((b) => {
        if (activeFilter === 'All') return true
        if (activeFilter === 'Upcoming') return b.status === 'confirmed' || b.status === 'in_progress'
        if (activeFilter === 'Completed') return b.status === 'completed'
        if (activeFilter === 'Cancelled') return b.status === 'cancelled'
        return true
    })

    return (
        <div className="page history-page">
            <div className="page-header">
                <h1 className="page-title">My Bookings</h1>
            </div>

            {/* Filters */}
            <div className="filter-tabs">
                {filters.map((f) => (
                    <button
                        key={f}
                        className={`filter-tab ${activeFilter === f ? 'active' : ''}`}
                        onClick={() => setActiveFilter(f)}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* Bookings List */}
            <div className="bookings-list">
                {filteredBookings.length > 0 ? (
                    filteredBookings.map((b) => (
                        <BookingCard
                            key={b.id}
                            booking={b}
                            onClick={() => b.status === 'confirmed' ? navigate('/tracking') : null}
                        />
                    ))
                ) : (
                    <div className="empty-state">
                        <span className="empty-icon">📋</span>
                        <p>No bookings found</p>
                    </div>
                )}
            </div>

            <BottomNav />
        </div>
    )
}
