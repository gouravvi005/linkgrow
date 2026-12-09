'use client'

import { useCallback, useMemo } from 'react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Table from '@/components/ui/Table'
import {
    useReactTable,
    getCoreRowModel,
    flexRender,
} from '@tanstack/react-table'
import { useRouter } from 'next/navigation'
import { NumericFormat } from 'react-number-format'
import type { ColumnDef } from '@tanstack/react-table'
import type { Order } from '../types'

type RecentOrderProps = {
    data?: Order[]
}
const { Tr, Td, TBody, THead, Th } = Table

const orderStatusColor: Record<
    number,
    {
        label: string
        dotClass: string
        textClass: string
    }
> = {
    0: {
        label: 'Paid',
        dotClass: 'bg-emerald-500',
        textClass: 'text-emerald-500',
    },
    1: {
        label: 'Pending',
        dotClass: 'bg-amber-500',
        textClass: 'text-amber-500',
    },
    2: { label: 'Failed', dotClass: 'bg-red-500', textClass: 'text-red-500' },
}

const OrderColumn = ({ row }: { row: Order }) => {
    const router = useRouter()

    const handleView = useCallback(() => {
        router.push(`/creator/monetization/orders`)
    }, [router])

    return (
        <span
            className={`cursor-pointer select-none font-semibold hover:text-primary`}
            onClick={handleView}
        >
            #{row.id}
        </span>
    )
}

const RecentOrder = ({ data = [] }: RecentOrderProps) => {
    const router = useRouter()

    const columns: ColumnDef<Order>[] = useMemo(
        () => [
            {
                accessorKey: 'id',
                header: 'Conversion',
                cell: (props) => <OrderColumn row={props.row.original} />,
            },
            {
                accessorKey: 'status',
                header: 'Status',
                cell: (props) => {
                    const { status } = props.row.original
                    const statusInfo = orderStatusColor[status] || orderStatusColor[0]
                    return (
                        <div className="flex items-center">
                            <Badge
                                className={statusInfo.dotClass}
                            />
                            <span
                                className={`ml-2 rtl:mr-2 capitalize font-semibold ${statusInfo.textClass}`}
                            >
                                {statusInfo.label}
                            </span>
                        </div>
                    )
                },
            },
            {
                accessorKey: 'date',
                header: 'Date',
                cell: (props) => {
                    const row = props.row.original
                    return <span>{row.date}</span>
                },
            },
            { header: 'Customer', accessorKey: 'customer' },
            {
                accessorKey: 'totalAmount',
                header: 'Amount spent',
                cell: (props) => {
                    const { totalAmount } = props.row.original
                    return (
                        <NumericFormat
                            className="heading-text font-bold"
                            displayType="text"
                            value={(
                                Math.round((totalAmount || 0) * 100) / 100
                            ).toFixed(2)}
                            prefix={'$'}
                            thousandSeparator={true}
                        />
                    )
                },
            },
        ],
        [],
    )

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    })

    return (
        <Card>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <h4>Recent Link Conversions</h4>
                <Button
                    size="sm"
                    onClick={() => router.push('/creator/monetization/orders')}
                >
                    View Conversions
                </Button>
            </div>
            <div className="overflow-x-auto">
            <Table>
                <THead>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <Tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => {
                                return (
                                    <Th
                                        key={header.id}
                                        colSpan={header.colSpan}
                                    >
                                        {flexRender(
                                            header.column.columnDef.header,
                                            header.getContext(),
                                        )}
                                    </Th>
                                )
                            })}
                        </Tr>
                    ))}
                </THead>
                <TBody>
                    {table.getRowModel().rows.map((row) => {
                        return (
                            <Tr key={row.id}>
                                {row.getVisibleCells().map((cell) => {
                                    return (
                                        <Td key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext(),
                                            )}
                                        </Td>
                                    )
                                })}
                            </Tr>
                        )
                    })}
                </TBody>
            </Table>
            </div>
        </Card>
    )
}

export default RecentOrder
