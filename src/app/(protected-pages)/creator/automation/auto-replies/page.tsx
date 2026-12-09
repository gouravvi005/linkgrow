'use client'

import { useState } from 'react'
import { initialAutoReplies, AutoReplyRule } from '@/mock-data/automation'
import { MessageCircleReply, Plus, Zap } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input, Switcher } from '@/components/ui'

export default function AutoRepliesPage() {
    const [rules, setRules] = useState<AutoReplyRule[]>(initialAutoReplies)
    const [isAdding, setIsAdding] = useState(false)
    const [keyword, setKeyword] = useState('')
    const [response, setResponse] = useState('')

    const handleAdd = () => {
        if (!keyword.trim() || !response.trim()) return
        setRules((prev) => [
            {
                id: `reply-${Date.now()}`,
                keyword: keyword.trim().toUpperCase(),
                platform: 'instagram',
                response: response.trim(),
                isActive: true,
                triggerCount: 0,
            },
            ...prev,
        ])
        setKeyword('')
        setResponse('')
        setIsAdding(false)
    }

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <span className="text-xs font-bold tracking-wider text-primary uppercase">Automation</span>
                        <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Auto Replies</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Automatically reply to Instagram DMs and social inquiries when followers message a keyword.
                        </p>
                    </div>
                    <Button variant="solid" onClick={() => setIsAdding(!isAdding)} icon={<Plus size={16} />}>
                        Add Keyword Rule
                    </Button>
                </div>

                {isAdding && (
                    <AdaptiveCard>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Keyword (e.g. LINK)" />
                            <Input value={response} onChange={(e) => setResponse(e.target.value)} placeholder="Auto-reply message..." />
                            <div className="flex gap-2">
                                <Button variant="solid" onClick={handleAdd}>Save Rule</Button>
                                <Button onClick={() => setIsAdding(false)}>Cancel</Button>
                            </div>
                        </div>
                    </AdaptiveCard>
                )}

                <div className="space-y-4">
                    {rules.map((rule) => (
                        <AdaptiveCard key={rule.id}>
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <MessageCircleReply size={16} className="text-primary" />
                                        <span className="font-mono font-bold text-sm px-2.5 py-0.5 rounded bg-primary/10 text-primary">
                                            {rule.keyword}
                                        </span>
                                        <span className="text-xs uppercase text-gray-400 font-semibold">{rule.platform}</span>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{rule.response}</p>
                                    <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                                        <Zap size={12} className="text-primary" /> Triggered {rule.triggerCount} times
                                    </p>
                                </div>
                                <Switcher
                                    checked={rule.isActive}
                                    onChange={() =>
                                        setRules((prev) =>
                                            prev.map((r) => (r.id === rule.id ? { ...r, isActive: !r.isActive } : r)),
                                        )
                                    }
                                />
                            </div>
                        </AdaptiveCard>
                    ))}
                </div>
            </div>
        </Container>
    )
}
