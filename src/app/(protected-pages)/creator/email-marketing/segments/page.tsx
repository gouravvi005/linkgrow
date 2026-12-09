'use client'

import { useState } from 'react'
import { Filter, Plus, Users } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input } from '@/components/ui'

const initialSegments = [
    { id: 'seg-1', name: 'Course Buyers', rule: 'Purchased >= 1 Course', count: 396 },
    { id: 'seg-2', name: 'High-Intent Bio Leads', rule: 'Clicked WhatsApp CTA in last 14d', count: 618 },
    { id: 'seg-3', name: 'Newsletter Weekly', rule: 'Opted into Weekly Digest', count: 1420 },
    { id: 'seg-4', name: 'Freebie Downloaders', rule: 'Downloaded Notion OS or PDF', count: 845 },
]

export default function EmailSegmentsPage() {
    const [segments, setSegments] = useState(initialSegments)
    const [isCreating, setIsCreating] = useState(false)
    const [name, setName] = useState('')
    const [rule, setRule] = useState('')

    const handleCreate = () => {
        if (!name.trim()) return
        setSegments((prev) => [
            { id: `seg-${Date.now()}`, name: name.trim(), rule: rule.trim() || 'Custom filter', count: 0 },
            ...prev,
        ])
        setName('')
        setRule('')
        setIsCreating(false)
    }

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <span className="text-xs font-bold tracking-wider text-primary uppercase">Email Marketing</span>
                        <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Audience Segments</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Group contacts dynamically by purchases, link clicks, and lead magnet tags.
                        </p>
                    </div>
                    <Button variant="solid" onClick={() => setIsCreating(!isCreating)} icon={<Plus size={16} />}>
                        New Segment
                    </Button>
                </div>

                {isCreating && (
                    <AdaptiveCard>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Segment name" />
                            <Input value={rule} onChange={(e) => setRule(e.target.value)} placeholder="Condition rule" />
                            <div className="flex gap-2">
                                <Button variant="solid" onClick={handleCreate}>Create</Button>
                                <Button onClick={() => setIsCreating(false)}>Cancel</Button>
                            </div>
                        </div>
                    </AdaptiveCard>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {segments.map((seg) => (
                        <AdaptiveCard key={seg.id}>
                            <div className="flex items-start justify-between">
                                <div>
                                    <div className="flex items-center gap-2 font-bold">
                                        <Filter size={16} className="text-primary" /> {seg.name}
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2">{seg.rule}</p>
                                </div>
                                <div className="text-right">
                                    <div className="flex items-center gap-1 font-extrabold text-lg">
                                        <Users size={16} className="text-primary" /> {seg.count.toLocaleString()}
                                    </div>
                                    <span className="text-[11px] text-gray-400">contacts</span>
                                </div>
                            </div>
                        </AdaptiveCard>
                    ))}
                </div>
            </div>
        </Container>
    )
}
