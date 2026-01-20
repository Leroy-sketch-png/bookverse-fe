'use client'

import { useState } from 'react'
import { usePendingPayouts, useApprovePayout, useRejectPayout, useSellerPayoutHistory } from '@/hooks/use-admin'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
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
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/utils'
import {
	Wallet,
	Check,
	X,
	Clock,
	Coins,
	User,
	ChevronLeft,
	ChevronRight,
	AlertCircle,
	Banknote,
	History,
	Loader2,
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
	
	// F4: Rejection reason state
	const [rejectReason, setRejectReason] = useState('')
	
	// F8: Seller payout history
	const [historyView, setHistoryView] = useState<{ sellerId: number; sellerName: string } | null>(null)
	const [historyPage, setHistoryPage] = useState(1)
	const { data: historyData, isLoading: historyLoading } = useSellerPayoutHistory(
		historyView?.sellerId ?? null,
		historyPage,
		10
	)

	const handleApprove = (payout: Payout) => {
		setConfirmAction({ type: 'approve', payout })
	}

	const handleReject = (payout: Payout) => {
		setRejectReason('')  // Reset reason on new reject
		setConfirmAction({ type: 'reject', payout })
	}

	const executeAction = () => {
		if (!confirmAction) return

		if (confirmAction.type === 'approve') {
			approveMutation.mutate(confirmAction.payout.id)
		} else {
			rejectMutation.mutate({ payoutId: confirmAction.payout.id, reason: rejectReason || 'No reason provided' })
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
													<button
														type='button'
														onClick={() => {
															if (payout.sellerId) {
																setHistoryView({
																	sellerId: payout.sellerId,
																	sellerName: payout.sellerDisplayName || payout.sellerUsername || 'Unknown Seller'
																})
															}
														}}
														className='text-sm font-medium text-sky-400 hover:text-sky-300 hover:underline text-left flex items-center gap-1'
													>
														{payout.sellerDisplayName || payout.sellerUsername || 'Unknown Seller'}
														<History className='w-3 h-3' />
													</button>
													<p className='text-xs text-slate-400'>
														{payout.sellerEmail || 'No email'}
													</p>
												</div>
											</div>
										</td>

										{/* Amount */}
										<td className='px-6 py-4'>
											<div className='flex items-center gap-2'>
												<Coins className='w-4 h-4 text-green-400' />
												<span className='text-lg font-bold text-white'>
													{formatCurrency(payout.amount)}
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
			<AlertDialog open={!!confirmAction} onOpenChange={() => { setConfirmAction(null); setRejectReason(''); }}>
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
										{formatCurrency(confirmAction.payout.amount)}
									</span>{' '}
									to <span className='font-medium text-white'>
										{confirmAction.payout.sellerDisplayName || confirmAction.payout.sellerUsername}
									</span>?
									<br /><br />
									This will mark the payout as completed. Ensure you have transferred the funds via {confirmAction.payout.method.replace('_', ' ')}.
								</>
							) : (
								<div className='space-y-4'>
									<p>
										Are you sure you want to reject this payout request of{' '}
										<span className='font-bold text-red-400'>
												{formatCurrency(confirmAction?.payout.amount)}
										</span>{' '}
										from <span className='font-medium text-white'>
											{confirmAction?.payout.sellerDisplayName || confirmAction?.payout.sellerUsername}
										</span>?
									</p>
									<p className='text-sm'>
										The amount will be returned to the seller&apos;s available balance.
									</p>
									<div className='space-y-2'>
										<Label htmlFor='reject-reason' className='text-white'>
											Rejection Reason <span className='text-red-400'>*</span>
										</Label>
										<Textarea
											id='reject-reason'
											placeholder='e.g., Invalid bank details, suspicious activity, missing verification...'
											value={rejectReason}
											onChange={(e) => setRejectReason(e.target.value)}
											className='bg-slate-700 border-slate-600 text-white placeholder:text-slate-400'
											rows={3}
										/>
										<p className='text-xs text-slate-400'>
											This reason will be shared with the seller.
										</p>
									</div>
								</div>
							)}
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel 
							className='bg-slate-700 text-white border-slate-600 hover:bg-slate-600'
							disabled={approveMutation.isPending || rejectMutation.isPending}
						>
							Cancel
						</AlertDialogCancel>
						<AlertDialogAction
							onClick={executeAction}
							disabled={
								(confirmAction?.type === 'reject' && !rejectReason.trim()) ||
								approveMutation.isPending ||
								rejectMutation.isPending
							}
							className={
								confirmAction?.type === 'approve'
									? 'bg-green-600 hover:bg-green-700'
									: 'bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed'
							}
						>
							{(approveMutation.isPending || rejectMutation.isPending) && (
								<Loader2 className='w-4 h-4 mr-2 animate-spin' />
							)}
							{confirmAction?.type === 'approve' ? 'Approve Payout' : 'Reject Payout'}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>

			{/* F8: Seller Payout History Dialog */}
			<Dialog open={!!historyView} onOpenChange={(open) => { if (!open) { setHistoryView(null); setHistoryPage(1); } }}>
				<DialogContent className='max-w-2xl max-h-[80vh] overflow-y-auto bg-slate-800 border-slate-700 text-white'>
					<DialogHeader>
						<DialogTitle className='flex items-center gap-2'>
							<History className='w-5 h-5 text-sky-400' />
							Payout History: {historyView?.sellerName}
						</DialogTitle>
						<DialogDescription className='text-slate-400'>
							All payout requests from this seller
						</DialogDescription>
					</DialogHeader>

					{historyLoading ? (
						<div className='flex items-center justify-center py-8'>
							<Loader2 className='w-6 h-6 animate-spin text-slate-400' />
						</div>
					) : !historyData?.result?.data?.length ? (
						<div className='py-8 text-center text-slate-400'>
							<Wallet className='w-8 h-8 mx-auto mb-2 opacity-50' />
							<p>No payout history found</p>
						</div>
					) : (
						<div className='space-y-3'>
							{historyData.result.data.map((payout) => (
								<div
									key={payout.id}
									className='flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border border-slate-600'
								>
									<div className='flex items-center gap-4'>
										<div className='text-center'>
											<p className='text-lg font-bold text-white'>
													{formatCurrency(payout.amount)}
											</p>
											<p className='text-xs text-slate-400 capitalize'>
												{payout.method.replace('_', ' ')}
											</p>
										</div>
										<div className='border-l border-slate-600 pl-4'>
											<p className='text-sm text-slate-300'>
												{format(new Date(payout.createdAt), 'MMM d, yyyy')}
											</p>
											<p className='text-xs text-slate-400'>
												{format(new Date(payout.createdAt), 'h:mm a')}
											</p>
										</div>
									</div>
									<div className='text-right'>
										<Badge
											className={
												payout.status === 'COMPLETED'
													? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
													: payout.status === 'PENDING'
														? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
														: 'bg-red-500/20 text-red-400 border border-red-500/30'
											}
										>
											{payout.status}
										</Badge>
										{payout.rejectionReason && (
											<p className='text-xs text-red-400 mt-1 max-w-[200px] truncate'>
												{payout.rejectionReason}
											</p>
										)}
									</div>
								</div>
							))}

							{/* Pagination */}
							{historyData.result.meta.totalPages > 1 && (
								<div className='flex justify-center items-center gap-2 pt-4'>
									<Button
										variant='outline'
										size='sm'
										onClick={() => setHistoryPage((p) => Math.max(1, p - 1))}
										disabled={!historyData.result.meta.hasPrev}
									>
										<ChevronLeft className='w-4 h-4' />
									</Button>
									<span className='text-sm text-slate-400'>
										Page {historyData.result.meta.page} of {historyData.result.meta.totalPages}
									</span>
									<Button
										variant='outline'
										size='sm'
										onClick={() => setHistoryPage((p) => p + 1)}
										disabled={!historyData.result.meta.hasNext}
									>
										<ChevronRight className='w-4 h-4' />
									</Button>
								</div>
							)}
						</div>
					)}
				</DialogContent>
			</Dialog>
		</div>
	)
}
