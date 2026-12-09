'use client'

import React, { useState } from 'react'
import { useMiniSite, BgMode, GradientType, BgImageSize, BgImageRepeat } from '../MiniSiteContext'
import LinkInBioTabs from '@/components/shared/LinkInBioTabs'
import { Button, Input, Slider, Select, Upload, Switcher } from '@/components/ui'
import Card from '@/components/ui/Card'
import * as Icons from 'lucide-react'
import { themes } from '@/mock-data/themes'

const fontOptions = [
    { value: 'Link Sans', label: 'Link Sans' },
    { value: 'Inter', label: 'Inter (Classic)' },
    { value: 'Outfit', label: 'Outfit (Modern)' },
    { value: 'Roboto', label: 'Roboto' },
    { value: 'serif', label: 'Times New Roman' },
]

const bgPositionOptions = [
    { value: 'center', label: 'Center' },
    { value: 'top', label: 'Top' },
    { value: 'bottom', label: 'Bottom' },
    { value: 'left', label: 'Left' },
    { value: 'right', label: 'Right' },
    { value: 'top left', label: 'Top Left' },
    { value: 'top right', label: 'Top Right' },
    { value: 'bottom left', label: 'Bottom Left' },
    { value: 'bottom right', label: 'Bottom Right' },
    { value: 'custom', label: 'Custom X% / Y%' },
]

const bgRepeatOptions: { value: BgImageRepeat; label: string }[] = [
    { value: 'no-repeat', label: 'No Repeat' },
    { value: 'repeat', label: 'Repeat All' },
    { value: 'repeat-x', label: 'Repeat X' },
    { value: 'repeat-y', label: 'Repeat Y' },
]

const customizableThemesList = [
    { id: 'custom', name: 'Custom', class: 'bg-zinc-100 dark:bg-zinc-800' },
    { id: 'agate', name: 'Agate', class: 'bg-gradient-to-br from-teal-400 to-green-500' },
    { id: 'air', name: 'Air', class: 'bg-sky-100 dark:bg-sky-950/20' },
    { id: 'astrid', name: 'Astrid', class: 'bg-gradient-to-tr from-slate-900 via-purple-950 to-indigo-950 text-white' },
    { id: 'aura', name: 'Aura', class: 'bg-gradient-to-br from-amber-50 to-orange-100' },
    { id: 'bliss', name: 'Bliss', class: 'bg-gradient-to-tr from-pink-200 to-indigo-200' },
    { id: 'bloom', name: 'Bloom', class: 'bg-gradient-to-r from-rose-500 to-orange-500' },
    { id: 'breeze', name: 'Breeze', class: 'bg-gradient-to-tr from-indigo-100 to-pink-100' },
    { id: 'encore', name: 'Encore', class: 'bg-neutral-950 text-white' },
    { id: 'groove', name: 'Groove', class: 'bg-gradient-to-b from-indigo-900 via-rose-950 to-neutral-950 text-white' },
    { id: 'nourish', name: 'Nourish', class: 'bg-emerald-950 text-stone-100' },
    { id: 'twilight', name: 'Twilight', class: 'bg-gradient-to-b from-purple-900 to-indigo-950 text-white' },
]

const ColorField = ({
    label,
    usage,
    value,
    onChange,
}: {
    label: string
    usage: string
    value: string
    onChange: (val: string) => void
}) => (
    <div className="flex items-center justify-between gap-2.5 p-2.5 rounded-xl border border-emerald-900/10 dark:border-zinc-800 bg-white dark:bg-zinc-900/60">
        <div className="min-w-0">
            <span className="text-xs font-extrabold text-gray-800 dark:text-gray-100 block truncate">{label}</span>
            <span className="text-[10px] text-gray-400 block truncate">{usage}</span>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
            <input
                type="color"
                value={value.startsWith('#') && value.length === 7 ? value : '#22c55e'}
                onChange={e => onChange(e.target.value)}
                className="h-7 w-7 rounded-lg cursor-pointer border border-gray-200 dark:border-zinc-700 p-0.5 bg-transparent"
                title={`Pick ${label}`}
            />
            <input
                type="text"
                value={value}
                onChange={e => onChange(e.target.value)}
                className="w-20 h-7 px-2 rounded-lg border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 text-[11px] font-mono uppercase outline-none focus:border-primary"
            />
        </div>
    </div>
)

export default function ThemePage() {
    const {
        titleFontSize,
        setTitleFontSize,
        bioFontSize,
        setBioFontSize,
        altTitleFont,
        setAltTitleFont,
        pageData,
        setPageData,
        buttonRoundness,
        setButtonRoundness,
        buttonPadding,
        setButtonPadding,
        buttonSpacing,
        setButtonSpacing,
        buttonStyle,
        setButtonStyle,
        buttonShadow,
        setButtonShadow,
        buttonColor,
        setButtonColor,
        buttonTextColor,
        setButtonTextColor,
        buttonBorderColor,
        setButtonBorderColor,
        cardBgColor,
        setCardBgColor,
        accentColor,
        setAccentColor,
        pageFont,
        setPageFont,
        pageTextColor,
        setPageTextColor,
        titleFontColor,
        setTitleFontColor,
        headerLayout,
        heroBannerImage,
        setHeroBannerImage,
        heroBannerColor1,
        setHeroBannerColor1,
        heroBannerColor2,
        setHeroBannerColor2,
        bgMode,
        setBgMode,
        bgSolidColor,
        setBgSolidColor,
        bgGradientType,
        setBgGradientType,
        bgGradientAngle,
        setBgGradientAngle,
        bgGradientRadialShape,
        setBgGradientRadialShape,
        bgGradientPosition,
        setBgGradientPosition,
        bgGradientColor1,
        setBgGradientColor1,
        bgGradientStop1,
        setBgGradientStop1,
        bgGradientUseMid,
        setBgGradientUseMid,
        bgGradientColorMid,
        setBgGradientColorMid,
        bgGradientStopMid,
        setBgGradientStopMid,
        bgGradientColor2,
        setBgGradientColor2,
        bgGradientStop2,
        setBgGradientStop2,
        bgImageUrl,
        setBgImageUrl,
        bgImageSize,
        setBgImageSize,
        bgImageCustomWidth,
        setBgImageCustomWidth,
        bgImageCustomHeight,
        setBgImageCustomHeight,
        bgImagePosition,
        setBgImagePosition,
        bgImageCustomX,
        setBgImageCustomX,
        bgImageCustomY,
        setBgImageCustomY,
        bgImageRepeat,
        setBgImageRepeat,
        bgOverlayColor,
        setBgOverlayColor,
        bgOverlayOpacity,
        setBgOverlayOpacity,
        bgOverlayMode,
        setBgOverlayMode,
        bgOverlayGradientType,
        setBgOverlayGradientType,
        bgOverlayGradientAngle,
        setBgOverlayGradientAngle,
        bgOverlayGradientPosition,
        setBgOverlayGradientPosition,
        bgOverlayGradientColor1,
        setBgOverlayGradientColor1,
        bgOverlayGradientColor2,
        setBgOverlayGradientColor2,
        saveChangesToBackend,
    } = useMiniSite()

    const [openPanels, setOpenPanels] = useState<Record<string, boolean>>({
        themes: false,
        background: true,
        colors: false,
        typography: false,
        buttons: false,
    })
    const [isSaving, setIsSaving] = useState(false)
    const [saveMsg, setSaveMsg] = useState('')

    const togglePanel = (key: string) => {
        setOpenPanels(prev => ({ ...prev, [key]: !prev[key] }))
    }

    const handleResetDefaults = () => {
        setPageData(prev => ({ ...prev, themeId: 'custom' }))
        setBgMode('gradient')
        setBgGradientType('linear')
        setBgGradientAngle(135)
        setBgGradientColor1('#064E3B')
        setBgGradientStop1(0)
        setBgGradientUseMid(false)
        setBgGradientColor2('#022C22')
        setBgGradientStop2(100)
        setTitleFontColor('#FFFFFF')
        setPageTextColor('#E2E8F0')
        setButtonColor('#FFFFFF')
        setButtonTextColor('#0F172A')
        setButtonBorderColor('#22C55E')
        setCardBgColor('#18181B')
        setAccentColor('#22C55E')
        setButtonStyle('solid')
        setButtonRoundness(12)
        setButtonPadding(12)
        setButtonSpacing(10)
        setButtonShadow('soft')
        setSaveMsg('Reset to defaults')
        setTimeout(() => setSaveMsg(''), 2500)
    }

    const handleApplyTheme = (themeId: string) => {
        setPageData(prev => ({ ...prev, themeId }))
        setBgMode('preset')
        if (themeId === 'custom') {
            setButtonColor('#FFFFFF')
            setButtonTextColor('#0F172A')
        } else {
            const foundTheme = themes.find(t => t.id === themeId)
            if (foundTheme || themeId === 'astrid' || themeId === 'encore' || themeId === 'groove' || themeId === 'nourish' || themeId === 'twilight') {
                const isDark = ['midnight', 'slate', 'teal', 'green', 'astrid', 'encore', 'groove', 'nourish', 'twilight'].some(k =>
                    themeId.includes(k),
                )
                setPageTextColor(isDark ? '#FFFFFF' : '#0F172A')
                setTitleFontColor(isDark ? '#FFFFFF' : '#0F172A')
            }
        }
    }

    const buildGradientCss = () => {
        const stops = bgGradientUseMid
            ? `${bgGradientColor1} ${bgGradientStop1}%, ${bgGradientColorMid} ${bgGradientStopMid}%, ${bgGradientColor2} ${bgGradientStop2}%`
            : `${bgGradientColor1} ${bgGradientStop1}%, ${bgGradientColor2} ${bgGradientStop2}%`

        if (bgGradientType === 'radial') {
            return `radial-gradient(${bgGradientRadialShape} at ${bgGradientPosition}, ${stops})`
        }
        if (bgGradientType === 'conic') {
            return `conic-gradient(from ${bgGradientAngle}deg at ${bgGradientPosition}, ${stops})`
        }
        return `linear-gradient(${bgGradientAngle}deg, ${stops})`
    }

    const handleSave = async () => {
        setIsSaving(true)
        try {
            await saveChangesToBackend()
            setSaveMsg('Design saved!')
        } catch {
            setSaveMsg('Saved locally')
        } finally {
            setIsSaving(false)
            setTimeout(() => setSaveMsg(''), 3000)
        }
    }

    return (
        <div className="flex flex-col gap-4 w-full animate-in fade-in duration-300">
            {/* Compact Header */}
            <div className="flex flex-wrap justify-between items-center gap-3">
                <div>
                    <span className="text-[10px] font-black tracking-widest text-primary uppercase">
                        Mini Site Design
                    </span>
                    <h3 className="font-black text-gray-900 dark:text-gray-100 leading-tight">
                        Page Design & Styling
                    </h3>
                </div>
                <div className="flex items-center gap-2">
                    {saveMsg && (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-xl">
                            {saveMsg}
                        </span>
                    )}
                    <Button
                        size="sm"
                        variant="plain"
                        onClick={handleResetDefaults}
                        className="flex items-center gap-1 text-xs font-bold"
                    >
                        <Icons.RotateCcw size={13} /> Reset
                    </Button>
                    <Button
                        size="sm"
                        variant="solid"
                        loading={isSaving}
                        onClick={handleSave}
                        className="flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                    >
                        <Icons.Save size={14} /> Save Design
                    </Button>
                </div>
            </div>

            <LinkInBioTabs />

            {/* WordPress Customizer-style Accordion Panels */}
            <div className="flex flex-col gap-2.5">
                {/* Panel 1: Background & Gradient */}
                <Card bodyClass="p-0">
                    <button
                        type="button"
                        onClick={() => togglePanel('background')}
                        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-emerald-50/40 dark:hover:bg-zinc-900/50 rounded-3xl transition-colors"
                    >
                        <div className="flex items-center gap-2.5">
                            <div className="h-7 w-7 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center">
                                <Icons.Image size={15} />
                            </div>
                            <div>
                                <span className="text-xs font-black text-gray-900 dark:text-gray-100 block">Background & Gradient</span>
                                <span className="text-[10px] text-gray-400 capitalize">Active: {bgMode}</span>
                            </div>
                        </div>
                        <Icons.ChevronDown size={15} className={`text-gray-400 transition-transform ${openPanels.background ? 'rotate-180' : ''}`} />
                    </button>
                    {openPanels.background && (
                        <div className="px-4 pb-4 pt-2 border-t border-emerald-900/10 dark:border-zinc-800 flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-black uppercase tracking-wider text-gray-500">Background Type</span>
                        <div className="grid grid-cols-4 gap-1 bg-gray-100 dark:bg-zinc-800 p-1 rounded-xl">
                            {(['preset', 'solid', 'gradient', 'image'] as BgMode[]).map(mode => (
                                <button
                                    key={mode}
                                    type="button"
                                    onClick={() => setBgMode(mode)}
                                    className={`px-3 py-1 rounded-lg text-[11px] font-extrabold capitalize transition-all ${
                                        bgMode === mode
                                            ? 'bg-white dark:bg-zinc-900 text-primary shadow-xs'
                                            : 'text-gray-500 hover:text-gray-800'
                                    }`}
                                >
                                    {mode}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* PRESET MODE */}
                    {bgMode === 'preset' && (
                        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                            {customizableThemesList.map(theme => (
                                <button
                                    key={theme.id}
                                    type="button"
                                    onClick={() => handleApplyTheme(theme.id)}
                                    className={`border rounded-xl p-1.5 flex flex-col gap-1 transition-all ${
                                        pageData.themeId === theme.id
                                            ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
                                            : 'border-gray-200 dark:border-zinc-800 hover:border-gray-300'
                                    }`}
                                >
                                    <div className={`h-8 w-full rounded-lg ${theme.class}`} />
                                    <span className="text-[10px] font-bold truncate text-center w-full">{theme.name}</span>
                                </button>
                            ))}
                        </div>
                    )}

                    {/* SOLID COLOR MODE */}
                    {bgMode === 'solid' && (
                        <div className="flex flex-col gap-3">
                            <ColorField
                                label="Page Background Color"
                                usage="Fills entire mini-site canvas"
                                value={bgSolidColor}
                                onChange={setBgSolidColor}
                            />
                            <div className="flex flex-wrap gap-1.5">
                                {['#064E3B', '#0F172A', '#18181B', '#FFFFFF', '#F0FDF4', '#FEF3C7', '#1E1B4B', '#4C0519'].map(c => (
                                    <button
                                        key={c}
                                        type="button"
                                        onClick={() => setBgSolidColor(c)}
                                        className={`h-7 w-7 rounded-lg border-2 ${bgSolidColor.toUpperCase() === c ? 'border-primary scale-110' : 'border-gray-200'}`}
                                        style={{ backgroundColor: c }}
                                        title={c}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* WORDPRESS-STYLE GRADIENT MODE */}
                    {bgMode === 'gradient' && (
                        <div className="flex flex-col gap-3.5">
                            {/* Live Gradient Bar */}
                            <div
                                className="h-12 w-full rounded-xl border border-emerald-900/10 shadow-inner"
                                style={{ background: buildGradientCss() }}
                            />

                            {/* Type & Shape */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                                <div>
                                    <label className="text-[10px] font-bold text-gray-500 uppercase">Gradient Type</label>
                                    <div className="grid grid-cols-3 gap-1 mt-1 bg-gray-100 dark:bg-zinc-800 p-1 rounded-xl">
                                        {(['linear', 'radial', 'conic'] as GradientType[]).map(t => (
                                            <button
                                                key={t}
                                                type="button"
                                                onClick={() => setBgGradientType(t)}
                                                className={`py-1 rounded-lg text-[10px] font-extrabold capitalize ${
                                                    bgGradientType === t ? 'bg-white dark:bg-zinc-900 text-primary shadow-xs' : 'text-gray-500'
                                                }`}
                                            >
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {bgGradientType === 'radial' && (
                                    <div>
                                        <label className="text-[10px] font-bold text-gray-500 uppercase">Radial Shape</label>
                                        <div className="grid grid-cols-2 gap-1 mt-1 bg-gray-100 dark:bg-zinc-800 p-1 rounded-xl">
                                            {(['circle', 'ellipse'] as const).map(s => (
                                                <button
                                                    key={s}
                                                    type="button"
                                                    onClick={() => setBgGradientRadialShape(s)}
                                                    className={`py-1 rounded-lg text-[10px] font-extrabold capitalize ${
                                                        bgGradientRadialShape === s ? 'bg-white dark:bg-zinc-900 text-primary shadow-xs' : 'text-gray-500'
                                                    }`}
                                                >
                                                    {s}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {bgGradientType !== 'linear' && (
                                    <div>
                                        <label className="text-[10px] font-bold text-gray-500 uppercase">Origin Position</label>
                                        <Select
                                            size="sm"
                                            className="mt-1"
                                            value={bgPositionOptions.filter(o => o.value !== 'custom').find(o => o.value === bgGradientPosition)}
                                            onChange={opt => opt && setBgGradientPosition(opt.value)}
                                            options={bgPositionOptions.filter(o => o.value !== 'custom')}
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Rotate / Angle */}
                            {bgGradientType !== 'radial' && (
                                <div className="flex flex-col gap-1.5">
                                    <div className="flex items-center justify-between">
                                        <label className="text-[10px] font-bold text-gray-500 uppercase">Rotate Angle</label>
                                        <div className="flex items-center gap-1">
                                            {[0, 45, 90, 135, 180, 270].map(deg => (
                                                <button
                                                    key={deg}
                                                    type="button"
                                                    onClick={() => setBgGradientAngle(deg)}
                                                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                                        bgGradientAngle === deg ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-zinc-800 text-gray-500'
                                                    }`}
                                                >
                                                    {deg}°
                                                </button>
                                            ))}
                                            <span className="text-xs font-mono font-bold text-primary ml-1">{bgGradientAngle}°</span>
                                        </div>
                                    </div>
                                    <Slider min={0} max={360} value={bgGradientAngle} onChange={v => setBgGradientAngle(v as number)} />
                                </div>
                            )}

                            {/* Color Stops */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div className="p-2.5 rounded-xl border border-emerald-900/10 dark:border-zinc-800 flex flex-col gap-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] font-extrabold">Start Color ({bgGradientStop1}%)</span>
                                        <div className="flex items-center gap-1">
                                            <input type="color" value={bgGradientColor1} onChange={e => setBgGradientColor1(e.target.value)} className="h-6 w-6 rounded cursor-pointer" />
                                            <input type="text" value={bgGradientColor1} onChange={e => setBgGradientColor1(e.target.value)} className="w-16 text-[10px] font-mono border rounded px-1 py-0.5 uppercase" />
                                        </div>
                                    </div>
                                    <Slider min={0} max={100} value={bgGradientStop1} onChange={v => setBgGradientStop1(v as number)} />
                                </div>

                                <div className="p-2.5 rounded-xl border border-emerald-900/10 dark:border-zinc-800 flex flex-col gap-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] font-extrabold">End Color ({bgGradientStop2}%)</span>
                                        <div className="flex items-center gap-1">
                                            <input type="color" value={bgGradientColor2} onChange={e => setBgGradientColor2(e.target.value)} className="h-6 w-6 rounded cursor-pointer" />
                                            <input type="text" value={bgGradientColor2} onChange={e => setBgGradientColor2(e.target.value)} className="w-16 text-[10px] font-mono border rounded px-1 py-0.5 uppercase" />
                                        </div>
                                    </div>
                                    <Slider min={0} max={100} value={bgGradientStop2} onChange={v => setBgGradientStop2(v as number)} />
                                </div>
                            </div>

                            {/* Optional 3rd Mid Color Stop */}
                            <div className="p-2.5 rounded-xl border border-emerald-900/10 dark:border-zinc-800 flex flex-col gap-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-extrabold">3rd Mid Color Stop ({bgGradientStopMid}%)</span>
                                    <div className="flex items-center gap-2">
                                        {bgGradientUseMid && (
                                            <>
                                                <input type="color" value={bgGradientColorMid} onChange={e => setBgGradientColorMid(e.target.value)} className="h-6 w-6 rounded cursor-pointer" />
                                                <input type="text" value={bgGradientColorMid} onChange={e => setBgGradientColorMid(e.target.value)} className="w-16 text-[10px] font-mono border rounded px-1 py-0.5 uppercase" />
                                            </>
                                        )}
                                        <Switcher checked={bgGradientUseMid} onChange={() => setBgGradientUseMid(!bgGradientUseMid)} />
                                    </div>
                                </div>
                                {bgGradientUseMid && (
                                    <Slider min={0} max={100} value={bgGradientStopMid} onChange={v => setBgGradientStopMid(v as number)} />
                                )}
                            </div>

                            {/* Curated Gradient Presets */}
                            <div className="grid grid-cols-6 gap-1.5">
                                {[
                                    { a: '#064E3B', b: '#16A34A', angle: 135, label: 'LinkGrow' },
                                    { a: '#0F172A', b: '#1E293B', angle: 180, label: 'Midnight' },
                                    { a: '#8B5CF6', b: '#EC4899', angle: 135, label: 'Neon' },
                                    { a: '#0EA5E9', b: '#10B981', angle: 120, label: 'Ocean' },
                                    { a: '#F97316', b: '#EF4444', angle: 45, label: 'Sunset' },
                                    { a: '#FEF3C7', b: '#FDE68A', angle: 160, label: 'Warm' },
                                ].map(p => (
                                    <button
                                        key={p.label}
                                        type="button"
                                        title={p.label}
                                        onClick={() => {
                                            setBgGradientColor1(p.a)
                                            setBgGradientColor2(p.b)
                                            setBgGradientAngle(p.angle)
                                            setBgGradientType('linear')
                                            setBgGradientUseMid(false)
                                        }}
                                        className="h-7 rounded-lg border border-black/10 hover:scale-105 transition-transform"
                                        style={{ background: `linear-gradient(${p.angle}deg, ${p.a}, ${p.b})` }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* BACKGROUND IMAGE MODE */}
                    {bgMode === 'image' && (
                        <div className="flex flex-col gap-3">
                            <div className="flex flex-wrap items-center gap-2">
                                <Upload
                                    showList={false}
                                    accept="image/*"
                                    beforeUpload={files => {
                                        if (files && files[0]) {
                                            const reader = new FileReader()
                                            reader.onload = e => {
                                                if (e.target?.result) setBgImageUrl(e.target.result as string)
                                            }
                                            reader.readAsDataURL(files[0])
                                        }
                                        return false
                                    }}
                                >
                                    <Button type="button" size="xs" variant="solid" className="text-xs font-bold flex items-center gap-1">
                                        <Icons.Upload size={12} /> Upload Background
                                    </Button>
                                </Upload>
                                <div className="flex-1 min-w-[180px]">
                                    <Input
                                        size="sm"
                                        value={bgImageUrl}
                                        onChange={e => setBgImageUrl(e.target.value)}
                                        placeholder="Or paste background image URL..."
                                    />
                                </div>
                                {bgImageUrl && (
                                    <Button type="button" size="xs" variant="plain" onClick={() => setBgImageUrl('')}>
                                        Clear
                                    </Button>
                                )}
                            </div>

                            {/* Size: Cover / Contain / Fill / Auto / Custom */}
                            <div>
                                <label className="text-[10px] font-bold text-gray-500 uppercase">Image Size</label>
                                <div className="grid grid-cols-5 gap-1 mt-1 bg-gray-100 dark:bg-zinc-800 p-1 rounded-xl">
                                    {[
                                        { value: 'cover', label: 'Cover' },
                                        { value: 'contain', label: 'Contain' },
                                        { value: '100% 100%', label: 'Fill' },
                                        { value: 'auto', label: 'Auto' },
                                        { value: 'custom', label: 'Custom' },
                                    ].map(sz => (
                                        <button
                                            key={sz.value}
                                            type="button"
                                            onClick={() => setBgImageSize(sz.value as BgImageSize)}
                                            className={`py-1 rounded-lg text-[10px] font-extrabold ${
                                                bgImageSize === sz.value ? 'bg-white dark:bg-zinc-900 text-primary shadow-xs' : 'text-gray-500'
                                            }`}
                                        >
                                            {sz.label}
                                        </button>
                                    ))}
                                </div>
                                {bgImageSize === 'custom' && (
                                    <div className="grid grid-cols-2 gap-2 mt-2">
                                        <Input
                                            size="sm"
                                            value={bgImageCustomWidth}
                                            onChange={e => setBgImageCustomWidth(e.target.value)}
                                            placeholder="Width (e.g. 120% or 400px)"
                                        />
                                        <Input
                                            size="sm"
                                            value={bgImageCustomHeight}
                                            onChange={e => setBgImageCustomHeight(e.target.value)}
                                            placeholder="Height (e.g. auto or 100%)"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Position & Repeat */}
                            <div className="grid grid-cols-2 gap-2.5">
                                <div>
                                    <label className="text-[10px] font-bold text-gray-500 uppercase">Position</label>
                                    <Select
                                        size="sm"
                                        className="mt-1"
                                        value={bgPositionOptions.find(o => o.value === bgImagePosition)}
                                        onChange={opt => opt && setBgImagePosition(opt.value)}
                                        options={bgPositionOptions}
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-gray-500 uppercase">Repeat</label>
                                    <Select
                                        size="sm"
                                        className="mt-1"
                                        value={bgRepeatOptions.find(o => o.value === bgImageRepeat)}
                                        onChange={opt => opt && setBgImageRepeat(opt.value as BgImageRepeat)}
                                        options={bgRepeatOptions}
                                    />
                                </div>
                            </div>

                            {bgImagePosition === 'custom' && (
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <div className="flex justify-between text-[10px] font-bold text-gray-500">
                                            <span>X Offset</span><span>{bgImageCustomX}%</span>
                                        </div>
                                        <Slider min={0} max={100} value={bgImageCustomX} onChange={v => setBgImageCustomX(v as number)} />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-[10px] font-bold text-gray-500">
                                            <span>Y Offset</span><span>{bgImageCustomY}%</span>
                                        </div>
                                        <Slider min={0} max={100} value={bgImageCustomY} onChange={v => setBgImageCustomY(v as number)} />
                                    </div>
                                </div>
                            )}

                            {/* Overlay Over Image: None / Solid Tint / Gradient Overlay */}
                            <div className="flex flex-col gap-3 p-3 rounded-2xl border border-emerald-900/10 dark:border-zinc-800 bg-emerald-50/25 dark:bg-zinc-900/30">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-wider">Overlay Over Image</span>
                                    <div className="grid grid-cols-3 gap-1 bg-gray-100 dark:bg-zinc-800 p-1 rounded-xl">
                                        {([
                                            { id: 'none', label: 'None' },
                                            { id: 'solid', label: 'Solid' },
                                            { id: 'gradient', label: 'Gradient' },
                                        ] as const).map(om => (
                                            <button
                                                key={om.id}
                                                type="button"
                                                onClick={() => setBgOverlayMode(om.id)}
                                                className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold ${
                                                    bgOverlayMode === om.id
                                                        ? 'bg-white dark:bg-zinc-900 text-primary shadow-xs'
                                                        : 'text-gray-500'
                                                }`}
                                            >
                                                {om.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {bgOverlayMode === 'solid' && (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center">
                                        <ColorField
                                            label="Image Overlay Tint"
                                            usage="Solid tint over background image"
                                            value={bgOverlayColor}
                                            onChange={setBgOverlayColor}
                                        />
                                        <div className="p-2.5 rounded-xl border border-emerald-900/10 dark:border-zinc-800 bg-white dark:bg-zinc-900/60">
                                            <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase mb-1">
                                                <span>Overlay Opacity</span>
                                                <span className="text-primary">{bgOverlayOpacity}%</span>
                                            </div>
                                            <Slider min={0} max={95} value={bgOverlayOpacity} onChange={v => setBgOverlayOpacity(v as number)} />
                                        </div>
                                    </div>
                                )}

                                {bgOverlayMode === 'gradient' && (
                                    <div className="flex flex-col gap-3">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                            <div>
                                                <label className="text-[10px] font-bold text-gray-500 uppercase">Overlay Gradient Type</label>
                                                <div className="grid grid-cols-3 gap-1 mt-1 bg-gray-100 dark:bg-zinc-800 p-1 rounded-xl">
                                                    {(['linear', 'radial', 'conic'] as GradientType[]).map(t => (
                                                        <button
                                                            key={t}
                                                            type="button"
                                                            onClick={() => setBgOverlayGradientType(t)}
                                                            className={`py-1 rounded-lg text-[10px] font-extrabold capitalize ${
                                                                bgOverlayGradientType === t ? 'bg-white dark:bg-zinc-900 text-primary shadow-xs' : 'text-gray-500'
                                                            }`}
                                                        >
                                                            {t}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div>
                                                <label className="text-[10px] font-bold text-gray-500 uppercase">Overlay Position</label>
                                                <Select
                                                    size="sm"
                                                    className="mt-1"
                                                    value={bgPositionOptions.filter(o => o.value !== 'custom').find(o => o.value === bgOverlayGradientPosition)}
                                                    onChange={opt => opt && setBgOverlayGradientPosition(opt.value)}
                                                    options={bgPositionOptions.filter(o => o.value !== 'custom')}
                                                />
                                            </div>
                                        </div>

                                        {bgOverlayGradientType !== 'radial' && (
                                            <div>
                                                <div className="flex items-center justify-between mb-1">
                                                    <label className="text-[10px] font-bold text-gray-500 uppercase">Overlay Rotate Angle</label>
                                                    <div className="flex items-center gap-1">
                                                        {[0, 90, 135, 180, 270].map(deg => (
                                                            <button
                                                                key={deg}
                                                                type="button"
                                                                onClick={() => setBgOverlayGradientAngle(deg)}
                                                                className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                                                    bgOverlayGradientAngle === deg ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-zinc-800 text-gray-500'
                                                                }`}
                                                            >
                                                                {deg}°
                                                            </button>
                                                        ))}
                                                        <span className="text-xs font-mono font-bold text-primary ml-1">{bgOverlayGradientAngle}°</span>
                                                    </div>
                                                </div>
                                                <Slider min={0} max={360} value={bgOverlayGradientAngle} onChange={v => setBgOverlayGradientAngle(v as number)} />
                                            </div>
                                        )}

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                            <ColorField
                                                label="Gradient Start"
                                                usage="Overlaps background image"
                                                value={bgOverlayGradientColor1}
                                                onChange={setBgOverlayGradientColor1}
                                            />
                                            <ColorField
                                                label="Gradient End"
                                                usage="Overlaps background image"
                                                value={bgOverlayGradientColor2}
                                                onChange={setBgOverlayGradientColor2}
                                            />
                                        </div>

                                        <div className="p-2.5 rounded-xl border border-emerald-900/10 dark:border-zinc-800 bg-white dark:bg-zinc-900/60">
                                            <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase mb-1">
                                                <span>Gradient Overlay Opacity</span>
                                                <span className="text-primary">{bgOverlayOpacity}%</span>
                                            </div>
                                            <Slider min={0} max={95} value={bgOverlayOpacity} onChange={v => setBgOverlayOpacity(v as number)} />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                        </div>
                    )}
                </Card>

                {/* Panel 2: Global Unlimited Colors */}
                <Card bodyClass="p-0">
                    <button
                        type="button"
                        onClick={() => togglePanel('colors')}
                        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-emerald-50/40 dark:hover:bg-zinc-900/50 rounded-3xl transition-colors"
                    >
                        <div className="flex items-center gap-2.5">
                            <div className="h-7 w-7 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center">
                                <Icons.Palette size={15} />
                            </div>
                            <div>
                                <span className="text-xs font-black text-gray-900 dark:text-gray-100 block">Global Colors (Unlimited)</span>
                                <span className="text-[10px] text-gray-400">Title, Text, Buttons, Borders, Cards & Accent</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="hidden sm:flex -space-x-1">
                                {[titleFontColor, buttonColor, buttonBorderColor, accentColor].map((c, idx) => (
                                    <span key={idx} className="h-4 w-4 rounded-full border border-white shadow-xs" style={{ backgroundColor: c }} />
                                ))}
                            </div>
                            <Icons.ChevronDown size={15} className={`text-gray-400 transition-transform ${openPanels.colors ? 'rotate-180' : ''}`} />
                        </div>
                    </button>
                    {openPanels.colors && (
                        <div className="px-4 pb-4 pt-2 border-t border-emerald-900/10 dark:border-zinc-800 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                        <div>
                            <h5 className="text-sm font-black text-gray-900 dark:text-gray-100">Unlimited Custom Colors</h5>
                            <p className="text-[11px] text-gray-500">Every picker shows exactly which element on your page it controls.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <ColorField label="Profile Title" usage="Used on @handle & headings" value={titleFontColor} onChange={setTitleFontColor} />
                        <ColorField label="Bio & Body Text" usage="Used on bio & section labels" value={pageTextColor} onChange={setPageTextColor} />
                        <ColorField label="Button Background" usage="Used on link button fill" value={buttonColor} onChange={setButtonColor} />
                        <ColorField label="Button Label & Icon" usage="Used on link button text" value={buttonTextColor} onChange={setButtonTextColor} />
                        <ColorField label="Button Border" usage="Used on outline & card borders" value={buttonBorderColor} onChange={setButtonBorderColor} />
                        <ColorField label="Card Surface" usage="Used on product, blog & form cards" value={cardBgColor} onChange={setCardBgColor} />
                        <ColorField label="Accent & Badges" usage="Used on badges & Buy buttons" value={accentColor} onChange={setAccentColor} />
                    </div>

                    {headerLayout === 'hero' && !heroBannerImage && (
                        <div className="pt-2 border-t border-emerald-900/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <ColorField label="Hero Banner Start" usage="Top banner gradient start" value={heroBannerColor1} onChange={setHeroBannerColor1} />
                            <ColorField label="Hero Banner End" usage="Top banner gradient end" value={heroBannerColor2} onChange={setHeroBannerColor2} />
                        </div>
                    )}
                    {headerLayout === 'hero' && heroBannerImage && (
                        <div className="flex items-center justify-between bg-gray-50 dark:bg-zinc-800/50 rounded-xl px-3 py-2 text-xs">
                            <span className="font-bold text-gray-500">Hero Banner using uploaded image</span>
                            <button type="button" onClick={() => setHeroBannerImage('')} className="text-rose-500 font-bold">Remove</button>
                        </div>
                    )}
                        </div>
                    )}
                </Card>

                {/* Panel 3: Typography (WordPress-style) */}
                <Card bodyClass="p-0">
                    <button
                        type="button"
                        onClick={() => togglePanel('typography')}
                        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-emerald-50/40 dark:hover:bg-zinc-900/50 rounded-3xl transition-colors"
                    >
                        <div className="flex items-center gap-2.5">
                            <div className="h-7 w-7 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center">
                                <Icons.Type size={15} />
                            </div>
                            <div>
                                <span className="text-xs font-black text-gray-900 dark:text-gray-100 block">Typography</span>
                                <span className="text-[10px] text-gray-400">{pageFont} · {titleFontSize}px / {bioFontSize}px</span>
                            </div>
                        </div>
                        <Icons.ChevronDown size={15} className={`text-gray-400 transition-transform ${openPanels.typography ? 'rotate-180' : ''}`} />
                    </button>
                    {openPanels.typography && (
                        <div className="px-4 pb-4 pt-2 border-t border-emerald-900/10 dark:border-zinc-800 flex flex-col gap-3.5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                                <div>
                                    <label className="text-[10px] font-bold text-gray-500 uppercase">Page Font</label>
                                    <Select
                                        size="sm"
                                        className="mt-1"
                                        value={fontOptions.find(opt => opt.value === pageFont)}
                                        onChange={opt => opt && setPageFont(opt.value)}
                                        options={fontOptions}
                                    />
                                </div>
                                <div className="flex items-center justify-between p-2.5 rounded-xl border border-emerald-900/10 dark:border-zinc-800">
                                    <div>
                                        <span className="text-xs font-extrabold block">Serif Heading Font</span>
                                        <span className="text-[10px] text-gray-400">Classic editorial @handle</span>
                                    </div>
                                    <Switcher checked={altTitleFont} onChange={() => setAltTitleFont(!altTitleFont)} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase mb-1">
                                        <span>Title Size</span><span className="text-primary">{titleFontSize}px</span>
                                    </div>
                                    <Slider min={12} max={28} value={titleFontSize} onChange={v => setTitleFontSize(v as number)} />
                                </div>
                                <div>
                                    <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase mb-1">
                                        <span>Bio Text Size</span><span className="text-primary">{bioFontSize}px</span>
                                    </div>
                                    <Slider min={9} max={18} value={bioFontSize} onChange={v => setBioFontSize(v as number)} />
                                </div>
                            </div>
                        </div>
                    )}
                </Card>

                {/* Panel 4: Buttons & Layout */}
                <Card bodyClass="p-0">
                    <button
                        type="button"
                        onClick={() => togglePanel('buttons')}
                        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-emerald-50/40 dark:hover:bg-zinc-900/50 rounded-3xl transition-colors"
                    >
                        <div className="flex items-center gap-2.5">
                            <div className="h-7 w-7 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center">
                                <Icons.Sliders size={15} />
                            </div>
                            <div>
                                <span className="text-xs font-black text-gray-900 dark:text-gray-100 block">Buttons & Layout</span>
                                <span className="text-[10px] text-gray-400 capitalize">{buttonStyle} · {buttonRoundness}px radius</span>
                            </div>
                        </div>
                        <Icons.ChevronDown size={15} className={`text-gray-400 transition-transform ${openPanels.buttons ? 'rotate-180' : ''}`} />
                    </button>
                    {openPanels.buttons && (
                        <div className="px-4 pb-4 pt-2 border-t border-emerald-900/10 dark:border-zinc-800 flex flex-col gap-3.5">
                            <div>
                                <label className="text-[10px] font-bold text-gray-500 uppercase">Button Style</label>
                                <div className="grid grid-cols-3 gap-1 mt-1 bg-gray-100 dark:bg-zinc-800 p-1 rounded-xl">
                                    {(['solid', 'glass', 'outline'] as const).map(b => (
                                        <button
                                            key={b}
                                            type="button"
                                            onClick={() => setButtonStyle(b)}
                                            className={`py-1 rounded-lg text-[11px] font-extrabold capitalize ${
                                                buttonStyle === b ? 'bg-white dark:bg-zinc-900 text-primary shadow-xs' : 'text-gray-500'
                                            }`}
                                        >
                                            {b}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div>
                                    <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase mb-1">
                                        <span>Roundness</span><span className="text-primary">{buttonRoundness}px</span>
                                    </div>
                                    <Slider min={0} max={24} value={buttonRoundness} onChange={v => setButtonRoundness(v as number)} />
                                </div>
                                <div>
                                    <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase mb-1">
                                        <span>Padding</span><span className="text-primary">{buttonPadding}px</span>
                                    </div>
                                    <Slider min={6} max={20} value={buttonPadding} onChange={v => setButtonPadding(v as number)} />
                                </div>
                                <div>
                                    <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase mb-1">
                                        <span>Spacing</span><span className="text-primary">{buttonSpacing}px</span>
                                    </div>
                                    <Slider min={4} max={20} value={buttonSpacing} onChange={v => setButtonSpacing(v as number)} />
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-gray-500 uppercase">Button Shadow</label>
                                <div className="grid grid-cols-4 gap-1.5 mt-1">
                                    {(['none', 'soft', 'strong', 'hard'] as const).map(s => (
                                        <button
                                            key={s}
                                            type="button"
                                            onClick={() => setButtonShadow(s)}
                                            className={`py-1.5 rounded-xl border text-[11px] font-bold capitalize ${
                                                buttonShadow === s ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 dark:border-zinc-800 text-gray-500'
                                            }`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    )
}
