import { Skeleton } from '@/components/ui/skeleton'

export default function SellerLoading() {
	return (
		<div className='container mx-auto px-4 py-8 bg-cream min-h-screen'>
			{/* Header skeleton */}
			<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6'>
				<div>
					<Skeleton className='h-8 w-48 mb-2' />
					<Skeleton className='h-5 w-64' />
				</div>
				<Skeleton className='h-10 w-36' />
			</div>

			{/* Stats cards skeleton */}
			<div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6'>
				{[...Array(3)].map((_, i) => (
					<Skeleton key={i} className='h-24 rounded-lg' />
				))}
			</div>

			{/* Content area skeleton */}
			<div className='bg-card border border-border rounded-lg p-6'>
				<div className='space-y-4'>
					{[...Array(5)].map((_, i) => (
						<Skeleton key={i} className='h-16 w-full' />
					))}
				</div>
			</div>
		</div>
	)
}
