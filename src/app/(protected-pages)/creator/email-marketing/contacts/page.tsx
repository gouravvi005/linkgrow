'use client'

import { useState } from 'react'
import { Users, Plus, Search, Mail, CheckCircle2 } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input } from '@/components/ui'

interface Contact {
    id: string
    name: string
    email: string
    source: string
    tag: string
    joinedAt: string
}

const initialContacts: Contact[] = [
    { id: 'c-1', name: 'Aarav Mehta', email: 'aarav.mehta@gmail.com', source: 'Bio Lead Form', tag: 'VIP', joinedAt: '2026-12-06' },
    { id: 'c-2', name: 'Sofia Chen', email: 'sofia.chen@studio.co', source: 'Free Notion OS', tag: 'Template Lead', joinedAt: '2026-12-05' },
    { id: 'c-3', name: 'Liam Carter', email: 'liam@carter.dev', source: 'Course Waitlist', tag: 'Developer', joinedAt: '2026-12-04' },
    { id: 'c-4', name: 'Priya Nair', email: 'priya.nair@brand.in', source: 'WhatsApp Opt-in', tag: 'Agency', joinedAt: '2026-12-02' },
]

export default function EmailContactsPage() {
    const [contacts, setContacts] = useState<Contact[]>(initialContacts)
    const [search, setSearch] = useState('')
    const [isAdding, setIsAdding] = useState(false)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')

    const filtered = contacts.filter(
        (c) =>
            c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.email.toLowerCase().includes(search.toLowerCase()),
    )

    const handleAdd = () => {
        if (!name.trim() || !email.trim()) return
        setContacts((prev) => [
            {
                id: `c-${Date.now()}`,
                name: name.trim(),
                email: email.trim(),
                source: 'Manual Add',
                tag: 'Subscriber',
                joinedAt: '2026-12-08',
            },
            ...prev,
        ])
        setName('')
        setEmail('')
        setIsAdding(false)
    }

    return (
        <Container>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <span className="text-xs font-bold tracking-wider text-primary uppercase">Email Marketing</span>
                        <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Contacts</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">
                            View, search, and manage subscribers captured from your bio pages and lead magnets.
                        </p>
                    </div>
                    <Button variant="solid" onClick={() => setIsAdding(!isAdding)} icon={<Plus size={16} />}>
                        Add Contact
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Total Subscribers</span>
                                <h3 className="font-extrabold mt-1">{contacts.length}</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500"><Users size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Opt-In Verified</span>
                                <h3 className="font-extrabold mt-1">100%</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-blue-500/10 text-blue-500"><CheckCircle2 size={20} /></span>
                        </div>
                    </AdaptiveCard>
                    <AdaptiveCard>
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-xs text-gray-400 font-bold uppercase">Avg. Open Rate</span>
                                <h3 className="font-extrabold mt-1">48.4%</h3>
                            </div>
                            <span className="p-3 rounded-xl bg-purple-500/10 text-purple-500"><Mail size={20} /></span>
                        </div>
                    </AdaptiveCard>
                </div>

                {isAdding && (
                    <AdaptiveCard>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
                            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" />
                            <div className="flex gap-2">
                                <Button variant="solid" onClick={handleAdd}>Save</Button>
                                <Button onClick={() => setIsAdding(false)}>Cancel</Button>
                            </div>
                        </div>
                    </AdaptiveCard>
                )}

                <AdaptiveCard>
                    <div className="mb-4 max-w-sm">
                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search contacts..."
                            prefix={<Search size={16} />}
                        />
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-gray-200 dark:border-gray-700 text-xs uppercase text-gray-500">
                                    <th className="py-3 px-2">Name</th>
                                    <th className="py-3 px-2">Email</th>
                                    <th className="py-3 px-2">Source</th>
                                    <th className="py-3 px-2">Tag</th>
                                    <th className="py-3 px-2">Joined</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((c) => (
                                    <tr key={c.id} className="border-b border-gray-100 dark:border-gray-800">
                                        <td className="py-3 px-2 font-semibold">{c.name}</td>
                                        <td className="py-3 px-2 text-gray-500">{c.email}</td>
                                        <td className="py-3 px-2 text-xs">{c.source}</td>
                                        <td className="py-3 px-2">
                                            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">{c.tag}</span>
                                        </td>
                                        <td className="py-3 px-2 text-xs text-gray-500">{c.joinedAt}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
