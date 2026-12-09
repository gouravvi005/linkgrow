import ApiService from './ApiService'

export interface AdminUserItem {
    id: string
    name: string
    username: string | null
    email: string
    emailVerified: boolean
    phone: string | null
    avatar: string | null
    status: string
    role: string
    subscription: string
    lastLogin: string | null
    createdAt: string
}

export interface AdminDashboardResponse {
    totalUsers: number
    newUsers: number
    verifiedUsers: number
    activeUsers: number
    suspendedUsers: number
    totalSubscriptions: number
    activePremiumUsers: number
    totalRevenue: number
    recentRegistrations: AdminUserItem[]
    recentActivities: Array<{
        id: string
        action: string
        entityType: string
        createdAt: string
        user?: { id: string; name: string; email: string; role: string } | null
    }>
}

export interface PaginatedResponse<T> {
    items: T[]
    pagination: {
        page: number
        limit: number
        total: number
        totalPages: number
    }
}

export async function apiGetAdminDashboard() {
    return ApiService.fetchDataWithAxios<AdminDashboardResponse>({
        url: '/admin/dashboard',
        method: 'get',
    })
}

export async function apiGetAdminUsers(params: {
    page?: number
    limit?: number
    search?: string
    role?: string
    status?: string
}) {
    return ApiService.fetchDataWithAxios<PaginatedResponse<AdminUserItem>>({
        url: '/admin/users',
        method: 'get',
        params,
    })
}

export async function apiUpdateAdminUserStatus(
    id: string,
    status: 'active' | 'suspended',
) {
    return ApiService.fetchDataWithAxios<AdminUserItem>({
        url: `/admin/users/${id}/status`,
        method: 'patch',
        data: { status },
    })
}

export async function apiUpdateAdminUserRole(
    id: string,
    role: 'USER' | 'ADMIN' | 'SUPER_ADMIN',
) {
    return ApiService.fetchDataWithAxios<AdminUserItem>({
        url: `/admin/users/${id}/role`,
        method: 'patch',
        data: { role },
    })
}

export async function apiGetAdminSubscriptions(page = 1, limit = 10) {
    return ApiService.fetchDataWithAxios<PaginatedResponse<any>>({
        url: '/admin/subscriptions',
        method: 'get',
        params: { page, limit },
    })
}

export async function apiGetAdminPayments(page = 1, limit = 10) {
    return ApiService.fetchDataWithAxios<PaginatedResponse<any>>({
        url: '/admin/payments',
        method: 'get',
        params: { page, limit },
    })
}
