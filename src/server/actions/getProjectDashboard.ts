import { projectData } from '@/mock/data/dashboardData'

const getProjectDashboard = async () => {
    try {
        const apiURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'
        const response = await fetch(`${apiURL}/api/v1/dashboards/project`, {
            cache: 'no-store',
        })
        if (!response.ok) return projectData
        const result = await response.json()
        const data = result?.data ?? result
        if (!data?.projectOverview) return projectData
        return data
    } catch {
        return projectData
    }
}

export default getProjectDashboard
