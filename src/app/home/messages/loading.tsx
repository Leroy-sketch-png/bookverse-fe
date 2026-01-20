import { Skeleton } from '@/components/ui/skeleton'

export default function MessagesLoading() {
	return (
		<div className='container mx-auto px-4 py-8 max-w-4xl'>
			{/* Header skeleton */}
			<div className='flex items-center gap-3 mb-6'>
				<Skeleton className='h-8 w-8 rounded-full' />
				<Skeleton className='h-8 w-48' />
			</div>

			{/* Message list skeleton */}
			<div className='space-y-4'>
				{[...Array(5)].map((_, i) => (
					<div key={i} className='flex gap-4 p-4 border border-border rounded-lg'>
						<Skeleton className='h-12 w-12 rounded-full flex-shrink-0' />
						<div className='flex-1 space-y-2'>
							<div className='flex justify-between items-center'>
								<Skeleton className='h-5 w-32' />
								<Skeleton className='h-4 w-16' />
							</div>
							<Skeleton className='h-4 w-full' />
							<Skeleton className='h-4 w-3/4' />
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
