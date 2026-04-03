import { createContext, useContext, useState, useEffect } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

const AuthContext = createContext(null)

// Mock user for demo mode
const DEMO_USER = {
    id: 'demo-user-001',
    email: 'poojan@washo.in',
    user_metadata: { full_name: 'Poojan Moonat' },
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
     * Sign up with email + password
     */
    const signUp = async (email, password, name) => {
        if (!isConfigured || !supabase || useDemoMode) {
            // Demo mode
            const demoUser = { ...DEMO_USER, email, user_metadata: { full_name: name } }
            setUser(demoUser)
            setSession({ user: demoUser })
            return { success: true, demo: true }
        }
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: { data: { full_name: name } },
            })
            if (error) {
                // Fall back to demo mode on certain errors
                if (error.message?.includes('fetch') || error.status === 0) {
                    setUseDemoMode(true)
                    const demoUser = { ...DEMO_USER, email, user_metadata: { full_name: name } }
                    setUser(demoUser)
                    setSession({ user: demoUser })
                    return { success: true, demo: true }
                }
                return { success: false, error: error.message }
            }
            return { success: true, data }
        } catch (err) {
            // Network error — fall back to demo mode
            setUseDemoMode(true)
            const demoUser = { ...DEMO_USER, email, user_metadata: { full_name: name } }
            setUser(demoUser)
            setSession({ user: demoUser })
            return { success: true, demo: true }
        }
    }

    /**
     * Sign in with email + password
     */
    const signIn = async (email, password) => {
        if (!isConfigured || !supabase || useDemoMode) {
            // Demo mode — any credentials work
            const demoUser = { ...DEMO_USER, email }
            setUser(demoUser)
            setSession({ user: demoUser })
            return { success: true, demo: true }
        }
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })
            if (error) {
                // Fall back to demo mode on network errors
                if (error.message?.includes('fetch') || error.message?.includes('Failed') || error.status === 0) {
                    setUseDemoMode(true)
                    const demoUser = { ...DEMO_USER, email }
                    setUser(demoUser)
                    setSession({ user: demoUser })
                    return { success: true, demo: true }
                }
                return { success: false, error: error.message }
            }
            return { success: true, data }
        } catch (err) {
            // Network error — fall back to demo mode
            setUseDemoMode(true)
            const demoUser = { ...DEMO_USER, email }
            setUser(demoUser)
            setSession({ user: demoUser })
            return { success: true, demo: true }
        }
    }

    /**
     * Sign in with Google OAuth
     */
    const signInWithGoogle = async () => {
        if (!isConfigured || !supabase || useDemoMode) {
            // Demo mode
            setUser(DEMO_USER)
            setSession({ user: DEMO_USER })
            return { success: true, demo: true }
        }
        try {
            const { data, error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: window.location.origin + '/home',
                },
            })
            if (error) {
                if (error.message?.includes('fetch') || error.status === 0) {
                    setUseDemoMode(true)
                    setUser(DEMO_USER)
                    setSession({ user: DEMO_USER })
                    return { success: true, demo: true }
                }
                return { success: false, error: error.message }
            }
            return { success: true, data }
        } catch (err) {
            setUseDemoMode(true)
            setUser(DEMO_USER)
            setSession({ user: DEMO_USER })
            return { success: true, demo: true }
        }
    }

    /**
     * Send password reset email
     */
    const resetPassword = async (email) => {
        if (!isConfigured || !supabase) {
            return { success: true, demo: true }
        }
        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: window.location.origin + '/login',
            })
            if (error) return { success: false, error: error.message }
            return { success: true }
        } catch (err) {
            return { success: false, error: 'An unexpected error occurred' }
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
        signUp,
        signIn,
        signInWithGoogle,
        resetPassword,
        signOut,
        // Helper to get display name
        displayName: user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email?.split('@')[0] || 'User',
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
