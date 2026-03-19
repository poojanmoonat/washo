import './PackageCard.css'

export default function PackageCard({ name, price, features, isPopular, selected, onClick }) {
    return (
        <div
            className={`package-card glass-card ${isPopular ? 'popular' : ''} ${selected ? 'selected' : ''}`}
            onClick={onClick}
        >
            {isPopular && <span className="badge badge-popular">Most Popular</span>}
            <div className="package-header">
                <h3 className="package-name">{name}</h3>
                <div className="package-price">
                    <span className="price-amount">₹{price}</span>
                </div>
            </div>
            <ul className="package-features">
                {features.map((feature, i) => (
                    <li key={i} className="package-feature">
                        <span className="feature-check">✓</span>
                        {feature}
                    </li>
                ))}
            </ul>
            <button className={`btn ${selected ? 'btn-primary' : 'btn-secondary'} btn-full`}>
                {selected ? 'Selected' : 'Select Package'}
            </button>
        </div>
    )
}
