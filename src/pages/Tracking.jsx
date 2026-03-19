import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ExpertCard from '../components/ExpertCard'
import BottomNav from '../components/BottomNav'
import './Tracking.css'

const expert = {
    name: 'Rajesh Kumar',
    rating: 4.8,
    totalWashes: 234,
    phone: '+91 9876543210',
}

const steps = [
    { label: 'Booking Confirmed', time: '9:30 AM', done: true },
    { label: 'Expert Assigned', time: '9:32 AM', done: true },
    { label: 'On the Way', time: '9:45 AM', done: true },
    { label: 'Arriving Soon', time: '', done: false },
    { label: 'Wash Started', time: '', done: false },
    { label: 'Completed', time: '', done: false },
]

export default function Tracking() {
    const navigate = useNavigate()
    const [eta, setEta] = useState(12)

    useEffect(() => {
        const timer = setInterval(() => {
            setEta((prev) => (prev > 0 ? prev - 1 : 0))
        }, 60000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className="page tracking-page">
            <div className="page-header">
                <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
                <h1 className="page-title">Live Tracking</h1>
                <div />
            </div>

            {/* Map Placeholder */}
            <div className="map-container glass-card">
                <div className="map-placeholder">
                    <div className="map-grid">
                        {Array.from({ length: 20 }).map((_, i) => (
                            <div key={i} className="map-cell" />
                        ))}
                    </div>
                    <div className="map-route">
                        <div className="route-dot expert-dot animate-pulse">🏍️</div>
                        <div className="route-line" />
                        <div className="route-dot home-dot">🏠</div>
                    </div>
                    <div className="map-label">Live Map View</div>
                </div>
            </div>

            {/* ETA */}
            <div className="eta-card glass-card animate-glow">
                <div className="eta-icon">⏱️</div>
                <div className="eta-info">
                    <span className="eta-label">Estimated Arrival</span>
                    <span className="eta-time">{eta} min</span>
                </div>
            </div>

            {/* Expert Card */}
            <ExpertCard expert={expert} />

            {/* Progress Steps */}
            <div className="tracking-steps">
                <h3>Booking Progress</h3>
                <div className="steps-list">
                    {steps.map((step, i) => (
                        <div key={i} className={`step-item ${step.done ? 'done' : ''}`}>
                            <div className="step-indicator">
                                <div className="step-dot">{step.done ? '✓' : ''}</div>
                                {i < steps.length - 1 && <div className="step-line" />}
                            </div>
                            <div className="step-content">
                                <span className="step-label">{step.label}</span>
                                {step.time && <span className="step-time">{step.time}</span>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <BottomNav />
        </div>
    )
}
