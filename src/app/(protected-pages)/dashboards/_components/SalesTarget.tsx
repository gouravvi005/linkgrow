'use client'

import { useState } from 'react'
import Card from '@/components/ui/Card'
import Progress from '@/components/ui/Progress'
import Select from '@/components/ui/Select'
import AbbreviateNumber from '@/components/shared/AbbreviateNumber'
import { options } from '../constants'
import type { SalesTargetData, Period } from '../types'

type SalesTargetProps = {
    data?: SalesTargetData
}

const periodLabel: Record<Period, string> = {
    thisMonth: 'month',
    thisWeek: 'week',
    thisYear: 'year',
}

const SalesTarget = ({ data }: SalesTargetProps) => {
    const [selectedPeriod, setSelectedPeriod] = useState<Period>('thisMonth')

    if (!data || !data[selectedPeriod]) return null

    const currentPeriod = data[selectedPeriod]

    return (
        <Card>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h4>Monthly Conversion Goal</h4>
                <Select
                    instanceId="sales-tartget-period"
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
            <div className="flex items-center justify-between mt-8">
                <div className="flex flex-col">
                    <h2>
                        <AbbreviateNumber
                            value={currentPeriod.achieved || 0}
                        />
                        <span className="opacity-60 text-base font-bold">
                            {' / '}
                            <AbbreviateNumber
                                value={currentPeriod.target || 0}
                            />{' '}
                            Leads
                        </span>
                    </h2>
                    <div className="mt-1">
                        Made this {periodLabel[selectedPeriod]}
                    </div>
                </div>
                <div>
                    <Progress
                        percent={currentPeriod.percentage || 0}
                        width={80}
                        variant="circle"
                        strokeWidth={8}
                    />
                </div>
            </div>
        </Card>
    )
}

export default SalesTarget
