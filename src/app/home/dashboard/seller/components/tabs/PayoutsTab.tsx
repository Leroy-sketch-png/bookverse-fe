'use client'

import { useState } from 'react'
import {
	Coins,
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
	PENDING: { label: 'Pending', color: 'bg-warning/10 text-warning', icon: Clock },
	PROCESSING: { label: 'Processing', color: 'bg-burgundy/10 text-burgundy', icon: ArrowUpRight },
	COMPLETED: { label: 'Completed', color: 'bg-success/10 text-success', icon: CheckCircle2 },
	FAILED: { label: 'Failed', color: 'bg-error/10 text-error', icon: AlertCircle },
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
				<Card className='bg-gradient-to-br from-forest to-forest-dark text-white border-0'>
					<CardHeader className='pb-2'>
						<CardTitle className='text-sm font-medium text-forest-light flex items-center gap-2'>
							<Wallet className='w-4 h-4' />
							Available Balance
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold'>
							{formatCurrency(balance?.availableForPayout ?? 0)}
						</div>
						<p className='text-sm text-forest-light mt-1'>
							Ready to withdraw
						</p>
					</CardContent>
				</Card>

				{/* Total Earnings */}
				<Card>
					<CardHeader className='pb-2'>
						<CardTitle className='text-sm font-medium text-stone flex items-center gap-2'>
							<TrendingUp className='w-4 h-4' />
							Total Earnings
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='text-2xl font-bold text-charcoal'>
							{formatCurrency(balance?.totalEarnings ?? 0)}
						</div>
						<p className='text-sm text-stone mt-1'>
							All-time revenue (after {balance?.commissionRate ?? 8}% commission)
						</p>
					</CardContent>
				</Card>

				{/* Processing Payouts */}
				<Card>
					<CardHeader className='pb-2'>
						<CardTitle className='text-sm font-medium text-stone flex items-center gap-2'>
							<Clock className='w-4 h-4' />
							Processing
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='text-2xl font-bold text-warning'>
							{formatCurrency(balance?.processingPayouts ?? 0)}
						</div>
						<p className='text-sm text-stone mt-1'>
							Awaiting approval
						</p>
					</CardContent>
				</Card>

				{/* Completed Payouts */}
				<Card>
					<CardHeader className='pb-2'>
						<CardTitle className='text-sm font-medium text-stone flex items-center gap-2'>
							<CheckCircle2 className='w-4 h-4' />
							Total Withdrawn
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='text-2xl font-bold text-charcoal'>
							{formatCurrency(balance?.completedPayouts ?? 0)}
						</div>
						<p className='text-sm text-stone mt-1'>
							Successfully paid out
						</p>
					</CardContent>
				</Card>
			</div>

			{/* Connect Onboarding Card */}
			<ConnectOnboardingCard />

			{/* Request Payout Button */}
			<div className='flex justify-between items-center'>
				<h2 className='text-lg font-semibold text-charcoal'>Payout History</h2>
				<Dialog open={showRequestModal} onOpenChange={setShowRequestModal}>
					<TooltipProvider>
						<Tooltip>
							<TooltipTrigger asChild>
								<span>
									<DialogTrigger asChild>
										<Button
										disabled={(balance?.availableForPayout ?? 0) < (balance?.minPayoutAmount ?? 100000)}
											className='gap-2'
										>
											<Coins className='w-4 h-4' />
											Request Payout
										</Button>
									</DialogTrigger>
								</span>
							</TooltipTrigger>
								{(balance?.availableForPayout ?? 0) < (balance?.minPayoutAmount ?? 100000) && (
									<TooltipContent>
										<p>Minimum payout is {formatCurrency(balance?.minPayoutAmount ?? 100000)}. Your current balance: {formatCurrency(balance?.availableForPayout ?? 0)}</p>
								</TooltipContent>
							)}
						</Tooltip>
					</TooltipProvider>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Request Payout</DialogTitle>
							<DialogDescription>
								Enter the amount you wish to withdraw. Minimum payout is {formatCurrency(balance?.minPayoutAmount ?? 100000)}.
							</DialogDescription>
						</DialogHeader>

						<div className='space-y-4 py-4'>
							<div className='space-y-2'>
								<Label>Available Balance</Label>
								<div className='text-2xl font-bold text-forest'>
									{formatCurrency(balance?.availableForPayout ?? 0)}
								</div>
							</div>

							<div className='space-y-2'>
								<Label htmlFor='amount'>Payout Amount</Label>
								<div className='relative'>
									<span className='absolute left-3 top-1/2 -translate-y-1/2 text-stone'>
										₫
									</span>
									<Input
										id='amount'
										type='number'
											min={balance?.minPayoutAmount ?? 100000}
											max={balance?.availableForPayout ?? 0}
											step='1000'
											placeholder={String(balance?.minPayoutAmount ?? 100000)}
										value={payoutAmount}
										onChange={e => setPayoutAmount(e.target.value)}
										className='pl-8'
									/>
								</div>
								{parseFloat(payoutAmount) > (balance?.availableForPayout ?? 0) && (
									<p className='text-sm text-error'>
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

							<div className='bg-warning/10 border border-warning/30 rounded-lg p-3'>
								<div className='flex gap-2 text-warning-dark'>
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
						<Wallet className='w-12 h-12 text-linen mx-auto mb-4' />
						<h3 className='text-lg font-medium text-charcoal mb-2'>
							No payouts yet
						</h3>
						<p className='text-stone max-w-sm mx-auto'>
							When you request a payout, it will appear here. Start selling
							to earn your first payout!
						</p>
					</CardContent>
				</Card>
			) : (
				<Card>
					<div className='overflow-x-auto'>
						<table className='w-full'>
							<thead className='bg-parchment border-b'>
								<tr>
									<th className='px-4 py-3 text-left text-xs font-medium text-stone uppercase tracking-wider'>
										Date
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-stone uppercase tracking-wider'>
										Amount
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-stone uppercase tracking-wider'>
										Method
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-stone uppercase tracking-wider'>
										Status
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-stone uppercase tracking-wider'>
										Reference
									</th>
								</tr>
							</thead>
							<tbody className='divide-y divide-linen'>
								{payouts.map(payout => {
									const StatusIcon = statusConfig[payout.status].icon
									return (
										<tr key={payout.id} className='hover:bg-parchment'>
											<td className='px-4 py-4 text-sm text-walnut'>
												{format(new Date(payout.createdAt), 'MMM d, yyyy')}
											</td>
											<td className='px-4 py-4'>
												<span className='text-sm font-medium text-charcoal'>
													{formatCurrency(payout.amount)}
												</span>
											</td>
											<td className='px-4 py-4 text-sm text-walnut capitalize'>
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
											<td className='px-4 py-4 text-sm text-stone font-mono'>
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
							<p className='text-sm text-stone'>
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
