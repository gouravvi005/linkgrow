'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { initialLinkPages, BioLinkPage } from '@/mock-data/linkPages'
import { apiGetProfile, apiUpdateProfile } from '@/services/ProfileService'
import { useAppDispatch } from '@/store/hooks'
import { setCurrentProfile, updateCurrentProfileTheme } from '@/store/slices/profileSlice'

export type BgMode = 'preset' | 'solid' | 'gradient' | 'image'
export type GradientType = 'linear' | 'radial' | 'conic'
export type BgImageSize = 'cover' | 'contain' | '100% 100%' | 'auto' | 'custom'
export type BgImageRepeat = 'no-repeat' | 'repeat' | 'repeat-x' | 'repeat-y'

interface MiniSiteContextType {
    pageData: BioLinkPage
    setPageData: React.Dispatch<React.SetStateAction<BioLinkPage>>
    previewMode: 'mobile' | 'tablet' | 'desktop'
    setPreviewMode: (mode: 'mobile' | 'tablet' | 'desktop') => void
    isLoading: boolean
    saveChangesToBackend: () => Promise<void>

    // Customizer sliders & dimensions
    avatarSize: number
    setAvatarSize: (val: number) => void
    titleFontSize: number
    setTitleFontSize: (val: number) => void
    bioFontSize: number
    setBioFontSize: (val: number) => void
    buttonRoundness: number
    setButtonRoundness: (val: number) => void
    buttonPadding: number
    setButtonPadding: (val: number) => void
    buttonSpacing: number
    setButtonSpacing: (val: number) => void

    // Theme & color options
    buttonStyle: 'solid' | 'glass' | 'outline'
    setButtonStyle: (style: 'solid' | 'glass' | 'outline') => void
    buttonShadow: 'none' | 'soft' | 'strong' | 'hard'
    setButtonShadow: (shadow: 'none' | 'soft' | 'strong' | 'hard') => void
    buttonColor: string
    setButtonColor: (color: string) => void
    buttonTextColor: string
    setButtonTextColor: (color: string) => void
    buttonBorderColor: string
    setButtonBorderColor: (color: string) => void
    cardBgColor: string
    setCardBgColor: (color: string) => void
    accentColor: string
    setAccentColor: (color: string) => void
    pageFont: string
    setPageFont: (font: string) => void
    pageTextColor: string
    setPageTextColor: (color: string) => void
    titleFontColor: string
    setTitleFontColor: (color: string) => void
    titleSize: 'small' | 'large'
    setTitleSize: (size: 'small' | 'large') => void
    altTitleFont: boolean
    setAltTitleFont: (val: boolean) => void
    headerLayout: 'classic' | 'hero'
    setHeaderLayout: (layout: 'classic' | 'hero') => void

    // Hero banner
    heroBannerImage: string
    setHeroBannerImage: (url: string) => void
    heroBannerColor1: string
    setHeroBannerColor1: (color: string) => void
    heroBannerColor2: string
    setHeroBannerColor2: (color: string) => void

    // Background & WordPress-style Gradient / Image options
    bgMode: BgMode
    setBgMode: (mode: BgMode) => void
    bgSolidColor: string
    setBgSolidColor: (color: string) => void

    bgGradientType: GradientType
    setBgGradientType: (t: GradientType) => void
    bgGradientAngle: number
    setBgGradientAngle: (angle: number) => void
    bgGradientRadialShape: 'circle' | 'ellipse'
    setBgGradientRadialShape: (shape: 'circle' | 'ellipse') => void
    bgGradientPosition: string
    setBgGradientPosition: (pos: string) => void
    bgGradientColor1: string
    setBgGradientColor1: (c: string) => void
    bgGradientStop1: number
    setBgGradientStop1: (s: number) => void
    bgGradientUseMid: boolean
    setBgGradientUseMid: (u: boolean) => void
    bgGradientColorMid: string
    setBgGradientColorMid: (c: string) => void
    bgGradientStopMid: number
    setBgGradientStopMid: (s: number) => void
    bgGradientColor2: string
    setBgGradientColor2: (c: string) => void
    bgGradientStop2: number
    setBgGradientStop2: (s: number) => void

    bgImageUrl: string
    setBgImageUrl: (url: string) => void
    bgImageSize: BgImageSize
    setBgImageSize: (size: BgImageSize) => void
    bgImageCustomWidth: string
    setBgImageCustomWidth: (w: string) => void
    bgImageCustomHeight: string
    setBgImageCustomHeight: (h: string) => void
    bgImagePosition: string
    setBgImagePosition: (pos: string) => void
    bgImageCustomX: number
    setBgImageCustomX: (x: number) => void
    bgImageCustomY: number
    setBgImageCustomY: (y: number) => void
    bgImageRepeat: BgImageRepeat
    setBgImageRepeat: (r: BgImageRepeat) => void
    bgOverlayColor: string
    setBgOverlayColor: (c: string) => void
    bgOverlayOpacity: number
    setBgOverlayOpacity: (o: number) => void
    bgOverlayMode: 'none' | 'solid' | 'gradient'
    setBgOverlayMode: (m: 'none' | 'solid' | 'gradient') => void
    bgOverlayGradientType: GradientType
    setBgOverlayGradientType: (t: GradientType) => void
    bgOverlayGradientAngle: number
    setBgOverlayGradientAngle: (a: number) => void
    bgOverlayGradientPosition: string
    setBgOverlayGradientPosition: (p: string) => void
    bgOverlayGradientColor1: string
    setBgOverlayGradientColor1: (c: string) => void
    bgOverlayGradientColor2: string
    setBgOverlayGradientColor2: (c: string) => void
}

const MiniSiteContext = createContext<MiniSiteContextType | undefined>(undefined)

export const MiniSiteProvider = ({ children }: { children: React.ReactNode }) => {
    const dispatch = useAppDispatch()
    const [pageData, setPageData] = useState<BioLinkPage>(initialLinkPages[0])
    const [previewMode, setPreviewMode] = useState<'mobile' | 'tablet' | 'desktop'>('mobile')
    const [isLoading, setIsLoading] = useState<boolean>(false)

    // Sliders State
    const [avatarSize, setAvatarSize] = useState<number>(64)
    const [titleFontSize, setTitleFontSize] = useState<number>(15)
    const [bioFontSize, setBioFontSize] = useState<number>(11)
    const [buttonRoundness, setButtonRoundness] = useState<number>(12)
    const [buttonPadding, setButtonPadding] = useState<number>(12)
    const [buttonSpacing, setButtonSpacing] = useState<number>(12)

    // Styling States
    const [buttonStyle, setButtonStyle] = useState<'solid' | 'glass' | 'outline'>('solid')
    const [buttonShadow, setButtonShadow] = useState<'none' | 'soft' | 'strong' | 'hard'>('none')
    const [buttonColor, setButtonColor] = useState<string>('#FFFFFF')
    const [buttonTextColor, setButtonTextColor] = useState<string>('#0F172A')
    const [buttonBorderColor, setButtonBorderColor] = useState<string>('#22C55E')
    const [cardBgColor, setCardBgColor] = useState<string>('#18181B')
    const [accentColor, setAccentColor] = useState<string>('#22C55E')
    const [pageFont, setPageFont] = useState<string>('Link Sans')
    const [pageTextColor, setPageTextColor] = useState<string>('#FFFFFF')
    const [titleFontColor, setTitleFontColor] = useState<string>('#FFFFFF')
    const [titleSize, setTitleSize] = useState<'small' | 'large'>('small')
    const [altTitleFont, setAltTitleFont] = useState<boolean>(false)
    const [headerLayout, setHeaderLayout] = useState<'classic' | 'hero'>('classic')

    // Hero banner
    const [heroBannerImage, setHeroBannerImage] = useState<string>('')
    const [heroBannerColor1, setHeroBannerColor1] = useState<string>('#8B5CF6')
    const [heroBannerColor2, setHeroBannerColor2] = useState<string>('#6366F1')

    // Background & Gradient / Image States
    const [bgMode, setBgMode] = useState<BgMode>('preset')
    const [bgSolidColor, setBgSolidColor] = useState<string>('#064E3B')
    const [bgGradientType, setBgGradientType] = useState<GradientType>('linear')
    const [bgGradientAngle, setBgGradientAngle] = useState<number>(135)
    const [bgGradientRadialShape, setBgGradientRadialShape] = useState<'circle' | 'ellipse'>('circle')
    const [bgGradientPosition, setBgGradientPosition] = useState<string>('center')
    const [bgGradientColor1, setBgGradientColor1] = useState<string>('#064E3B')
    const [bgGradientStop1, setBgGradientStop1] = useState<number>(0)
    const [bgGradientUseMid, setBgGradientUseMid] = useState<boolean>(false)
    const [bgGradientColorMid, setBgGradientColorMid] = useState<string>('#16A34A')
    const [bgGradientStopMid, setBgGradientStopMid] = useState<number>(50)
    const [bgGradientColor2, setBgGradientColor2] = useState<string>('#022C22')
    const [bgGradientStop2, setBgGradientStop2] = useState<number>(100)

    const [bgImageUrl, setBgImageUrl] = useState<string>('')
    const [bgImageSize, setBgImageSize] = useState<BgImageSize>('cover')
    const [bgImageCustomWidth, setBgImageCustomWidth] = useState<string>('100%')
    const [bgImageCustomHeight, setBgImageCustomHeight] = useState<string>('auto')
    const [bgImagePosition, setBgImagePosition] = useState<string>('center')
    const [bgImageCustomX, setBgImageCustomX] = useState<number>(50)
    const [bgImageCustomY, setBgImageCustomY] = useState<number>(50)
    const [bgImageRepeat, setBgImageRepeat] = useState<BgImageRepeat>('no-repeat')
    const [bgOverlayColor, setBgOverlayColor] = useState<string>('#000000')
    const [bgOverlayOpacity, setBgOverlayOpacity] = useState<number>(35)
    const [bgOverlayMode, setBgOverlayMode] = useState<'none' | 'solid' | 'gradient'>('gradient')
    const [bgOverlayGradientType, setBgOverlayGradientType] = useState<GradientType>('linear')
    const [bgOverlayGradientAngle, setBgOverlayGradientAngle] = useState<number>(180)
    const [bgOverlayGradientPosition, setBgOverlayGradientPosition] = useState<string>('center')
    const [bgOverlayGradientColor1, setBgOverlayGradientColor1] = useState<string>('#064E3B')
    const [bgOverlayGradientColor2, setBgOverlayGradientColor2] = useState<string>('#000000')

    useEffect(() => {
        const fetchRemoteProfile = async () => {
            try {
                setIsLoading(true)
                const remote = await apiGetProfile()
                if (remote) {
                    setPageData((prev) => ({
                        ...prev,
                        ...remote,
                        title: remote.title || prev.title,
                        bio: remote.bio || prev.bio,
                        avatar: remote.avatar || prev.avatar,
                    }))
                    dispatch(setCurrentProfile(remote))
                    if (remote.themeSettings) {
                        const ts = remote.themeSettings
                        if (ts.avatarSize) setAvatarSize(ts.avatarSize)
                        if (ts.titleFontSize) setTitleFontSize(ts.titleFontSize)
                        if (ts.bioFontSize) setBioFontSize(ts.bioFontSize)
                        if (ts.buttonRoundness !== undefined) setButtonRoundness(ts.buttonRoundness)
                        if (ts.buttonPadding !== undefined) setButtonPadding(ts.buttonPadding)
                        if (ts.buttonSpacing !== undefined) setButtonSpacing(ts.buttonSpacing)
                        if (ts.buttonStyle) setButtonStyle(ts.buttonStyle)
                        if (ts.buttonShadow) setButtonShadow(ts.buttonShadow)
                        if (ts.buttonColor) setButtonColor(ts.buttonColor)
                        if (ts.buttonTextColor) setButtonTextColor(ts.buttonTextColor)
                        if (ts.buttonBorderColor) setButtonBorderColor(ts.buttonBorderColor)
                        if (ts.cardBgColor) setCardBgColor(ts.cardBgColor)
                        if (ts.accentColor) setAccentColor(ts.accentColor)
                        if (ts.pageFont) setPageFont(ts.pageFont)
                        if (ts.pageTextColor) setPageTextColor(ts.pageTextColor)
                        if (ts.titleFontColor) setTitleFontColor(ts.titleFontColor)
                        if (ts.titleSize) setTitleSize(ts.titleSize)
                        if (ts.headerLayout) setHeaderLayout(ts.headerLayout)
                        if (ts.bgMode) setBgMode(ts.bgMode)
                        if (ts.bgSolidColor) setBgSolidColor(ts.bgSolidColor)
                        if (ts.bgGradientType) setBgGradientType(ts.bgGradientType)
                        if (ts.bgGradientAngle !== undefined) setBgGradientAngle(ts.bgGradientAngle)
                        if (ts.bgGradientRadialShape) setBgGradientRadialShape(ts.bgGradientRadialShape)
                        if (ts.bgGradientPosition) setBgGradientPosition(ts.bgGradientPosition)
                        if (ts.bgGradientColor1) setBgGradientColor1(ts.bgGradientColor1)
                        if (ts.bgGradientStop1 !== undefined) setBgGradientStop1(ts.bgGradientStop1)
                        if (ts.bgGradientUseMid !== undefined) setBgGradientUseMid(ts.bgGradientUseMid)
                        if (ts.bgGradientColorMid) setBgGradientColorMid(ts.bgGradientColorMid)
                        if (ts.bgGradientStopMid !== undefined) setBgGradientStopMid(ts.bgGradientStopMid)
                        if (ts.bgGradientColor2) setBgGradientColor2(ts.bgGradientColor2)
                        if (ts.bgGradientStop2 !== undefined) setBgGradientStop2(ts.bgGradientStop2)
                        if (ts.bgImageUrl) setBgImageUrl(ts.bgImageUrl)
                        if (ts.bgImageSize) setBgImageSize(ts.bgImageSize)
                        if (ts.bgImageCustomWidth) setBgImageCustomWidth(ts.bgImageCustomWidth)
                        if (ts.bgImageCustomHeight) setBgImageCustomHeight(ts.bgImageCustomHeight)
                        if (ts.bgImagePosition) setBgImagePosition(ts.bgImagePosition)
                        if (ts.bgImageCustomX !== undefined) setBgImageCustomX(ts.bgImageCustomX)
                        if (ts.bgImageCustomY !== undefined) setBgImageCustomY(ts.bgImageCustomY)
                        if (ts.bgImageRepeat) setBgImageRepeat(ts.bgImageRepeat)
                        if (ts.bgOverlayColor) setBgOverlayColor(ts.bgOverlayColor)
                        if (ts.bgOverlayOpacity !== undefined) setBgOverlayOpacity(ts.bgOverlayOpacity)
                        if (ts.bgOverlayMode) setBgOverlayMode(ts.bgOverlayMode)
                        if (ts.bgOverlayGradientType) setBgOverlayGradientType(ts.bgOverlayGradientType)
                        if (ts.bgOverlayGradientAngle !== undefined) setBgOverlayGradientAngle(ts.bgOverlayGradientAngle)
                        if (ts.bgOverlayGradientPosition) setBgOverlayGradientPosition(ts.bgOverlayGradientPosition)
                        if (ts.bgOverlayGradientColor1) setBgOverlayGradientColor1(ts.bgOverlayGradientColor1)
                        if (ts.bgOverlayGradientColor2) setBgOverlayGradientColor2(ts.bgOverlayGradientColor2)
                        dispatch(updateCurrentProfileTheme(ts))
                    }
                }
            } catch {
                // Keep default state on error
            } finally {
                setIsLoading(false)
            }
        }
        fetchRemoteProfile()
    }, [dispatch])

    const saveChangesToBackend = async () => {
        const themeSettings = {
            avatarSize,
            titleFontSize,
            bioFontSize,
            buttonRoundness,
            buttonPadding,
            buttonSpacing,
            buttonStyle,
            buttonShadow,
            buttonColor,
            buttonTextColor,
            buttonBorderColor,
            cardBgColor,
            accentColor,
            pageFont,
            pageTextColor,
            titleFontColor,
            titleSize,
            altTitleFont,
            headerLayout,
            heroBannerImage,
            heroBannerColor1,
            heroBannerColor2,
            bgMode,
            bgSolidColor,
            bgGradientType,
            bgGradientAngle,
            bgGradientRadialShape,
            bgGradientPosition,
            bgGradientColor1,
            bgGradientStop1,
            bgGradientUseMid,
            bgGradientColorMid,
            bgGradientStopMid,
            bgGradientColor2,
            bgGradientStop2,
            bgImageUrl,
            bgImageSize,
            bgImageCustomWidth,
            bgImageCustomHeight,
            bgImagePosition,
            bgImageCustomX,
            bgImageCustomY,
            bgImageRepeat,
            bgOverlayColor,
            bgOverlayOpacity,
            bgOverlayMode,
            bgOverlayGradientType,
            bgOverlayGradientAngle,
            bgOverlayGradientPosition,
            bgOverlayGradientColor1,
            bgOverlayGradientColor2,
        }

        dispatch(updateCurrentProfileTheme(themeSettings))

        await apiUpdateProfile(
            {
                title: pageData.title,
                bio: pageData.bio,
                avatarUrl: pageData.avatar,
                themeSettings,
            },
            pageData.id.startsWith('page-') ? undefined : pageData.id,
        )
    }

    return (
        <MiniSiteContext.Provider
            value={{
                pageData,
                setPageData,
                previewMode,
                setPreviewMode,
                isLoading,
                saveChangesToBackend,
                avatarSize,
                setAvatarSize,
                titleFontSize,
                setTitleFontSize,
                bioFontSize,
                setBioFontSize,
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
                titleSize,
                setTitleSize,
                altTitleFont,
                setAltTitleFont,
                headerLayout,
                setHeaderLayout,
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
            }}
        >
            {children}
        </MiniSiteContext.Provider>
    )
}

export const useMiniSite = () => {
    const context = useContext(MiniSiteContext)
    if (!context) {
        throw new Error('useMiniSite must be used within a MiniSiteProvider')
    }
    return context
}
