import ApiService from './ApiService'

export interface UserDashboardOverview {
    totalLinks: number
    totalClicks: number
    profileViews: number
    profile: {
        id: string
        username: string
        title: string | null
    } | null
    subscription: {
        id: string
        status: string
        currentPeriodEnd: string
        plan?: { name: string; code: string; priceMonthly: number }
    } | null
    notifications: Array<{
        id: string
        title: string
        message: string
        readAt: string | null
        createdAt: string
    }>
    recentClicks: Array<{
        id: string
        country: string | null
        device: string | null
        createdAt: string
        link?: { title: string; url: string } | null
    }>
}

export interface UserDashboardActivity {
    auditLogs: Array<{
        id: string
        action: string
        entityType: string
        createdAt: string
    }>
    notifications: Array<{
        id: string
        title: string
        message: string
        readAt: string | null
        createdAt: string
    }>
}

export async function apiGetDashboardOverview() {
    return ApiService.fetchDataWithAxios<UserDashboardOverview>({
        url: '/dashboard/overview',
        method: 'get',
    })
}

export async function apiGetDashboardActivity() {
    return ApiService.fetchDataWithAxios<UserDashboardActivity>({
        url: '/dashboard/activity',
        method: 'get',
    })
}
