import { createContext, useContext, useState, useEffect } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

const AuthContext = createContext(null)

// Mock user for demo mode
const DEMO_USER = {
    id: 'demo-user-001',
    phone: '+919876543210',
    user_metadata: { name: 'Poojan Moonat' },
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [session, setSession] = useState(null)
    const [loading, setLoading] = useState(true)
    const [useDemoMode, setUseDemoMode] = useState(false)
    const isConfigured = isSupabaseConfigured()

    useEffect(() => {
        if (!isConfigured || !supabase) {
            // Demo mode — no Supabase configured
            setLoading(false)
            return
        }

        // Get initial session
        supabase.auth.getSession().then(({ data: { session: s } }) => {
            setSession(s)
            setUser(s?.user ?? null)
            setLoading(false)
        })

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
            setSession(s)
            setUser(s?.user ?? null)
        })

        return () => subscription.unsubscribe()
    }, [isConfigured])

    /**
     * Send OTP to phone number
     */
    const sendOtp = async (phone) => {
        if (!isConfigured || !supabase) {
            // Demo mode — simulate OTP sent
            return { success: true, demo: true }
        }
        try {
            const { error } = await supabase.auth.signInWithOtp({ phone })
            if (error) {
                // If Phone provider is disabled, fall back to demo mode
                if (error.message.toLowerCase().includes('unsupported')
                    || error.message.toLowerCase().includes('phone')
                    || error.status === 422) {
                    setUseDemoMode(true)
                    return { success: true, demo: true }
                }
                return { success: false, error: error.message }
            }
            return { success: true }
        } catch {
            // Network or unexpected error — fall back to demo mode
            setUseDemoMode(true)
            return { success: true, demo: true }
        }
    }

    /**
     * Verify OTP
     */
    const verifyOtp = async (phone, token) => {
        if (!isConfigured || !supabase || useDemoMode) {
            // Demo mode — any OTP works
            setUser(DEMO_USER)
            setSession({ user: DEMO_USER })
            return { success: true, demo: true }
        }
        try {
            const { data, error } = await supabase.auth.verifyOtp({
                phone,
                token,
                type: 'sms',
            })
            if (error) {
                // If Phone provider is disabled, fall back to demo mode
                if (error.message.toLowerCase().includes('unsupported')
                    || error.message.toLowerCase().includes('phone')
                    || error.status === 422) {
                    setUser(DEMO_USER)
                    setSession({ user: DEMO_USER })
                    return { success: true, demo: true }
                }
                return { success: false, error: error.message }
            }
            return { success: true, data }
        } catch {
            // Network or unexpected error — fall back to demo mode
            setUser(DEMO_USER)
            setSession({ user: DEMO_USER })
            return { success: true, demo: true }
        }
    }

    /**
     * Sign out
     */
    const signOut = async () => {
        if (isConfigured && supabase) {
            await supabase.auth.signOut()
        }
        setUser(null)
        setSession(null)
    }

    const value = {
        user,
        session,
        loading,
        isConfigured,
        isAuthenticated: !!user,
        isDemoMode: !isConfigured || useDemoMode,
        sendOtp,
        verifyOtp,
        signOut,
        // Helper to get display name
        displayName: user?.user_metadata?.name || user?.phone || 'Poojan Moonat',
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

export default AuthContext
