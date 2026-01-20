'use client'

import { use } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
	ArrowLeft,
	Package,
	Truck,
	CheckCircle2,
	XCircle,
	Clock,
	MapPin,
	AlertTriangle,
	Loader2,
	Star,
	MessageSquare,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

import { useOrderDetail, useCancelOrder } from '@/hooks/use-orders'
import { useCreateReview } from '@/hooks/use-reviews'
import { formatCurrency } from '@/lib/utils'
import type { OrderStatus, OrderItem } from '@/lib/@types/order.type'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import FileDisputeModal from '@/components/modals/FileDisputeModal'
import { useAuthStore } from '@/store'
import routes from '@/configs/routes'

interface OrderDetailPageProps {
	params: Promise<{ id: string }>
}

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
	const router = useRouter()
	const { id } = use(params)
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const { data: order, isLoading, error, refetch } = useOrderDetail(id)
	const cancelOrder = useCancelOrder()
	const { mutate: createReview, isPending: isSubmittingReview } = useCreateReview()
	
	const [cancelReason, setCancelReason] = useState('Changed my mind')
	const [customCancelReason, setCustomCancelReason] = useState('')
	const [isDisputeModalOpen, setIsDisputeModalOpen] = useState(false)
	
	// Auth guard - redirect guests to login
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.replace(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])
	
	// Review modal state
	const [reviewItem, setReviewItem] = useState<OrderItem | null>(null)
	const [reviewRating, setReviewRating] = useState(5)
	const [reviewComment, setReviewComment] = useState('')
	const [reviewedItems, setReviewedItems] = useState<Set<number>>(new Set())

	const handleOpenReviewModal = (item: OrderItem) => {
		setReviewItem(item)
		setReviewRating(5)
		setReviewComment('')
	}

	const handleCloseReviewModal = () => {
		setReviewItem(null)
		setReviewRating(5)
		setReviewComment('')
	}

	const handleSubmitReview = () => {
		if (!reviewItem || !order) return
		
		createReview(
			{
				orderId: order.id,
				orderItemId: reviewItem.id,
				listingId: reviewItem.listing.id,
				sellerId: order.seller.id,
				data: {
					rating: reviewRating,
					comment: reviewComment.trim(),
				},
			},
			{
				onSuccess: () => {
					toast.success('Review submitted! Thank you for your feedback.')
					setReviewedItems(prev => new Set(prev).add(reviewItem.id))
					handleCloseReviewModal()
				},
			}
		)
	}

	const [hoverRating, setHoverRating] = useState(0)

	const renderStars = (rating: number, interactive = false) => {
		const displayRating = interactive && hoverRating > 0 ? hoverRating : rating
		return (
			<div className='flex gap-1'>
				{[1, 2, 3, 4, 5].map((star) => (
					<button
						key={star}
						type='button'
						disabled={!interactive}
						onClick={() => interactive && setReviewRating(star)}
						onMouseEnter={() => interactive && setHoverRating(star)}
						onMouseLeave={() => interactive && setHoverRating(0)}
						className={`${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}`}
					>
						<Star
							className={`w-6 h-6 ${
								star <= displayRating
									? 'fill-gold text-gold'
									: 'text-stone'
							}`}
						/>
					</button>
				))}
			</div>
		)
	}

	const statusLabel: Record<OrderStatus, string> = {
		PENDING: 'Pending',
		CONFIRMED: 'Confirmed',
		PROCESSING: 'Processing',
		SHIPPED: 'Shipped',
		DELIVERED: 'Delivered',
		CANCELLED: 'Cancelled',
		REFUNDED: 'Refunded',
	}

	const statusVariant = (status: OrderStatus) => {
		switch (status) {
			case 'DELIVERED':
				return 'default'
			case 'SHIPPED':
				return 'secondary'
			case 'CANCELLED':
			case 'REFUNDED':
				return 'destructive'
			default:
				return 'outline'
		}
	}

	const StatusIcon = ({ status }: { status: OrderStatus }) => {
		switch (status) {
			case 'DELIVERED':
				return <CheckCircle2 className='w-5 h-5 text-green-500' />
			case 'SHIPPED':
				return <Truck className='w-5 h-5 text-info' />
			case 'CANCELLED':
			case 'REFUNDED':
				return <XCircle className='w-5 h-5 text-red-500' />
			case 'PROCESSING':
				return <Package className='w-5 h-5 text-yellow-500' />
			default:
				return <Clock className='w-5 h-5 text-stone' />
		}
	}

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString(undefined, {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		})
	}

	const canCancel = order && ['PENDING', 'PROCESSING'].includes(order.status)

	const handleCancelOrder = async () => {
		if (!order) return
		const finalReason = cancelReason === 'Other' && customCancelReason.trim() 
			? customCancelReason.trim() 
			: cancelReason
		try {
			await cancelOrder.mutateAsync({
				orderId: order.id.toString(),
				reason: finalReason,
			})
			toast.success('Order cancelled successfully')
			refetch()
		} catch {
			// Error handled by hook
		}
	}

	// Wait for auth hydration or during redirect
	if (!hasHydrated || !isLoggedIn) {
		return (
			<div className='container max-w-4xl mx-auto py-8 px-4 flex items-center justify-center min-h-[60vh]'>
				<Loader2 className='h-10 w-10 animate-spin text-burgundy' />
			</div>
		)
	}

	// Loading skeleton
	if (isLoading) {
		return (
			<div className='container max-w-4xl mx-auto py-8 px-4 space-y-6'>
				<Skeleton className='h-8 w-32' />
				<Card>
					<CardHeader>
						<Skeleton className='h-6 w-48' />
					</CardHeader>
					<CardContent className='space-y-4'>
						<Skeleton className='h-24 w-full' />
						<Skeleton className='h-24 w-full' />
					</CardContent>
				</Card>
			</div>
		)
	}

	// Error state - differentiate 404 vs 403
	if (error || !order) {
		// P1 Fix: Differentiate between 404 (not found) and 403 (forbidden)
		const status = (error as { response?: { status?: number } })?.response?.status
		const is403 = status === 403
		
		return (
			<div className='container max-w-4xl mx-auto py-8 px-4'>
				<div className='flex flex-col items-center justify-center py-16 text-center'>
					<AlertTriangle className={`w-16 h-16 mb-4 ${is403 ? 'text-warning' : 'text-error'}`} />
					<h2 className='text-xl font-semibold text-charcoal mb-2'>
						{is403 ? 'Access Denied' : 'Order Not Found'}
					</h2>
					<p className='text-walnut mb-4'>
						{is403 
							? "You don't have permission to view this order. It may belong to another account."
							: "The order you're looking for doesn't exist or has been removed."}
					</p>
					<Link href='/home/my-account'>
						<Button>{is403 ? 'Go to My Orders' : 'Back to My Account'}</Button>
					</Link>
				</div>
			</div>
		)
	}

	return (
		<div className='container max-w-4xl mx-auto py-8 px-4 space-y-6'>
			{/* Back button */}
			<Link
				href='/home/my-account'
				className='inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors'
			>
				<ArrowLeft className='w-4 h-4 mr-1' />
				Back to My Account
			</Link>

			{/* Order Header */}
			<div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
				<div>
					<h1 className='text-2xl font-bold'>Order #{order.orderNumber}</h1>
					<p className='text-sm text-muted-foreground'>
						Placed on {formatDate(order.createdAt)}
					</p>
				</div>
				<div className='flex items-center gap-3'>
					<StatusIcon status={order.status} />
					<Badge variant={statusVariant(order.status)} className='text-sm'>
						{statusLabel[order.status]}
					</Badge>
				</div>
			</div>

			{/* Order Timeline */}
			{order.timeline && order.timeline.length > 0 && (
				<Card>
					<CardHeader>
						<CardTitle className='text-lg'>Order Timeline</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='space-y-4'>
							{order.timeline.map((event, idx) => (
								<div key={idx} className='flex gap-3'>
									<div className='flex flex-col items-center'>
										<div
											className={`w-3 h-3 rounded-full ${
												idx === 0 ? 'bg-primary' : 'bg-stone'
											}`}
										/>
										{idx < order.timeline!.length - 1 && (
											<div className='w-0.5 h-full bg-linen min-h-8' />
										)}
									</div>
									<div className='pb-4'>
										<p className='font-medium'>{event.status}</p>
										<p className='text-sm text-muted-foreground'>
											{formatDate(event.timestamp)}
										</p>
										{event.note && (
											<p className='text-sm text-muted-foreground mt-1'>
												{event.note}
											</p>
										)}
									</div>
								</div>
							))}
						</div>
					</CardContent>
				</Card>
			)}

			{/* Order Items */}
			<Card>
				<CardHeader>
					<CardTitle className='text-lg'>
						Items ({order.items.length})
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className='divide-y'>
						{order.items.map((item) => {
							const primaryPhoto = item.listing?.book?.coverImage
							const title = item.listing?.book?.title || 'Unknown Book'
							return (
							<div key={item.id} className='flex gap-4 py-4 first:pt-0 last:pb-0'>
								<div className='relative w-16 h-20 bg-linen rounded overflow-hidden flex-shrink-0'>
									{primaryPhoto ? (
										<Image
											src={primaryPhoto}
											alt={title}
											fill
											sizes='64px'
											className='object-cover'
										/>
									) : (
										<div className='w-full h-full flex items-center justify-center'>
											<Package className='w-6 h-6 text-stone' />
										</div>
									)}
								</div>
								<div className='flex-1 min-w-0'>
									<Link
												href={`/listings/${item.listing?.id}`}
										className='font-medium hover:text-primary transition-colors line-clamp-1'
									>
										{title}
									</Link>
									<p className='text-sm text-muted-foreground'>
										Qty: {item.quantity}
									</p>
									{/* Write Review button - only for DELIVERED orders */}
									{order.status === 'DELIVERED' && (
										<div className='mt-2'>
											{reviewedItems.has(item.id) ? (
												<span className='inline-flex items-center gap-1 text-xs text-green-600'>
													<CheckCircle2 className='w-3 h-3' />
													Review submitted
												</span>
											) : (
												<Button
													variant='outline'
													size='sm'
													onClick={() => handleOpenReviewModal(item)}
													className='h-7 text-xs gap-1'
												>
													<MessageSquare className='w-3 h-3' />
													Write Review
												</Button>
											)}
										</div>
									)}
								</div>
								<div className='text-right'>
								<p className='font-semibold'>{formatCurrency(item.priceAtPurchase)}</p>
								{item.quantity > 1 && (
									<p className='text-xs text-muted-foreground'>
										{formatCurrency(item.priceAtPurchase / item.quantity)} each
									</p>
								)}
							</div>
						</div>
						)
					})}
				</div>

				<Separator className='my-4' />

				{/* Order Summary */}
				<div className='space-y-2'>
					<div className='flex justify-between text-sm'>
						<span className='text-muted-foreground'>Subtotal</span>
						<span>{formatCurrency(order.summary.subtotal)}</span>
					</div>
					<div className='flex justify-between text-sm'>
						<span className='text-muted-foreground'>Shipping</span>
						<span>{formatCurrency(order.summary.shipping, { showFreeForZero: true })}</span>
					</div>
					{order.summary.discount > 0 && (
						<div className='flex justify-between text-sm text-green-600'>
							<span>Discount</span>
							<span>-{formatCurrency(order.summary.discount)}</span>
						</div>
					)}
					<Separator />
					<div className='flex justify-between font-semibold text-lg'>
						<span>Total</span>
						<span>{formatCurrency(order.summary.total)}</span>
					</div>
				</div>
			</CardContent>
		</Card>

			{/* Shipping Address */}
			<Card>
				<CardHeader>
					<CardTitle className='text-lg flex items-center gap-2'>
						<MapPin className='w-4 h-4' />
						Shipping Address
					</CardTitle>
				</CardHeader>
				<CardContent>
					<div className='text-sm space-y-1'>
						<p className='font-medium'>{order.shipping.address.fullName}</p>
						<p className='text-muted-foreground'>{order.shipping.address.phone}</p>
						<p className='text-muted-foreground'>
							{order.shipping.address.addressLine1}
							{order.shipping.address.addressLine2 &&
								`, ${order.shipping.address.addressLine2}`}
						</p>
						<p className='text-muted-foreground'>
							{order.shipping.address.city}{order.shipping.address.postalCode && `, ${order.shipping.address.postalCode}`}
						</p>
						{order.shipping.address.country && <p className='text-muted-foreground'>{order.shipping.address.country}</p>}
					</div>
				</CardContent>
			</Card>

			{/* Tracking Info */}
			{order.shipping.trackingNumber && (
				<Card>
					<CardHeader>
						<CardTitle className='text-lg flex items-center gap-2'>
							<Truck className='w-4 h-4' />
							Tracking Information
						</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						<div className='text-sm space-y-2'>
							{order.shipping.carrier && (
								<p>
									<span className='text-muted-foreground'>Carrier:</span>{' '}
									<span className='font-medium'>{order.shipping.carrier}</span>
								</p>
							)}
							<p>
								<span className='text-muted-foreground'>Tracking #:</span>{' '}
								<span className='font-mono'>{order.shipping.trackingNumber}</span>
							</p>
							{order.estimatedDelivery && (
								<p>
									<span className='text-muted-foreground'>Estimated Delivery:</span>{' '}
									<span className='font-medium'>
										{new Date(order.estimatedDelivery).toLocaleDateString(undefined, {
											weekday: 'long',
											year: 'numeric',
											month: 'long',
											day: 'numeric',
										})}
									</span>
								</p>
							)}
							{order.shipping.trackingUrl && (
								<a
									href={order.shipping.trackingUrl}
									target='_blank'
									rel='noopener noreferrer'
									className='inline-flex items-center gap-1 text-primary hover:underline mt-2'
								>
									Track on Carrier Website →
								</a>
							)}
						</div>

						{/* Order Timeline */}
						{order.timeline && order.timeline.length > 0 && (
							<div className='border-t pt-4 mt-4'>
								<h4 className='font-medium mb-3'>Shipping Updates</h4>
								<div className='space-y-3'>
									{order.timeline.map((event, index) => (
										<div key={index} className='flex gap-3'>
											<div className='flex flex-col items-center'>
												<div className={`w-2.5 h-2.5 rounded-full ${
													index === 0 ? 'bg-primary' : 'bg-stone'
												}`} />
												{index < order.timeline!.length - 1 && (
													<div className='w-0.5 h-full bg-linen my-1' />
												)}
											</div>
											<div className='pb-3'>
												<p className='font-medium text-sm'>{event.status}</p>
												{event.note && (
													<p className='text-sm text-muted-foreground'>{event.note}</p>
												)}
												<p className='text-xs text-muted-foreground'>
													{new Date(event.timestamp).toLocaleString()}
												</p>
											</div>
										</div>
									))}
								</div>
							</div>
						)}
					</CardContent>
				</Card>
			)}

			{/* Cancel Order */}
			{canCancel && (
				<Card className='border-red-200 bg-red-50'>
					<CardContent className='pt-6'>
						<div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
							<div>
								<h3 className='font-medium text-red-800'>Cancel this order?</h3>
								<p className='text-sm text-red-600'>
									This action cannot be undone.
								</p>
							</div>
							<AlertDialog>
								<AlertDialogTrigger asChild>
									<Button variant='destructive' size='sm'>
										Cancel Order
									</Button>
								</AlertDialogTrigger>
								<AlertDialogContent>
									<AlertDialogHeader>
										<AlertDialogTitle>Cancel Order #{order.orderNumber}?</AlertDialogTitle>
										<AlertDialogDescription>
											This will cancel your order and initiate a refund. This action
											cannot be undone.
										</AlertDialogDescription>
									</AlertDialogHeader>
								<div className='py-4 space-y-4'>
									<div>
										<label className='text-sm font-medium'>Reason for cancellation</label>
										<Select value={cancelReason} onValueChange={setCancelReason}>
											<SelectTrigger className='mt-2'>
												<SelectValue />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value='Changed my mind'>Changed my mind</SelectItem>
												<SelectItem value='Found a better price'>Found a better price</SelectItem>
												<SelectItem value='Ordered by mistake'>Ordered by mistake</SelectItem>
												<SelectItem value='Taking too long'>Taking too long</SelectItem>
												<SelectItem value='Other'>Other</SelectItem>
											</SelectContent>
										</Select>
									</div>
									{cancelReason === 'Other' && (
										<div>
											<label className='text-sm font-medium'>Please specify</label>
											<input
												type='text'
												value={customCancelReason}
												onChange={(e) => setCustomCancelReason(e.target.value)}
												placeholder='Enter your reason...'
												className='mt-2 w-full px-3 py-2 border border-stone rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-burgundy focus:border-burgundy'
											/>
										</div>
									)}
									</div>
									<AlertDialogFooter>
										<AlertDialogCancel disabled={cancelOrder.isPending}>Keep Order</AlertDialogCancel>
										<AlertDialogAction
											onClick={handleCancelOrder}
											className='bg-destructive text-destructive-foreground hover:bg-destructive/90'
											disabled={cancelOrder.isPending}
										>
											{cancelOrder.isPending && (
												<Loader2 className='w-4 h-4 mr-2 animate-spin' />
											)}
											Yes, Cancel Order
										</AlertDialogAction>
									</AlertDialogFooter>
								</AlertDialogContent>
							</AlertDialog>
						</div>
					</CardContent>
				</Card>
			)}

			{/* File Dispute - Only for SHIPPED or DELIVERED orders */}
			{order && ['SHIPPED', 'DELIVERED'].includes(order.status) && (
				<Card className='border-amber-200 bg-amber-50'>
					<CardContent className='pt-6'>
						<div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
							<div>
								<h3 className='font-medium text-amber-800'>Having an issue with this order?</h3>
								<p className='text-sm text-amber-600'>
									File a dispute if you haven&apos;t received your items or they&apos;re not as described.
								</p>
							</div>
							<Button 
								variant='outline' 
								size='sm'
								className='border-amber-600 text-amber-700 hover:bg-amber-100'
								onClick={() => setIsDisputeModalOpen(true)}
							>
								<AlertTriangle className='w-4 h-4 mr-2' />
								File Dispute
							</Button>
						</div>
					</CardContent>
				</Card>
			)}

			{/* File Dispute Modal */}
			<FileDisputeModal
				isOpen={isDisputeModalOpen}
				onClose={() => setIsDisputeModalOpen(false)}
				orderId={parseInt(id, 10)}
				orderNumber={order?.orderNumber || ''}
				orderTotal={order?.summary?.total || 0}
				onSuccess={() => {
					setIsDisputeModalOpen(false)
					toast.success('Dispute filed successfully. Our team will review it within 48 hours.')
					refetch()
				}}
			/>

			{/* Review Modal */}
			<Dialog open={!!reviewItem} onOpenChange={(open) => !open && handleCloseReviewModal()}>
				<DialogContent className='sm:max-w-md'>
					<DialogHeader>
						<DialogTitle className='flex items-center gap-2'>
							<Star className='w-5 h-5 text-gold' />
							Write a Review
						</DialogTitle>
						<DialogDescription>
							Share your experience with &quot;{reviewItem?.listing?.book?.title}&quot;
						</DialogDescription>
					</DialogHeader>
					
					<div className='space-y-4 py-4'>
						{/* Rating */}
						<div className='space-y-2'>
							<Label>Your Rating</Label>
							{renderStars(reviewRating, true)}
						</div>
						
						{/* Comment */}
						<div className='space-y-2'>
							<Label htmlFor='reviewComment'>Your Review</Label>
							<Textarea
								id='reviewComment'
								placeholder='Tell others about your experience with this book...'
								value={reviewComment}
								onChange={(e) => setReviewComment(e.target.value)}
								rows={4}
								className='resize-none'
							/>
							<p className='text-xs text-muted-foreground'>
								Your review helps other buyers make informed decisions.
							</p>
						</div>
					</div>
					
					<DialogFooter className='gap-2 sm:gap-0'>
						<Button
							variant='outline'
							onClick={handleCloseReviewModal}
							disabled={isSubmittingReview}
						>
							Cancel
						</Button>
						<Button
							onClick={handleSubmitReview}
							disabled={isSubmittingReview || !reviewComment.trim()}
						>
							{isSubmittingReview ? (
								<>
									<Loader2 className='w-4 h-4 mr-2 animate-spin' />
									Submitting...
								</>
							) : (
								'Submit Review'
							)}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	)
}
