import supabase from '../resource/dbcon.js'

/**
 * Register a new user (passenger or driver)
 */
export const register = async (req, res) => {
    const { email, password, role, fullname, phone, type, licenseid } = req.body

    try {
        // 1. Create user in Supabase Auth
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    fullname,
                    phone,
                    role,
                    type,
                    licenseid
                }
            }
        });


        if (error) throw error

        res.status(201).json({
            message: 'User registered successfully. Please verify your email.',
            user: data.user,
        })
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

/**
 * Login user and return access token
 */
export const login = async (req, res) => {
    const { email, password } = req.body

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        })

        if (error) throw error

        res.status(200).json({
            message: 'Login successful',
            user: data.user,
            token: data.session.access_token,
        })
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

/**
 * Logout current user
 */
export const logout = async (req, res) => {
    try {
        const { error } = await supabase.auth.signOut()
        if (error) throw error
        res.status(200).json({ message: 'Logged out successfully' })
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

/**
 * Get current logged-in user's profile (using Bearer token)
 */
export const getProfile = async (req, res) => {
    const authHeader = req.headers.authorization
    if (!authHeader) return res.status(401).json({ message: 'Missing token' })

    const token = authHeader.split(' ')[1]

    try {
        const { data, error } = await supabase.auth.getUser(token)
        if (error) throw error

        res.status(200).json({ user: data.user })
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}