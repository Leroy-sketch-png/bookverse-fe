'use client'

import { Skeleton } from '@/components/ui/skeleton'

/**
 * Skeleton for the 4-card stats grid at top of analytics
 */
export function AnalyticsStatsSkeleton() {
	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
			{Array.from({ length: 4 }).map((_, i) => (
				<div
					key={i}
					className='bg-card p-4 rounded-lg shadow-sm border border-border flex items-center justify-between'
				>
					<div className='space-y-2'>
						<Skeleton className='h-4 w-24' />
						<Skeleton className='h-6 w-20' />
					</div>
					<Skeleton className='w-11 h-11 rounded-lg' />
				</div>
			))}
		</div>
	)
}

/**
 * Inner skeleton for recent orders list (no wrapper card - used inside existing card)
 */
export function RecentOrdersListSkeleton({ rows = 3 }: { rows?: number }) {
	return (
		<div className='space-y-3'>
			{Array.from({ length: rows }).map((_, i) => (
				<div
					key={i}
					className='flex items-center justify-between p-3 rounded-lg border border-border'
				>
					<div className='space-y-2'>
						<Skeleton className='h-4 w-20' />
						<Skeleton className='h-3 w-24' />
					</div>
					<div className='space-y-2 text-right'>
						<Skeleton className='h-4 w-16 ml-auto' />
						<Skeleton className='h-3 w-12 ml-auto' />
					</div>
				</div>
			))}
		</div>
	)
}

/**
 * Inner skeleton for top products list (no wrapper card - used inside existing card)
 */
export function TopProductsListSkeleton({ rows = 3 }: { rows?: number }) {
	return (
		<div className='space-y-3'>
			{Array.from({ length: rows }).map((_, i) => (
				<div
					key={i}
					className='flex items-center gap-3 p-3 rounded-lg border border-border'
				>
					<Skeleton className='h-12 w-10 rounded' />
					<div className='flex-1 space-y-2'>
						<Skeleton className='h-4 w-32' />
						<Skeleton className='h-3 w-20' />
					</div>
					<Skeleton className='h-4 w-16' />
				</div>
			))}
		</div>
	)
}
