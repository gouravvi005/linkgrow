import { analyticsData } from '@/mock/data/dashboardData'

const getAnalyticDashboard = async () => {
    try {
        const apiURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
        const response = await fetch(`${apiURL}/api/v1/dashboards/analytic`, {
            cache: 'no-store',
        })
        if (!response.ok) return analyticsData
        const result = await response.json()
        const data = result?.data ?? result
        if (!data?.thisMonth) return analyticsData
        return data
    } catch {
        return analyticsData
    }
}

export default getAnalyticDashboard
