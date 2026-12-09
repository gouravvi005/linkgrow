import AnalyticDashboard from './_components/AnalyticDashboard'
import getAnalyticDashboard from '@/server/actions/getAnalyticDashboard'

export const dynamic = 'force-dynamic'

export default async function Page() {
    const data = await getAnalyticDashboard()

    return <AnalyticDashboard data={data} />
}
