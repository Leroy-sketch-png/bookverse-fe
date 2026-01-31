'use client'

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
	Crown,
	Sparkles,
	Loader2,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { LoadingButton } from '@/components/ui/loading-button'
import {
	useGetPromotions,
	useDeletePromotion,
	useTogglePromotionStatus,
} from '@/hooks/use-seller'
import { useUserStore, useAuthStore } from '@/store'
import { useGetMe } from '@/hooks/use-get-me'
import { Promotion } from '@/lib/@types'
import { formatCurrency } from '@/lib/utils'
import Loading from '@/components/ui/loading'
import { isProSeller } from '@/lib/enums'

type DeleteConfirmation = { id: number; name: string } | null

const PromotionsPage = () => {
	const { setUser } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	
	// Use fresh API data for role check
	const { data: freshUserData, isLoading: userLoading } = useGetMe(hasHydrated && isLoggedIn === true)
	
	useEffect(() => {
		if (freshUserData) setUser(freshUserData.result)
	}, [freshUserData, setUser])
	
	const user = freshUserData?.result
	
	const { data: promotionsData, isLoading } = useGetPromotions()
	const { mutate: deletePromotion, isPending: isDeleting } = useDeletePromotion()
	const { mutate: toggleStatus, isPending: isToggling } = useTogglePromotionStatus()
	const [deleteConfirmation, setDeleteConfirmation] = useState<DeleteConfirmation>(null)

	const promotionsResult = promotionsData?.result
	const promotions: Promotion[] = Array.isArray(promotionsResult) 
		? promotionsResult 
		: promotionsResult?.data || []

	// Check if user is PRO seller
	// FIX: Use helper for consistent account type checking
	const isPro = isProSeller(user?.accountType)
	
	// Show loading while fetching user data
	if (!hasHydrated || userLoading) return <Loading />

	if (!isPro) {
		return (
			<div className='min-h-screen bg-muted/30 py-16 px-4'>
				<div className='max-w-2xl mx-auto text-center'>
					<div className='w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-6'>
						<Crown className='w-8 h-8 text-amber-600' />
					</div>
					<h1 className='text-3xl font-bold text-charcoal mb-4'>PRO Feature</h1>
					<p className='text-walnut mb-8 max-w-md mx-auto'>
						Promotions Manager is exclusively available for PRO sellers. Create time-limited offers and boost your sales with powerful promotion tools.
					</p>
					<div className='flex flex-col sm:flex-row gap-3 justify-center'>
						<Link href={routes.seller.upgradeToPro}>
							<Button size='lg' className='gap-2'>
								<Sparkles className='w-4 h-4' />
								Upgrade to PRO
							</Button>
						</Link>
						<Link href={routes.seller.listings}>
							<Button variant='outline' size='lg'>
								Back to Products
							</Button>
						</Link>
					</div>
				</div>
			</div>
		)
	}

	const handleDelete = (id: number, name: string) => {
		setDeleteConfirmation({ id, name })
	}

	const confirmDelete = () => {
		if (deleteConfirmation) {
			deletePromotion(deleteConfirmation.id)
			setDeleteConfirmation(null)
		}
	}

	const handleToggleStatus = (
		id: number,
		currentStatus: Promotion['status'],
	) => {
		if (isToggling) return // Prevent double-clicks
		const newStatus = currentStatus === 'PAUSED' ? 'ACTIVE' : 'PAUSED'
		toggleStatus({ id, status: newStatus })
	}

	const getStatusBadge = (status: Promotion['status']) => {
		const badges: Record<string, string> = {
			ACTIVE: 'bg-success/10 text-success border-success/20',
			SCHEDULED: 'bg-burgundy/10 text-burgundy border-burgundy/20',
			EXPIRED: 'bg-linen text-charcoal border-linen',
			PAUSED: 'bg-warning/10 text-warning border-warning/20',
		}
		const labels: Record<string, string> = {
			ACTIVE: 'Active',
			SCHEDULED: 'Scheduled',
			EXPIRED: 'Expired',
			PAUSED: 'Paused',
		}
		return (
			<span
				className={`px-2 py-1 rounded-full text-xs font-medium border ${badges[status] || badges.ACTIVE}`}
			>
				{labels[status] || status}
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

	const activePromotions = promotions.filter(p => p.status === 'ACTIVE')
	const scheduledPromotions = promotions.filter(p => p.status === 'SCHEDULED')
	const expiredPromotions = promotions.filter(p => p.status === 'EXPIRED')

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
						<Calendar className='h-4 w-4 text-burgundy' />
					</div>
					<p className='text-2xl font-bold mt-1 text-burgundy'>
						{scheduledPromotions.length}
					</p>
				</div>
				<div className='bg-card border border-border rounded-lg p-4'>
					<div className='flex items-center justify-between'>
						<p className='text-sm text-muted-foreground'>Expired</p>
						<Calendar className='h-4 w-4 text-walnut' />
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
												{formatCurrency(promotion.totalRevenue)} revenue •{' '}
												{promotion.itemsSold} sold
											</p>
										)}
									</td>
									<td className='px-4 py-4'>
										<span className='font-semibold text-orange-600'>
											{(promotion.type ?? promotion.discountType ?? 'PERCENTAGE') === 'PERCENTAGE'
												? `${promotion.value ?? promotion.discountPercentage ?? 0}% OFF`
												: `${formatCurrency(promotion.value ?? promotion.discountPercentage ?? 0)} OFF`}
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
											{(promotion.applicableListingIds ?? promotion.appliedBooks ?? []).length} books
										</td>
										<td className='px-4 py-4'>
											{getStatusBadge(promotion.status)}
										</td>
										<td className='px-4 py-4'>
											<div className='flex items-center justify-end gap-2'>
												{(promotion.status === 'ACTIVE' ||
													promotion.status === 'PAUSED') && (
													<Button
														variant='ghost'
														size='sm'
														className='h-8 w-8 p-0'
														disabled={isToggling}
														onClick={() =>
															handleToggleStatus(promotion.id, promotion.status)
														}
														title={
															promotion.status === 'PAUSED' ? 'Resume' : 'Pause'
														}
													>
														{isToggling ? (
															<Loader2 className='h-4 w-4 animate-spin' />
														) : promotion.status === 'PAUSED' ? (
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

			{/* Delete Confirmation Dialog */}
			<AlertDialog open={!!deleteConfirmation} onOpenChange={() => setDeleteConfirmation(null)}>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Delete promotion?</AlertDialogTitle>
						<AlertDialogDescription>
							Are you sure you want to delete &quot;{deleteConfirmation?.name}&quot;? This action cannot be undone.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
						<AlertDialogAction 
							onClick={confirmDelete} 
							className='bg-red-600 hover:bg-red-700'
							disabled={isDeleting}
						>
							{isDeleting ? 'Deleting...' : 'Delete'}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	)
}

export default PromotionsPage
