import type { NextAuthConfig } from 'next-auth'
import validateCredential from '../server/actions/user/validateCredential'
import Credentials from 'next-auth/providers/credentials'
import Github from 'next-auth/providers/github'
import Google from 'next-auth/providers/google'

import type { SignInCredential } from '@/@types/auth'

function getAuthorityForRole(role?: string): string[] {
    const normalized = String(role || 'USER').toUpperCase()
    if (normalized === 'SUPER_ADMIN' || normalized === 'SUPERADMIN') {
        return ['super_admin', 'admin', 'user']
    }
    if (normalized === 'ADMIN') {
        return ['admin', 'user']
    }
    return ['user']
}

export default {
    providers: [
        Github({
            clientId: process.env.GITHUB_AUTH_CLIENT_ID,
            clientSecret: process.env.GITHUB_AUTH_CLIENT_SECRET,
        }),
        Google({
            clientId: process.env.GOOGLE_AUTH_CLIENT_ID,
            clientSecret: process.env.GOOGLE_AUTH_CLIENT_SECRET,
        }),
        Credentials({
            async authorize(credentials) {
                const user = await validateCredential(
                    credentials as SignInCredential,
                )
                if (!user) {
                    return null
                }

                return {
                    id: user.id,
                    name: user.name || user.userName,
                    email: user.email,
                    image: user.avatar || user.image,
                    role: user.role || 'USER',
                    authority: getAuthorityForRole(user.role),
                    accessToken: user.accessToken || null,
                } as any
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                const u = user as any
                token.sub = u.id
                token.role = u.role || 'USER'
                token.authority = u.authority || getAuthorityForRole(u.role)
                token.accessToken = u.accessToken || null
            }
            return token
        },
        async session(payload) {
            const token = payload.token as any
            return {
                ...payload.session,
                accessToken: token?.accessToken || null,
                user: {
                    ...payload.session.user,
                    id: token?.sub,
                    role: token?.role || 'USER',
                    authority: token?.authority || ['user'],
                },
            } as any
        },
    },
} satisfies NextAuthConfig
