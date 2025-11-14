'use client'

import { Button } from '@/components/ui/button'
import routes from '@/configs/routes'
import {
	Edit,
	Plus,
	Trash2,
	Calendar,
	TrendingUp,
	Pause,
	Play,
} from 'lucide-react'
import Link from 'next/link'
import { LoadingButton } from '@/components/ui/loading-button'
import {
	useGetPromotions,
	useDeletePromotion,
	useUpdatePromotion,
} from '@/hooks/use-seller'
import type { Promotion } from '@/lib/types'
import { useUserStore } from '@/store'

const PromotionsPage = () => {
	const user = useUserStore(state => state.user)
	const { data: promotionsData, isLoading } = useGetPromotions()
	const { mutate: deletePromotion } = useDeletePromotion()
	const { mutate: updatePromotion } = useUpdatePromotion()

	const promotions = promotionsData?.result || []

	// Check if user is PRO seller
	const isPro = user?.accountType === 'PRO_SELLER'

	if (!isPro) {
		return (
			<div className='container mx-auto px-4 py-12'>
				<div className='max-w-2xl mx-auto text-center'>
					<h1 className='text-3xl font-bold mb-4'>PRO Feature</h1>
					<p className='text-muted-foreground mb-8'>
						Promotions Manager is only available for PRO sellers. Upgrade your
						account to create time-limited offers and boost your sales.
					</p>
					<Link href={routes.seller.upgradeToPro}>
						<Button size='lg'>Upgrade to PRO</Button>
					</Link>
				</div>
			</div>
		)
	}

	const handleDelete = (id: string, name: string) => {
		if (
			confirm(
				`Are you sure you want to delete "${name}"? This action cannot be undone.`,
			)
		) {
			deletePromotion(id)
		}
	}

	const handleToggleStatus = (
		id: string,
		currentStatus: Promotion['status'],
	) => {
		const newStatus = currentStatus === 'paused' ? 'active' : 'paused'
		updatePromotion({ id, data: { status: newStatus } })
	}

	const getStatusBadge = (status: Promotion['status']) => {
		const badges = {
			active: 'bg-green-100 text-green-800 border-green-200',
			scheduled: 'bg-blue-100 text-blue-800 border-blue-200',
			expired: 'bg-gray-100 text-gray-800 border-gray-200',
			paused: 'bg-yellow-100 text-yellow-800 border-yellow-200',
		}
		const labels = {
			active: 'Active',
			scheduled: 'Scheduled',
			expired: 'Expired',
			paused: 'Paused',
		}
		return (
			<span
				className={`px-2 py-1 rounded-full text-xs font-medium border ${badges[status]}`}
			>
				{labels[status]}
			</span>
		)
	}

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
		})
	}

	if (isLoading) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<LoadingButton text='Loading promotions...' />
			</div>
		)
	}

	const activePromotions = promotions.filter(p => p.status === 'active')
	const scheduledPromotions = promotions.filter(p => p.status === 'scheduled')
	const expiredPromotions = promotions.filter(p => p.status === 'expired')

	return (
		<div className='container mx-auto px-4 py-8'>
			{/* Header */}
			<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6'>
				<div>
					<h1 className='text-3xl font-bold'>Promotions Manager</h1>
					<p className='text-muted-foreground mt-1'>
						Create and manage time-limited offers for your books
					</p>
				</div>
				<Link href={routes.seller.createPromotion}>
					<Button>
						<Plus className='mr-2 h-4 w-4' />
						Create Promotion
					</Button>
				</Link>
			</div>

			{/* Stats Cards */}
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6'>
				<div className='bg-card border border-border rounded-lg p-4'>
					<div className='flex items-center justify-between'>
						<p className='text-sm text-muted-foreground'>Active</p>
						<TrendingUp className='h-4 w-4 text-green-600' />
					</div>
					<p className='text-2xl font-bold mt-1 text-green-600'>
						{activePromotions.length}
					</p>
				</div>
				<div className='bg-card border border-border rounded-lg p-4'>
					<div className='flex items-center justify-between'>
						<p className='text-sm text-muted-foreground'>Scheduled</p>
						<Calendar className='h-4 w-4 text-blue-600' />
					</div>
					<p className='text-2xl font-bold mt-1 text-blue-600'>
						{scheduledPromotions.length}
					</p>
				</div>
				<div className='bg-card border border-border rounded-lg p-4'>
					<div className='flex items-center justify-between'>
						<p className='text-sm text-muted-foreground'>Expired</p>
						<Calendar className='h-4 w-4 text-gray-600' />
					</div>
					<p className='text-2xl font-bold mt-1'>{expiredPromotions.length}</p>
				</div>
			</div>

			{/* Promotions Table */}
			<div className='bg-card border border-border rounded-lg overflow-hidden'>
				{promotions.length === 0 ? (
					<div className='p-12 text-center'>
						<p className='text-muted-foreground mb-4'>
							You have no promotions yet
						</p>
						<Link href={routes.seller.createPromotion}>
							<Button>
								<Plus className='h-4 w-4 mr-2' />
								Create Your First Promotion
							</Button>
						</Link>
					</div>
				) : (
					<div className='overflow-x-auto'>
						<table className='w-full'>
							<thead className='bg-muted/50 border-b border-border'>
								<tr>
									<th className='px-4 py-3 text-left text-sm font-semibold'>
										Promotion Name
									</th>
									<th className='px-4 py-3 text-left text-sm font-semibold'>
										Discount
									</th>
									<th className='px-4 py-3 text-left text-sm font-semibold hidden md:table-cell'>
										Duration
									</th>
									<th className='px-4 py-3 text-left text-sm font-semibold hidden lg:table-cell'>
										Applied Books
									</th>
									<th className='px-4 py-3 text-left text-sm font-semibold'>
										Status
									</th>
									<th className='px-4 py-3 text-right text-sm font-semibold'>
										Actions
									</th>
								</tr>
							</thead>
							<tbody className='divide-y divide-border'>
								{promotions.map(promotion => (
									<tr
										key={promotion.id}
										className='hover:bg-muted/30 transition-colors'
									>
										<td className='px-4 py-4'>
											<p className='font-medium text-sm'>{promotion.name}</p>
											{promotion.totalRevenue !== undefined && (
												<p className='text-xs text-muted-foreground mt-1'>
													${promotion.totalRevenue.toFixed(2)} revenue •{' '}
													{promotion.itemsSold} sold
												</p>
											)}
										</td>
										<td className='px-4 py-4'>
											<span className='font-semibold text-orange-600'>
												{promotion.discountPercentage}% OFF
											</span>
										</td>
										<td className='px-4 py-4 text-sm hidden md:table-cell'>
											<div className='space-y-1'>
												<p>{formatDate(promotion.startDate)}</p>
												<p className='text-muted-foreground text-xs'>
													to {formatDate(promotion.endDate)}
												</p>
											</div>
										</td>
										<td className='px-4 py-4 text-sm hidden lg:table-cell'>
											{promotion.appliedBooks.length} books
										</td>
										<td className='px-4 py-4'>
											{getStatusBadge(promotion.status)}
										</td>
										<td className='px-4 py-4'>
											<div className='flex items-center justify-end gap-2'>
												{(promotion.status === 'active' ||
													promotion.status === 'paused') && (
													<Button
														variant='ghost'
														size='sm'
														className='h-8 w-8 p-0'
														onClick={() =>
															handleToggleStatus(promotion.id, promotion.status)
														}
														title={
															promotion.status === 'paused' ? 'Resume' : 'Pause'
														}
													>
														{promotion.status === 'paused' ? (
															<Play className='h-4 w-4' />
														) : (
															<Pause className='h-4 w-4' />
														)}
													</Button>
												)}
												<Link href={routes.seller.editPromotion(promotion.id)}>
													<Button
														variant='ghost'
														size='sm'
														className='h-8 w-8 p-0'
													>
														<Edit className='h-4 w-4' />
													</Button>
												</Link>
												<Button
													variant='ghost'
													size='sm'
													className='h-8 w-8 p-0 text-destructive hover:text-destructive'
													onClick={() =>
														handleDelete(promotion.id, promotion.name)
													}
												>
													<Trash2 className='h-4 w-4' />
												</Button>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</div>
		</div>
	)
}

export default PromotionsPage
