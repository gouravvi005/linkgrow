'use client'

import { useState } from 'react'
import { Package, Plus, DollarSign, Download, Eye, Tag } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input } from '@/components/ui'

interface DigitalProduct {
    id: string
    name: string
    category: string
    price: number
    sales: number
    status: 'published' | 'draft'
}

const initialProducts: DigitalProduct[] = [
    { id: 'prod-1', name: 'LinkGrow Creator Notion OS', category: 'Template', price: 29, sales: 184, status: 'published' },
    { id: 'prod-2', name: 'SaaS Landing Page UI Kit (Figma + Tailwind)', category: 'UI Kit', price: 49, sales: 96, status: 'published' },
    { id: 'prod-3', name: 'WhatsApp Lead Funnel Playbook PDF', category: 'eBook', price: 19, sales: 243, status: 'published' },
    { id: 'prod-4', name: '2026 Reel Hook & Script Swipe File', category: 'Guide', price: 15, sales: 0, status: 'draft' },
]

export default function DigitalProductsPage() {
    const [products, setProducts] = useState<DigitalProduct[]>(initialProducts)
    const [isAdding, setIsAdding] = useState(false)
    const [name, setName] = useState('')
    const [category, setCategory] = useState('Template')
    const [price, setPrice] = useState('29')

    const handleAdd = () => {
        if (!name.trim()) return
        setProducts((prev) => [
            {
                id: `prod-${Date.now()}`,
                name: name.trim(),
                category,
                price: parseFloat(price) || 0,
                sales: 0,
                status: 'published',
            },
            ...prev,
        ])
        setName('')
        setIsAdding(false)
    }

    const totalRevenue = products.reduce((sum, p) => sum + p.price * p.sales, 0)
    const totalSales = products.reduce((sum, p) => sum + p.sales, 0)

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <span className="text-xs font-bold tracking-wider text-primary uppercase">Monetization</span>
                        <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Digital Products</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            Sell templates, eBooks, presets, and downloadable assets directly from your LinkGrow page.
                        </p>
                    </div>
                    <Button variant="solid" onClick={() => setIsAdding(!isAdding)} icon={<Plus size={16} />}>
                        Add Product
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Product Revenue</span>
                                <h3 className="font-extrabold mt-1">${totalRevenue.toLocaleString()}</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500"><DollarSign size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Total Downloads</span>
                                <h3 className="font-extrabold mt-1">{totalSales}</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-blue-500/10 text-blue-500"><Download size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Active Products</span>
                                <h3 className="font-extrabold mt-1">{products.filter((p) => p.status === 'published').length}</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-purple-500/10 text-purple-500"><Package size={20} /></span>
                        </div>
                    </AdaptiveCard>
                </div>

                {isAdding && (
                    <AdaptiveCard>
                        <h5 className="font-bold mb-4">New Digital Product</h5>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                            <div className="md:col-span-2">
                                <label className="text-xs font-semibold text-gray-500 block mb-1">Product Name</label>
                                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Creator Growth Checklist" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 block mb-1">Category</label>
                                <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Template" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 block mb-1">Price ($)</label>
                                <Input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
                            </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                            <Button variant="solid" onClick={handleAdd}>Save Product</Button>
                            <Button onClick={() => setIsAdding(false)}>Cancel</Button>
                        </div>
                    </AdaptiveCard>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {products.map((product) => (
                        <AdaptiveCard key={product.id}>
                            <div className="flex items-start justify-between gap-4">
                                <div className="space-y-2">
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                                        <Tag size={12} /> {product.category}
                                    </span>
                                    <h5 className="font-bold text-gray-900 dark:text-gray-100">{product.name}</h5>
                                    <p className="text-xs text-gray-500">
                                        {product.sales} sales • ${(product.price * product.sales).toLocaleString()} earned
                                    </p>
                                </div>
                                <div className="text-right">
                                    <div className="text-xl font-extrabold text-primary">${product.price}</div>
                                    <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-bold uppercase ${product.status === 'published' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-gray-200 text-gray-600'}`}>
                                        {product.status}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                                <Button
                                    size="xs"
                                    onClick={() =>
                                        setProducts((prev) =>
                                            prev.map((p) =>
                                                p.id === product.id
                                                    ? { ...p, status: p.status === 'published' ? 'draft' : 'published' }
                                                    : p,
                                            ),
                                        )
                                    }
                                >
                                    {product.status === 'published' ? 'Unpublish' : 'Publish'}
                                </Button>
                                <Button size="xs" icon={<Eye size={13} />}>Preview</Button>
                            </div>
                        </AdaptiveCard>
                    ))}
                </div>
            </div>
        </Container>
    )
}
