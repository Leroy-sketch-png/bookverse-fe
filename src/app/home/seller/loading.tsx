import { CardGridSkeleton } from '@/components/PageLoading'

export default function Loading() {
	return (
		<div className='min-h-screen bg-slate-50 animate-pulse'>
			<div className='mx-auto max-w-7xl px-4 sm:px-8 py-10'>
				{/* Seller header skeleton */}
				<div className='flex items-center gap-6 mb-8'>
					<div className='h-24 w-24 bg-slate-200 rounded-full' />
					<div className='space-y-2'>
						<div className='h-8 bg-slate-200 rounded w-48' />
						<div className='h-4 bg-slate-200 rounded w-32' />
						<div className='flex gap-4 mt-2'>
							<div className='h-6 bg-slate-200 rounded w-20' />
							<div className='h-6 bg-slate-200 rounded w-24' />
						</div>
					</div>
				</div>

				{/* Tabs skeleton */}
				<div className='flex gap-4 mb-8'>
					<div className='h-10 bg-slate-200 rounded w-24' />
					<div className='h-10 bg-slate-200 rounded w-24' />
					<div className='h-10 bg-slate-200 rounded w-24' />
				</div>

				{/* Grid skeleton */}
				<CardGridSkeleton count={10} />
			</div>
		</div>
	)
}
