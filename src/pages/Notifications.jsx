import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import './Notifications.css'

const initialNotifications = [
    {
        id: 1,
        type: 'booking',
        title: 'Booking Confirmed',
        body: 'Your Premium Car Wash is scheduled for 26 Feb at 10:00 AM.',
        time: '2 min ago',
        read: false,
    },
    {
        id: 2,
        type: 'expert',
        title: 'Expert Assigned',
        body: 'Rajesh Kumar (⭐ 4.8) has been assigned for your wash.',
        time: '5 min ago',
        read: false,
    },
    {
        id: 3,
        type: 'promo',
        title: '🎉 Flash Sale — 30% Off!',
        body: 'Use code FLASH30 to get 30% off on Deep Clean service. Valid today only!',
        time: '1 hr ago',
        read: false,
    },
    {
        id: 4,
        type: 'booking',
        title: 'Wash Completed',
        body: 'Your Basic Bike Wash has been completed. Rate your experience!',
        time: 'Yesterday',
        read: true,
    },
    {
        id: 5,
        type: 'reward',
        title: 'Referral Reward!',
        body: 'You earned ₹100 credit! Your friend joined using your code.',
        time: '2 days ago',
        read: true,
    },
    {
        id: 6,
        type: 'reminder',
        title: 'Time for a Wash?',
        body: "It's been 7 days since your last wash. Book now and keep your car sparkling!",
        time: '3 days ago',
        read: true,
    },
]

const typeIcons = {
    booking: '📅',
    expert: '👤',
    promo: '🏷️',
    reward: '🎁',
    reminder: '🔔',
}

export default function Notifications() {
    const navigate = useNavigate()
    const [notifications, setNotifications] = useState(initialNotifications)

    const unreadCount = notifications.filter((n) => !n.read).length

    const markAllRead = () => {
        setNotifications(notifications.map((n) => ({ ...n, read: true })))
    }

    const markRead = (id) => {
        setNotifications(notifications.map((n) => n.id === id ? { ...n, read: true } : n))
    }

    return (
        <div className="page notifications-page">
            <div className="page-header">
                <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
                <h1 className="page-title">Notifications</h1>
                {unreadCount > 0 && (
                    <button className="mark-read-btn" onClick={markAllRead}>
                        Mark all read
                    </button>
                )}
            </div>

            {unreadCount > 0 && (
                <div className="unread-badge-bar">
                    <span className="unread-count">{unreadCount} new</span>
                </div>
            )}

            <div className="notifications-list">
                {notifications.map((n) => (
                    <div
                        key={n.id}
                        className={`notif-item glass-card ${n.read ? 'read' : 'unread'}`}
                        onClick={() => markRead(n.id)}
                    >
                        <div className="notif-icon-box">
                            {typeIcons[n.type] || '🔔'}
                        </div>
                        <div className="notif-content">
                            <div className="notif-header">
                                <span className="notif-title">{n.title}</span>
                                {!n.read && <span className="unread-dot" />}
                            </div>
                            <p className="notif-body">{n.body}</p>
                            <span className="notif-time">{n.time}</span>
                        </div>
                    </div>
                ))}
            </div>

            <BottomNav />
        </div>
    )
}
