'use client'

import { useState } from 'react'
import { FileText, Copy, Check } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button } from '@/components/ui'

const templates = [
    { id: 'tpl-1', name: 'Welcome & Freebie Delivery', category: 'Onboarding', preview: 'Hey {{first_name}}, thanks for grabbing the Creator Growth Kit! Download your copy inside.' },
    { id: 'tpl-2', name: 'Course Launch Countdown', category: 'Launch', preview: 'Doors close in 24 hours! Join 400+ creators scaling with our step-by-step system.' },
    { id: 'tpl-3', name: 'Weekly Creator Digest', category: 'Newsletter', preview: '3 high-converting bio link layouts + 1 WhatsApp automation trick you can copy today.' },
    { id: 'tpl-4', name: 'Abandoned Cart Nudge', category: 'Sales', preview: 'Still thinking about {{product_name}}? Use LAUNCH30 at checkout for 30% off.' },
]

export default function EmailTemplatesPage() {
    const [copiedId, setCopiedId] = useState<string | null>(null)

    const copyTemplate = (id: string, text: string) => {
        navigator.clipboard?.writeText(text)
        setCopiedId(id)
        setTimeout(() => setCopiedId(null), 1500)
    }

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Email Marketing</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Email Templates</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Pre-written, high-converting creator email templates ready to customize and send.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {templates.map((tpl) => (
                        <AdaptiveCard key={tpl.id}>
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2 font-bold">
                                    <FileText size={16} className="text-primary" /> {tpl.name}
                                </div>
                                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                                    {tpl.category}
                                </span>
                            </div>
                            <p className="text-sm text-gray-500 mb-4">{tpl.preview}</p>
                            <Button
                                size="xs"
                                icon={copiedId === tpl.id ? <Check size={13} /> : <Copy size={13} />}
                                onClick={() => copyTemplate(tpl.id, tpl.preview)}
                            >
                                {copiedId === tpl.id ? 'Copied Snippet' : 'Copy Template'}
                            </Button>
                        </AdaptiveCard>
                    ))}
                </div>
            </div>
        </Container>
    )
}
