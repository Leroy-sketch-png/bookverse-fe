'use client'

import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

export function PayoutsBalanceSkeleton() {
	return (
		<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
			{/* Available Balance - gradient card */}
			<Card className='bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border-emerald-500/20'>
				<CardHeader className='pb-2'>
					<div className='flex items-center gap-2'>
						<Skeleton className='w-4 h-4 rounded' />
						<Skeleton className='h-4 w-28' />
					</div>
				</CardHeader>
				<CardContent>
					<Skeleton className='h-9 w-32 mb-1' />
					<Skeleton className='h-4 w-24' />
				</CardContent>
			</Card>

			{/* Other 3 stats cards */}
			{Array.from({ length: 3 }).map((_, i) => (
				<Card key={i}>
					<CardHeader className='pb-2'>
						<div className='flex items-center gap-2'>
							<Skeleton className='w-4 h-4 rounded' />
							<Skeleton className='h-4 w-24' />
						</div>
					</CardHeader>
					<CardContent>
						<Skeleton className='h-8 w-28 mb-1' />
						<Skeleton className='h-4 w-20' />
					</CardContent>
				</Card>
			))}
		</div>
	)
}

export function PayoutsHistoryTableSkeleton({ rows = 5 }: { rows?: number }) {
	return (
		<Card>
			<CardHeader className='flex flex-row items-center justify-between'>
				<div className='space-y-2'>
					<Skeleton className='h-6 w-32' />
					<Skeleton className='h-4 w-48' />
				</div>
				<Skeleton className='h-10 w-36' />
			</CardHeader>
			<CardContent>
				<div className='overflow-x-auto'>
					<table className='w-full'>
						<thead className='border-b border-border'>
							<tr>
								<th className='px-4 py-3 text-left'>
									<Skeleton className='h-4 w-12' />
								</th>
								<th className='px-4 py-3 text-left'>
									<Skeleton className='h-4 w-16' />
								</th>
								<th className='px-4 py-3 text-left'>
									<Skeleton className='h-4 w-16' />
								</th>
								<th className='px-4 py-3 text-left'>
									<Skeleton className='h-4 w-20' />
								</th>
								<th className='px-4 py-3 text-left'>
									<Skeleton className='h-4 w-14' />
								</th>
							</tr>
						</thead>
						<tbody className='divide-y divide-border'>
							{Array.from({ length: rows }).map((_, i) => (
								<tr key={i}>
									<td className='px-4 py-4'>
										<Skeleton className='h-4 w-24' />
									</td>
									<td className='px-4 py-4'>
										<Skeleton className='h-4 w-20' />
									</td>
									<td className='px-4 py-4'>
										<div className='flex items-center gap-2'>
											<Skeleton className='w-4 h-4 rounded' />
											<Skeleton className='h-4 w-24' />
										</div>
									</td>
									<td className='px-4 py-4'>
										<Skeleton className='h-4 w-28' />
									</td>
									<td className='px-4 py-4'>
										<Skeleton className='h-6 w-20 rounded-full' />
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</CardContent>
		</Card>
	)
}

export function PayoutsTabSkeleton() {
	return (
		<div className='space-y-6'>
			<PayoutsBalanceSkeleton />
			<PayoutsHistoryTableSkeleton />
		</div>
	)
}
