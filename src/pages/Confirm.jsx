import { useNavigate } from 'react-router-dom'
import './Confirm.css'

export default function Confirm() {
    const navigate = useNavigate()

    return (
        <div className="confirm-page">
            <div className="confirm-glow" />

            {/* Success Animation */}
            <div className="success-icon-container">
                <div className="success-ring ring-1" />
                <div className="success-ring ring-2" />
                <div className="success-ring ring-3" />
                <div className="success-icon">✓</div>
            </div>

            <h1 className="confirm-title animate-fade-in-up">Booking Confirmed!</h1>
            <p className="confirm-sub animate-fade-in-up stagger-1">
                Your wash expert is on the way
            </p>

            {/* Summary Card */}
            <div className="confirm-summary glass-card animate-fade-in-up stagger-2">
                <div className="summary-row">
                    <span className="summary-key">Service</span>
                    <span className="summary-val">Premium Car Wash</span>
                </div>
                <div className="summary-row">
                    <span className="summary-key">Vehicle</span>
                    <span className="summary-val">Honda City</span>
                </div>
                <div className="summary-row">
                    <span className="summary-key">Date & Time</span>
                    <span className="summary-val">26 Feb, 10:00 AM</span>
                </div>
                <div className="summary-row">
                    <span className="summary-key">Expert</span>
                    <span className="summary-val">Rajesh Kumar ⭐ 4.8</span>
                </div>
                <div className="summary-row">
                    <span className="summary-key">Address</span>
                    <span className="summary-val">123, Green Park, Mumbai</span>
                </div>
                <div className="summary-divider" />
                <div className="summary-row total">
                    <span className="summary-key">Amount Paid</span>
                    <span className="summary-val text-gradient">₹349</span>
                </div>
            </div>

            {/* Booking ID */}
            <div className="booking-id animate-fade-in-up stagger-3">
                <span>Booking ID:</span>
                <span className="id-value">WSH-2026-00247</span>
            </div>

            {/* Actions */}
            <div className="confirm-actions animate-fade-in-up stagger-4">
                <button className="btn btn-primary btn-lg btn-full" onClick={() => navigate('/tracking')}>
                    Track Expert →
                </button>
                <button className="btn btn-secondary btn-full" onClick={() => navigate('/home')}>
                    Back to Home
                </button>
            </div>
        </div>
    )
}
