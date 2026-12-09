'use client'

import { useState } from 'react'
import { Gift, Copy, Check, Users, DollarSign } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input } from '@/components/ui'

export default function ReferFriendPage() {
    const [copied, setCopied] = useState(false)
    const referralUrl = 'https://linkgrow.io/r/gourav20'

    const handleCopy = () => {
        navigator.clipboard?.writeText(referralUrl)
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
    }

    return (
        <Container>
            <div className="flex flex-col gap-6 max-w-4xl">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Partner Program</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Refer a Friend</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Invite creators to LinkGrow and earn 25% recurring commission for 12 months on every Pro signup.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Invited Creators</span>
                                <h3 className="font-extrabold mt-1">14</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500"><Users size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Paid Conversions</span>
                                <h3 className="font-extrabold mt-1">6</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-blue-500/10 text-blue-500"><Gift size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Rewards Earned</span>
                                <h3 className="font-extrabold mt-1 text-primary">$342</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-purple-500/10 text-purple-500"><DollarSign size={20} /></span>
                        </div>
                    </AdaptiveCard>
                </div>

                <AdaptiveCard>
                    <h5 className="font-bold mb-3">Your Referral Link</h5>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <Input readOnly value={referralUrl} />
                        <Button
                            variant="solid"
                            icon={copied ? <Check size={15} /> : <Copy size={15} />}
                            onClick={handleCopy}
                        >
                            {copied ? 'Copied Link' : 'Copy Referral Link'}
                        </Button>
                    </div>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
