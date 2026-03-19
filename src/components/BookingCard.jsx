import './BookingCard.css'

const statusColors = {
    pending: 'badge-warning',
    confirmed: 'badge-primary',
    in_progress: 'badge-primary',
    completed: 'badge-success',
    cancelled: 'badge-error',
}

const statusLabels = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    in_progress: 'In Progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
}

export default function BookingCard({ booking, onClick }) {
    return (
        <div className="booking-card glass-card" onClick={onClick}>
            <div className="booking-card-top">
                <div className="booking-info">
                    <h4 className="booking-service">{booking.service}</h4>
                    <p className="booking-vehicle">{booking.vehicle}</p>
                </div>
                <span className={`badge ${statusColors[booking.status]}`}>
                    {statusLabels[booking.status]}
                </span>
            </div>
            <div className="booking-card-bottom">
                <div className="booking-detail">
                    <span className="detail-icon">📅</span>
                    <span>{booking.date}</span>
                </div>
                <div className="booking-detail">
                    <span className="detail-icon">⏰</span>
                    <span>{booking.time}</span>
                </div>
                <div className="booking-amount">₹{booking.amount}</div>
            </div>
        </div>
    )
}
