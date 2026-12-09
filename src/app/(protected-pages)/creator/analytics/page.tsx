'use client'

import { BarChart3, MousePointerClick, Globe, Smartphone } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'

const topLinks = [
    { title: '🚀 Free SaaS Starter Kit', clicks: 1842, ctr: '34.2%' },
    { title: '💬 Chat on WhatsApp (Pro Inquiry)', clicks: 1290, ctr: '26.8%' },
    { title: '📚 Next.js 15 Full-Stack Course', clicks: 940, ctr: '19.4%' },
    { title: '🎨 Tailwind UI Design System', clicks: 615, ctr: '14.1%' },
]

const countries = [
    { name: 'United States', share: 38 },
    { name: 'India', share: 29 },
    { name: 'United Kingdom', share: 14 },
    { name: 'Germany', share: 10 },
    { name: 'Canada', share: 9 },
]

export default function CreatorAnalyticsPage() {
    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Insights</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Creator Analytics</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Monitor page views, link clicks, top geographies, and device breakdown across your bio pages.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Page Views</span>
                                <h3 className="font-extrabold mt-1">18,420</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500"><BarChart3 size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Total Clicks</span>
                                <h3 className="font-extrabold mt-1">6,840</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-blue-500/10 text-blue-500"><MousePointerClick size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Top Country</span>
                                <h3 className="font-extrabold mt-1">USA (38%)</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-purple-500/10 text-purple-500"><Globe size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Mobile Traffic</span>
                                <h3 className="font-extrabold mt-1">82.4%</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-amber-500/10 text-amber-500"><Smartphone size={20} /></span>
                        </div>
                    </AdaptiveCard>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <AdaptiveCard>
                        <h5 className="font-bold mb-4">Top Performing Links</h5>
                        <div className="space-y-3">
                            {topLinks.map((link) => (
                                <div key={link.title} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-sm">
                                    <span className="font-semibold">{link.title}</span>
                                    <span className="text-xs font-bold text-primary">{link.clicks.toLocaleString()} clicks ({link.ctr})</span>
                                </div>
                            ))}
                        </div>
                    </AdaptiveCard>

                    <AdaptiveCard>
                        <h5 className="font-bold mb-4">Audience by Country</h5>
                        <div className="space-y-3">
                            {countries.map((c) => (
                                <div key={c.name} className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium">{c.name}</span>
                                        <span className="font-bold text-primary">{c.share}%</span>
                                    </div>
                                    <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                                        <div className="h-full rounded-full bg-primary" style={{ width: `${c.share}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </AdaptiveCard>
                </div>
            </div>
        </Container>
    )
}
