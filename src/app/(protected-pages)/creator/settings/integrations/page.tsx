'use client'

import { useState } from 'react'
import { Plug, CheckCircle2 } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Switcher } from '@/components/ui'

const initialIntegrations = [
    { id: 'int-1', name: 'Meta Pixel', desc: 'Track bio page views and link click conversion events.', connected: true },
    { id: 'int-2', name: 'Google Analytics 4', desc: 'Stream visitor attribution & UTM campaigns to GA4.', connected: true },
    { id: 'int-3', name: 'WhatsApp Business Cloud API', desc: 'Official Meta API for opt-in templates & auto-replies.', connected: true },
    { id: 'int-4', name: 'HubSpot CRM', desc: 'Sync captured bio leads directly into HubSpot contacts.', connected: false },
    { id: 'int-5', name: 'Zapier Webhooks', desc: 'Trigger 5,000+ workflows on new lead or sale events.', connected: false },
]

export default function IntegrationsSettingsPage() {
    const [items, setItems] = useState(initialIntegrations)

    return (
        <Container>
            <div className="flex flex-col gap-6 max-w-4xl">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Settings</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Integrations</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Connect tracking pixels, CRM tools, and official messaging APIs to your workspace.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {items.map((item) => (
                        <AdaptiveCard key={item.id}>
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2 font-bold">
                                        <Plug size={16} className="text-primary" /> {item.name}
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1.5">{item.desc}</p>
                                    {item.connected && (
                                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500 mt-3">
                                            <CheckCircle2 size={13} /> Connected
                                        </span>
                                    )}
                                </div>
                                <Switcher
                                    checked={item.connected}
                                    onChange={() =>
                                        setItems((prev) =>
                                            prev.map((x) => (x.id === item.id ? { ...x, connected: !x.connected } : x)),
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
