'use client'

import { useState } from 'react'
import { Sparkles, Send, Copy, Check } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input } from '@/components/ui'

const presets = [
    { label: 'Write Bio Headline', prompt: 'Write a punchy creator bio for a SaaS founder & educator' },
    { label: 'WhatsApp Welcome Script', prompt: 'Draft a friendly WhatsApp auto-reply for new lead signups' },
    { label: 'Product Launch Hook', prompt: 'Create 3 Instagram Reel hooks for a Tailwind UI Kit launch' },
]

export default function AiAssistantPage() {
    const [prompt, setPrompt] = useState('')
    const [output, setOutput] = useState(
        '🚀 Helping 50K+ developers ship SaaS products faster with Next.js, Tailwind & AI. Grab my free starter kit or book a 1:1 strategy call below!',
    )
    const [copied, setCopied] = useState(false)

    const generate = (customPrompt?: string) => {
        const text = (customPrompt || prompt).trim()
        if (!text) return
        if (text.toLowerCase().includes('whatsapp')) {
            setOutput(
                'Hey {{name}}! 👋 Thanks for connecting via LinkGrow. Here is your requested resource: https://linkgrow.io/guide — reply "CALL" anytime if you want to book a quick 15-min chat!',
            )
        } else if (text.toLowerCase().includes('hook')) {
            setOutput(
                '1. "Stop coding landing pages from scratch—here is how I ship in 20 minutes."\n2. "The 3-block bio layout that doubled my WhatsApp leads this week."\n3. "Why 90% of creator links lose sales before checkout (and how to fix it)."',
            )
        } else {
            setOutput(
                `✨ Generated for "${text}":\n\nBuilding high-converting digital products & creator funnels. Join 12,000+ subscribers getting weekly templates & growth playbooks.`,
            )
        }
    }

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Automation</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">AI Assistant</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Generate high-converting bio copy, WhatsApp reply scripts, and campaign hooks in seconds.
                    </p>
                </div>

                <AdaptiveCard>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {presets.map((p) => (
                            <Button
                                key={p.label}
                                size="xs"
                                onClick={() => {
                                    setPrompt(p.prompt)
                                    generate(p.prompt)
                                }}
                            >
                                {p.label}
                            </Button>
                        ))}
                    </div>
                    <div className="flex flex-col md:flex-row gap-3">
                        <Input
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Ask AI to write bio copy, product descriptions, or reply scripts..."
                        />
                        <Button variant="solid" icon={<Send size={15} />} onClick={() => generate()}>
                            Generate
                        </Button>
                    </div>
                </AdaptiveCard>

                <AdaptiveCard>
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2 font-bold">
                            <Sparkles size={18} className="text-primary" /> AI Output
                        </div>
                        <Button
                            size="xs"
                            icon={copied ? <Check size={13} /> : <Copy size={13} />}
                            onClick={() => {
                                navigator.clipboard?.writeText(output)
                                setCopied(true)
                                setTimeout(() => setCopied(false), 1500)
                            }}
                        >
                            {copied ? 'Copied' : 'Copy'}
                        </Button>
                    </div>
                    <pre className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-200 font-sans leading-relaxed bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
                        {output}
                    </pre>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
