import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PackageCard from '../components/PackageCard'
import BottomNav from '../components/BottomNav'
import './Book.css'

const packages = {
    car: [
        {
            name: 'Basic Wash',
            price: 199,
            features: ['Exterior hand wash', 'Tire shine', 'Window cleaning', 'Dashboard wipe'],
        },
        {
            name: 'Premium Wash',
            price: 399,
            isPopular: true,
            features: ['Full exterior wash', 'Interior vacuum', 'Dashboard polish', 'Air freshener', 'Tire dressing'],
        },
        {
            name: 'Deep Clean',
            price: 799,
            features: ['Complete detailing', 'Engine bay clean', 'Leather conditioning', 'Ceramic spray coat', 'Odor removal'],
        },
    ],
    bike: [
        {
            name: 'Basic Wash',
            price: 99,
            features: ['Full body wash', 'Chain lubrication', 'Tire shine'],
        },
        {
            name: 'Premium Wash',
            price: 199,
            isPopular: true,
            features: ['Full body wash', 'Chain lubrication', 'Polish & wax', 'Engine wipe', 'Chrome shine'],
        },
        {
            name: 'Deep Clean',
            price: 499,
            features: ['Complete detailing', 'Engine degreasing', 'Ceramic coat', 'Rust treatment', 'Full restoration'],
        },
    ],
}

const timeSlots = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM']

export default function Book() {
    const navigate = useNavigate()
    const [vehicleType, setVehicleType] = useState('car')
    const [selectedPkg, setSelectedPkg] = useState(1)
    const [selectedDate, setSelectedDate] = useState(0)
    const [selectedTime, setSelectedTime] = useState(0)

    const today = new Date()
    const dates = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(today)
        d.setDate(d.getDate() + i)
        return {
            day: d.toLocaleDateString('en-US', { weekday: 'short' }),
            date: d.getDate(),
            month: d.toLocaleDateString('en-US', { month: 'short' }),
        }
    })

    const handleConfirm = () => {
        navigate('/payment')
    }

    return (
        <div className="page book-page">
            {/* Header */}
            <div className="page-header">
                <h1 className="page-title">Book a Wash</h1>
            </div>

            {/* Vehicle Tabs */}
            <div className="vehicle-tabs">
                <button
                    className={`vehicle-tab ${vehicleType === 'car' ? 'active' : ''}`}
                    onClick={() => { setVehicleType('car'); setSelectedPkg(1); }}
                >
                    🚗 Car
                </button>
                <button
                    className={`vehicle-tab ${vehicleType === 'bike' ? 'active' : ''}`}
                    onClick={() => { setVehicleType('bike'); setSelectedPkg(1); }}
                >
                    🏍️ Bike
                </button>
            </div>

            {/* Packages */}
            <section className="book-section">
                <h2 className="section-title">Select Package</h2>
                <div className="packages-list">
                    {packages[vehicleType].map((pkg, i) => (
                        <PackageCard
                            key={`${vehicleType}-${i}`}
                            name={pkg.name}
                            price={pkg.price}
                            features={pkg.features}
                            isPopular={pkg.isPopular}
                            selected={selectedPkg === i}
                            onClick={() => setSelectedPkg(i)}
                        />
                    ))}
                </div>
            </section>

            {/* Date Selection */}
            <section className="book-section">
                <h2 className="section-title">📅 Select Date</h2>
                <div className="date-scroll">
                    {dates.map((d, i) => (
                        <button
                            key={i}
                            className={`date-chip ${selectedDate === i ? 'active' : ''}`}
                            onClick={() => setSelectedDate(i)}
                        >
                            <span className="date-day">{d.day}</span>
                            <span className="date-num">{d.date}</span>
                            <span className="date-month">{d.month}</span>
                        </button>
                    ))}
                </div>
            </section>

            {/* Time Selection */}
            <section className="book-section">
                <h2 className="section-title">⏰ Select Time</h2>
                <div className="time-grid">
                    {timeSlots.map((t, i) => (
                        <button
                            key={i}
                            className={`time-chip ${selectedTime === i ? 'active' : ''}`}
                            onClick={() => setSelectedTime(i)}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </section>

            {/* Confirm */}
            <div className="book-footer">
                <div className="book-summary">
                    <span className="summary-label">Total</span>
                    <span className="summary-price">₹{packages[vehicleType][selectedPkg].price}</span>
                </div>
                <button className="btn btn-primary btn-lg btn-full" onClick={handleConfirm}>
                    Continue to Payment
                </button>
            </div>

            <BottomNav />
        </div>
    )
}
