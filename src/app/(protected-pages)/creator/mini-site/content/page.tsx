'use client'

import React, { useState, useMemo } from 'react'
import { useMiniSite } from '../MiniSiteContext'
import { BioSection, BioLink } from '@/mock-data/linkPages'
import LinkInBioTabs from '@/components/shared/LinkInBioTabs'
import { Button, Input, Switcher, Upload, Dialog, Dropdown, Select } from '@/components/ui'
import Card from '@/components/ui/Card'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import {
    DragDropContext,
    Droppable,
    Draggable,
    type DropResult,
} from '@hello-pangea/dnd'
import * as Icons from 'lucide-react'
import {
    FaYoutube,
    FaPaypal,
    FaPatreon,
    FaSpotify,
} from 'react-icons/fa6'

const LucideIcon = ({ name, size = 16, className = '' }: { name: string; size?: number; className?: string }) => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ size?: number; className?: string }>>)[name] || Icons.Link
    return <IconComponent size={size} className={className} />
}

interface ContentType {
    title: string
    desc: string
    icon: React.ComponentType<{ size?: number; className?: string }>
    type: BioLink['type']
    isPro?: boolean
    defaultUrl?: string
    defaultEmbed?: string
}

const layoutOptions = [
    {
        value: 'list' as const,
        label: 'List',
        description: 'Standard vertical stacked layout',
        icon: (props: { size?: number; className?: string }) => <Icons.Menu {...props} />,
    },
    {
        value: 'grid' as const,
        label: 'Grid (2 Col)',
        description: 'Grid cards in 2 columns side-by-side',
        icon: (props: { size?: number; className?: string }) => <Icons.LayoutGrid {...props} />,
    },
    {
        value: 'grid3' as const,
        label: 'Grid (3 Col)',
        description: 'Ultra-compact 3 columns card grid',
        icon: (props: { size?: number; className?: string }) => <Icons.Grid {...props} />,
    },
    {
        value: 'horizontal' as const,
        label: 'Row (Scroll)',
        description: 'Horizontal scrollable cards row',
        icon: (props: { size?: number; className?: string }) => <Icons.SlidersHorizontal {...props} />,
    },
    {
        value: 'featured' as const,
        label: 'Featured Layout',
        description: 'One large banner + 2 column grid',
        icon: (props: { size?: number; className?: string }) => <Icons.Sparkles {...props} />,
    },
    {
        value: 'pills' as const,
        label: 'Pill Badges',
        description: 'Minimalist compact rounded capsules',
        icon: (props: { size?: number; className?: string }) => <Icons.Hash {...props} />,
    },
]

const blockTypeOptions = [
    { value: 'standard', label: 'Standard Link' },
    { value: 'product', label: 'Digital Product' },
    { value: 'blog', label: 'Blog Post / News' },
    { value: 'embed', label: 'Embed (Video / Music)' },
    { value: 'email_collect', label: 'Mailing Signup' },
    { value: 'calendar', label: 'Booking / Calendar' },
]

const cardStyleOptions = [
    { value: 'default', label: 'Standard List Item' },
    { value: 'image_overlay', label: 'Grid Image Card Overlay' },
    { value: 'news_row', label: 'News / Blog Row Item' },
    { value: 'music', label: 'Music Card (Play Button)' },
]

const typeBadgeMeta: Record<string, { label: string; className: string }> = {
    standard: {
        label: 'Link',
        className: 'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-500/30',
    },
    product: {
        label: 'Product',
        className: 'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-500/30',
    },
    blog: {
        label: 'Blog',
        className: 'bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-500/30',
    },
    embed: {
        label: 'Embed',
        className: 'bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-950/40 dark:text-violet-300 dark:border-violet-500/30',
    },
    email_collect: {
        label: 'Lead Form',
        className: 'bg-teal-50 text-teal-700 border-teal-200/80 dark:bg-teal-950/40 dark:text-teal-300 dark:border-teal-500/30',
    },
    whatsapp_automation: {
        label: 'WhatsApp',
        className: 'bg-green-50 text-green-700 border-green-200/80 dark:bg-green-950/40 dark:text-green-300 dark:border-green-500/30',
    },
    calendar: {
        label: 'Booking',
        className: 'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-500/30',
    },
}

const categories: { title: string; items: ContentType[] }[] = [
    {
        title: 'Content',
        items: [
            { title: 'External Link', desc: 'Link an external website of your choice', icon: Icons.Link, type: 'standard', defaultUrl: 'https://google.com' },
            { title: 'Special Offer', desc: 'Share exclusive deals with your fans', icon: Icons.Tag, type: 'standard' },
            { title: 'Media Gallery', desc: 'Showcase your photos and videos', icon: Icons.Image, type: 'standard' },
            { title: 'Text Box', desc: 'Add a free text box info block', icon: Icons.Type, type: 'standard' },
        ],
    },
    {
        title: 'Products & Store',
        items: [
            { title: 'Course', desc: 'Sell your expertise and earn revenue', icon: Icons.GraduationCap, type: 'product', isPro: true },
            { title: 'Digital Product', desc: 'Sell files, media, exclusive contents', icon: Icons.FileText, type: 'product', isPro: true },
            { title: 'Shopify Store', desc: 'Add products from a Shopify store', icon: Icons.ShoppingBag, type: 'product', isPro: true },
            { title: 'Custom Product', desc: 'Link your products on an external store', icon: Icons.ShoppingBag, type: 'product' },
        ],
    },
    {
        title: 'Affiliates & Blogs',
        items: [
            { title: 'Affiliate Product', desc: 'Earn commission on products you recommend', icon: Icons.DollarSign, type: 'product' },
            { title: 'Blog Post / News', desc: 'Link news article or post with metadata', icon: Icons.BookOpen, type: 'blog' },
        ],
    },
    {
        title: 'Experiences',
        items: [
            { title: '1 to 1 Session', desc: '1 to 1 coaching sessions booking', icon: Icons.Calendar, type: 'calendar', isPro: true, defaultUrl: 'https://calendly.com' },
        ],
    },
    {
        title: 'Audio & Podcast',
        items: [
            { title: 'Spotify Music', desc: 'Drive fans to your spotify tracks', icon: FaSpotify, type: 'embed', defaultUrl: 'https://spotify.com', defaultEmbed: 'https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGo37Z4t' },
            { title: 'Podcast Audio', desc: 'Add a single episode or sync podcast feeds', icon: Icons.Mic, type: 'standard' },
        ],
    },
    {
        title: 'Video',
        items: [
            { title: 'YouTube Embed', desc: 'Add a video playlist embed player', icon: FaYoutube, type: 'embed', defaultUrl: 'https://youtube.com', defaultEmbed: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
            { title: 'TikTok Video', desc: 'Add TikTok videos to your profile', icon: Icons.Tv, type: 'standard' },
        ],
    },
    {
        title: 'Data Capture',
        items: [
            { title: 'Contact Form', desc: 'Create a form for fan inquiries', icon: Icons.FileSpreadsheet, type: 'standard' },
            { title: 'Email/SMS Signup', desc: 'Collect subscriber lists', icon: Icons.Mail, type: 'email_collect' },
            { title: 'Free Download', desc: 'Deliver custom downloads for emails', icon: Icons.Download, type: 'standard' },
        ],
    },
    {
        title: 'Tips & Monetize',
        items: [
            { title: 'Paypal tip link', desc: 'Add your Paypal connection', icon: FaPaypal, type: 'standard', defaultUrl: 'https://paypal.me' },
            { title: 'Patreon membership', desc: 'Add your Patreon support link', icon: FaPatreon, type: 'standard', defaultUrl: 'https://patreon.com' },
        ],
    },
]

export default function ContentPage() {
    const { pageData, setPageData, saveChangesToBackend } = useMiniSite()

    // UI Status States
    const [isSaving, setIsSaving] = useState(false)
    const [saveNotice, setSaveNotice] = useState<{ type: 'success' | 'info'; text: string } | null>(null)
    const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({})
    const [inlineEditItemId, setInlineEditItemId] = useState<string | null>(null)
    const [blockSearch, setBlockSearch] = useState('')

    // Add Content Modal States
    const [isAddContentOpen, setIsAddContentOpen] = useState(false)
    const [targetSectionIdForAdd, setTargetSectionIdForAdd] = useState<string | null>(null)

    // Customize Item Modal States
    const [selectedEditItem, setSelectedEditItem] = useState<{ sectionId: string; item: BioLink } | null>(null)
    const [editTitle, setEditTitle] = useState('')
    const [editCta, setEditCta] = useState('')
    const [editUrl, setEditUrl] = useState('')
    const [editFileLabel, setEditFileLabel] = useState('')
    const [editPrice, setEditPrice] = useState('')
    const [editDescription, setEditDescription] = useState('')
    const [editImage, setEditImage] = useState('')
    const [editCardStyle, setEditCardStyle] = useState<'default' | 'image_overlay' | 'news_row' | 'music'>('default')
    const [editType, setEditType] = useState<BioLink['type']>('standard')

    // Delete Popup Confirmation States
    const [deleteTarget, setDeleteTarget] = useState<{
        type: 'section' | 'item'
        sectionId: string
        itemId?: string
    } | null>(null)

    const showNotice = (type: 'success' | 'info', text: string) => {
        setSaveNotice({ type, text })
        setTimeout(() => setSaveNotice(null), 3500)
    }

    const filteredCategories = useMemo(() => {
        const q = blockSearch.trim().toLowerCase()
        if (!q) return categories
        return categories
            .map(cat => ({
                ...cat,
                items: cat.items.filter(
                    item =>
                        item.title.toLowerCase().includes(q) ||
                        item.desc.toLowerCase().includes(q) ||
                        cat.title.toLowerCase().includes(q),
                ),
            }))
            .filter(cat => cat.items.length > 0)
    }, [blockSearch])

    // Drag and Drop handler (Sections + Items within/across sections)
    const handleDragEnd = (result: DropResult) => {
        const { source, destination, type } = result
        if (!destination) return
        if (source.droppableId === destination.droppableId && source.index === destination.index) return

        if (type === 'SECTION') {
            setPageData(prev => {
                const updated = Array.from(prev.sections)
                const [moved] = updated.splice(source.index, 1)
                updated.splice(destination.index, 0, moved)
                return { ...prev, sections: updated }
            })
            return
        }

        if (type === 'ITEM') {
            setPageData(prev => {
                const sourceSectionIndex = prev.sections.findIndex(s => s.id === source.droppableId)
                const destSectionIndex = prev.sections.findIndex(s => s.id === destination.droppableId)
                if (sourceSectionIndex === -1 || destSectionIndex === -1) return prev

                const newSections = prev.sections.map(s => ({ ...s, items: [...s.items] }))
                const [movedItem] = newSections[sourceSectionIndex].items.splice(source.index, 1)
                newSections[destSectionIndex].items.splice(destination.index, 0, movedItem)

                return { ...prev, sections: newSections }
            })
        }
    }

    // Section actions
    const handleAddSection = () => {
        const newSection: BioSection = {
            id: `sec-${Date.now()}`,
            title: 'New Section',
            layout: 'list',
            items: [],
        }
        setPageData(prev => ({
            ...prev,
            sections: [...prev.sections, newSection],
        }))
        showNotice('success', 'New section added. Drag sections or add blocks below.')
    }

    const handleRenameSection = (sectionId: string, title: string) => {
        setPageData(prev => ({
            ...prev,
            sections: prev.sections.map(s => (s.id === sectionId ? { ...s, title } : s)),
        }))
    }

    const handleSectionLayoutChange = (
        sectionId: string,
        layout: 'list' | 'grid' | 'grid3' | 'horizontal' | 'featured' | 'pills',
    ) => {
        setPageData(prev => ({
            ...prev,
            sections: prev.sections.map(s => (s.id === sectionId ? { ...s, layout } : s)),
        }))
    }

    const toggleCollapseSection = (sectionId: string) => {
        setCollapsedSections(prev => ({ ...prev, [sectionId]: !prev[sectionId] }))
    }

    const handleDeleteSection = (sectionId: string) => {
        setDeleteTarget({ type: 'section', sectionId })
    }

    // Item actions
    const handleLinkToggle = (sectionId: string, itemId: string) => {
        setPageData(prev => ({
            ...prev,
            sections: prev.sections.map(s => {
                if (s.id === sectionId) {
                    return {
                        ...s,
                        items: s.items.map(item => (item.id === itemId ? { ...item, isActive: !item.isActive } : item)),
                    }
                }
                return s
            }),
        }))
    }

    const handleQuickInlineUpdate = (sectionId: string, itemId: string, patch: Partial<BioLink>) => {
        setPageData(prev => ({
            ...prev,
            sections: prev.sections.map(s => {
                if (s.id === sectionId) {
                    return {
                        ...s,
                        items: s.items.map(item => (item.id === itemId ? { ...item, ...patch } : item)),
                    }
                }
                return s
            }),
        }))
    }

    const handleDuplicateItem = (sectionId: string, item: BioLink) => {
        const clone: BioLink = {
            ...item,
            id: `link-${Date.now()}`,
            title: `${item.title} (Copy)`,
            clicks: 0,
        }
        setPageData(prev => ({
            ...prev,
            sections: prev.sections.map(s => {
                if (s.id === sectionId) {
                    const idx = s.items.findIndex(i => i.id === item.id)
                    const items = [...s.items]
                    items.splice(idx + 1, 0, clone)
                    return { ...s, items }
                }
                return s
            }),
        }))
        showNotice('success', `Duplicated "${item.title}"`)
    }

    const handleDeleteItem = (sectionId: string, itemId: string) => {
        setDeleteTarget({ type: 'item', sectionId, itemId })
    }

    const executeDelete = () => {
        if (!deleteTarget) return
        const { type, sectionId, itemId } = deleteTarget
        if (type === 'section') {
            setPageData(prev => ({
                ...prev,
                sections: prev.sections.filter(s => s.id !== sectionId),
            }))
        } else if (type === 'item' && itemId) {
            setPageData(prev => ({
                ...prev,
                sections: prev.sections.map(s => {
                    if (s.id === sectionId) {
                        return {
                            ...s,
                            items: s.items.filter(item => item.id !== itemId),
                        }
                    }
                    return s
                }),
            }))
        }
        setDeleteTarget(null)
    }

    const triggerAddItemFlow = (sectionId: string) => {
        setTargetSectionIdForAdd(sectionId)
        setBlockSearch('')
        setIsAddContentOpen(true)
    }

    const handleAddBlock = (contentType: ContentType) => {
        if (!targetSectionIdForAdd) return

        const sectionId = targetSectionIdForAdd
        const newLink: BioLink = {
            id: `link-${Date.now()}`,
            type: contentType.type,
            title: contentType.title,
            url: contentType.defaultUrl || 'https://example.com',
            icon: contentType.type === 'whatsapp_automation' ? 'MessageSquare' : 'Sparkles',
            isActive: true,
            clicks: 0,
            embedUrl: contentType.defaultEmbed,
            price: contentType.type === 'product' ? 29.99 : undefined,
            description: contentType.type === 'blog' ? 'News update snippet...' : undefined,
            image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=150&h=150&q=80',
            cardStyle: 'default',
        }

        if (contentType.type === 'email_collect') {
            newLink.config = {
                placeholder: 'Enter your email address',
                buttonText: 'Join Free',
                successMessage: 'Subscribed successfully!',
            }
        }

        setPageData(prev => ({
            ...prev,
            sections: prev.sections.map(s => (s.id === sectionId ? { ...s, items: [...s.items, newLink] } : s)),
        }))

        setIsAddContentOpen(false)
        setTargetSectionIdForAdd(null)

        setTimeout(() => {
            triggerCustomizeFlow(sectionId, newLink)
        }, 80)
    }

    const triggerCustomizeFlow = (sectionId: string, item: BioLink) => {
        setSelectedEditItem({ sectionId, item })
        setEditTitle(item.title)
        setEditUrl(item.url || '')
        setEditCta(item.config?.buttonText || 'Visit website')
        setEditFileLabel(item.config?.fileName || 'guide.pdf')
        setEditPrice(item.price ? item.price.toString() : '')
        setEditDescription(item.description || '')
        setEditImage(item.image || '')
        setEditCardStyle(item.cardStyle || 'default')
        setEditType(item.type)
    }

    const handleSaveCustomization = () => {
        if (!selectedEditItem) return
        const { sectionId, item } = selectedEditItem

        setPageData(prev => ({
            ...prev,
            sections: prev.sections.map(s => {
                if (s.id === sectionId) {
                    return {
                        ...s,
                        items: s.items.map(i => {
                            if (i.id === item.id) {
                                return {
                                    ...i,
                                    title: editTitle,
                                    url: editUrl,
                                    type: editType,
                                    icon:
                                        editType === 'whatsapp_automation'
                                            ? 'MessageSquare'
                                            : editTitle.toLowerCase().includes('newsletter')
                                                ? 'Mail'
                                                : 'Sparkles',
                                    price: editType === 'product' ? parseFloat(editPrice) || 0 : undefined,
                                    description: editType === 'product' || editType === 'blog' ? editDescription : undefined,
                                    image: editImage || undefined,
                                    cardStyle: editCardStyle,
                                    config: {
                                        ...i.config,
                                        buttonText: editCta,
                                        fileName: editFileLabel,
                                    },
                                }
                            }
                            return i
                        }),
                    }
                }
                return s
            }),
        }))
        setSelectedEditItem(null)
        showNotice('success', `Updated "${editTitle || 'Block'}"`)
    }

    const handleDialogClose = () => {
        setSelectedEditItem(null)
    }

    const handleSaveAll = async () => {
        setIsSaving(true)
        try {
            await saveChangesToBackend()
            showNotice('success', 'All mini-site changes saved!')
        } catch (err) {
            console.error('Failed to save changes:', err)
            showNotice('info', 'Saved locally. Backend sync will retry automatically.')
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div className="flex flex-col gap-6 w-full">
            {/* Header */}
            <div className="flex flex-wrap justify-between items-center gap-4">
                <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-500/20 text-[10px] font-black tracking-widest text-emerald-700 dark:text-emerald-300 uppercase">
                        <Icons.Sparkles size={12} /> Mini-Site Builder
                    </div>
                    <h2 className="font-black text-gray-900 dark:text-gray-100 mt-1.5 tracking-tight">
                        Content Blocks
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        Drag handles to reorder sections or move blocks between sections. Click any block to quick-edit or customize.
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                    {saveNotice && (
                        <div
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                                saveNotice.type === 'success'
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-500/30'
                                    : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-500/30'
                            }`}
                        >
                            <Icons.CheckCircle2 size={14} />
                            <span>{saveNotice.text}</span>
                        </div>
                    )}
                    <Button
                        loading={isSaving}
                        onClick={handleSaveAll}
                        className="flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                    >
                        <Icons.Save size={14} /> Save Changes
                    </Button>
                    <Button
                        variant="solid"
                        onClick={handleAddSection}
                        className="bg-primary text-white flex items-center gap-1.5 text-xs font-bold cursor-pointer shadow-md shadow-emerald-500/20"
                    >
                        <Icons.FolderPlus size={14} /> Add Section
                    </Button>
                </div>
            </div>

            {/* Shared Horizontal Tabs */}
            <LinkInBioTabs />

            {/* Drag-and-Drop Section Lists */}
            <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="sections-board" type="SECTION">
                    {boardProvided => (
                        <div
                            ref={boardProvided.innerRef}
                            {...boardProvided.droppableProps}
                            className="flex flex-col gap-5"
                        >
                            {pageData.sections.map((section, sectionIndex) => {
                                const isCollapsed = !!collapsedSections[section.id]
                                return (
                                    <Draggable key={section.id} draggableId={section.id} index={sectionIndex}>
                                        {(sectionProvided, sectionSnapshot) => (
                                            <div
                                                ref={sectionProvided.innerRef}
                                                {...sectionProvided.draggableProps}
                                                className={`transition-transform duration-150 ${
                                                    sectionSnapshot.isDragging ? 'scale-[1.01] z-20' : ''
                                                }`}
                                            >
                                                <Card
                                                    bodyClass="p-0 flex flex-col"
                                                    className={
                                                        sectionSnapshot.isDragging
                                                            ? 'ring-2 ring-emerald-500/50 shadow-2xl'
                                                            : ''
                                                    }
                                                >
                                                    {/* Section Header */}
                                                    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 bg-emerald-50/45 dark:bg-emerald-950/25 border-b border-emerald-900/10 dark:border-emerald-500/15 rounded-t-3xl">
                                                        <div className="flex items-center gap-2 min-w-0 flex-1">
                                                            <span
                                                                {...sectionProvided.dragHandleProps}
                                                                className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-emerald-600 p-1.5 rounded-lg hover:bg-white/80 dark:hover:bg-zinc-800 transition-colors"
                                                                title="Drag to reorder section"
                                                            >
                                                                <Icons.GripVertical size={16} />
                                                            </span>
                                                            <input
                                                                type="text"
                                                                value={section.title}
                                                                onChange={e => handleRenameSection(section.id, e.target.value)}
                                                                aria-label="Section title"
                                                                className="font-extrabold text-sm text-gray-900 dark:text-gray-100 bg-transparent outline-none border-b-2 border-transparent hover:border-emerald-200 focus:border-emerald-500 min-w-[140px] flex-1 max-w-xs transition-colors py-0.5"
                                                            />
                                                            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black bg-white dark:bg-zinc-800 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-500/20">
                                                                {section.items.length} {section.items.length === 1 ? 'block' : 'blocks'}
                                                            </span>
                                                        </div>

                                                        <div className="flex items-center gap-2">
                                                            <Dropdown
                                                                renderTitle={
                                                                    <button
                                                                        type="button"
                                                                        className="flex items-center gap-1.5 text-xs bg-white dark:bg-zinc-800 border border-emerald-900/15 dark:border-emerald-500/25 rounded-xl px-2.5 py-1.5 font-bold text-gray-700 dark:text-gray-200 hover:border-emerald-500/50 transition-colors shadow-xs"
                                                                    >
                                                                        {(() => {
                                                                            const activeOpt = layoutOptions.find(
                                                                                opt => opt.value === (section.layout || 'list'),
                                                                            )
                                                                            if (!activeOpt) return null
                                                                            const ActiveIcon = activeOpt.icon
                                                                            return <ActiveIcon size={14} className="text-primary" />
                                                                        })()}
                                                                        <span className="hidden sm:inline">
                                                                            {layoutOptions.find(opt => opt.value === (section.layout || 'list'))?.label}
                                                                        </span>
                                                                        <Icons.ChevronDown size={12} className="text-gray-400" />
                                                                    </button>
                                                                }
                                                                placement="bottom-end"
                                                                menuClass="w-64"
                                                            >
                                                                <div className="text-[9px] font-black uppercase text-emerald-700/70 dark:text-emerald-400 tracking-widest px-2.5 py-1.5 border-b border-emerald-900/10 dark:border-emerald-500/15 mb-1">
                                                                    Section Layout
                                                                </div>
                                                                {layoutOptions.map(opt => {
                                                                    const isSelected = (section.layout || 'list') === opt.value
                                                                    const IconComponent = opt.icon
                                                                    return (
                                                                        <Dropdown.Item
                                                                            key={opt.value}
                                                                            eventKey={opt.value}
                                                                            onClick={() => handleSectionLayoutChange(section.id, opt.value)}
                                                                            className={`flex items-start gap-3 p-2.5 rounded-xl text-left transition-colors border ${
                                                                                isSelected
                                                                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30'
                                                                                    : 'hover:bg-emerald-50/50 dark:hover:bg-zinc-800 text-gray-700 dark:text-gray-300 border-transparent'
                                                                            }`}
                                                                        >
                                                                            <div
                                                                                className={`p-1.5 rounded-lg flex-shrink-0 ${
                                                                                    isSelected
                                                                                        ? 'bg-emerald-500/15 text-emerald-600'
                                                                                        : 'bg-gray-100 dark:bg-zinc-800 text-gray-500'
                                                                                }`}
                                                                            >
                                                                                <IconComponent size={14} />
                                                                            </div>
                                                                            <div className="flex-1 min-w-0">
                                                                                <span className="text-xs font-bold block">{opt.label}</span>
                                                                                <span className="text-[10px] text-gray-400 block mt-0.5 leading-snug">
                                                                                    {opt.description}
                                                                                </span>
                                                                            </div>
                                                                        </Dropdown.Item>
                                                                    )
                                                                })}
                                                            </Dropdown>

                                                            <button
                                                                type="button"
                                                                onClick={() => toggleCollapseSection(section.id)}
                                                                className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 p-1.5 rounded-xl hover:bg-white dark:hover:bg-zinc-800 transition-colors"
                                                                title={isCollapsed ? 'Expand section' : 'Collapse section'}
                                                            >
                                                                <Icons.ChevronDown
                                                                    size={15}
                                                                    className={`transition-transform duration-200 ${isCollapsed ? '-rotate-90' : ''}`}
                                                                />
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() => handleDeleteSection(section.id)}
                                                                className="text-gray-400 hover:text-rose-500 p-1.5 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                                                                title="Delete Section"
                                                            >
                                                                <Icons.Trash2 size={14} />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {/* Section Items Droppable */}
                                                    {!isCollapsed && (
                                                        <div className="p-4 sm:p-5 flex flex-col gap-3">
                                                            <Droppable droppableId={section.id} type="ITEM">
                                                                {(itemsProvided, itemsSnapshot) => (
                                                                    <div
                                                                        ref={itemsProvided.innerRef}
                                                                        {...itemsProvided.droppableProps}
                                                                        className={`flex flex-col gap-2.5 rounded-2xl transition-colors ${
                                                                            itemsSnapshot.isDraggingOver
                                                                                ? 'bg-emerald-50/70 dark:bg-emerald-950/25 p-2 ring-2 ring-dashed ring-emerald-400/60'
                                                                                : ''
                                                                        }`}
                                                                    >
                                                                        {section.items.length === 0 ? (
                                                                            <div className="border-2 border-dashed border-emerald-900/15 dark:border-emerald-500/20 rounded-2xl p-6 text-center bg-emerald-50/25 dark:bg-emerald-950/10">
                                                                                <p className="text-xs font-bold text-gray-500 dark:text-gray-400">
                                                                                    Drop a block here or click &ldquo;Add Block&rdquo; below
                                                                                </p>
                                                                            </div>
                                                                        ) : (
                                                                            section.items.map((item, itemIndex) => {
                                                                                const badge = typeBadgeMeta[item.type] || typeBadgeMeta.standard
                                                                                const isInlineEditing = inlineEditItemId === item.id

                                                                                return (
                                                                                    <Draggable key={item.id} draggableId={item.id} index={itemIndex}>
                                                                                        {(itemProvided, itemSnapshot) => (
                                                                                            <div
                                                                                                ref={itemProvided.innerRef}
                                                                                                {...itemProvided.draggableProps}
                                                                                                className={`group rounded-2xl border bg-white dark:bg-zinc-900/80 p-3.5 sm:p-4 transition-all duration-150 ${
                                                                                                    itemSnapshot.isDragging
                                                                                                        ? 'border-emerald-500 shadow-xl ring-2 ring-emerald-500/30 scale-[1.01]'
                                                                                                        : 'border-emerald-900/10 dark:border-emerald-500/15 hover:border-emerald-400/60 hover:shadow-sm'
                                                                                                } ${!item.isActive ? 'opacity-65' : ''}`}
                                                                                            >
                                                                                                <div className="flex items-center justify-between gap-3">
                                                                                                    <div className="flex items-center gap-3 min-w-0 flex-1">
                                                                                                        <span
                                                                                                            {...itemProvided.dragHandleProps}
                                                                                                            className="text-gray-400 hover:text-emerald-600 cursor-grab active:cursor-grabbing p-1 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950/40 flex-shrink-0 transition-colors"
                                                                                                            title="Drag to reorder"
                                                                                                        >
                                                                                                            <Icons.GripVertical size={15} />
                                                                                                        </span>

                                                                                                        <div
                                                                                                            onClick={() => triggerCustomizeFlow(section.id, item)}
                                                                                                            className="h-11 w-11 rounded-xl overflow-hidden bg-emerald-50/70 dark:bg-zinc-800 border border-emerald-900/10 dark:border-zinc-700 flex items-center justify-center flex-shrink-0 text-emerald-700 dark:text-emerald-300 cursor-pointer"
                                                                                                        >
                                                                                                            {item.image ? (
                                                                                                                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                                                                                            ) : item.type === 'embed' ? (
                                                                                                                <Icons.PlayCircle size={18} />
                                                                                                            ) : item.type === 'email_collect' ? (
                                                                                                                <Icons.Mail size={18} />
                                                                                                            ) : (
                                                                                                                <LucideIcon name={item.icon || 'Link'} size={18} />
                                                                                                            )}
                                                                                                        </div>

                                                                                                        <div className="min-w-0 flex-1">
                                                                                                            {isInlineEditing ? (
                                                                                                                <div className="flex flex-col sm:flex-row gap-2">
                                                                                                                    <Input
                                                                                                                        size="sm"
                                                                                                                        value={item.title}
                                                                                                                        onChange={e =>
                                                                                                                            handleQuickInlineUpdate(section.id, item.id, {
                                                                                                                                title: e.target.value,
                                                                                                                            })
                                                                                                                        }
                                                                                                                        placeholder="Block title"
                                                                                                                    />
                                                                                                                    {item.type !== 'email_collect' && (
                                                                                                                        <Input
                                                                                                                            size="sm"
                                                                                                                            value={item.url || ''}
                                                                                                                            onChange={e =>
                                                                                                                                handleQuickInlineUpdate(section.id, item.id, {
                                                                                                                                    url: e.target.value,
                                                                                                                                })
                                                                                                                            }
                                                                                                                            placeholder="https://..."
                                                                                                                        />
                                                                                                                    )}
                                                                                                                </div>
                                                                                                            ) : (
                                                                                                                <div
                                                                                                                    onClick={() => triggerCustomizeFlow(section.id, item)}
                                                                                                                    className="cursor-pointer min-w-0"
                                                                                                                >
                                                                                                                    <div className="flex items-center gap-2">
                                                                                                                        <span className="font-extrabold text-xs sm:text-sm text-gray-900 dark:text-gray-100 truncate">
                                                                                                                            {item.title}
                                                                                                                        </span>
                                                                                                                        <span
                                                                                                                            className={`hidden sm:inline-flex px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider border ${badge.className}`}
                                                                                                                        >
                                                                                                                            {badge.label}
                                                                                                                        </span>
                                                                                                                    </div>
                                                                                                                    <span className="text-[11px] text-gray-500 dark:text-gray-400 block truncate mt-0.5">
                                                                                                                        {item.type === 'email_collect'
                                                                                                                            ? 'Mailing list signup form'
                                                                                                                            : item.type === 'whatsapp_automation'
                                                                                                                                ? 'WhatsApp Chat Automation'
                                                                                                                                : item.type === 'product'
                                                                                                                                    ? `Digital Product · $${item.price ?? 0}`
                                                                                                                                    : item.type === 'blog'
                                                                                                                                        ? 'Blog Article'
                                                                                                                                        : item.url}
                                                                                                                    </span>
                                                                                                                </div>
                                                                                                            )}
                                                                                                        </div>
                                                                                                    </div>

                                                                                                    <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                                                                                                        <button
                                                                                                            type="button"
                                                                                                            onClick={() =>
                                                                                                                setInlineEditItemId(isInlineEditing ? null : item.id)
                                                                                                            }
                                                                                                            className={`p-1.5 rounded-xl transition-colors ${
                                                                                                                isInlineEditing
                                                                                                                    ? 'bg-emerald-500 text-white'
                                                                                                                    : 'text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                                                                                                            }`}
                                                                                                            title={isInlineEditing ? 'Done quick edit' : 'Quick inline edit'}
                                                                                                        >
                                                                                                            {isInlineEditing ? <Icons.Check size={14} /> : <Icons.Pencil size={14} />}
                                                                                                        </button>
                                                                                                        <button
                                                                                                            type="button"
                                                                                                            onClick={() => triggerCustomizeFlow(section.id, item)}
                                                                                                            className="hidden sm:inline-flex text-gray-400 hover:text-emerald-600 p-1.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                                                                                                            title="Full settings"
                                                                                                        >
                                                                                                            <Icons.SlidersHorizontal size={14} />
                                                                                                        </button>
                                                                                                        <button
                                                                                                            type="button"
                                                                                                            onClick={() => handleDuplicateItem(section.id, item)}
                                                                                                            className="hidden sm:inline-flex text-gray-400 hover:text-emerald-600 p-1.5 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                                                                                                            title="Duplicate block"
                                                                                                        >
                                                                                                            <Icons.Copy size={14} />
                                                                                                        </button>
                                                                                                        <Switcher
                                                                                                            checked={item.isActive}
                                                                                                            onChange={() => handleLinkToggle(section.id, item.id)}
                                                                                                        />
                                                                                                        <button
                                                                                                            type="button"
                                                                                                            onClick={() => handleDeleteItem(section.id, item.id)}
                                                                                                            className="text-gray-400 hover:text-rose-500 p-1.5 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                                                                                                            title="Delete block"
                                                                                                        >
                                                                                                            <Icons.Trash2 size={14} />
                                                                                                        </button>
                                                                                                    </div>
                                                                                                </div>
                                                                                            </div>
                                                                                        )}
                                                                                    </Draggable>
                                                                                )
                                                                            })
                                                                        )}
                                                                        {itemsProvided.placeholder}
                                                                    </div>
                                                                )}
                                                            </Droppable>

                                                            <button
                                                                type="button"
                                                                onClick={() => triggerAddItemFlow(section.id)}
                                                                className="w-full sm:w-auto self-start inline-flex items-center justify-center gap-1.5 text-emerald-700 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 hover:bg-emerald-100/80 dark:hover:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-500/20 text-xs font-extrabold py-2 px-4 rounded-xl transition-colors mt-1"
                                                            >
                                                                <Icons.Plus size={14} /> Add Block
                                                            </button>
                                                        </div>
                                                    )}
                                                </Card>
                                            </div>
                                        )}
                                    </Draggable>
                                )
                            })}
                            {boardProvided.placeholder}

                            <div className="pt-1 flex justify-center sm:justify-start">
                                <Button
                                    type="button"
                                    variant="solid"
                                    onClick={handleAddSection}
                                    className="w-full sm:w-auto bg-primary text-white flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer shadow-md shadow-emerald-500/20"
                                >
                                    <Icons.FolderPlus size={14} /> Add Section
                                </Button>
                            </div>
                        </div>
                    )}
                </Droppable>
            </DragDropContext>

            {/* Add Content Modal */}
            <Dialog
                isOpen={isAddContentOpen}
                onClose={() => setIsAddContentOpen(false)}
                onRequestClose={() => setIsAddContentOpen(false)}
                className="w-full! max-w-[1100px]!"
            >
                <div className="flex flex-col gap-4 max-h-[78vh]">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-emerald-900/10 dark:border-zinc-800">
                        <h4 className="font-black text-gray-900 dark:text-gray-50 flex items-center gap-2">
                            <Icons.Sparkles size={18} className="text-primary" /> Add Content Block
                        </h4>
                        <div className="w-full sm:w-72">
                            <Input
                                size="sm"
                                value={blockSearch}
                                onChange={e => setBlockSearch(e.target.value)}
                                placeholder="Search blocks (e.g. WhatsApp, Video)..."
                                prefix={<Icons.Search size={14} className="text-gray-400" />}
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-7">
                        {filteredCategories.map(cat => (
                            <div key={cat.title} className="flex flex-col gap-3">
                                <span className="text-[11px] font-black uppercase text-emerald-800/70 dark:text-emerald-300/80 tracking-wider border-b border-emerald-900/10 dark:border-zinc-800 pb-1.5">
                                    {cat.title}
                                </span>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                                    {cat.items.map(item => {
                                        const ItemIcon = item.icon
                                        return (
                                            <div
                                                key={item.title}
                                                onClick={() => handleAddBlock(item)}
                                                className="border border-emerald-900/10 dark:border-zinc-800 rounded-2xl p-4 bg-white dark:bg-zinc-900/50 hover:border-emerald-500 hover:bg-emerald-50/30 hover:shadow-md transition-all cursor-pointer flex gap-3 relative group"
                                            >
                                                <div className="p-3 bg-emerald-50 dark:bg-zinc-800 text-emerald-700 dark:text-emerald-300 rounded-xl flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                                                    <ItemIcon size={18} />
                                                </div>
                                                <div className="min-w-0 pr-8">
                                                    <span className="font-bold text-xs block text-gray-900 dark:text-gray-100 truncate">
                                                        {item.title}
                                                    </span>
                                                    <span className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 block truncate leading-snug">
                                                        {item.desc}
                                                    </span>
                                                </div>
                                                {item.isPro && (
                                                    <span className="absolute top-3 right-3 text-[8px] font-black px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 uppercase tracking-wider">
                                                        Pro
                                                    </span>
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Dialog>

            {/* Edit Block Properties Modal */}
            <Dialog
                isOpen={selectedEditItem !== null}
                className="w-full! max-w-xl!"
                onClose={handleDialogClose}
                onRequestClose={handleDialogClose}
            >
                {selectedEditItem && (
                    <div className="flex flex-col gap-5 max-h-[80vh]">
                        <div className="flex items-center justify-between border-b border-emerald-900/10 dark:border-zinc-800 pb-3.5">
                            <h4 className="font-black text-gray-900 dark:text-gray-100 text-base">
                                Edit Block Properties
                            </h4>
                        </div>

                        <div className="flex-1 overflow-y-auto overflow-x-visible pr-1 flex flex-col gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Block Type</label>
                                <Select
                                    value={blockTypeOptions.find(opt => opt.value === editType)}
                                    onChange={option => {
                                        if (option) setEditType(option.value as BioLink['type'])
                                    }}
                                    options={blockTypeOptions}
                                    menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
                                    menuPosition="fixed"
                                    menuShouldBlockScroll={true}
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Title</label>
                                <Input
                                    value={editTitle}
                                    onChange={e => setEditTitle(e.target.value)}
                                    placeholder="Enter block title..."
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Image / Thumbnail</label>
                                <div className="flex gap-4 items-center border border-emerald-900/10 dark:border-zinc-800 rounded-2xl p-3.5 bg-emerald-50/30 dark:bg-zinc-900/20">
                                    {editImage ? (
                                        <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-emerald-200 dark:border-zinc-800 flex-shrink-0 group shadow-sm bg-white dark:bg-zinc-900">
                                            <img src={editImage} alt={editTitle} className="w-full h-full object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => setEditImage('')}
                                                className="absolute inset-0 bg-rose-600/85 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity text-xs font-bold"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="w-16 h-16 rounded-xl border border-dashed border-emerald-300 dark:border-zinc-700 flex items-center justify-center flex-shrink-0 text-gray-400 dark:text-gray-500 bg-white dark:bg-zinc-900">
                                            <Icons.Image size={24} />
                                        </div>
                                    )}
                                    <div className="flex-1 flex flex-col gap-2">
                                        <Upload
                                            showList={false}
                                            accept="image/*"
                                            beforeUpload={files => {
                                                if (files && files[0]) {
                                                    const reader = new FileReader()
                                                    reader.onload = e => {
                                                        if (e.target?.result) {
                                                            setEditImage(e.target.result as string)
                                                        }
                                                    }
                                                    reader.readAsDataURL(files[0])
                                                }
                                                return false
                                            }}
                                        >
                                            <Button
                                                type="button"
                                                size="xs"
                                                variant="solid"
                                                className="text-xs bg-primary text-white flex items-center justify-center gap-1.5 font-bold py-1.5 h-auto"
                                            >
                                                <Icons.Upload size={13} /> Upload Image File
                                            </Button>
                                        </Upload>
                                        <Input
                                            value={editImage}
                                            onChange={e => setEditImage(e.target.value)}
                                            placeholder="Or paste external image URL..."
                                            className="text-xs h-8 px-2.5"
                                        />
                                    </div>
                                </div>
                            </div>

                            {editType === 'product' && (
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Price (USD)</label>
                                    <Input
                                        value={editPrice}
                                        onChange={e => setEditPrice(e.target.value)}
                                        placeholder="29.99"
                                        type="number"
                                    />
                                </div>
                            )}

                            {(editType === 'product' || editType === 'blog') && (
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Description</label>
                                    <textarea
                                        value={editDescription}
                                        onChange={e => setEditDescription(e.target.value)}
                                        placeholder="Enter brief snippet description..."
                                        className="w-full text-xs bg-white dark:bg-zinc-900 border border-emerald-900/15 dark:border-zinc-800 rounded-xl p-2.5 outline-none font-semibold text-gray-700 dark:text-gray-200 min-h-[70px] focus:border-emerald-500"
                                    />
                                </div>
                            )}

                            {(editType === 'standard' || editType === 'product') && (
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Card Render Design</label>
                                    <Select
                                        value={cardStyleOptions.find(opt => opt.value === editCardStyle)}
                                        onChange={option => {
                                            if (option) setEditCardStyle(option.value as typeof editCardStyle)
                                        }}
                                        options={cardStyleOptions}
                                        menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
                                        menuPosition="fixed"
                                        menuShouldBlockScroll={true}
                                    />
                                </div>
                            )}

                            {editType !== 'email_collect' && (
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Target Link / URL</label>
                                    <Input
                                        value={editUrl}
                                        onChange={e => setEditUrl(e.target.value)}
                                        placeholder="https://example.com"
                                    />
                                </div>
                            )}

                            {editType === 'standard' && (
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">CTA Button Text</label>
                                    <Input
                                        value={editCta}
                                        onChange={e => setEditCta(e.target.value)}
                                        placeholder="Visit Website"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end gap-2 border-t border-emerald-900/10 dark:border-zinc-800 pt-4">
                            <Button variant="plain" size="sm" onClick={handleDialogClose}>
                                Cancel
                            </Button>
                            <Button
                                variant="solid"
                                size="sm"
                                onClick={handleSaveCustomization}
                                className="bg-primary text-white font-bold px-6"
                            >
                                Save Settings
                            </Button>
                        </div>
                    </div>
                )}
            </Dialog>

            <ConfirmDialog
                isOpen={deleteTarget !== null}
                onClose={() => setDeleteTarget(null)}
                type="danger"
                title={`Delete ${deleteTarget?.type === 'section' ? 'Section' : 'Block Item'}`}
                onCancel={() => setDeleteTarget(null)}
                onConfirm={executeDelete}
                confirmText="Delete"
            >
                <p className="text-sm text-gray-500 dark:text-gray-400 py-2">
                    Are you sure you want to delete this{' '}
                    {deleteTarget?.type === 'section' ? 'section and all its contained links' : 'block item'}? This action cannot be undone.
                </p>
            </ConfirmDialog>
        </div>
    )
}
