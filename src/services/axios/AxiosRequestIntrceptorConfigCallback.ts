import type { InternalAxiosRequestConfig } from 'axios'
import { getSession } from 'next-auth/react'
import { useWorkspaceStore } from '@/store/workspaceStore'

let cachedToken: string | null = null
let cachedAt = 0

const AxiosRequestIntrceptorConfigCallback = async (
    config: InternalAxiosRequestConfig,
) => {
    /** Attach workspace ID header if set */
    const workspaceId = useWorkspaceStore.getState().workspaceId
    if (workspaceId && config.headers) {
        config.headers['x-workspace-id'] = workspaceId
    }

    /** Attach Bearer token from NextAuth session in browser */
    if (typeof window !== 'undefined' && config.headers) {
        const now = Date.now()
        if (!cachedToken || now - cachedAt > 30_000) {
            const session = (await getSession().catch(() => null)) as any
            cachedToken = session?.accessToken || null
            cachedAt = now
        }
        if (cachedToken && !config.headers['Authorization']) {
            config.headers['Authorization'] = `Bearer ${cachedToken}`
        }
    }

    return config
}

export default AxiosRequestIntrceptorConfigCallback
