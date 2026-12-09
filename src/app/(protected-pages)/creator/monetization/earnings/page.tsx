'use client'

import { useState } from 'react'
import { initialEarningStats } from '@/mock-data/monetization'
import { DollarSign, Wallet, TrendingUp, ArrowDownToLine, CheckCircle2 } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button } from '@/components/ui'

export default function EarningsPage() {
    const [payoutRequested, setPayoutRequested] = useState(false)

    const totalSales = initialEarningStats.reduce((s, e) => s + e.sales, 0)
    const totalTips = initialEarningStats.reduce((s, e) => s + e.tips, 0)
    const totalAffiliates = initialEarningStats.reduce((s, e) => s + e.affiliates, 0)
    const grandTotal = totalSales + totalTips + totalAffiliates
    const availableBalance = 2480

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <span className="text-xs font-bold tracking-wider text-primary uppercase">Monetization</span>
                        <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Earnings &amp; Payouts</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Track revenue across digital products, courses, tips, and affiliate commissions.
                        </p>
                    </div>
                    <Button
                        variant="solid"
                        icon={payoutRequested ? <CheckCircle2 size={16} /> : <ArrowDownToLine size={16} />}
                        onClick={() => setPayoutRequested(true)}
                    >
                        {payoutRequested ? 'Payout Requested ($2,480)' : 'Withdraw $2,480'}
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Lifetime Earnings</span>
                                <h3 className="font-extrabold mt-1">${grandTotal.toLocaleString()}</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500"><DollarSign size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Available Balance</span>
                                <h3 className="font-extrabold mt-1">${payoutRequested ? '0' : availableBalance.toLocaleString()}</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-blue-500/10 text-blue-500"><Wallet size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Affiliate Share</span>
                                <h3 className="font-extrabold mt-1">${totalAffiliates.toLocaleString()}</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-purple-500/10 text-purple-500"><TrendingUp size={20} /></span>
                        </div>
                    </AdaptiveCard>
                </div>

                <AdaptiveCard>
                    <h5 className="font-bold mb-4">Monthly Revenue Breakdown (Last 6 Months)</h5>
                    <div className="space-y-4">
                        {initialEarningStats.map((row) => {
                            const monthTotal = row.sales + row.tips + row.affiliates
                            const widthPct = Math.min(100, Math.round((monthTotal / 8000) * 100))
                            return (
                                <div key={row.month} className="space-y-1.5">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-bold">{row.month}</span>
                                        <span className="text-gray-500">
                                            Products &amp; Courses: ${row.sales.toLocaleString()} • Tips: ${row.tips} • Affiliates: ${row.affiliates} — <strong className="text-primary">${monthTotal.toLocaleString()}</strong>
                                        </span>
                                    </div>
                                    <div className="h-2.5 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                                        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${widthPct}%` }} />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
