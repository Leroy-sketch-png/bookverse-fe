'use client'

import { useSearchParams } from 'next/navigation'
import { useState, Suspense } from 'react'
import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { RoleEnum } from '@/lib/enums'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'
import routes from '@/configs/routes'
import {
    Shield,
    Flag,
    AlertTriangle,
    Scale,
    ArrowLeft,
    LayoutDashboard,
} from 'lucide-react'
import Link from 'next/link'
import ModerationOverview from './components/ModerationOverview'
import FlaggedListingsQueue from './components/FlaggedListingsQueue'
import ReportsQueue from './components/ReportsQueue'
import DisputesQueue from './components/DisputesQueue'

type ModerationTab = 'overview' | 'listings' | 'reports' | 'disputes'

function ModerationDashboardContent() {
    const searchParams = useSearchParams()
    const tabParam = searchParams.get('tab')
    const [activeTab, setActiveTab] = useState<ModerationTab>(
        (tabParam as ModerationTab) || 'overview'
    )

    const { user } = useUserStore()
    const { hasHydrated, isLoggedIn } = useAuthStore()
    const router = useRouter()

    // F3: Sync activeTab when URL search params change (browser back/forward)
    useEffect(() => {
        const newTab = searchParams.get('tab') as ModerationTab
        if (newTab && newTab !== activeTab) {
            setActiveTab(newTab)
        }
    }, [searchParams, activeTab])

    useEffect(() => {
        if (hasHydrated && !isLoggedIn) {
            router.push(routes.logIn)
        }
    }, [hasHydrated, isLoggedIn, router])

    // F3: Update URL when tab changes (P5 #174: use push for back button support)
    const handleTabChange = (tab: ModerationTab) => {
        setActiveTab(tab)
        router.push(`/moderation?tab=${tab}`, { scroll: false })
    }

    if (!hasHydrated) return <Loading />

    // Only allow MODERATOR or ADMIN role
    const isModeratorOrAdmin =
        user?.roles?.includes(RoleEnum.MODERATOR) ||
        user?.roles?.includes(RoleEnum.ADMIN)

    if (!user || !isLoggedIn || !isModeratorOrAdmin) {
        return <NotFoundPage />
    }

    const tabs: {
        id: ModerationTab
        label: string
        icon: typeof LayoutDashboard
    }[] = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'listings', label: 'Flagged Listings', icon: Flag },
        { id: 'reports', label: 'Reports', icon: AlertTriangle },
        { id: 'disputes', label: 'Disputes', icon: Scale },
    ]

    const renderTabContent = () => {
        switch (activeTab) {
            case 'overview':
                return <ModerationOverview onTabChange={handleTabChange} />
            case 'listings':
                return <FlaggedListingsQueue />
            case 'reports':
                return <ReportsQueue />
            case 'disputes':
                return <DisputesQueue />
            default:
                return <ModerationOverview onTabChange={handleTabChange} />
        }
    }

    return (
        <div className='min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'>
            {/* Header */}
            <div className='border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='flex items-center justify-between h-16'>
                        {/* Left: Back + Title */}
                        <div className='flex items-center gap-4'>
                            <Link
                                href={routes.dashboard}
                                className='text-slate-400 hover:text-white transition-colors'
                            >
                                <ArrowLeft className='w-5 h-5' />
                            </Link>
                            <div className='flex items-center gap-3'>
                                <Shield className='w-6 h-6 text-amber-500' />
                                <div>
                                    <h1 className='text-xl font-bold text-white'>
                                        Moderation Center
                                    </h1>
                                    <p className='text-xs text-slate-400'>
                                        Trust & Safety
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right: Role badge */}
                        <div className='flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-full'>
                            <span className='w-2 h-2 bg-amber-500 rounded-full animate-pulse' />
                            <span className='text-xs font-medium text-amber-400'>
                                {user.roles?.includes(RoleEnum.ADMIN)
                                    ? 'ADMIN'
                                    : 'MODERATOR'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className='border-b border-slate-700/50'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                    <nav className='flex gap-1' aria-label='Tabs'>
                        {tabs.map((tab) => {
                            const Icon = tab.icon
                            const isActive = activeTab === tab.id
                            return (
                                <button
                                    type='button'
                                    key={tab.id}
                                    onClick={() => handleTabChange(tab.id)}
                                    className={`
                                        relative px-4 py-3 text-sm font-medium transition-colors
                                        flex items-center gap-2
                                        ${
                                            isActive
                                                ? 'text-white'
                                                : 'text-slate-400 hover:text-slate-200'
                                        }
                                    `}
                                    aria-selected={isActive}
                                    role='tab'
                                >
                                    <Icon className='w-4 h-4' />
                                    {tab.label}
                                    {isActive && (
                                        <span className='absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500' />
                                    )}
                                </button>
                            )
                        })}
                    </nav>
                </div>
            </div>

            {/* Content */}
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
                {renderTabContent()}
            </div>
        </div>
    )
}

export default function ModerationDashboardPage() {
    return (
        <Suspense fallback={<Loading />}>
            <ModerationDashboardContent />
        </Suspense>
    )
}
