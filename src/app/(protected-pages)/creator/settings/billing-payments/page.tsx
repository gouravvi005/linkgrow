'use client'

import Link from 'next/link'
import { Crown, CreditCard, Download } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button } from '@/components/ui'

const invoices = [
    { id: 'INV-2026-12', plan: 'Pro Plan (Monthly)', amount: '$19.00', date: '2026-12-01', status: 'Paid' },
    { id: 'INV-2026-11', plan: 'Pro Plan (Monthly)', amount: '$19.00', date: '2026-11-01', status: 'Paid' },
]

export default function BillingPaymentsSettingsPage() {
    return (
        <Container>
            <div className="flex flex-col gap-6 max-w-4xl">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Settings</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Billing &amp; Payments</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Manage your active subscription plan, payment method, and downloadable invoices.
                    </p>
                </div>

                <AdaptiveCard>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                                <Crown size={22} />
                            </div>
                            <div>
                                <div className="font-bold text-lg">Pro Plan — Active</div>
                                <div className="text-xs text-gray-500">Renews on Jan 1, 2027 • $19/mo</div>
                            </div>
                        </div>
                        <Link href="/pricing">
                            <Button variant="solid">Change Plan</Button>
                        </Link>
                    </div>
                </AdaptiveCard>

                <AdaptiveCard>
                    <h5 className="font-bold mb-3 flex items-center gap-2"><CreditCard size={18} /> Payment Method</h5>
                    <p className="text-sm text-gray-500">Visa ending in •••• 4242 (Expires 08/2029)</p>
                </AdaptiveCard>

                <AdaptiveCard>
                    <h5 className="font-bold mb-4">Invoices</h5>
                    <div className="space-y-2">
                        {invoices.map((inv) => (
                            <div key={inv.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-sm">
                                <div>
                                    <span className="font-mono font-bold mr-2">{inv.id}</span>
                                    <span className="text-gray-500">{inv.plan} • {inv.date}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="font-bold text-primary">{inv.amount}</span>
                                    <Button size="xs" icon={<Download size={12} />}>PDF</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
