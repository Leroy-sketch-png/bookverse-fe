'use client'

import { Skeleton } from '@/components/ui/skeleton'

export function ListingsTableSkeleton({ rows = 5 }: { rows?: number }) {
	return (
		<div className='bg-card border border-border rounded-lg overflow-hidden'>
			<div className='overflow-x-auto'>
				<table className='w-full'>
					<thead className='bg-muted/50 border-b border-border'>
						<tr>
							<th className='px-4 py-3 text-left'>
								<Skeleton className='h-4 w-16' />
							</th>
							<th className='px-4 py-3 text-left hidden md:table-cell'>
								<Skeleton className='h-4 w-20' />
							</th>
							<th className='px-4 py-3 text-left'>
								<Skeleton className='h-4 w-12' />
							</th>
							<th className='px-4 py-3 text-left'>
								<Skeleton className='h-4 w-12' />
							</th>
							<th className='px-4 py-3 text-left hidden lg:table-cell'>
								<Skeleton className='h-4 w-12' />
							</th>
							<th className='px-4 py-3 text-left hidden xl:table-cell'>
								<Skeleton className='h-4 w-12' />
							</th>
							<th className='px-4 py-3 text-left hidden xl:table-cell'>
								<Skeleton className='h-4 w-14' />
							</th>
							<th className='px-4 py-3 text-left'>
								<Skeleton className='h-4 w-16' />
							</th>
							<th className='px-4 py-3 text-right'>
								<Skeleton className='h-4 w-16 ml-auto' />
							</th>
						</tr>
					</thead>
					<tbody className='divide-y divide-border'>
						{Array.from({ length: rows }).map((_, i) => (
							<tr key={i}>
								<td className='px-4 py-4'>
									<div className='flex items-center gap-3'>
										<Skeleton className='w-12 h-16 rounded flex-shrink-0' />
										<div className='space-y-2'>
											<Skeleton className='h-4 w-32' />
											<Skeleton className='h-3 w-24' />
										</div>
									</div>
								</td>
								<td className='px-4 py-4 hidden md:table-cell'>
									<Skeleton className='h-4 w-20' />
								</td>
								<td className='px-4 py-4'>
									<Skeleton className='h-4 w-16' />
								</td>
								<td className='px-4 py-4'>
									<Skeleton className='h-4 w-8' />
								</td>
								<td className='px-4 py-4 hidden lg:table-cell'>
									<Skeleton className='h-4 w-8' />
								</td>
								<td className='px-4 py-4 hidden xl:table-cell'>
									<Skeleton className='h-4 w-10' />
								</td>
								<td className='px-4 py-4 hidden xl:table-cell'>
									<Skeleton className='h-4 w-10' />
								</td>
								<td className='px-4 py-4'>
									<Skeleton className='h-6 w-16 rounded-full' />
								</td>
								<td className='px-4 py-4'>
									<div className='flex items-center justify-end gap-2'>
										<Skeleton className='h-8 w-8 rounded' />
										<Skeleton className='h-8 w-8 rounded' />
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}

export function StatsCardsSkeleton() {
	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
			{Array.from({ length: 4 }).map((_, i) => (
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
