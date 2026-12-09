'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
    apiGetDashboardOverview,
    apiGetDashboardActivity,
} from '@/services/DashboardOverviewService'
import { apiMarkNotificationRead } from '@/services/UserAccountService'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button } from '@/components/ui'
import {
    Link2,
    MousePointerClick,
    Eye,
    Crown,
    Bell,
    Activity,
    Plus,
    Settings,
    BarChart3,
    AlertCircle,
    CheckCircle2,
} from 'lucide-react'

export default function LiveDashboardOverview() {
    const { data: session } = useSession()
    const queryClient = useQueryClient()
    const userName = session?.user?.name || session?.user?.email || 'Creator'

    const {
        data: overview,
        isLoading: isLoadingOverview,
        isError: isOverviewError,
        error: overviewError,
        refetch,
    } = useQuery({
        queryKey: ['dashboard', 'overview'],
        queryFn: apiGetDashboardOverview,
    })

    const { data: activity } = useQuery({
        queryKey: ['dashboard', 'activity'],
        queryFn: apiGetDashboardActivity,
    })

    const markReadMutation = useMutation({
        mutationFn: apiMarkNotificationRead,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['dashboard', 'overview'] })
            queryClient.invalidateQueries({ queryKey: ['dashboard', 'activity'] })
        },
    })

    return (
        <div className="flex flex-col gap-4 mb-6">
            {/* Welcome & Quick Actions */}
            <AdaptiveCard>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                            Welcome back, {userName}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            {overview?.profile?.username
                                ? `Active bio handle: /${overview.profile.username}`
                                : 'Manage your links, track clicks, and monitor account activity.'}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Link href="/creator/mini-site/content">
                            <Button size="sm" variant="solid" icon={<Plus size={16} />}>
                                Manage Links
                            </Button>
                        </Link>
                        <Link href="/dashboards/analytic">
                            <Button size="sm" variant="default" icon={<BarChart3 size={16} />}>
                                Analytics
                            </Button>
                        </Link>
                        <Link href="/concepts/account/settings">
                            <Button size="sm" variant="default" icon={<Settings size={16} />}>
                                Settings
                            </Button>
                        </Link>
                    </div>
                </div>
            </AdaptiveCard>

            {/* Error State */}
            {isOverviewError && (
                <AdaptiveCard>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
                        <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                            <AlertCircle size={18} />
                            <span>
                                Live database stats unavailable:{' '}
                                {(overviewError as any)?.response?.data?.message ||
                                    (overviewError as Error)?.message ||
                                    'Backend database not connected'}
                            </span>
                        </div>
                        <Button size="xs" onClick={() => refetch()}>
                            Retry
                        </Button>
                    </div>
                </AdaptiveCard>
            )}

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <AdaptiveCard>
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-xs font-semibold uppercase text-gray-500">
                                Total Links
                            </div>
                            <div className="text-2xl font-bold mt-1">
                                {isLoadingOverview ? '...' : (overview?.totalLinks ?? 0)}
                            </div>
                        </div>
                        <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                            <Link2 size={20} />
                        </div>
                    </div>
                </AdaptiveCard>

                <AdaptiveCard>
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-xs font-semibold uppercase text-gray-500">
                                Total Clicks
                            </div>
                            <div className="text-2xl font-bold mt-1">
                                {isLoadingOverview ? '...' : (overview?.totalClicks ?? 0)}
                            </div>
                        </div>
                        <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                            <MousePointerClick size={20} />
                        </div>
                    </div>
                </AdaptiveCard>

                <AdaptiveCard>
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-xs font-semibold uppercase text-gray-500">
                                Profile Views
                            </div>
                            <div className="text-2xl font-bold mt-1">
                                {isLoadingOverview ? '...' : (overview?.profileViews ?? 0)}
                            </div>
                        </div>
                        <div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
                            <Eye size={20} />
                        </div>
                    </div>
                </AdaptiveCard>

                <AdaptiveCard>
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-xs font-semibold uppercase text-gray-500">
                                Subscription
                            </div>
                            <div className="text-lg font-bold mt-1">
                                {isLoadingOverview
                                    ? '...'
                                    : overview?.subscription?.plan?.name || 'Free Plan'}
                            </div>
                            {overview?.subscription?.status && (
                                <span className="text-xs text-emerald-500 font-semibold">
                                    {overview.subscription.status}
                                </span>
                            )}
                        </div>
                        <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                            <Crown size={20} />
                        </div>
                    </div>
                </AdaptiveCard>
            </div>

            {/* Notifications & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <AdaptiveCard>
                    <div className="flex items-center gap-2 mb-3">
                        <Bell size={18} className="text-emerald-500" />
                        <h5 className="font-bold">Notifications</h5>
                    </div>
                    {isLoadingOverview ? (
                        <div className="text-sm text-gray-400">Loading notifications...</div>
                    ) : overview?.notifications?.length ? (
                        <ul className="space-y-2">
                            {overview.notifications.map((n) => (
                                <li
                                    key={n.id}
                                    className="flex items-start justify-between gap-2 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-sm"
                                >
                                    <div>
                                        <div className="font-semibold">{n.title}</div>
                                        <div className="text-xs text-gray-500">{n.message}</div>
                                    </div>
                                    {!n.readAt ? (
                                        <Button
                                            size="xs"
                                            onClick={() => markReadMutation.mutate(n.id)}
                                        >
                                            Mark read
                                        </Button>
                                    ) : (
                                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                                    )}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-sm text-gray-400">
                            No notifications yet.
                        </div>
                    )}
                </AdaptiveCard>

                <AdaptiveCard>
                    <div className="flex items-center gap-2 mb-3">
                        <Activity size={18} className="text-blue-500" />
                        <h5 className="font-bold">Recent Activity</h5>
                    </div>
                    {activity?.auditLogs?.length ? (
                        <ul className="space-y-2">
                            {activity.auditLogs.slice(0, 5).map((log) => (
                                <li
                                    key={log.id}
                                    className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-sm"
                                >
                                    <span className="font-medium">
                                        {log.action} ({log.entityType})
                                    </span>
                                    <span className="text-xs text-gray-400">
                                        {new Date(log.createdAt).toLocaleDateString()}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-sm text-gray-400">
                            No recent activity recorded yet.
                        </div>
                    )}
                </AdaptiveCard>
            </div>
        </div>
    )
}
