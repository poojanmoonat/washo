import { useState, useEffect, useCallback } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import {
    mockServices,
    mockBookings,
    mockVehicles,
    mockExperts,
    mockNotifications,
    mockPromoCodes,
    mockUser,
} from '../lib/mockData'

/**
 * Hook to fetch services from Supabase or mock data
 */
export function useServices() {
    const [services, setServices] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!isSupabaseConfigured()) {
            setServices(mockServices)
            setLoading(false)
            return
        }

        const fetchServices = async () => {
            const { data, error } = await supabase
                .from('services')
                .select('*')
                .eq('is_active', true)
                .order('base_price', { ascending: true })

            if (!error) setServices(data || [])
            setLoading(false)
        }
        fetchServices()
    }, [])

    return { services, loading }
}

/**
 * Hook to fetch user bookings with optional status filter
 */
export function useBookings(statusFilter = null) {
    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchBookings = useCallback(async () => {
        setLoading(true)
        if (!isSupabaseConfigured()) {
            let filtered = [...mockBookings]
            if (statusFilter) {
                filtered = filtered.filter((b) => b.status === statusFilter)
            }
            setBookings(filtered)
            setLoading(false)
            return
        }

        let query = supabase
            .from('bookings')
            .select('*, services(name), vehicles(brand, model, plate_number), experts(name, rating)')
            .order('created_at', { ascending: false })

        if (statusFilter) {
            query = query.eq('status', statusFilter)
        }

        const { data, error } = await query
        if (!error) setBookings(data || [])
        setLoading(false)
    }, [statusFilter])

    useEffect(() => {
        fetchBookings()
    }, [fetchBookings])

    return { bookings, loading, refetch: fetchBookings }
}

/**
 * Hook for real-time booking status updates
 */
export function useRealtimeBooking(bookingId) {
    const [booking, setBooking] = useState(null)

    useEffect(() => {
        if (!bookingId) return

        if (!isSupabaseConfigured()) {
            const mock = mockBookings.find((b) => b.id === bookingId) || mockBookings[0]
            setBooking(mock)
            return
        }

        // Fetch initial
        supabase
            .from('bookings')
            .select('*, services(name), vehicles(brand, model, plate_number), experts(name, phone, rating, lat, lng)')
            .eq('id', bookingId)
            .single()
            .then(({ data }) => {
                if (data) setBooking(data)
            })

        // Subscribe to real-time changes
        const channel = supabase
            .channel(`booking-${bookingId}`)
            .on('postgres_changes', {
                event: 'UPDATE',
                schema: 'public',
                table: 'bookings',
                filter: `id=eq.${bookingId}`,
            }, (payload) => {
                setBooking((prev) => ({ ...prev, ...payload.new }))
            })
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [bookingId])

    return { booking }
}

/**
 * Hook to fetch user vehicles
 */
export function useVehicles() {
    const [vehicles, setVehicles] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!isSupabaseConfigured()) {
            setVehicles(mockVehicles)
            setLoading(false)
            return
        }

        const fetchVehicles = async () => {
            const { data, error } = await supabase
                .from('vehicles')
                .select('*')
                .order('created_at', { ascending: false })

            if (!error) setVehicles(data || [])
            setLoading(false)
        }
        fetchVehicles()
    }, [])

    return { vehicles, loading }
}

/**
 * Hook to fetch notifications
 */
export function useNotifications() {
    const [notifications, setNotifications] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!isSupabaseConfigured()) {
            setNotifications(mockNotifications)
            setLoading(false)
            return
        }

        const fetchNotifications = async () => {
            const { data, error } = await supabase
                .from('notifications')
                .select('*')
                .order('created_at', { ascending: false })

            if (!error) setNotifications(data || [])
            setLoading(false)
        }
        fetchNotifications()
    }, [])

    const markAllRead = async () => {
        if (!isSupabaseConfigured()) {
            setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })))
            return
        }

        await supabase
            .from('notifications')
            .update({ is_read: true })
            .eq('is_read', false)

        setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })))
    }

    const markRead = async (id) => {
        if (!isSupabaseConfigured()) {
            setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, is_read: true } : n))
            return
        }

        await supabase
            .from('notifications')
            .update({ is_read: true })
            .eq('id', id)

        setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, is_read: true } : n))
    }

    return { notifications, loading, markAllRead, markRead }
}

/**
 * Hook to fetch user profile — merges auth data with profile/mock data
 */
export function useProfile() {
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const { user, displayName, isDemoMode } = useAuth()

    useEffect(() => {
        if (!isSupabaseConfigured() || isDemoMode) {
            // In demo mode, merge auth user's real name/email into mock profile
            const authProfile = {
                ...mockUser,
                name: displayName || mockUser.name,
                email: user?.email || mockUser.email,
                phone: user?.phone || mockUser.phone,
            }
            setProfile(authProfile)
            setLoading(false)
            return
        }

        const fetchProfile = async () => {
            const { data: { user: authUser } } = await supabase.auth.getUser()
            if (authUser) {
                const { data } = await supabase
                    .from('users')
                    .select('*')
                    .eq('id', authUser.id)
                    .single()

                // Merge auth metadata with DB profile
                setProfile({
                    ...data,
                    name: data?.name || authUser.user_metadata?.full_name || authUser.email?.split('@')[0],
                    email: data?.email || authUser.email,
                })
            }
            setLoading(false)
        }
        fetchProfile()
    }, [user, displayName, isDemoMode])

    return { profile, loading }
}

/**
 * Hook to create a booking
 */
export function useCreateBooking() {
    const [loading, setLoading] = useState(false)

    const createBooking = async (bookingData) => {
        setLoading(true)
        if (!isSupabaseConfigured()) {
            // Demo mode — simulate creation
            const newBooking = {
                id: `b-${Date.now()}`,
                ...bookingData,
                status: 'confirmed',
                created_at: new Date().toISOString(),
            }
            setLoading(false)
            return { success: true, booking: newBooking }
        }

        const { data, error } = await supabase
            .from('bookings')
            .insert(bookingData)
            .select()
            .single()

        setLoading(false)
        if (error) return { success: false, error: error.message }
        return { success: true, booking: data }
    }

    return { createBooking, loading }
}

/**
 * Hook to validate promo code
 */
export function usePromoCode() {
    const [loading, setLoading] = useState(false)

    const validatePromo = async (code) => {
        setLoading(true)
        if (!isSupabaseConfigured()) {
            const promo = mockPromoCodes.find((p) => p.code === code.toUpperCase())
            setLoading(false)
            if (promo) return { valid: true, discount: promo.discount_percent }
            return { valid: false, error: 'Invalid promo code' }
        }

        const { data, error } = await supabase
            .from('promo_codes')
            .select('*')
            .eq('code', code.toUpperCase())
            .gt('expires_at', new Date().toISOString())
            .single()

        setLoading(false)
        if (error || !data) return { valid: false, error: 'Invalid promo code' }
        if (data.used_count >= data.max_uses) return { valid: false, error: 'Promo code expired' }
        return { valid: true, discount: data.discount_percent }
    }

    return { validatePromo, loading }
}
