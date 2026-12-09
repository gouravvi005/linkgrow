'use client'

import { useState } from 'react'
import { Rocket, TrendingUp, Share2, Sparkles } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Switcher } from '@/components/ui'

const growthBoosters = [
    { id: 'amp-1', title: 'Priority Link Spotlight', desc: 'Highlight your primary offer with a subtle pulse animation on your bio page.', active: true, lift: '+24% CTR' },
    { id: 'amp-2', title: 'Exit-Intent Lead Capture', desc: 'Show a clean opt-in drawer when visitors scroll past your links.', active: true, lift: '+18% Leads' },
    { id: 'amp-3', title: 'Cross-Platform Deep Linking', desc: 'Open YouTube, Spotify & Instagram directly inside native apps instead of in-app browsers.', active: false, lift: '+31% Retention' },
]

export default function AmplifyPage() {
    const [boosters, setBoosters] = useState(growthBoosters)

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Growth Engine</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Amplify</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Activate conversion boosters, deep links, and traffic amplification tools for your LinkGrow pages.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Conversion Lift</span>
                                <h3 className="font-extrabold mt-1 text-primary">+38.4%</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500"><TrendingUp size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Active Boosters</span>
                                <h3 className="font-extrabold mt-1">{boosters.filter((b) => b.active).length}</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-blue-500/10 text-blue-500"><Rocket size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Referral Traffic</span>
                                <h3 className="font-extrabold mt-1">4,920</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-purple-500/10 text-purple-500"><Share2 size={20} /></span>
                        </div>
                    </AdaptiveCard>
                </div>

                <div className="space-y-4">
                    {boosters.map((b) => (
                        <AdaptiveCard key={b.id}>
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2 font-bold">
                                        <Sparkles size={16} className="text-primary" />
                                        {b.title}
                                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500">
                                            {b.lift}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-500 mt-1">{b.desc}</p>
                                </div>
                                <Switcher
                                    checked={b.active}
                                    onChange={() =>
                                        setBoosters((prev) =>
                                            prev.map((item) => (item.id === b.id ? { ...item, active: !item.active } : item)),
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
