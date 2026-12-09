'use client'

import { useState } from 'react'
import { CreditCard, CheckCircle2, ShieldCheck, ArrowUpRight } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Switcher } from '@/components/ui'

const initialTransactions = [
    { id: 'PAY-9041', customer: 'ananya.sharma@gmail.com', item: 'SaaS Landing Page UI Kit', method: 'Razorpay UPI', amount: 49, status: 'Success', date: '2026-12-07' },
    { id: 'PAY-9040', customer: 'marcus.lee@studio.io', item: 'Next.js 15 Deep-Dive Course', method: 'Stripe Card', amount: 79, status: 'Success', date: '2026-12-06' },
    { id: 'PAY-9039', customer: 'elena.v@design.co', item: 'WhatsApp Lead Funnel Playbook', method: 'Stripe Card', amount: 19, status: 'Success', date: '2026-12-05' },
    { id: 'PAY-9038', customer: 'rohan.k@agency.in', item: 'LinkGrow Creator Notion OS', method: 'Razorpay Card', amount: 29, status: 'Pending', date: '2026-12-04' },
]

export default function PaymentsPage() {
    const [stripeEnabled, setStripeEnabled] = useState(true)
    const [razorpayEnabled, setRazorpayEnabled] = useState(true)
    const [upiEnabled, setUpiEnabled] = useState(true)

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Monetization</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Payments &amp; Gateways</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Configure Stripe, Razorpay, and UPI checkout providers and track incoming creator payments.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <AdaptiveCard>
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2 font-bold">
                                <CreditCard size={18} className="text-primary" /> Stripe Checkout
                            </div>
                            <Switcher checked={stripeEnabled} onChange={setStripeEnabled} />
                        </div>
                        <p className="text-xs text-gray-500 mb-3">Global cards, Apple Pay &amp; Google Pay in 135+ currencies.</p>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500">
                            <CheckCircle2 size={14} /> {stripeEnabled ? 'Connected (Live Mode)' : 'Paused'}
                        </span>
                    </AdaptiveCard>

                    <AdaptiveCard>
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2 font-bold">
                                <ShieldCheck size={18} className="text-blue-500" /> Razorpay
                            </div>
                            <Switcher checked={razorpayEnabled} onChange={setRazorpayEnabled} />
                        </div>
                        <p className="text-xs text-gray-500 mb-3">Accept INR cards, netbanking, and recurring subscriptions.</p>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500">
                            <CheckCircle2 size={14} /> {razorpayEnabled ? 'Connected' : 'Paused'}
                        </span>
                    </AdaptiveCard>

                    <AdaptiveCard>
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2 font-bold">
                                <ArrowUpRight size={18} className="text-purple-500" /> Instant UPI
                            </div>
                            <Switcher checked={upiEnabled} onChange={setUpiEnabled} />
                        </div>
                        <p className="text-xs text-gray-500 mb-3">Zero-friction UPI QR &amp; intent payments for mobile buyers.</p>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500">
                            <CheckCircle2 size={14} /> {upiEnabled ? 'Active' : 'Paused'}
                        </span>
                    </AdaptiveCard>
                </div>

                <AdaptiveCard>
                    <div className="flex items-center justify-between mb-4">
                        <h5 className="font-bold">Recent Payment Transactions</h5>
                        <Button size="xs">Export CSV</Button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-gray-200 dark:border-gray-700 text-xs uppercase text-gray-500">
                                    <th className="py-3 px-2">ID</th>
                                    <th className="py-3 px-2">Customer</th>
                                    <th className="py-3 px-2">Item</th>
                                    <th className="py-3 px-2">Method</th>
                                    <th className="py-3 px-2">Amount</th>
                                    <th className="py-3 px-2">Status</th>
                                    <th className="py-3 px-2">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {initialTransactions.map((tx) => (
                                    <tr key={tx.id} className="border-b border-gray-100 dark:border-gray-800">
                                        <td className="py-3 px-2 font-mono text-xs">{tx.id}</td>
                                        <td className="py-3 px-2">{tx.customer}</td>
                                        <td className="py-3 px-2 font-medium">{tx.item}</td>
                                        <td className="py-3 px-2 text-xs text-gray-500">{tx.method}</td>
                                        <td className="py-3 px-2 font-bold">${tx.amount}</td>
                                        <td className="py-3 px-2">
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${tx.status === 'Success' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                                                {tx.status}
                                            </span>
                                        </td>
                                        <td className="py-3 px-2 text-xs text-gray-500">{tx.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
