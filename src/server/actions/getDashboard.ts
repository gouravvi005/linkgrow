import { eCommerceData } from '@/mock/data/dashboardData'

const getDashboard = async () => {
    try {
        const apiURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
        const response = await fetch(`${apiURL}/api/v1/dashboards`, {
            cache: 'no-store',
        })
        if (!response.ok) return eCommerceData
        const result = await response.json()
        const data = result?.data ?? result
        if (!data?.statisticData) return eCommerceData
        return data
    } catch {
        return eCommerceData
    }
}

export default getDashboard
