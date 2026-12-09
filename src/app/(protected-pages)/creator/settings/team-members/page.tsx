'use client'

import { useState } from 'react'
import { UserPlus, Users } from 'lucide-react'
import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import { Button, Input } from '@/components/ui'

const initialMembers = [
    { id: 'm-1', name: 'Gourav Sharma', email: 'admin@linkgrow.io', role: 'OWNER', status: 'Active' },
    { id: 'm-2', name: 'Riya Kapoor', email: 'riya@linkgrow.io', role: 'ADMIN', status: 'Active' },
    { id: 'm-3', name: 'Dev Patel', email: 'dev@linkgrow.io', role: 'EDITOR', status: 'Invited' },
]

export default function TeamMembersSettingsPage() {
    const [members, setMembers] = useState(initialMembers)
    const [inviteEmail, setInviteEmail] = useState('')

    const handleInvite = () => {
        if (!inviteEmail.trim()) return
        setMembers((prev) => [
            ...prev,
            {
                id: `m-${Date.now()}`,
                name: inviteEmail.split('@')[0],
                email: inviteEmail.trim(),
                role: 'EDITOR',
                status: 'Invited',
            },
        ])
        setInviteEmail('')
    }

    return (
        <Container>
            <div className="flex flex-col gap-6 max-w-4xl">
                <div>
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">Settings</span>
                    <h2 className="font-bold text-gray-900 dark:text-gray-100 mt-1">Team Members</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Invite collaborators and assign workspace roles to manage pages and campaigns.
                    </p>
                </div>

                <AdaptiveCard>
                    <div className="flex flex-col md:flex-row gap-3">
                        <Input
                            value={inviteEmail}
                            onChange={(e) => setInviteEmail(e.target.value)}
                            placeholder="teammate@company.com"
                        />
                        <Button variant="solid" icon={<UserPlus size={15} />} onClick={handleInvite}>
                            Send Invite
                        </Button>
                    </div>
                </AdaptiveCard>

                <AdaptiveCard>
                    <h5 className="font-bold mb-4 flex items-center gap-2"><Users size={18} /> Workspace Members</h5>
                    <div className="space-y-2">
                        {members.map((m) => (
                            <div key={m.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-sm">
                                <div>
                                    <div className="font-semibold">{m.name}</div>
                                    <div className="text-xs text-gray-500">{m.email}</div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-bold">{m.role}</span>
                                    <span className="text-xs text-gray-500">{m.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
