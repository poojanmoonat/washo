import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Onboarding.css'

const slides = [
    {
        emoji: '🏠',
        title: 'Doorstep Service',
        description: 'Professional car & bike wash experts come right to your doorstep. No need to drive anywhere.',
    },
    {
        emoji: '⚡',
        title: 'Book in 30 Seconds',
        description: 'Select your vehicle, choose a package, pick a time slot. That\'s it — booking done!',
    },
    {
        emoji: '📍',
        title: 'Track Live',
        description: 'Real-time tracking of your wash expert. Know exactly when they\'ll arrive at your door.',
    },
]

export default function Onboarding() {
    const [current, setCurrent] = useState(0)
    const navigate = useNavigate()

    const handleNext = () => {
        if (current < slides.length - 1) {
            setCurrent(current + 1)
        } else {
            navigate('/login')
        }
    }

    const handleSkip = () => {
        navigate('/login')
    }

    return (
        <div className="onboarding-page">
            <button className="skip-btn" onClick={handleSkip}>
                Skip
            </button>

            <div className="onboarding-content">
                <div className="slide animate-fade-in" key={current}>
                    <div className="slide-emoji-container">
                        <div className="slide-emoji-bg" />
                        <span className="slide-emoji">{slides[current].emoji}</span>
                    </div>
                    <h2 className="slide-title">{slides[current].title}</h2>
                    <p className="slide-desc">{slides[current].description}</p>
                </div>
            </div>

            {/* Dots */}
            <div className="onboarding-dots">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        className={`dot ${i === current ? 'active' : ''}`}
                        onClick={() => setCurrent(i)}
                    />
                ))}
            </div>

            {/* CTA */}
            <button className="btn btn-primary btn-lg btn-full" onClick={handleNext}>
                {current < slides.length - 1 ? 'Next' : 'Get Started'}
            </button>
        </div>
    )
}
