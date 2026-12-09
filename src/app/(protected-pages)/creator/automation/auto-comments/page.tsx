'use client'

import { useState } from 'react'
import { initialAutoComments, AutoCommentRule } from '@/mock-data/automation'
import { MessageSquareCode, Plus } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input, Switcher } from '@/components/ui'

export default function AutoCommentsPage() {
    const [rules, setRules] = useState<AutoCommentRule[]>(initialAutoComments)
    const [isAdding, setIsAdding] = useState(false)
    const [keyword, setKeyword] = useState('')
    const [response, setResponse] = useState('')

    const handleAdd = () => {
        if (!keyword.trim() || !response.trim()) return
        setRules((prev) => [
            {
                id: `comment-${Date.now()}`,
                triggerKeyword: keyword.trim().toLowerCase(),
                response: response.trim(),
                isActive: true,
                commentCount: 0,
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
                        <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Auto Comments</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Reply automatically to post comments containing trigger words and route fans to your bio link.
                        </p>
                    </div>
                    <Button variant="solid" onClick={() => setIsAdding(!isAdding)} icon={<Plus size={16} />}>
                        Add Comment Rule
                    </Button>
                </div>

                {isAdding && (
                    <AdaptiveCard>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Trigger word (e.g. guide)" />
                            <Input value={response} onChange={(e) => setResponse(e.target.value)} placeholder="Public comment reply..." />
                            <div className="flex gap-2">
                                <Button variant="solid" onClick={handleAdd}>Save</Button>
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
                                    <div className="flex items-center gap-2 font-bold">
                                        <MessageSquareCode size={16} className="text-primary" />
                                        Trigger: <span className="text-primary">&quot;{rule.triggerKeyword}&quot;</span>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{rule.response}</p>
                                    <p className="text-xs text-gray-400 mt-2">{rule.commentCount} automated replies posted</p>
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
