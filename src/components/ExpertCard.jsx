import './ExpertCard.css'

export default function ExpertCard({ expert }) {
    return (
        <div className="expert-card glass-card">
            <div className="expert-avatar">
                <div className="avatar-circle">
                    {expert.name.charAt(0)}
                </div>
                <span className="online-dot" />
            </div>
            <div className="expert-info">
                <h4 className="expert-name">{expert.name}</h4>
                <div className="expert-meta">
                    <span className="expert-rating">⭐ {expert.rating}</span>
                    <span className="expert-washes">{expert.totalWashes} washes</span>
                </div>
            </div>
            <div className="expert-actions">
                <button className="action-btn call-btn" title="Call">📞</button>
                <button className="action-btn chat-btn" title="Chat">💬</button>
            </div>
        </div>
    )
}
