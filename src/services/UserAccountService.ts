import ApiService from './ApiService'

export async function apiGetMe() {
    return ApiService.fetchDataWithAxios<any>({
        url: '/users/me',
        method: 'get',
    })
}

export async function apiUpdateMe(data: {
    name?: string
    username?: string
    phone?: string
    avatar?: string
}) {
    return ApiService.fetchDataWithAxios<any>({
        url: '/users/me',
        method: 'patch',
        data,
    })
}

export async function apiChangePassword(data: {
    currentPassword: string
    newPassword: string
}) {
    return ApiService.fetchDataWithAxios<any>({
        url: '/users/me/password',
        method: 'patch',
        data,
    })
}

export async function apiGetNotifications(page = 1, limit = 10) {
    return ApiService.fetchDataWithAxios<any>({
        url: '/notifications',
        method: 'get',
        params: { page, limit },
    })
}

export async function apiMarkNotificationRead(id: string) {
    return ApiService.fetchDataWithAxios<any>({
        url: `/notifications/${id}/read`,
        method: 'patch',
    })
}

export async function apiGetCurrentSubscription() {
    return ApiService.fetchDataWithAxios<any>({
        url: '/subscriptions/current',
        method: 'get',
    })
}
