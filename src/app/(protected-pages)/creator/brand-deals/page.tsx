'use client'

import { useState } from 'react'
import { Briefcase, Plus, DollarSign, Calendar, CheckCircle2 } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input } from '@/components/ui'

interface BrandDeal {
    id: string
    brand: string
    deliverable: string
    budget: number
    stage: 'Pitching' | 'Negotiating' | 'Active' | 'Completed'
    dueDate: string
}

const initialDeals: BrandDeal[] = [
    { id: 'deal-1', brand: 'Vercel', deliverable: '1 YouTube Integration + Bio Spotlight', budget: 3500, stage: 'Active', dueDate: '2026-12-18' },
    { id: 'deal-2', brand: 'Notion', deliverable: '2 Instagram Reels + Newsletter Feature', budget: 2200, stage: 'Negotiating', dueDate: '2026-12-24' },
    { id: 'deal-3', brand: 'Figma', deliverable: 'Dedicated Tutorial Video', budget: 4800, stage: 'Completed', dueDate: '2026-11-30' },
    { id: 'deal-4', brand: 'Raycast', deliverable: 'X Thread + Bio Link Placement', budget: 1200, stage: 'Pitching', dueDate: '2026-12-29' },
]

export default function BrandDealsPage() {
    const [deals, setDeals] = useState<BrandDeal[]>(initialDeals)
    const [isAdding, setIsAdding] = useState(false)
    const [brand, setBrand] = useState('')
    const [deliverable, setDeliverable] = useState('')
    const [budget, setBudget] = useState('1500')

    const handleAdd = () => {
        if (!brand.trim() || !deliverable.trim()) return
        setDeals((prev) => [
            {
                id: `deal-${Date.now()}`,
                brand: brand.trim(),
                deliverable: deliverable.trim(),
                budget: parseFloat(budget) || 0,
                stage: 'Pitching',
                dueDate: '2026-12-30',
            },
            ...prev,
        ])
        setBrand('')
        setDeliverable('')
        setIsAdding(false)
    }

    const pipelineValue = deals.reduce((s, d) => s + d.budget, 0)

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <span className="text-xs font-bold tracking-wider text-primary uppercase">Partnerships</span>
                        <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Brand Deals</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Manage sponsorship pitches, deliverables, deadlines, and brand payouts in one pipeline.
                        </p>
                    </div>
                    <Button variant="solid" onClick={() => setIsAdding(!isAdding)} icon={<Plus size={16} />}>
                        Add Brand Deal
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Pipeline Value</span>
                                <h3 className="font-extrabold mt-1">${pipelineValue.toLocaleString()}</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500"><DollarSign size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Active Campaigns</span>
                                <h3 className="font-extrabold mt-1">{deals.filter((d) => d.stage === 'Active').length}</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-blue-500/10 text-blue-500"><Briefcase size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Completed Deals</span>
                                <h3 className="font-extrabold mt-1">{deals.filter((d) => d.stage === 'Completed').length}</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-purple-500/10 text-purple-500"><CheckCircle2 size={20} /></span>
                        </div>
                    </AdaptiveCard>
                </div>

                {isAdding && (
                    <AdaptiveCard>
                        <h5 className="font-bold mb-4">Add New Sponsorship</h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Brand name (e.g. Linear)" />
                            <Input value={deliverable} onChange={(e) => setDeliverable(e.target.value)} placeholder="Deliverables" />
                            <Input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="Budget ($)" />
                        </div>
                        <div className="flex gap-2 mt-4">
                            <Button variant="solid" onClick={handleAdd}>Save Deal</Button>
                            <Button onClick={() => setIsAdding(false)}>Cancel</Button>
                        </div>
                    </AdaptiveCard>
                )}

                <div className="space-y-3">
                    {deals.map((deal) => (
                        <AdaptiveCard key={deal.id}>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h5 className="font-bold">{deal.brand}</h5>
                                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                                            {deal.stage}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-500 mt-1">{deal.deliverable}</p>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className="text-xs text-gray-500 flex items-center gap-1">
                                        <Calendar size={14} /> Due {deal.dueDate}
                                    </span>
                                    <span className="text-lg font-extrabold text-primary">${deal.budget.toLocaleString()}</span>
                                </div>
                            </div>
                        </AdaptiveCard>
                    ))}
                </div>
            </div>
        </Container>
    )
}
