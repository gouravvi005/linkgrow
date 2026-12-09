'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
    apiGetAdminDashboard,
    apiGetAdminUsers,
    apiUpdateAdminUserStatus,
    apiUpdateAdminUserRole,
    apiGetAdminSubscriptions,
    apiGetAdminPayments,
} from '@/services/AdminService'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input } from '@/components/ui'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import {
    Users,
    UserCheck,
    UserX,
    CreditCard,
    DollarSign,
    Shield,
    Search,
    AlertCircle,
} from 'lucide-react'

export default function AdminDashboardPage() {
    const queryClient = useQueryClient()
    const [page, setPage] = useState(1)
    const [search, setSearch] = useState('')
    const [roleFilter, setRoleFilter] = useState('ALL')
    const [statusFilter, setStatusFilter] = useState('ALL')
    const [activeTab, setActiveTab] = useState<'users' | 'subscriptions' | 'payments'>('users')

    const {
        data: stats,
        isLoading: statsLoading,
        isError: statsError,
        error: statsErrorObj,
        refetch: refetchStats,
    } = useQuery({
        queryKey: ['admin', 'dashboard'],
        queryFn: apiGetAdminDashboard,
    })

    const {
        data: usersData,
        isLoading: usersLoading,
    } = useQuery({
        queryKey: ['admin', 'users', page, search, roleFilter, statusFilter],
        queryFn: () =>
            apiGetAdminUsers({
                page,
                limit: 10,
                search: search || undefined,
                role: roleFilter !== 'ALL' ? roleFilter : undefined,
                status: statusFilter !== 'ALL' ? statusFilter : undefined,
            }),
    })

    const { data: subsData } = useQuery({
        queryKey: ['admin', 'subscriptions'],
        queryFn: () => apiGetAdminSubscriptions(1, 15),
        enabled: activeTab === 'subscriptions',
    })

    const { data: paymentsData } = useQuery({
        queryKey: ['admin', 'payments'],
        queryFn: () => apiGetAdminPayments(1, 15),
        enabled: activeTab === 'payments',
    })

    const statusMutation = useMutation({
        mutationFn: ({ id, status }: { id: string; status: 'active' | 'suspended' }) =>
            apiUpdateAdminUserStatus(id, status),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin'] })
            toast.push(
                <Notification title="Status updated" type="success">
                    User account status updated successfully.
                </Notification>,
            )
        },
        onError: (err: any) => {
            toast.push(
                <Notification title="Update failed" type="danger">
                    {err?.response?.data?.message || err?.message || 'Permission denied'}
                </Notification>,
            )
        },
    })

    const roleMutation = useMutation({
        mutationFn: ({
            id,
            role,
        }: {
            id: string
            role: 'USER' | 'ADMIN' | 'SUPER_ADMIN'
        }) => apiUpdateAdminUserRole(id, role),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin'] })
            toast.push(
                <Notification title="Role updated" type="success">
                    User role updated successfully.
                </Notification>,
            )
        },
        onError: (err: any) => {
            toast.push(
                <Notification title="Role change failed" type="danger">
                    {err?.response?.data?.message ||
                        err?.message ||
                        'Requires SUPER_ADMIN privileges'}
                </Notification>,
            )
        },
    })

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            Admin Control Center
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                            Monitor registered users, subscriptions, payments, and platform health.
                        </p>
                    </div>
                </div>

                {statsError && (
                    <AdaptiveCard>
                        <div className="flex items-center justify-between gap-4 text-sm text-amber-600">
                            <div className="flex items-center gap-2">
                                <AlertCircle size={18} />
                                <span>
                                    Unable to load live admin metrics:{' '}
                                    {(statsErrorObj as any)?.response?.data?.message ||
                                        (statsErrorObj as Error)?.message}
                                </span>
                            </div>
                            <Button size="xs" onClick={() => refetchStats()}>
                                Retry
                            </Button>
                        </div>
                    </AdaptiveCard>
                )}

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase text-gray-500">
                                    Total Users
                                </p>
                                <h4 className="text-2xl font-bold mt-1">
                                    {statsLoading ? '...' : (stats?.totalUsers ?? 0)}
                                </h4>
                                <p className="text-xs text-gray-400 mt-1">
                                    New (30d): {stats?.newUsers ?? 0} • Verified:{' '}
                                    {stats?.verifiedUsers ?? 0}
                                </p>
                            </div>
                            <Users className="text-blue-500" size={24} />
                        </div>
                    </AdaptiveCard>

                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase text-gray-500">
                                    Active / Suspended
                                </p>
                                <h4 className="text-2xl font-bold mt-1">
                                    {statsLoading
                                        ? '...'
                                        : `${stats?.activeUsers ?? 0} / ${stats?.suspendedUsers ?? 0}`}
                                </h4>
                            </div>
                            {stats?.suspendedUsers ? (
                                <UserX className="text-rose-500" size={24} />
                            ) : (
                                <UserCheck className="text-emerald-500" size={24} />
                            )}
                        </div>
                    </AdaptiveCard>

                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase text-gray-500">
                                    Subscriptions
                                </p>
                                <h4 className="text-2xl font-bold mt-1">
                                    {statsLoading ? '...' : (stats?.totalSubscriptions ?? 0)}
                                </h4>
                                <p className="text-xs text-emerald-500 mt-1">
                                    Active Premium: {stats?.activePremiumUsers ?? 0}
                                </p>
                            </div>
                            <CreditCard className="text-purple-500" size={24} />
                        </div>
                    </AdaptiveCard>

                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase text-gray-500">
                                    Total Revenue
                                </p>
                                <h4 className="text-2xl font-bold mt-1">
                                    ${statsLoading ? '...' : (stats?.totalRevenue ?? 0).toFixed(2)}
                                </h4>
                            </div>
                            <DollarSign className="text-emerald-500" size={24} />
                        </div>
                    </AdaptiveCard>
                </div>

                {/* Tabs */}
                <div className="flex gap-2">
                    {(['users', 'subscriptions', 'payments'] as const).map((tab) => (
                        <Button
                            key={tab}
                            size="sm"
                            variant={activeTab === tab ? 'solid' : 'default'}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </Button>
                    ))}
                </div>

                {activeTab === 'users' && (
                    <AdaptiveCard>
                        <div className="flex flex-col md:flex-row gap-3 justify-between mb-4">
                            <div className="relative w-full md:w-72">
                                <Input
                                    placeholder="Search by name or email..."
                                    value={search}
                                    prefix={<Search size={16} />}
                                    onChange={(e) => {
                                        setSearch(e.target.value)
                                        setPage(1)
                                    }}
                                />
                            </div>
                            <div className="flex gap-2">
                                <select
                                    value={roleFilter}
                                    onChange={(e) => {
                                        setRoleFilter(e.target.value)
                                        setPage(1)
                                    }}
                                    className="rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent px-3 py-2 text-sm"
                                >
                                    <option value="ALL">All Roles</option>
                                    <option value="USER">USER</option>
                                    <option value="ADMIN">ADMIN</option>
                                    <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                                </select>
                                <select
                                    value={statusFilter}
                                    onChange={(e) => {
                                        setStatusFilter(e.target.value)
                                        setPage(1)
                                    }}
                                    className="rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent px-3 py-2 text-sm"
                                >
                                    <option value="ALL">All Statuses</option>
                                    <option value="active">Active</option>
                                    <option value="suspended">Suspended</option>
                                </select>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b border-gray-200 dark:border-gray-700 text-xs uppercase text-gray-500">
                                        <th className="py-3 px-2">User</th>
                                        <th className="py-3 px-2">Role</th>
                                        <th className="py-3 px-2">Status</th>
                                        <th className="py-3 px-2">Verified</th>
                                        <th className="py-3 px-2">Registered</th>
                                        <th className="py-3 px-2 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {usersLoading ? (
                                        <tr>
                                            <td colSpan={6} className="py-8 text-center text-gray-400">
                                                Loading users...
                                            </td>
                                        </tr>
                                    ) : usersData?.items?.length ? (
                                        usersData.items.map((u) => (
                                            <tr
                                                key={u.id}
                                                className="border-b border-gray-100 dark:border-gray-800"
                                            >
                                                <td className="py-3 px-2">
                                                    <div className="font-semibold">{u.name}</div>
                                                    <div className="text-xs text-gray-500">{u.email}</div>
                                                </td>
                                                <td className="py-3 px-2">
                                                    <select
                                                        value={u.role}
                                                        onChange={(e) =>
                                                            roleMutation.mutate({
                                                                id: u.id,
                                                                role: e.target.value as any,
                                                            })
                                                        }
                                                        className="rounded border border-gray-200 dark:border-gray-700 bg-transparent px-2 py-1 text-xs font-semibold"
                                                    >
                                                        <option value="USER">USER</option>
                                                        <option value="ADMIN">ADMIN</option>
                                                        <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                                                    </select>
                                                </td>
                                                <td className="py-3 px-2">
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                                            u.status === 'active'
                                                                ? 'bg-emerald-500/10 text-emerald-500'
                                                                : 'bg-rose-500/10 text-rose-500'
                                                        }`}
                                                    >
                                                        {u.status}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-2">
                                                    {u.emailVerified ? 'Yes' : 'No'}
                                                </td>
                                                <td className="py-3 px-2 text-xs text-gray-500">
                                                    {new Date(u.createdAt).toLocaleDateString()}
                                                </td>
                                                <td className="py-3 px-2 text-right">
                                                    <Button
                                                        size="xs"
                                                        variant="default"
                                                        onClick={() =>
                                                            statusMutation.mutate({
                                                                id: u.id,
                                                                status:
                                                                    u.status === 'active'
                                                                        ? 'suspended'
                                                                        : 'active',
                                                            })
                                                        }
                                                    >
                                                        {u.status === 'active'
                                                            ? 'Suspend'
                                                            : 'Activate'}
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={6} className="py-8 text-center text-gray-400">
                                                No users found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {usersData?.pagination && (
                            <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
                                <span>
                                    Page {usersData.pagination.page} of{' '}
                                    {usersData.pagination.totalPages} ({usersData.pagination.total}{' '}
                                    total)
                                </span>
                                <div className="flex gap-2">
                                    <Button
                                        size="xs"
                                        disabled={page <= 1}
                                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                                    >
                                        Previous
                                    </Button>
                                    <Button
                                        size="xs"
                                        disabled={page >= usersData.pagination.totalPages}
                                        onClick={() => setPage((p) => p + 1)}
                                    >
                                        Next
                                    </Button>
                                </div>
                            </div>
                        )}
                    </AdaptiveCard>
                )}

                {activeTab === 'subscriptions' && (
                    <AdaptiveCard>
                        <h5 className="font-bold mb-3 flex items-center gap-2">
                            <Shield size={18} /> Subscriptions
                        </h5>
                        {subsData?.items?.length ? (
                            <div className="space-y-2 text-sm">
                                {subsData.items.map((sub: any) => (
                                    <div
                                        key={sub.id}
                                        className="flex justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50"
                                    >
                                        <span>
                                            {sub.workspace?.name || sub.workspaceId} —{' '}
                                            <strong>{sub.plan?.name}</strong>
                                        </span>
                                        <span className="text-xs font-semibold">{sub.status}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-sm text-gray-400">No subscriptions found.</div>
                        )}
                    </AdaptiveCard>
                )}

                {activeTab === 'payments' && (
                    <AdaptiveCard>
                        <h5 className="font-bold mb-3 flex items-center gap-2">
                            <DollarSign size={18} /> Payment History
                        </h5>
                        {paymentsData?.items?.length ? (
                            <div className="space-y-2 text-sm">
                                {paymentsData.items.map((p: any) => (
                                    <div
                                        key={p.id}
                                        className="flex justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50"
                                    >
                                        <span>
                                            {p.workspace?.name || p.workspaceId} • {p.provider}
                                        </span>
                                        <span className="font-semibold">
                                            {p.currency} {p.amount} ({p.status})
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-sm text-gray-400">No payments recorded.</div>
                        )}
                    </AdaptiveCard>
                )}
            </div>
        </Container>
    )
}
