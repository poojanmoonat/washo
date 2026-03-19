import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import './Payment.css'

const paymentMethods = [
    { id: 'upi', icon: '📱', label: 'UPI', sub: 'GPay, PhonePe, Paytm' },
    { id: 'card', icon: '💳', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay' },
    { id: 'wallet', icon: '👛', label: 'Wallet', sub: 'Paytm, Amazon Pay' },
    { id: 'cash', icon: '💵', label: 'Cash on Service', sub: 'Pay after wash is done' },
]

export default function Payment() {
    const navigate = useNavigate()
    const [method, setMethod] = useState('upi')
    const [promoCode, setPromoCode] = useState('')
    const [promoApplied, setPromoApplied] = useState(false)

    const baseAmount = 399
    const discount = promoApplied ? 50 : 0
    const total = baseAmount - discount

    const handleApplyPromo = () => {
        if (promoCode.toUpperCase() === 'WASHO50') {
            setPromoApplied(true)
        }
    }

    const handlePay = () => {
        navigate('/confirm')
    }

    return (
        <div className="page payment-page">
            <div className="page-header">
                <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
                <h1 className="page-title">Payment</h1>
                <div />
            </div>

            {/* Order Summary */}
            <div className="glass-card order-summary">
                <h3>Order Summary</h3>
                <div className="order-lines">
                    <div className="order-line">
                        <span>Premium Car Wash</span>
                        <span>₹{baseAmount}</span>
                    </div>
                    {promoApplied && (
                        <div className="order-line discount">
                            <span>Promo Discount (WASHO50)</span>
                            <span>-₹{discount}</span>
                        </div>
                    )}
                    <div className="order-line total">
                        <span>Total</span>
                        <span className="text-gradient">₹{total}</span>
                    </div>
                </div>
            </div>

            {/* Promo Code */}
            <div className="promo-section">
                <div className="promo-input-group">
                    <input
                        type="text"
                        className="input-field promo-input"
                        placeholder="Enter promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                        disabled={promoApplied}
                    />
                    <button
                        className="btn btn-secondary apply-btn"
                        onClick={handleApplyPromo}
                        disabled={promoApplied || !promoCode}
                    >
                        {promoApplied ? '✓ Applied' : 'Apply'}
                    </button>
                </div>
                {promoApplied && (
                    <p className="promo-success">🎉 Code applied! You saved ₹{discount}</p>
                )}
            </div>

            {/* Payment Methods */}
            <section className="payment-methods">
                <h3>Payment Method</h3>
                <div className="methods-list">
                    {paymentMethods.map((pm) => (
                        <button
                            key={pm.id}
                            className={`method-card glass-card ${method === pm.id ? 'selected' : ''}`}
                            onClick={() => setMethod(pm.id)}
                        >
                            <span className="method-icon">{pm.icon}</span>
                            <div className="method-info">
                                <span className="method-label">{pm.label}</span>
                                <span className="method-sub">{pm.sub}</span>
                            </div>
                            <span className={`method-radio ${method === pm.id ? 'checked' : ''}`} />
                        </button>
                    ))}
                </div>
            </section>

            {/* Pay Button */}
            <div className="payment-footer">
                <button className="btn btn-primary btn-lg btn-full" onClick={handlePay}>
                    Pay ₹{total}
                </button>
                <p className="payment-secure">🔒 Secured by 256-bit encryption</p>
            </div>

            <BottomNav />
        </div>
    )
}
