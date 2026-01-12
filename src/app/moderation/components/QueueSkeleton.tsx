'use client'

import { Skeleton } from '@/components/ui/skeleton'

export function QueueItemSkeleton() {
    return (
        <div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-5'>
            <div className='flex items-start justify-between gap-4'>
                <div className='flex-1 space-y-3'>
                    {/* Header */}
                    <div className='flex items-center gap-3'>
                        <Skeleton className='h-5 w-20 bg-slate-700' />
                        <Skeleton className='h-4 w-24 bg-slate-700' />
                        <Skeleton className='h-4 w-16 bg-slate-700' />
                    </div>
                    
                    {/* Title */}
                    <Skeleton className='h-5 w-3/4 bg-slate-700' />
                    
                    {/* Description */}
                    <Skeleton className='h-4 w-full bg-slate-700' />
                    <Skeleton className='h-4 w-2/3 bg-slate-700' />
                    
                    {/* Meta */}
                    <div className='flex items-center gap-6'>
                        <Skeleton className='h-3 w-24 bg-slate-700' />
                        <Skeleton className='h-3 w-20 bg-slate-700' />
                    </div>
                </div>
                
                {/* Action button */}
                <Skeleton className='h-8 w-8 rounded-lg bg-slate-700' />
            </div>
        </div>
    )
}

export function QueueSkeleton({ count = 3 }: { count?: number }) {
    return (
        <div className='space-y-4'>
            {Array.from({ length: count }).map((_, i) => (
                <QueueItemSkeleton key={i} />
            ))}
        </div>
    )
}

export function OverviewCardSkeleton() {
    return (
        <div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-6'>
            <div className='flex items-center justify-between mb-4'>
                <div className='flex items-center gap-3'>
                    <Skeleton className='h-10 w-10 rounded-lg bg-slate-700' />
                    <Skeleton className='h-5 w-32 bg-slate-700' />
                </div>
            </div>
            <div className='grid grid-cols-3 gap-4'>
                <div className='space-y-2'>
                    <Skeleton className='h-8 w-12 bg-slate-700' />
                    <Skeleton className='h-3 w-16 bg-slate-700' />
                </div>
                <div className='space-y-2'>
                    <Skeleton className='h-8 w-12 bg-slate-700' />
                    <Skeleton className='h-3 w-16 bg-slate-700' />
                </div>
                <div className='space-y-2'>
                    <Skeleton className='h-8 w-12 bg-slate-700' />
                    <Skeleton className='h-3 w-16 bg-slate-700' />
                </div>
            </div>
        </div>
    )
}

export function OverviewSkeleton() {
    return (
        <div className='space-y-8'>
            {/* Header Stats */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                <OverviewCardSkeleton />
                <OverviewCardSkeleton />
                <OverviewCardSkeleton />
            </div>
            
            {/* Quick Actions */}
            <div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-6'>
                <Skeleton className='h-6 w-32 bg-slate-700 mb-4' />
                <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                    <Skeleton className='h-16 rounded-lg bg-slate-700' />
                    <Skeleton className='h-16 rounded-lg bg-slate-700' />
                    <Skeleton className='h-16 rounded-lg bg-slate-700' />
                </div>
            </div>
            
            {/* Recent Activity */}
            <div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-6'>
                <Skeleton className='h-6 w-36 bg-slate-700 mb-4' />
                <div className='space-y-3'>
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className='flex items-center gap-4 p-3 bg-slate-700/30 rounded-lg'>
                            <Skeleton className='h-8 w-8 rounded-full bg-slate-600' />
                            <div className='flex-1 space-y-2'>
                                <Skeleton className='h-4 w-3/4 bg-slate-600' />
                                <Skeleton className='h-3 w-1/3 bg-slate-600' />
                            </div>
                            <Skeleton className='h-3 w-12 bg-slate-600' />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
