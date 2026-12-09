'use client'

import { useState } from 'react'
import { Megaphone, Plus, CheckCheck, Send } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input } from '@/components/ui'

const initialBroadcasts = [
    { id: 'bc-1', title: 'Pro Plan Early Access Alert', channel: 'WhatsApp Official API', recipients: 412, delivered: 408, clicked: 146, status: 'Completed' },
    { id: 'bc-2', title: 'Free Notion OS Template Drop', channel: 'WhatsApp Official API', recipients: 845, delivered: 839, clicked: 312, status: 'Completed' },
    { id: 'bc-3', title: 'Live Q&A Reminder (Friday)', channel: 'WhatsApp Official API', recipients: 280, delivered: 0, clicked: 0, status: 'Scheduled' },
]

export default function BroadcastCampaignsPage() {
    const [broadcasts, setBroadcasts] = useState(initialBroadcasts)
    const [isAdding, setIsAdding] = useState(false)
    const [title, setTitle] = useState('')

    const handleAdd = () => {
        if (!title.trim()) return
        setBroadcasts((prev) => [
            {
                id: `bc-${Date.now()}`,
                title: title.trim(),
                channel: 'WhatsApp Official API',
                recipients: 150,
                delivered: 0,
                clicked: 0,
                status: 'Scheduled',
            },
            ...prev,
        ])
        setTitle('')
        setIsAdding(false)
    }

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <span className="text-xs font-bold tracking-wider text-primary uppercase">Automation</span>
                        <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Broadcast Campaigns</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Send compliant opt-in WhatsApp template broadcasts to segmented audience lists.
                        </p>
                    </div>
                    <Button variant="solid" onClick={() => setIsAdding(!isAdding)} icon={<Plus size={16} />}>
                        New Broadcast
                    </Button>
                </div>

                {isAdding && (
                    <AdaptiveCard>
                        <div className="flex flex-col md:flex-row gap-3">
                            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Broadcast campaign title..." />
                            <Button variant="solid" onClick={handleAdd} icon={<Send size={14} />}>Schedule</Button>
                            <Button onClick={() => setIsAdding(false)}>Cancel</Button>
                        </div>
                    </AdaptiveCard>
                )}

                <div className="space-y-3">
                    {broadcasts.map((bc) => (
                        <AdaptiveCard key={bc.id}>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <Megaphone size={16} className="text-primary" />
                                        <h5 className="font-bold">{bc.title}</h5>
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${bc.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-blue-500/10 text-blue-500'}`}>
                                            {bc.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">{bc.channel} • {bc.recipients} opted-in recipients</p>
                                </div>
                                <div className="flex items-center gap-4 text-xs font-semibold">
                                    <span className="flex items-center gap-1 text-emerald-500"><CheckCheck size={14} /> Delivered: {bc.delivered}</span>
                                    <span className="text-primary">Clicks: {bc.clicked}</span>
                                </div>
                            </div>
                        </AdaptiveCard>
                    ))}
                </div>
            </div>
        </Container>
    )
}
