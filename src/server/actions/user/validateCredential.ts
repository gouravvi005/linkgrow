'use server'
import type { SignInCredential } from '@/@types/auth'

const DEMO_CREDENTIALS: Record<string, { id: string; name: string; role: string; password: string }> = {
    'admin-01@ecme.com': {
        id: 'demo-admin-01',
        name: 'LinkGrow Admin',
        role: 'ADMIN',
        password: '123Qwe',
    },
    'admin@linkgrow.io': {
        id: 'demo-admin-02',
        name: 'LinkGrow Admin',
        role: 'ADMIN',
        password: '123Qwe',
    },
}

function getDemoUser(values: SignInCredential) {
    if (process.env.NODE_ENV === 'production' && process.env.ALLOW_DEMO_AUTH !== 'true') {
        return null
    }
    const email = String(values?.email || '').trim().toLowerCase()
    const password = String(values?.password || '')
    const demo = DEMO_CREDENTIALS[email]
    if (!demo || demo.password !== password) {
        return null
    }
    return {
        id: demo.id,
        name: demo.name,
        userName: demo.name,
        email,
        avatar: '/img/avatars/thumb-1.jpg',
        role: demo.role,
        accessToken: null,
    }
}

const validateCredential = async (values: SignInCredential) => {
    try {
        const apiURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
        const response = await fetch(`${apiURL}/api/v1/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(values),
        })

        if (response.ok) {
            const result = await response.json()
            const payload = result?.data ?? result
            const user = payload?.user ?? payload
            if (user?.id) {
                const token = payload?.token ?? payload?.session?.token ?? null
                return {
                    ...user,
                    accessToken: token,
                }
            }
        }
    } catch (error) {
        console.error('Error validating credentials from backend:', error)
    }

    return getDemoUser(values)
}

export default validateCredential
