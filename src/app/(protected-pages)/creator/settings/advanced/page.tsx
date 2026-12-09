'use client'

import { useState } from 'react'
import { Key, Webhook, Copy, Check } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input } from '@/components/ui'

export default function AdvancedSettingsPage() {
    const [copied, setCopied] = useState(false)
    const [webhookUrl, setWebhookUrl] = useState('https://api.yourapp.com/webhooks/linkgrow')
    const [saved, setSaved] = useState(false)
    const apiKey = 'lg_live_••••••••••••••••8f42'

    return (
        <Container>
            <div className="flex flex-col gap-6 max-w-3xl">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Settings</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Advanced Settings</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Manage workspace API keys, outbound webhooks, and developer integrations.
                    </p>
                </div>

                <AdaptiveCard>
                    <h5 className="font-bold mb-3 flex items-center gap-2"><Key size={18} className="text-primary" /> API Key</h5>
                    <div className="flex gap-2">
                        <Input readOnly value={apiKey} />
                        <Button
                            icon={copied ? <Check size={14} /> : <Copy size={14} />}
                            onClick={() => {
                                navigator.clipboard?.writeText(apiKey)
                                setCopied(true)
                                setTimeout(() => setCopied(false), 1500)
                            }}
                        >
                            {copied ? 'Copied' : 'Copy'}
                        </Button>
                    </div>
                </AdaptiveCard>

                <AdaptiveCard>
                    <h5 className="font-bold mb-3 flex items-center gap-2"><Webhook size={18} className="text-primary" /> Outbound Webhook</h5>
                    <div className="flex gap-2">
                        <Input value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} />
                        <Button variant="solid" onClick={() => setSaved(true)}>
                            {saved ? 'Saved ✓' : 'Update'}
                        </Button>
                    </div>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
