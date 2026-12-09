'use client'

import { useState } from 'react'
import { Send, Plus, MailOpen, MousePointerClick } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input } from '@/components/ui'

const initialCampaigns = [
    { id: 'camp-1', subject: 'How I Built a 10k/mo Creator Funnel', segment: 'Newsletter Weekly', sent: 1420, openRate: '52.4%', clickRate: '11.8%', status: 'Sent' },
    { id: 'camp-2', subject: 'Black Friday 30% Off Tailwind UI Kit', segment: 'High-Intent Bio Leads', sent: 618, openRate: '61.2%', clickRate: '18.4%', status: 'Sent' },
    { id: 'camp-3', subject: 'New Module Unlocked: AI Agents in Next.js', segment: 'Course Buyers', sent: 396, openRate: '74.0%', clickRate: '24.5%', status: 'Sent' },
    { id: 'camp-4', subject: '2026 Creator Monetization Roadmap', segment: 'All Contacts', sent: 0, openRate: '-', clickRate: '-', status: 'Draft' },
]

export default function EmailCampaignsPage() {
    const [campaigns, setCampaigns] = useState(initialCampaigns)
    const [isCreating, setIsCreating] = useState(false)
    const [subject, setSubject] = useState('')

    const handleCreate = () => {
        if (!subject.trim()) return
        setCampaigns((prev) => [
            { id: `camp-${Date.now()}`, subject: subject.trim(), segment: 'All Contacts', sent: 0, openRate: '-', clickRate: '-', status: 'Draft' },
            ...prev,
        ])
        setSubject('')
        setIsCreating(false)
    }

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <span className="text-xs font-bold tracking-wider text-primary uppercase">Email Marketing</span>
                        <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Email Campaigns</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Launch newsletters, product launches, and automated follow-up broadcasts.
                        </p>
                    </div>
                    <Button variant="solid" onClick={() => setIsCreating(!isCreating)} icon={<Plus size={16} />}>
                        New Campaign
                    </Button>
                </div>

                {isCreating && (
                    <AdaptiveCard>
                        <div className="flex flex-col md:flex-row gap-3">
                            <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Campaign subject line..." />
                            <Button variant="solid" onClick={handleCreate}>Save Draft</Button>
                            <Button onClick={() => setIsCreating(false)}>Cancel</Button>
                        </div>
                    </AdaptiveCard>
                )}

                <div className="space-y-3">
                    {campaigns.map((camp) => (
                        <AdaptiveCard key={camp.id}>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <Send size={15} className="text-primary" />
                                        <h5 className="font-bold">{camp.subject}</h5>
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${camp.status === 'Sent' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-gray-200 text-gray-600'}`}>
                                            {camp.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">Segment: {camp.segment} • {camp.sent.toLocaleString()} recipients</p>
                                </div>
                                <div className="flex items-center gap-6 text-xs font-semibold">
                                    <span className="flex items-center gap-1"><MailOpen size={14} className="text-blue-500" /> Open: {camp.openRate}</span>
                                    <span className="flex items-center gap-1"><MousePointerClick size={14} className="text-primary" /> Click: {camp.clickRate}</span>
                                </div>
                            </div>
                        </AdaptiveCard>
                    ))}
                </div>
            </div>
        </Container>
    )
}
