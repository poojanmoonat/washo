import './ServiceCard.css'

export default function ServiceCard({ icon, name, price, duration, onClick }) {
    return (
        <div className="service-card glass-card" onClick={onClick}>
            <div className="service-icon">{icon}</div>
            <h4 className="service-name">{name}</h4>
            <p className="service-price">From ₹{price}</p>
            {duration && <span className="service-duration">{duration}</span>}
        </div>
    )
}
