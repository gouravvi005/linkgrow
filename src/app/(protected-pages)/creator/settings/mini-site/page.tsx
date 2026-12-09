'use client'

import { useState } from 'react'
import { Globe, CheckCircle2 } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input, Switcher } from '@/components/ui'

export default function MiniSiteSettingsPage() {
    const [domain, setDomain] = useState('links.yourbrand.com')
    const [seoIndexing, setSeoIndexing] = useState(true)
    const [hideBranding, setHideBranding] = useState(true)
    const [saved, setSaved] = useState(false)

    return (
        <Container>
            <div className="flex flex-col gap-6 max-w-3xl">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Settings</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Mini Site Settings</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Configure custom domain mapping, SEO indexing, and LinkGrow white-label preferences.
                    </p>
                </div>

                <AdaptiveCard>
                    <div className="space-y-5">
                        <div>
                            <label className="text-xs font-semibold text-gray-500 block mb-1">Custom Domain</label>
                            <div className="flex gap-2">
                                <Input value={domain} onChange={(e) => setDomain(e.target.value)} prefix={<Globe size={16} />} />
                                <Button variant="solid" onClick={() => setSaved(true)}>
                                    {saved ? 'Saved ✓' : 'Save'}
                                </Button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
                            <div>
                                <div className="font-semibold text-sm">Allow Search Engine Indexing</div>
                                <div className="text-xs text-gray-500">Let Google index your public LinkGrow bio page.</div>
                            </div>
                            <Switcher checked={seoIndexing} onChange={setSeoIndexing} />
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
                            <div>
                                <div className="font-semibold text-sm">White-Label Mode</div>
                                <div className="text-xs text-gray-500">Remove LinkGrow footer badge from your public page.</div>
                            </div>
                            <Switcher checked={hideBranding} onChange={setHideBranding} />
                        </div>

                        {saved && (
                            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-500">
                                <CheckCircle2 size={14} /> Mini site settings updated.
                            </div>
                        )}
                    </div>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
