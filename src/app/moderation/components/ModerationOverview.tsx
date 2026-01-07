'use client'

import { useModerationSummary } from '@/hooks/use-moderation'
import { Flag, AlertTriangle, Scale, TrendingUp, AlertCircle } from 'lucide-react'
import Loading from '@/components/ui/loading'

export default function ModerationOverview() {
    const { data, isLoading, error } = useModerationSummary()

    if (isLoading) return <Loading />

    if (error) {
        return (
            <div className='flex flex-col items-center justify-center py-16 text-center'>
                <AlertCircle className='w-12 h-12 text-red-400 mb-4' />
                <h3 className='text-lg font-semibold text-white mb-2'>
                    Failed to load summary
                </h3>
                <p className='text-slate-400'>
                    Please try again later or contact support.
                </p>
            </div>
        )
    }

    const summary = data?.result

    const queueCards = [
        {
            title: 'Flagged Listings',
            icon: Flag,
            color: 'amber',
            stats: summary?.flaggedListings,
        },
        {
            title: 'User Reports',
            icon: AlertTriangle,
            color: 'red',
            stats: summary?.reports,
        },
        {
            title: 'Disputes',
            icon: Scale,
            color: 'purple',
            stats: summary?.disputes,
        },
    ]

    const getColorClasses = (color: string) => ({
        bg: `bg-${color}-500/10`,
        border: `border-${color}-500/20`,
        icon: `text-${color}-400`,
        badge: `bg-${color}-500`,
    })

    return (
        <div className='space-y-8'>
            {/* Header Stats */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                {queueCards.map((card) => {
                    const Icon = card.icon
                    return (
                        <div
                            key={card.title}
                            className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-6'
                        >
                            <div className='flex items-center justify-between mb-4'>
                                <div className='flex items-center gap-3'>
                                    <div
                                        className={`p-2 rounded-lg ${
                                            card.color === 'amber'
                                                ? 'bg-amber-500/10'
                                                : card.color === 'red'
                                                ? 'bg-red-500/10'
                                                : 'bg-purple-500/10'
                                        }`}
                                    >
                                        <Icon
                                            className={`w-5 h-5 ${
                                                card.color === 'amber'
                                                    ? 'text-amber-400'
                                                    : card.color === 'red'
                                                    ? 'text-red-400'
                                                    : 'text-purple-400'
                                            }`}
                                        />
                                    </div>
                                    <h3 className='text-lg font-semibold text-white'>
                                        {card.title}
                                    </h3>
                                </div>
                            </div>

                            <div className='grid grid-cols-3 gap-4'>
                                <div>
                                    <p className='text-2xl font-bold text-white'>
                                        {card.stats?.pending ?? 0}
                                    </p>
                                    <p className='text-xs text-slate-400'>Pending</p>
                                </div>
                                <div>
                                    <p className='text-2xl font-bold text-amber-400'>
                                        {card.stats?.reviewing ?? 0}
                                    </p>
                                    <p className='text-xs text-slate-400'>Reviewing</p>
                                </div>
                                <div>
                                    <p className='text-2xl font-bold text-red-400'>
                                        {card.stats?.critical ?? 0}
                                    </p>
                                    <p className='text-xs text-slate-400'>Critical</p>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Quick Actions */}
            <div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-6'>
                <h3 className='text-lg font-semibold text-white mb-4'>
                    Quick Actions
                </h3>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
                    <button className='flex items-center gap-3 p-4 bg-slate-700/50 hover:bg-slate-700 rounded-lg transition-colors text-left'>
                        <Flag className='w-5 h-5 text-amber-400' />
                        <div>
                            <p className='text-sm font-medium text-white'>
                                Review Critical
                            </p>
                            <p className='text-xs text-slate-400'>
                                {(summary?.flaggedListings?.critical ?? 0) +
                                    (summary?.reports?.critical ?? 0)}{' '}
                                items
                            </p>
                        </div>
                    </button>
                    <button className='flex items-center gap-3 p-4 bg-slate-700/50 hover:bg-slate-700 rounded-lg transition-colors text-left'>
                        <TrendingUp className='w-5 h-5 text-emerald-400' />
                        <div>
                            <p className='text-sm font-medium text-white'>
                                View Analytics
                            </p>
                            <p className='text-xs text-slate-400'>
                                Moderation metrics
                            </p>
                        </div>
                    </button>
                    <button className='flex items-center gap-3 p-4 bg-slate-700/50 hover:bg-slate-700 rounded-lg transition-colors text-left'>
                        <AlertTriangle className='w-5 h-5 text-red-400' />
                        <div>
                            <p className='text-sm font-medium text-white'>
                                Pending Reports
                            </p>
                            <p className='text-xs text-slate-400'>
                                {summary?.reports?.pending ?? 0} reports
                            </p>
                        </div>
                    </button>
                    <button className='flex items-center gap-3 p-4 bg-slate-700/50 hover:bg-slate-700 rounded-lg transition-colors text-left'>
                        <Scale className='w-5 h-5 text-purple-400' />
                        <div>
                            <p className='text-sm font-medium text-white'>
                                Open Disputes
                            </p>
                            <p className='text-xs text-slate-400'>
                                {summary?.disputes?.pending ?? 0} disputes
                            </p>
                        </div>
                    </button>
                </div>
            </div>

            {/* Activity Feed placeholder */}
            <div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-6'>
                <h3 className='text-lg font-semibold text-white mb-4'>
                    Recent Activity
                </h3>
                <p className='text-slate-400 text-center py-8'>
                    Activity feed coming soon...
                </p>
            </div>
        </div>
    )
}
