import { CardGridSkeleton } from '@/components/PageLoading'

export default function Loading() {
	return (
		<div className='min-h-screen bg-slate-50'>
			<div className='mx-auto max-w-7xl px-4 sm:px-8 py-10'>
				{/* Page title skeleton */}
				<div className='mb-8 animate-pulse'>
					<div className='h-8 bg-slate-200 rounded w-48 mb-2' />
					<div className='h-4 bg-slate-200 rounded w-72' />
				</div>

				{/* Filters skeleton */}
				<div className='flex gap-4 mb-8 animate-pulse'>
					<div className='h-10 bg-slate-200 rounded w-48' />
					<div className='h-10 bg-slate-200 rounded w-32' />
					<div className='h-10 bg-slate-200 rounded w-32' />
				</div>

				{/* Grid skeleton */}
				<CardGridSkeleton count={15} />
			</div>
		</div>
	)
}
