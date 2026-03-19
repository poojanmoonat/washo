import { useNavigate } from 'react-router-dom'
import './Splash.css'

export default function Splash() {
    const navigate = useNavigate()

    return (
        <div className="splash-page">
            {/* Background glow effects */}
            <div className="splash-glow glow-1" />
            <div className="splash-glow glow-2" />
            <div className="splash-glow glow-3" />

            {/* Animated water rings */}
            <div className="water-rings">
                <div className="ring ring-1" />
                <div className="ring ring-2" />
                <div className="ring ring-3" />
            </div>

            {/* Logo */}
            <div className="splash-logo-container animate-float">
                <img src="/assets/logo.png" alt="WashO" className="splash-logo" />
            </div>

            {/* Tagline */}
            <div className="splash-text animate-fade-in-up stagger-2">
                <h1 className="splash-title">Wash<span className="text-gradient">O</span></h1>
                <p className="splash-tagline">Your Car. Washed. At Your Door.</p>
                <p className="splash-sub">India's Premium Doorstep Car & Bike Wash</p>
            </div>

            {/* CTA */}
            <button
                className="btn btn-primary btn-lg btn-full splash-cta animate-fade-in-up stagger-4"
                onClick={() => navigate('/onboarding')}
            >
                Get Started
                <span className="btn-arrow">→</span>
            </button>
        </div>
    )
}
