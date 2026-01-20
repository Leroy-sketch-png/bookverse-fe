import { Skeleton } from '@/components/ui/skeleton'

export default function ModerationLoading() {
	return (
		<div className='min-h-screen bg-slate-900'>
			{/* Header skeleton */}
			<div className='bg-slate-800 border-b border-slate-700 px-6 py-4'>
				<div className='flex items-center justify-between max-w-7xl mx-auto'>
					<div className='flex items-center gap-3'>
						<Skeleton className='h-8 w-8 bg-slate-700 rounded' />
						<Skeleton className='h-8 w-48 bg-slate-700' />
					</div>
					<div className='flex items-center gap-4'>
						<Skeleton className='h-8 w-8 bg-slate-700 rounded-full' />
						<Skeleton className='h-10 w-10 rounded-full bg-slate-700' />
					</div>
				</div>
			</div>

			<div className='max-w-7xl mx-auto px-6 py-8'>
				{/* Tabs skeleton */}
				<div className='flex gap-2 mb-8'>
					{[1, 2, 3, 4].map((i) => (
						<Skeleton key={i} className='h-10 w-32 bg-slate-700 rounded-lg' />
					))}
				</div>

				{/* Stats cards skeleton */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-8'>
					{[1, 2, 3, 4].map((i) => (
						<div key={i} className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-6'>
							<Skeleton className='h-4 w-24 bg-slate-700 mb-3' />
							<Skeleton className='h-8 w-16 bg-slate-700' />
						</div>
					))}
				</div>

				{/* Queue skeleton */}
				<div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-6'>
					<div className='flex items-center justify-between mb-6'>
						<Skeleton className='h-6 w-48 bg-slate-700' />
						<Skeleton className='h-8 w-32 bg-slate-700' />
					</div>
					<div className='space-y-4'>
						{[1, 2, 3, 4, 5].map((i) => (
							<div key={i} className='bg-slate-800 rounded-lg p-4'>
								<div className='flex items-center gap-4'>
									<Skeleton className='h-16 w-16 rounded-lg bg-slate-700' />
									<div className='flex-1'>
										<Skeleton className='h-4 w-64 bg-slate-700 mb-2' />
										<Skeleton className='h-3 w-48 bg-slate-700 mb-2' />
										<Skeleton className='h-3 w-32 bg-slate-700' />
									</div>
									<div className='flex gap-2'>
										<Skeleton className='h-8 w-20 bg-slate-700' />
										<Skeleton className='h-8 w-20 bg-slate-700' />
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}
