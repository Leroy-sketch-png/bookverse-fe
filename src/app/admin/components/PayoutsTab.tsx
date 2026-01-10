'use client'

import { useState } from 'react'
import { usePendingPayouts, useApprovePayout, useRejectPayout } from '@/hooks/use-admin'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
	Wallet,
	Check,
	X,
	Clock,
	DollarSign,
	User,
	ChevronLeft,
	ChevronRight,
	AlertCircle,
	Banknote,
} from 'lucide-react'
import { Payout } from '@/lib/@types/seller.type'
import { format } from 'date-fns'

export default function PayoutsTab() {
	const [page, setPage] = useState(1)
	const limit = 10

	const { data, isLoading, error } = usePendingPayouts(page, limit)
	const approveMutation = useApprovePayout()
	const rejectMutation = useRejectPayout()

	const [confirmAction, setConfirmAction] = useState<{
		type: 'approve' | 'reject'
		payout: Payout
	} | null>(null)

	const handleApprove = (payout: Payout) => {
		setConfirmAction({ type: 'approve', payout })
	}

	const handleReject = (payout: Payout) => {
		setConfirmAction({ type: 'reject', payout })
	}

	const executeAction = () => {
		if (!confirmAction) return

		if (confirmAction.type === 'approve') {
			approveMutation.mutate(confirmAction.payout.id)
		} else {
			rejectMutation.mutate(confirmAction.payout.id)
		}
		setConfirmAction(null)
	}

	const payouts = data?.result?.data || []
	const meta = data?.result?.meta
	const totalPending = meta?.totalItems || 0

	if (isLoading) {
		return (
			<div className='space-y-6'>
				{/* Header skeleton */}
				<div className='flex items-center justify-between'>
					<Skeleton className='h-8 w-64 bg-slate-700' />
					<Skeleton className='h-10 w-32 bg-slate-700' />
				</div>
				{/* Table skeleton */}
				<div className='space-y-3'>
					{[1, 2, 3, 4, 5].map((i) => (
						<Skeleton key={i} className='h-20 w-full bg-slate-700' />
					))}
				</div>
			</div>
		)
	}

	if (error) {
		return (
			<div className='flex flex-col items-center justify-center py-12 text-center'>
				<AlertCircle className='w-12 h-12 text-red-400 mb-4' />
				<h3 className='text-lg font-semibold text-white mb-2'>Failed to Load Payouts</h3>
				<p className='text-slate-400'>Please try again later.</p>
			</div>
		)
	}

	return (
		<div className='space-y-6'>
			{/* Header */}
			<div className='flex items-center justify-between'>
				<div className='flex items-center gap-3'>
					<div className='p-2 bg-amber-500/10 rounded-lg'>
						<Wallet className='w-6 h-6 text-amber-400' />
					</div>
					<div>
						<h2 className='text-xl font-bold text-white'>Pending Payouts</h2>
						<p className='text-sm text-slate-400'>
							{totalPending} payout{totalPending !== 1 ? 's' : ''} awaiting approval
						</p>
					</div>
				</div>

				{/* Stats summary */}
				<div className='flex items-center gap-4'>
					<div className='px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700'>
						<div className='flex items-center gap-2'>
							<Clock className='w-4 h-4 text-amber-400' />
							<span className='text-sm text-slate-400'>Pending</span>
							<span className='text-lg font-bold text-white'>{totalPending}</span>
						</div>
					</div>
				</div>
			</div>

			{/* Empty state */}
			{payouts.length === 0 ? (
				<div className='flex flex-col items-center justify-center py-16 text-center bg-slate-800/30 rounded-xl border border-slate-700/50'>
					<div className='p-4 bg-green-500/10 rounded-full mb-4'>
						<Check className='w-8 h-8 text-green-400' />
					</div>
					<h3 className='text-lg font-semibold text-white mb-2'>All Caught Up!</h3>
					<p className='text-slate-400 max-w-md'>
						There are no pending payout requests at the moment. New requests will appear here.
					</p>
				</div>
			) : (
				<>
					{/* Payouts table */}
					<div className='bg-slate-800/30 rounded-xl border border-slate-700/50 overflow-hidden'>
						<table className='w-full'>
							<thead>
								<tr className='border-b border-slate-700/50'>
									<th className='px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider'>
										Seller
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider'>
										Amount
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider'>
										Method
									</th>
									<th className='px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider'>
										Requested
									</th>
									<th className='px-6 py-4 text-right text-xs font-medium text-slate-400 uppercase tracking-wider'>
										Actions
									</th>
								</tr>
							</thead>
							<tbody className='divide-y divide-slate-700/50'>
								{payouts.map((payout) => (
									<tr
										key={payout.id}
										className='hover:bg-slate-700/20 transition-colors'
									>
										{/* Seller info */}
										<td className='px-6 py-4'>
											<div className='flex items-center gap-3'>
												<div className='w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center'>
													<User className='w-5 h-5 text-slate-400' />
												</div>
												<div>
													<p className='text-sm font-medium text-white'>
														{payout.sellerDisplayName || payout.sellerUsername || 'Unknown Seller'}
													</p>
													<p className='text-xs text-slate-400'>
														{payout.sellerEmail || 'No email'}
													</p>
												</div>
											</div>
										</td>

										{/* Amount */}
										<td className='px-6 py-4'>
											<div className='flex items-center gap-2'>
												<DollarSign className='w-4 h-4 text-green-400' />
												<span className='text-lg font-bold text-white'>
													{payout.amount.toLocaleString('en-US', {
														minimumFractionDigits: 2,
														maximumFractionDigits: 2,
													})}
												</span>
											</div>
										</td>

										{/* Method */}
										<td className='px-6 py-4'>
											<div className='flex items-center gap-2'>
												<Banknote className='w-4 h-4 text-slate-400' />
												<span className='text-sm text-slate-300 capitalize'>
													{payout.method.replace('_', ' ')}
												</span>
											</div>
										</td>

										{/* Requested date */}
										<td className='px-6 py-4'>
											<span className='text-sm text-slate-400'>
												{format(new Date(payout.createdAt), 'MMM d, yyyy')}
											</span>
											<br />
											<span className='text-xs text-slate-500'>
												{format(new Date(payout.createdAt), 'HH:mm')}
											</span>
										</td>

										{/* Actions */}
										<td className='px-6 py-4'>
											<div className='flex items-center justify-end gap-2'>
												<Button
													size='sm'
													onClick={() => handleApprove(payout)}
													disabled={approveMutation.isPending || rejectMutation.isPending}
													className='bg-green-600 hover:bg-green-700 text-white'
												>
													<Check className='w-4 h-4 mr-1' />
													Approve
												</Button>
												<Button
													size='sm'
													variant='outline'
													onClick={() => handleReject(payout)}
													disabled={approveMutation.isPending || rejectMutation.isPending}
													className='border-red-500/50 text-red-400 hover:bg-red-500/10'
												>
													<X className='w-4 h-4 mr-1' />
													Reject
												</Button>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					{/* Pagination */}
					{meta && meta.totalPages > 1 && (
						<div className='flex items-center justify-between'>
							<p className='text-sm text-slate-400'>
								Showing {(page - 1) * limit + 1} to{' '}
								{Math.min(page * limit, meta.totalItems)} of {meta.totalItems}
							</p>
							<div className='flex items-center gap-2'>
								<Button
									variant='outline'
									size='sm'
									onClick={() => setPage((p) => Math.max(1, p - 1))}
									disabled={!meta.hasPrev}
									className='border-slate-700 text-slate-300'
								>
									<ChevronLeft className='w-4 h-4' />
								</Button>
								<span className='text-sm text-slate-400'>
									Page {page} of {meta.totalPages}
								</span>
								<Button
									variant='outline'
									size='sm'
									onClick={() => setPage((p) => p + 1)}
									disabled={!meta.hasNext}
									className='border-slate-700 text-slate-300'
								>
									<ChevronRight className='w-4 h-4' />
								</Button>
							</div>
						</div>
					)}
				</>
			)}

			{/* Confirmation Dialog */}
			<AlertDialog open={!!confirmAction} onOpenChange={() => setConfirmAction(null)}>
				<AlertDialogContent className='bg-slate-800 border-slate-700'>
					<AlertDialogHeader>
						<AlertDialogTitle className='text-white'>
							{confirmAction?.type === 'approve' ? 'Approve Payout' : 'Reject Payout'}
						</AlertDialogTitle>
						<AlertDialogDescription className='text-slate-400'>
							{confirmAction?.type === 'approve' ? (
								<>
									Are you sure you want to approve this payout of{' '}
									<span className='font-bold text-green-400'>
										${confirmAction.payout.amount.toLocaleString('en-US', {
											minimumFractionDigits: 2,
											maximumFractionDigits: 2,
										})}
									</span>{' '}
									to <span className='font-medium text-white'>
										{confirmAction.payout.sellerDisplayName || confirmAction.payout.sellerUsername}
									</span>?
									<br /><br />
									This will mark the payout as completed. Ensure you have transferred the funds via {confirmAction.payout.method.replace('_', ' ')}.
								</>
							) : (
								<>
									Are you sure you want to reject this payout request of{' '}
									<span className='font-bold text-red-400'>
										${confirmAction?.payout.amount.toLocaleString('en-US', {
											minimumFractionDigits: 2,
											maximumFractionDigits: 2,
										})}
									</span>{' '}
									from <span className='font-medium text-white'>
										{confirmAction?.payout.sellerDisplayName || confirmAction?.payout.sellerUsername}
									</span>?
									<br /><br />
									The amount will be returned to the seller&apos;s available balance.
								</>
							)}
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel className='bg-slate-700 text-white border-slate-600 hover:bg-slate-600'>
							Cancel
						</AlertDialogCancel>
						<AlertDialogAction
							onClick={executeAction}
							className={
								confirmAction?.type === 'approve'
									? 'bg-green-600 hover:bg-green-700'
									: 'bg-red-600 hover:bg-red-700'
							}
						>
							{confirmAction?.type === 'approve' ? 'Approve Payout' : 'Reject Payout'}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	)
}
