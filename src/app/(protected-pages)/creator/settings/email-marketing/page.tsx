'use client'

import { useState } from 'react'
import { Mail } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input, Switcher } from '@/components/ui'

export default function EmailMarketingSettingsPage() {
    const [senderName, setSenderName] = useState('LinkGrow Creator')
    const [replyTo, setReplyTo] = useState('hello@linkgrow.io')
    const [doubleOptIn, setDoubleOptIn] = useState(true)
    const [saved, setSaved] = useState(false)

    return (
        <Container>
            <div className="flex flex-col gap-6 max-w-3xl">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Settings</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Email Marketing Settings</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Set default sender identity, reply-to address, and GDPR double opt-in rules.
                    </p>
                </div>

                <AdaptiveCard>
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-semibold text-gray-500 block mb-1">Sender Name</label>
                            <Input value={senderName} onChange={(e) => setSenderName(e.target.value)} prefix={<Mail size={16} />} />
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-gray-500 block mb-1">Reply-To Email</label>
                            <Input value={replyTo} onChange={(e) => setReplyTo(e.target.value)} />
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
                            <div>
                                <div className="font-semibold text-sm">Double Opt-In Confirmation</div>
                                <div className="text-xs text-gray-500">Require new subscribers to verify email before broadcasts.</div>
                            </div>
                            <Switcher checked={doubleOptIn} onChange={setDoubleOptIn} />
                        </div>
                        <Button variant="solid" onClick={() => setSaved(true)}>
                            {saved ? 'Saved ✓' : 'Save Email Settings'}
                        </Button>
                    </div>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
