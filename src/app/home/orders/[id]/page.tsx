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
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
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
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

import { useOrderDetail, useCancelOrder } from '@/hooks/use-orders'
import type { OrderStatus } from '@/lib/@types/order.type'
import { useState } from 'react'
import { toast } from 'react-toastify'

interface OrderDetailPageProps {
	params: Promise<{ id: string }>
}

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
	const { id } = use(params)
	const { data: order, isLoading, error, refetch } = useOrderDetail(id)
	const cancelOrder = useCancelOrder()
	const [cancelReason, setCancelReason] = useState('Changed my mind')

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
				return <Truck className='w-5 h-5 text-blue-500' />
			case 'CANCELLED':
			case 'REFUNDED':
				return <XCircle className='w-5 h-5 text-red-500' />
			case 'PROCESSING':
				return <Package className='w-5 h-5 text-yellow-500' />
			default:
				return <Clock className='w-5 h-5 text-slate-500' />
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

	const formatPrice = (price: number) =>
		`$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

	const canCancel = order && ['PENDING', 'PROCESSING'].includes(order.status)

	const handleCancelOrder = async () => {
		if (!order) return
		try {
			await cancelOrder.mutateAsync({
				orderId: order.id.toString(),
				reason: cancelReason,
			})
			toast.success('Order cancelled successfully')
			refetch()
		} catch {
			// Error handled by hook
		}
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

	// Error state
	if (error || !order) {
		return (
			<div className='container max-w-4xl mx-auto py-8 px-4'>
				<div className='flex flex-col items-center justify-center py-16 text-center'>
					<AlertTriangle className='w-16 h-16 text-red-400 mb-4' />
					<h2 className='text-xl font-semibold text-slate-800 mb-2'>
						Order not found
					</h2>
					<p className='text-slate-600 mb-4'>
						The order you&apos;re looking for doesn&apos;t exist or you don&apos;t have access.
					</p>
					<Link href='/home/my-account'>
						<Button>Back to My Account</Button>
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
												idx === 0 ? 'bg-primary' : 'bg-slate-300'
											}`}
										/>
										{idx < order.timeline!.length - 1 && (
											<div className='w-0.5 h-full bg-slate-200 min-h-8' />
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
							const primaryPhoto = item.listing.book.coverImage
							return (
							<div key={item.id} className='flex gap-4 py-4 first:pt-0 last:pb-0'>
								<div className='relative w-16 h-20 bg-slate-100 rounded overflow-hidden flex-shrink-0'>
									{primaryPhoto ? (
										<Image
											src={primaryPhoto}
											alt={item.listing.book.title}
											fill
											className='object-cover'
										/>
									) : (
										<div className='w-full h-full flex items-center justify-center'>
											<Package className='w-6 h-6 text-slate-400' />
										</div>
									)}
								</div>
								<div className='flex-1 min-w-0'>
									<Link
										href={`/books/${item.listing.id}`}
										className='font-medium hover:text-primary transition-colors line-clamp-1'
									>
										{item.listing.book.title}
									</Link>
									<p className='text-sm text-muted-foreground'>
										Qty: {item.quantity}
									</p>
								</div>
								<div className='text-right'>
									<p className='font-semibold'>{formatPrice(item.priceAtPurchase)}</p>
									{item.quantity > 1 && (
										<p className='text-xs text-muted-foreground'>
											{formatPrice(item.priceAtPurchase / item.quantity)} each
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
							<span>{formatPrice(order.summary.subtotal)}</span>
						</div>
						<div className='flex justify-between text-sm'>
							<span className='text-muted-foreground'>Shipping</span>
							<span>{formatPrice(order.summary.shipping)}</span>
						</div>
						{order.summary.discount > 0 && (
							<div className='flex justify-between text-sm text-green-600'>
								<span>Discount</span>
								<span>-{formatPrice(order.summary.discount)}</span>
							</div>
						)}
						<Separator />
						<div className='flex justify-between font-semibold text-lg'>
							<span>Total</span>
							<span>{formatPrice(order.summary.total)}</span>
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
					<CardContent>
						<div className='text-sm space-y-1'>
							<p>
								<span className='text-muted-foreground'>Tracking #:</span>{' '}
								<span className='font-mono'>{order.shipping.trackingNumber}</span>
							</p>
						</div>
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
									<div className='py-4'>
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
									<AlertDialogFooter>
										<AlertDialogCancel>Keep Order</AlertDialogCancel>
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
		</div>
	)
}
