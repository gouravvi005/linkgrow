'use client'

import { Coins, Sparkles, MessageSquare } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button } from '@/components/ui'

export default function CreditsSettingsPage() {
    return (
        <Container>
            <div className="flex flex-col gap-6 max-w-4xl">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Settings</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Credits &amp; Usage</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Track monthly AI generation credits and WhatsApp messaging quota.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">AI Credits Left</span>
                                <h3 className="font-extrabold mt-1 text-primary">4,250 / 5,000</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500"><Sparkles size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">WhatsApp Quota</span>
                                <h3 className="font-extrabold mt-1">1,820 / 2,500</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-blue-500/10 text-blue-500"><MessageSquare size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Bonus Credits</span>
                                <h3 className="font-extrabold mt-1">500</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-amber-500/10 text-amber-500"><Coins size={20} /></span>
                        </div>
                    </AdaptiveCard>
                </div>

                <AdaptiveCard>
                    <div className="flex items-center justify-between">
                        <div>
                            <h5 className="font-bold">Need More Volume?</h5>
                            <p className="text-xs text-gray-500 mt-1">Top up AI &amp; WhatsApp credits anytime without changing your base plan.</p>
                        </div>
                        <Button variant="solid">Top Up Credits</Button>
                    </div>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
