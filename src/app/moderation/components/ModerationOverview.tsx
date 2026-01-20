'use client'

import { useModerationSummary } from '@/hooks/use-moderation'
import { Flag, AlertTriangle, Scale, AlertCircle, Clock, CheckCircle, XCircle, AlertOctagon } from 'lucide-react'
import { OverviewSkeleton } from './QueueSkeleton'

type ModerationTab = 'overview' | 'listings' | 'reports' | 'disputes'

interface ModerationOverviewProps {
    onTabChange: (tab: ModerationTab) => void
}

export default function ModerationOverview({ onTabChange }: ModerationOverviewProps) {
    const { data, isLoading, error } = useModerationSummary()

    if (isLoading) return <OverviewSkeleton />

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

    const getActionIcon = (type: string) => {
        switch (type) {
            case 'APPROVE':
                return <CheckCircle className='w-4 h-4 text-emerald-400' />
            case 'REJECT':
            case 'REMOVE':
            case 'BAN':
                return <XCircle className='w-4 h-4 text-red-400' />
            case 'WARN':
            case 'ESCALATE':
                return <AlertOctagon className='w-4 h-4 text-amber-400' />
            case 'DISMISS':
                return <XCircle className='w-4 h-4 text-slate-400' />
            default:
                return <Clock className='w-4 h-4 text-slate-400' />
        }
    }

    const formatTimeAgo = (timestamp: string) => {
        const date = new Date(timestamp)
        const now = new Date()
        const diffMs = now.getTime() - date.getTime()
        const diffMins = Math.floor(diffMs / 60000)
        
        if (diffMins < 1) return 'just now'
        if (diffMins < 60) return `${diffMins}m ago`
        const diffHours = Math.floor(diffMins / 60)
        if (diffHours < 24) return `${diffHours}h ago`
        const diffDays = Math.floor(diffHours / 24)
        return `${diffDays}d ago`
    }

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
                <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                    <button 
                        type='button'
                        onClick={() => onTabChange('listings')}
                        className='flex items-center gap-3 p-4 bg-slate-700/50 hover:bg-slate-700 rounded-lg transition-colors text-left'
                    >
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
                    <button 
                        type='button'
                        onClick={() => onTabChange('reports')}
                        className='flex items-center gap-3 p-4 bg-slate-700/50 hover:bg-slate-700 rounded-lg transition-colors text-left'
                    >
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
                    <button 
                        type='button'
                        onClick={() => onTabChange('disputes')}
                        className='flex items-center gap-3 p-4 bg-slate-700/50 hover:bg-slate-700 rounded-lg transition-colors text-left'
                    >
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

            {/* Recent Activity Feed - REAL DATA */}
            <div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-6'>
                <h3 className='text-lg font-semibold text-white mb-4'>
                    Recent Activity
                </h3>
                {summary?.recentActions && summary.recentActions.length > 0 ? (
                    <div className='space-y-3'>
                        {summary.recentActions.map((action, index) => (
                            <div
                                key={index}
                                className='flex items-center gap-4 p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors'
                            >
                                <div className='p-2 rounded-full bg-slate-600/50'>
                                    {getActionIcon(action.type)}
                                </div>
                                <div className='flex-1 min-w-0'>
                                    <p className='text-sm text-white truncate'>
                                        <span className='font-medium'>{action.moderatorName}</span>
                                        {' '}{action.description}
                                    </p>
                                    <p className='text-xs text-slate-400'>
                                        {action.targetType.replace('_', ' ')}
                                    </p>
                                </div>
                                <span className='text-xs text-slate-500 whitespace-nowrap'>
                                    {formatTimeAgo(action.timestamp)}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className='text-center py-8'>
                        <Clock className='w-8 h-8 text-slate-500 mx-auto mb-2' />
                        <p className='text-slate-400 text-sm'>
                            No recent moderation actions
                        </p>
                        <p className='text-slate-500 text-xs mt-1'>
                            Actions will appear here as moderators review items
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}
