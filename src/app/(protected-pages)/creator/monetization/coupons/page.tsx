'use client'

import { useState } from 'react'
import { initialCoupons, Coupon } from '@/mock-data/monetization'
import { Ticket, Plus, Copy, Check } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input, Switcher } from '@/components/ui'

export default function CouponsPage() {
    const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons)
    const [isCreating, setIsCreating] = useState(false)
    const [code, setCode] = useState('')
    const [value, setValue] = useState('20')
    const [copiedCode, setCopiedCode] = useState<string | null>(null)

    const handleCreate = () => {
        if (!code.trim()) return
        setCoupons((prev) => [
            {
                code: code.trim().toUpperCase(),
                discountType: 'percentage',
                discountValue: parseInt(value, 10) || 10,
                isActive: true,
                usedCount: 0,
                maxUses: 100,
            },
            ...prev,
        ])
        setCode('')
        setIsCreating(false)
    }

    const handleCopy = (couponCode: string) => {
        navigator.clipboard?.writeText(couponCode)
        setCopiedCode(couponCode)
        setTimeout(() => setCopiedCode(null), 1500)
    }

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <span className="text-xs font-bold tracking-wider text-primary uppercase">Monetization</span>
                        <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Discount Coupons</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Create promotional codes to boost conversions on your digital products and courses.
                        </p>
                    </div>
                    <Button variant="solid" onClick={() => setIsCreating(!isCreating)} icon={<Plus size={16} />}>
                        Create Coupon
                    </Button>
                </div>

                {isCreating && (
                    <AdaptiveCard>
                        <h5 className="font-bold mb-4">New Promo Code</h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                            <div>
                                <label className="text-xs font-semibold text-gray-500 block mb-1">Coupon Code</label>
                                <Input value={code} onChange={(e) => setCode(e.target.value)} placeholder="GROW25" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 block mb-1">Discount (%)</label>
                                <Input type="number" value={value} onChange={(e) => setValue(e.target.value)} />
                            </div>
                            <div className="flex gap-2">
                                <Button variant="solid" onClick={handleCreate}>Save</Button>
                                <Button onClick={() => setIsCreating(false)}>Cancel</Button>
                            </div>
                        </div>
                    </AdaptiveCard>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {coupons.map((c) => (
                        <AdaptiveCard key={c.code}>
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2 font-mono font-extrabold text-lg text-primary">
                                    <Ticket size={18} /> {c.code}
                                </div>
                                <Switcher
                                    checked={c.isActive}
                                    onChange={() =>
                                        setCoupons((prev) =>
                                            prev.map((item) =>
                                                item.code === c.code ? { ...item, isActive: !item.isActive } : item,
                                            ),
                                        )
                                    }
                                />
                            </div>
                            <p className="text-sm font-semibold">
                                {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `$${c.discountValue} OFF`}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                Used {c.usedCount}{c.maxUses ? ` / ${c.maxUses}` : ''} times
                            </p>
                            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
                                <Button
                                    size="xs"
                                    icon={copiedCode === c.code ? <Check size={13} /> : <Copy size={13} />}
                                    onClick={() => handleCopy(c.code)}
                                >
                                    {copiedCode === c.code ? 'Copied' : 'Copy Code'}
                                </Button>
                            </div>
                        </AdaptiveCard>
                    ))}
                </div>
            </div>
        </Container>
    )
}
