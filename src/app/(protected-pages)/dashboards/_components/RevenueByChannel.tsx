'use client'

import { useState } from 'react'
import Card from '@/components/ui/Card'
import Select from '@/components/ui/Select'
import AbbreviateNumber from '@/components/shared/AbbreviateNumber'
import classNames from '@/utils/classNames'
import { options } from '../constants'
import {
    TbShoppingCart,
    TbBuildingStore,
    TbDeviceMobileMessage,
} from 'react-icons/tb'
import type { ChannelRevenue, Period } from '../types'
import type { ReactNode } from 'react'

type RevenueByChannelProps = {
    data?: ChannelRevenue
}

const DisplayColumn = ({
    icon,
    label,
    value,
    iconClass,
}: {
    icon: ReactNode
    label: string
    value: number
    iconClass: string
}) => {
    return (
        <div className={classNames('flex flex-col items-center gap-5')}>
            <div
                className={classNames(
                    'rounded-full flex items-center justify-center h-12 w-12 text-xl text-gray-900',
                    iconClass,
                )}
            >
                {icon}
            </div>
            <div className="text-center">
                <h6 className="font-bold mb-1">
                    {'$'}
                    <AbbreviateNumber value={value || 0} />
                </h6>
                <div className="text-center text-xs">{label}</div>
            </div>
        </div>
    )
}

const Bar = ({
    percent,
    className,
}: {
    percent: number
    className?: string
}) => {
    return (
        <div className="flex-1" style={{ width: `${percent}%` }}>
            <div className={classNames('h-1.5 rounded-full', className)} />
            <div className="font-bold heading-text mt-1">{percent}%</div>
        </div>
    )
}

const RevenueByChannel = ({ data }: RevenueByChannelProps) => {
    const [selectedPeriod, setSelectedPeriod] = useState<Period>('thisMonth')

    if (!data || !data[selectedPeriod]) return null

    const currentPeriod = data[selectedPeriod]

    return (
        <Card>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h4>Revenue by Growth Channel</h4>
                <Select
                    instanceId="channel-revenue-period"
                    className="w-[120px]"
                    size="sm"
                    placeholder="Select period"
                    value={options.filter(
                        (option) => option.value === selectedPeriod,
                    )}
                    options={options}
                    isSearchable={false}
                    onChange={(option) => {
                        if (option?.value) {
                            setSelectedPeriod(option?.value)
                        }
                    }}
                />
            </div>
            <div className="mt-8">
                <div className="flex items-center gap-3">
                    <h2>{currentPeriod.growShrink}%</h2>
                    <div className="font-nor leading-5">
                        <div>Growth</div>
                        <div>Rate</div>
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-1 mt-6">
                <Bar
                    percent={currentPeriod.percentage.onlineStore}
                    className="bg-emerald-500 dark:opacity-85"
                />
                <Bar
                    percent={currentPeriod.percentage.physicalStore}
                    className="bg-lime-400 dark:opacity-85"
                />
                <Bar
                    percent={currentPeriod.percentage.socialMedia}
                    className="bg-teal-500 dark:opacity-85"
                />
            </div>
            <div className="bg-emerald-50/55 dark:bg-emerald-950/25 border border-emerald-900/10 dark:border-emerald-500/15 rounded-2xl p-3 sm:p-4 mt-8">
                <div className="grid grid-cols-3 gap-2">
                    <DisplayColumn
                        icon={<TbShoppingCart />}
                        label="Bio Page"
                        value={
                            currentPeriod.value /
                            (currentPeriod.percentage.onlineStore || 1)
                        }
                        iconClass="bg-emerald-200 dark:opacity-85"
                    />
                    <DisplayColumn
                        icon={<TbBuildingStore />}
                        label="WhatsApp"
                        value={
                            currentPeriod.value /
                            (currentPeriod.percentage.physicalStore || 1)
                        }
                        iconClass="bg-lime-200 dark:opacity-85"
                    />
                    <DisplayColumn
                        icon={<TbDeviceMobileMessage />}
                        label="Social Direct"
                        value={
                            currentPeriod.value /
                            (currentPeriod.percentage.socialMedia || 1)
                        }
                        iconClass="bg-teal-200 dark:opacity-85"
                    />
                </div>
            </div>
        </Card>
    )
}

export default RevenueByChannel
