'use client'

import { useState } from 'react'
import {
	DollarSign,
	Wallet,
	Clock,
	CheckCircle2,
	ArrowUpRight,
	TrendingUp,
	AlertCircle,
	Building2,
	CreditCard,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog'
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from '@/components/ui/tooltip'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import {
	useGetSellerBalance,
	useGetPayoutHistory,
	useRequestPayout,
} from '@/hooks/use-seller'
import { formatCurrency, cn } from '@/lib/utils'
import { format } from 'date-fns'
import type { PayoutStatus } from '@/lib/@types/seller.type'
import { PayoutsTabSkeleton, PayoutsHistoryTableSkeleton } from './PayoutsSkeleton'
import ConnectOnboardingCard from './ConnectOnboardingCard'

const statusConfig: Record<PayoutStatus, { label: string; color: string; icon: typeof Clock }> = {
	PENDING: { label: 'Pending', color: 'bg-amber-500/10 text-amber-600', icon: Clock },
	PROCESSING: { label: 'Processing', color: 'bg-blue-500/10 text-blue-600', icon: ArrowUpRight },
	COMPLETED: { label: 'Completed', color: 'bg-emerald-500/10 text-emerald-600', icon: CheckCircle2 },
	FAILED: { label: 'Failed', color: 'bg-red-500/10 text-red-600', icon: AlertCircle },
}

const PayoutsTab = () => {
	const [page, setPage] = useState(1)
	const [showRequestModal, setShowRequestModal] = useState(false)
	const [payoutAmount, setPayoutAmount] = useState('')
	const [payoutMethod, setPayoutMethod] = useState('bank_transfer')

	const { data: balanceData, isLoading: balanceLoading } = useGetSellerBalance()
	const { data: historyData, isLoading: historyLoading } = useGetPayoutHistory(page, 10)
	const requestPayoutMutation = useRequestPayout()

	const balance = balanceData?.result
	const payouts = historyData?.result?.data ?? []
	const meta = historyData?.result?.meta

	const handleRequestPayout = () => {
		const amount = parseFloat(payoutAmount)
		if (isNaN(amount) || amount < 10) return

		requestPayoutMutation.mutate(
			{ amount, method: payoutMethod },
			{
				onSuccess: () => {
					setShowRequestModal(false)
					setPayoutAmount('')
				},
			}
		)
	}

	if (balanceLoading) {
		return <PayoutsTabSkeleton />
	}

	return (
		<div className='space-y-6'>
			{/* Balance Overview */}
			<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
				{/* Available Balance */}
				<Card className='bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0'>
					<CardHeader className='pb-2'>
						<CardTitle className='text-sm font-medium text-emerald-100 flex items-center gap-2'>
							<Wallet className='w-4 h-4' />
							Available Balance
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold'>
							{formatCurrency(balance?.availableForPayout ?? 0)}
						</div>
						<p className='text-sm text-emerald-100 mt-1'>
							Ready to withdraw
						</p>
					</CardContent>
				</Card>

				{/* Total Earnings */}
				<Card>
					<CardHeader className='pb-2'>
						<CardTitle className='text-sm font-medium text-slate-500 flex items-center gap-2'>
							<TrendingUp className='w-4 h-4' />
							Total Earnings
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='text-2xl font-bold text-slate-800'>
							{formatCurrency(balance?.totalEarnings ?? 0)}
						</div>
						<p className='text-sm text-slate-500 mt-1'>
							All-time revenue (after {balance?.commissionRate ?? 8}% commission)
						</p>
					</CardContent>
				</Card>

				{/* Processing Payouts */}
				<Card>
					<CardHeader className='pb-2'>
						<CardTitle className='text-sm font-medium text-slate-500 flex items-center gap-2'>
							<Clock className='w-4 h-4' />
							Processing
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='text-2xl font-bold text-amber-600'>
							{formatCurrency(balance?.processingPayouts ?? 0)}
						</div>
						<p className='text-sm text-slate-500 mt-1'>
							Awaiting approval
						</p>
					</CardContent>
				</Card>

				{/* Completed Payouts */}
				<Card>
					<CardHeader className='pb-2'>
						<CardTitle className='text-sm font-medium text-slate-500 flex items-center gap-2'>
							<CheckCircle2 className='w-4 h-4' />
							Total Withdrawn
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='text-2xl font-bold text-slate-800'>
							{formatCurrency(balance?.completedPayouts ?? 0)}
						</div>
						<p className='text-sm text-slate-500 mt-1'>
							Successfully paid out
						</p>
					</CardContent>
				</Card>
			</div>

			{/* Connect Onboarding Card */}
			<ConnectOnboardingCard />

			{/* Request Payout Button */}
			<div className='flex justify-between items-center'>
				<h2 className='text-lg font-semibold text-slate-800'>Payout History</h2>
				<Dialog open={showRequestModal} onOpenChange={setShowRequestModal}>
					<TooltipProvider>
						<Tooltip>
							<TooltipTrigger asChild>
								<span>
									<DialogTrigger asChild>
										<Button
											disabled={(balance?.availableForPayout ?? 0) < 10}
											className='gap-2'
										>
											<DollarSign className='w-4 h-4' />
											Request Payout
										</Button>
									</DialogTrigger>
								</span>
							</TooltipTrigger>
							{(balance?.availableForPayout ?? 0) < 10 && (
								<TooltipContent>
									<p>Minimum payout is $10.00. Your current balance: {formatCurrency(balance?.availableForPayout ?? 0)}</p>
								</TooltipContent>
							)}
						</Tooltip>
					</TooltipProvider>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Request Payout</DialogTitle>
							<DialogDescription>
								Enter the amount you wish to withdraw. Minimum payout is $10.00.
							</DialogDescription>
						</DialogHeader>

						<div className='space-y-4 py-4'>
							<div className='space-y-2'>
								<Label>Available Balance</Label>
								<div className='text-2xl font-bold text-emerald-600'>
									{formatCurrency(balance?.availableForPayout ?? 0)}
								</div>
							</div>

							<div className='space-y-2'>
								<Label htmlFor='amount'>Payout Amount</Label>
								<div className='relative'>
									<span className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-500'>
										$
									</span>
									<Input
										id='amount'
										type='number'
										min='10'
										max={balance?.availableForPayout ?? 0}
										step='0.01'
										placeholder='0.00'
										value={payoutAmount}
										onChange={e => setPayoutAmount(e.target.value)}
										className='pl-8'
									/>
								</div>
								{parseFloat(payoutAmount) > (balance?.availableForPayout ?? 0) && (
									<p className='text-sm text-red-500'>
										Amount exceeds available balance
									</p>
								)}
							</div>

							<div className='space-y-2'>
								<Label>Payout Method</Label>
								<Select value={payoutMethod} onValueChange={setPayoutMethod}>
									<SelectTrigger>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value='bank_transfer'>
											<div className='flex items-center gap-2'>
												<Building2 className='w-4 h-4' />
												Bank Transfer
											</div>
										</SelectItem>
										<SelectItem value='paypal'>
											<div className='flex items-center gap-2'>
												<CreditCard className='w-4 h-4' />
												PayPal
											</div>
										</SelectItem>
									</SelectContent>
								</Select>
							</div>

							<div className='bg-amber-50 border border-amber-200 rounded-lg p-3'>
								<div className='flex gap-2 text-amber-800'>
									<AlertCircle className='w-4 h-4 mt-0.5 flex-shrink-0' />
									<p className='text-sm'>
										Payout requests are reviewed by our team and typically
										processed within 1-3 business days.
									</p>
								</div>
							</div>
						</div>

						<DialogFooter>
							<Button
								variant='outline'
								onClick={() => setShowRequestModal(false)}
							>
								Cancel
							</Button>
							<Button
								onClick={handleRequestPayout}
								disabled={
									requestPayoutMutation.isPending ||
									parseFloat(payoutAmount) < 10 ||
									parseFloat(payoutAmount) > (balance?.availableForPayout ?? 0)
								}
							>
								{requestPayoutMutation.isPending ? 'Submitting...' : 'Submit Request'}
							</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>

			{/* Payout History Table */}
			{historyLoading ? (
				<PayoutsHistoryTableSkeleton />
			) : payouts.length === 0 ? (
				<Card>
					<CardContent className='py-12 text-center'>
						<Wallet className='w-12 h-12 text-slate-300 mx-auto mb-4' />
						<h3 className='text-lg font-medium text-slate-800 mb-2'>
							No payouts yet
						</h3>
						<p className='text-slate-500 max-w-sm mx-auto'>
							When you request a payout, it will appear here. Start selling
							to earn your first payout!
						</p>
					</CardContent>
				</Card>
			) : (
				<Card>
					<div className='overflow-x-auto'>
						<table className='w-full'>
							<thead className='bg-slate-50 border-b'>
								<tr>
									<th className='px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider'>
										Date
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider'>
										Amount
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider'>
										Method
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider'>
										Status
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider'>
										Reference
									</th>
								</tr>
							</thead>
							<tbody className='divide-y divide-slate-200'>
								{payouts.map(payout => {
									const StatusIcon = statusConfig[payout.status].icon
									return (
										<tr key={payout.id} className='hover:bg-slate-50'>
											<td className='px-4 py-4 text-sm text-slate-600'>
												{format(new Date(payout.createdAt), 'MMM d, yyyy')}
											</td>
											<td className='px-4 py-4'>
												<span className='text-sm font-medium text-slate-800'>
													{formatCurrency(payout.amount)}
												</span>
											</td>
											<td className='px-4 py-4 text-sm text-slate-600 capitalize'>
												{payout.method.replace('_', ' ')}
											</td>
											<td className='px-4 py-4'>
												<span
													className={cn(
														'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
														statusConfig[payout.status].color
													)}
												>
													<StatusIcon className='w-3 h-3' />
													{statusConfig[payout.status].label}
												</span>
											</td>
											<td className='px-4 py-4 text-sm text-slate-500 font-mono'>
												{payout.externalReference ?? '-'}
											</td>
										</tr>
									)
								})}
							</tbody>
						</table>
					</div>

					{/* Pagination */}
					{meta && meta.totalPages > 1 && (
						<div className='flex items-center justify-between px-4 py-3 border-t'>
							<p className='text-sm text-slate-500'>
								Showing {payouts.length} of {meta.totalItems} payouts
							</p>
							<div className='flex gap-2'>
								<Button
									variant='outline'
									size='sm'
									onClick={() => setPage(p => p - 1)}
									disabled={!meta.hasPrev}
								>
									Previous
								</Button>
								<Button
									variant='outline'
									size='sm'
									onClick={() => setPage(p => p + 1)}
									disabled={!meta.hasNext}
								>
									Next
								</Button>
							</div>
						</div>
					)}
				</Card>
			)}
		</div>
	)
}

export default PayoutsTab
