'use client'

import { Loader2 } from 'lucide-react'

interface PageLoadingProps {
	message?: string
}

export default function PageLoading({ message = 'Loading...' }: PageLoadingProps) {
	return (
		<div className='min-h-[60vh] flex items-center justify-center'>
			<div className='flex flex-col items-center gap-4'>
				<Loader2 className='w-10 h-10 animate-spin text-sky-500' />
				<p className='text-slate-500 text-sm'>{message}</p>
			</div>
		</div>
	)
}

/**
 * Grid skeleton for listing/book cards
 */
export function CardGridSkeleton({ count = 8 }: { count?: number }) {
	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
			{Array.from({ length: count }).map((_, i) => (
				<div key={i} className='animate-pulse'>
					<div className='bg-slate-200 rounded-xl aspect-[3/4] mb-3' />
					<div className='h-4 bg-slate-200 rounded w-3/4 mb-2' />
					<div className='h-3 bg-slate-200 rounded w-1/2 mb-2' />
					<div className='h-5 bg-slate-200 rounded w-1/3' />
				</div>
			))}
		</div>
	)
}

/**
 * Skeleton for book detail page
 */
export function BookDetailSkeleton() {
	return (
		<div className='min-h-screen bg-slate-50 animate-pulse'>
			<div className='mx-auto max-w-7xl px-4 sm:px-8 py-10'>
				{/* Back button skeleton */}
				<div className='h-6 bg-slate-200 rounded w-24 mb-8' />
				
				<div className='grid lg:grid-cols-3 gap-12'>
					{/* Image column */}
					<div className='lg:col-span-1'>
						<div className='bg-slate-200 rounded-3xl aspect-[3/4]' />
					</div>
					
					{/* Details column */}
					<div className='lg:col-span-2 space-y-6'>
						<div className='h-8 bg-slate-200 rounded w-3/4' />
						<div className='h-4 bg-slate-200 rounded w-1/2' />
						<div className='h-6 bg-slate-200 rounded w-1/4' />
						<div className='h-32 bg-slate-200 rounded' />
						<div className='flex gap-4'>
							<div className='h-12 bg-slate-200 rounded-full w-32' />
							<div className='h-12 bg-slate-200 rounded-full flex-1' />
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

/**
 * Skeleton for dashboard content
 */
export function DashboardSkeleton() {
	return (
		<div className='space-y-8 animate-pulse'>
			{/* Hero section */}
			<div className='h-80 bg-slate-200 rounded-3xl' />
			
			{/* Section with cards */}
			<div className='space-y-4'>
				<div className='h-6 bg-slate-200 rounded w-48' />
				<CardGridSkeleton count={5} />
			</div>
			
			{/* Another section */}
			<div className='space-y-4'>
				<div className='h-6 bg-slate-200 rounded w-40' />
				<CardGridSkeleton count={5} />
			</div>
		</div>
	)
}
