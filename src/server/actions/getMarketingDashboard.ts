import { marketingData } from '@/mock/data/dashboardData'

const getMarketingDashboard = async () => {
    try {
        const apiURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
        const response = await fetch(`${apiURL}/api/v1/dashboards/marketing`, {
            cache: 'no-store',
        })
        if (!response.ok) return marketingData
        const result = await response.json()
        const data = result?.data ?? result
        if (!data?.kpiSummary) return marketingData
        return data
    } catch {
        return marketingData
    }
}

export default getMarketingDashboard
