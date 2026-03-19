import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Login.css'

export default function Login() {
    const [phone, setPhone] = useState('')
    const [otpSent, setOtpSent] = useState(false)
    const [otp, setOtp] = useState(['', '', '', ''])
    const [error, setError] = useState('')
    const [sending, setSending] = useState(false)
    const navigate = useNavigate()
    const { sendOtp, verifyOtp } = useAuth()
    const otpRefs = [useRef(), useRef(), useRef(), useRef()]

    const handleSendOtp = async (e) => {
        e.preventDefault()
        if (phone.length !== 10) return
        setError('')
        setSending(true)

        const result = await sendOtp(`+91${phone}`)
        setSending(false)

        if (result.success) {
            setOtpSent(true)
        } else {
            setError(result.error || 'Failed to send OTP')
        }
    }

    const handleOtpChange = (index, value) => {
        if (value.length > 1) return
        const newOtp = [...otp]
        newOtp[index] = value
        setOtp(newOtp)

        // Auto-focus next input
        if (value && index < 3) {
            otpRefs[index + 1].current.focus()
        }

        // Auto-submit on complete
        if (index === 3 && value) {
            const fullOtp = newOtp.join('')
            if (fullOtp.length === 4) {
                handleVerifyOtp(fullOtp)
            }
        }
    }

    const handleVerifyOtp = async (token) => {
        setError('')
        setSending(true)
        const result = await verifyOtp(`+91${phone}`, token)
        setSending(false)

        if (result.success) {
            navigate('/home')
        } else {
            setError(result.error || 'Invalid OTP')
        }
    }

    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs[index - 1].current.focus()
        }
    }

    return (
        <div className="login-page">
            <div className="login-glow" />

            <div className="login-header">
                <h1 className="login-title">Welcome to <span className="text-gradient">WashO</span></h1>
                <p className="login-subtitle">
                    {otpSent
                        ? `Enter the 4-digit code sent to +91 ${phone}`
                        : 'Enter your mobile number to get started'
                    }
                </p>
            </div>

            {error && <div className="login-error">{error}</div>}

            {!otpSent ? (
                <form className="login-form animate-fade-in" onSubmit={handleSendOtp}>
                    <div className="phone-input-group">
                        <span className="phone-prefix">+91</span>
                        <input
                            type="tel"
                            className="input-field phone-input"
                            placeholder="Enter mobile number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                            autoFocus
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn btn-primary btn-lg btn-full"
                        disabled={phone.length !== 10 || sending}
                    >
                        {sending ? 'Sending...' : 'Send OTP'}
                    </button>
                    <p className="login-terms">
                        By continuing, you agree to our <a href="#">Terms</a> & <a href="#">Privacy Policy</a>
                    </p>
                </form>
            ) : (
                <div className="otp-form animate-fade-in">
                    <div className="otp-inputs">
                        {otp.map((digit, i) => (
                            <input
                                key={i}
                                ref={otpRefs[i]}
                                type="tel"
                                className="otp-input"
                                value={digit}
                                onChange={(e) => handleOtpChange(i, e.target.value)}
                                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                                maxLength={1}
                                autoFocus={i === 0}
                            />
                        ))}
                    </div>
                    <button
                        className="btn btn-primary btn-lg btn-full"
                        onClick={() => handleVerifyOtp(otp.join(''))}
                        disabled={otp.join('').length !== 4 || sending}
                    >
                        {sending ? 'Verifying...' : 'Verify & Continue'}
                    </button>
                    <button className="resend-btn" onClick={() => { setOtpSent(false); setOtp(['', '', '', '']); setError(''); }}>
                        Didn't receive? <span className="text-gradient">Resend OTP</span>
                    </button>
                </div>
            )}
        </div>
    )
}
