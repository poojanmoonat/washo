import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import DesktopNav from './components/DesktopNav'
import Splash from './pages/Splash'
import Onboarding from './pages/Onboarding'
import Login from './pages/Login'
import Home from './pages/Home'
import Book from './pages/Book'
import Payment from './pages/Payment'
import Tracking from './pages/Tracking'
import Confirm from './pages/Confirm'
import History from './pages/History'
import Profile from './pages/Profile'
import Notifications from './pages/Notifications'

export default function App() {
    return (
        <div className="app-container">
            <DesktopNav />
            <Routes>
                {/* Public routes */}
                <Route path="/" element={<Splash />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/login" element={<Login />} />

                {/* Protected routes */}
                <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                <Route path="/book" element={<ProtectedRoute><Book /></ProtectedRoute>} />
                <Route path="/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
                <Route path="/tracking" element={<ProtectedRoute><Tracking /></ProtectedRoute>} />
                <Route path="/confirm" element={<ProtectedRoute><Confirm /></ProtectedRoute>} />
                <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
            </Routes>
        </div>
    )
}
