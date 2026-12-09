'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Link2, Palette, User, Share2 } from 'lucide-react'

const tabs = [
    { label: 'Content', path: '/creator/mini-site/content', icon: Link2 },
    { label: 'Header', path: '/creator/mini-site/header', icon: User },
    { label: 'Social Links', path: '/creator/mini-site/social-links', icon: Share2 },
    { label: 'Theme', path: '/creator/mini-site/theme', icon: Palette },
]

export default function LinkInBioTabs() {
    const pathname = usePathname()

    return (
        <nav
            aria-label="Mini-site sections"
            className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-emerald-50/75 dark:bg-emerald-950/30 border border-emerald-900/10 dark:border-emerald-500/20 mb-2"
        >
            {tabs.map(tab => {
                const isActive = pathname.startsWith(tab.path)
                const Icon = tab.icon
                return (
                    <Link
                        key={tab.path}
                        href={tab.path}
                        className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-extrabold transition-all duration-200 ${
                            isActive
                                ? 'bg-white dark:bg-zinc-900 text-emerald-700 dark:text-emerald-300 shadow-sm ring-1 ring-emerald-500/25'
                                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-white/50 dark:hover:bg-zinc-900/40'
                        }`}
                    >
                        <Icon size={14} className={isActive ? 'text-emerald-600 dark:text-emerald-400' : ''} />
                        <span className="truncate">{tab.label}</span>
                    </Link>
                )
            })}
        </nav>
    )
}
