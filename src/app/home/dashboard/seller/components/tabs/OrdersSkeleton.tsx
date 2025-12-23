'use client'

import { Skeleton } from '@/components/ui/skeleton'

export function OrdersStatsSkeleton() {
	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4'>
			{Array.from({ length: 5 }).map((_, i) => (
				<div
					key={i}
					className='bg-card border border-border rounded-lg p-4 space-y-2'
				>
					<Skeleton className='h-4 w-24' />
					<Skeleton className='h-8 w-16' />
				</div>
			))}
		</div>
	)
}

export function OrderCardSkeleton() {
	return (
		<div className='bg-card border border-border rounded-lg p-4 sm:p-6'>
			{/* Order Header Skeleton */}
			<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4'>
				<div className='space-y-2'>
					<div className='flex items-center gap-3'>
						<Skeleton className='h-6 w-24' />
						<Skeleton className='h-5 w-20 rounded-full' />
					</div>
					<Skeleton className='h-4 w-32' />
				</div>
				<Skeleton className='h-7 w-20' />
			</div>

			{/* Order Content Skeleton */}
			<div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-4'>
				{/* Book Info Skeleton */}
				<div className='space-y-3'>
					<div className='flex items-start gap-4'>
						<Skeleton className='w-16 h-20 rounded flex-shrink-0' />
						<div className='space-y-2 flex-1'>
							<Skeleton className='h-4 w-3/4' />
							<Skeleton className='h-3 w-1/2' />
						</div>
					</div>
				</div>

				{/* Buyer Info Skeleton */}
				<div className='space-y-2'>
					<Skeleton className='h-4 w-32' />
					<Skeleton className='h-4 w-28' />
					<Skeleton className='h-4 w-40' />
					<Skeleton className='h-4 w-48' />
				</div>
			</div>

			{/* Actions Skeleton */}
			<div className='flex gap-2'>
				<Skeleton className='h-9 w-36 rounded-md' />
			</div>
		</div>
	)
}

export function OrdersCardsSkeleton({ rows = 5 }: { rows?: number }) {
	return (
		<div className='space-y-4'>
			{Array.from({ length: rows }).map((_, i) => (
				<OrderCardSkeleton key={i} />
			))}
		</div>
	)
}

export function OrdersFiltersSkeleton() {
	return (
		<div className='bg-card border border-border rounded-lg p-4'>
			<div className='flex flex-col sm:flex-row gap-4'>
				<Skeleton className='h-10 flex-1' />
				<Skeleton className='h-10 w-[150px]' />
				<Skeleton className='h-10 w-[150px]' />
				<Skeleton className='h-10 w-[120px]' />
			</div>
		</div>
	)
}
