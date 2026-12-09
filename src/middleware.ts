import NextAuth from 'next-auth'

import authConfig from '@/configs/auth.config'
import {
    authRoutes as _authRoutes,
    protectedRoutes as _protectedRoutes,
    publicRoutes as _publicRoutes,
} from '@/configs/routes.config'
import { REDIRECT_URL_KEY } from '@/constants/app.constant'
import appConfig from '@/configs/app.config'

const { auth } = NextAuth(authConfig)

const publicRoutes = Object.entries(_publicRoutes).map(([key]) => key)
const authRoutes = Object.entries(_authRoutes).map(([key]) => key)
const protectedRouteKeys = Object.entries(_protectedRoutes).map(([key]) => key)

const apiAuthPrefix = `${appConfig.apiPrefix}/auth`

export default auth((req) => {
    const { nextUrl } = req
    const isSignedIn = !!req.auth

    const isApiAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix)
    const isAuthRoute = authRoutes.includes(nextUrl.pathname)
    const isKnownProtectedSingleSegment =
        protectedRouteKeys.includes(nextUrl.pathname) ||
        nextUrl.pathname === '/logout'
    const isPublicHandleRoute =
        /^\/[^/]+$/.test(nextUrl.pathname) &&
        !isAuthRoute &&
        !isKnownProtectedSingleSegment
    const isPublicRoute =
        publicRoutes.includes(nextUrl.pathname) || isPublicHandleRoute

    /** Skip auth middleware for api routes */
    if (isApiAuthRoute) return

    if (isAuthRoute) {
        if (isSignedIn) {
            const authority: string[] =
                (req.auth?.user as any)?.authority || []
            const targetPath = authority.includes('admin')
                ? '/admin'
                : appConfig.authenticatedEntryPath
            return Response.redirect(new URL(targetPath, nextUrl))
        }
        return
    }

    /** Redirect to login if unauthenticated on protected route */
    if (!isSignedIn && !isPublicRoute) {
        let callbackUrl = nextUrl.pathname
        if (nextUrl.search) {
            callbackUrl += nextUrl.search
        }

        return Response.redirect(
            new URL(
                `${appConfig.unAuthenticatedEntryPath}?${REDIRECT_URL_KEY}=${callbackUrl}`,
                nextUrl,
            ),
        )
    }

    /** Enforce role-based access on admin routes */
    const isAdminRoute =
        nextUrl.pathname.startsWith('/admin') ||
        nextUrl.pathname.startsWith('/concepts/users')
    if (isSignedIn && isAdminRoute) {
        const authority: string[] = (req.auth?.user as any)?.authority || []
        if (!authority.includes('admin')) {
            return Response.redirect(new URL('/access-denied', nextUrl))
        }
    }

    /** Uncomment this and `import { protectedRoutes } from '@/configs/routes.config'` if you want to enable role based access */
    // if (isSignedIn && nextUrl.pathname !== '/access-denied') {
    //     const routeMeta = protectedRoutes[nextUrl.pathname]
    //     const includedRole = routeMeta?.authority.some((role) => req.auth?.user?.authority.includes(role))
    //     if (!includedRole) {
    //         return Response.redirect(
    //             new URL('/access-denied', nextUrl),
    //         )
    //     }
    // }
})

export const config = {
    matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api)(.*)'],
}
