'use client'
export const dynamic = 'force-dynamic'
import {
	ArrowLeftIcon,
	CheckCircleIcon,
	TruckIcon,
	PackageIcon,
	ReceiptIcon,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { useOrderDetail } from '@/hooks/use-orders'
import { formatCurrency } from '@/lib/utils'

export default function OrderConfirmationPage() {
	const searchParams = useSearchParams()
	const router = useRouter()

	const orderId = searchParams.get('orderId')
	const orderNumber = searchParams.get('orderNumber')

	const { data: order, isLoading, error } = useOrderDetail(orderId)

	useEffect(() => {
		// Redirect if no order info
		if (!orderId && !orderNumber) {
			router.replace('/home/dashboard')
		}
	}, [orderId, orderNumber, router])

	if (isLoading || !order) {
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<div className='animate-spin h-10 w-10 rounded-full border-b-2 border-indigo-600' />
			</div>
		)
	}

	if (error) {
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<div className='text-center'>
					<p className='text-red-600 mb-4'>Failed to load order details</p>
					<Link href='/home/dashboard' className='text-indigo-600 hover:underline'>
						Return to home
					</Link>
				</div>
			</div>
		)
	}

	const formatDate = (dateStr: string) => {
		return new Date(dateStr).toLocaleDateString('vi-VN', {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
		})
	}

	const formatEstimatedDelivery = () => {
		// Use order.estimatedDelivery from backend if available
		if (order.estimatedDelivery) {
			return new Date(order.estimatedDelivery).toLocaleDateString('vi-VN', {
				month: 'short',
				day: 'numeric',
				year: 'numeric',
			})
		}
		// Fallback: 3-5 business days from order date
		const orderDate = new Date(order.createdAt)
		const start = new Date(orderDate)
		start.setDate(start.getDate() + 3)
		const end = new Date(orderDate)
		end.setDate(end.getDate() + 5)
		return `${start.toLocaleDateString('vi-VN', { month: 'short', day: 'numeric' })} – ${end.toLocaleDateString('vi-VN', { month: 'short', day: 'numeric', year: 'numeric' })}`
	}

	return (
		<div className='min-h-screen bg-gray-50 py-10'>
			<div className='max-w-3xl mx-auto px-4'>
				{/* Back button */}
				<Link
					href='/home/dashboard'
					className='mb-4 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 md:hidden'
				>
					<ArrowLeftIcon className='w-4 h-4' />
					Back to shop
				</Link>

				{/* Main container */}
				<div className='bg-white rounded-2xl shadow-sm overflow-hidden'>
					<div className='p-8 text-center'>
						<div className='mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100'>
							<CheckCircleIcon className='h-10 w-10 text-green-600' />
						</div>
						<h1 className='text-2xl font-bold text-gray-900'>
							Payment Successful 🎉
						</h1>
						<p className='mt-1 text-gray-600'>
							Order <span className='font-medium'>#{order.orderNumber}</span> has been
							placed
						</p>
						<p className='mt-2 text-sm text-gray-500'>
							A confirmation email has been sent. You&apos;ll be notified once
							shipped.
						</p>
					</div>

					<hr />

					{/* Order Summary */}
					<div className='p-6 space-y-4'>
						<h2 className='flex items-center gap-2 text-lg font-semibold mb-4'>
							<ReceiptIcon className='w-5 h-5 text-indigo-600' />
							Order Summary
						</h2>
						<div className='flex justify-between text-sm text-gray-600'>
							<span>Order date</span>
							<span>{formatDate(order.createdAt)}</span>
						</div>
						<div className='flex justify-between text-sm text-gray-600'>
							<span>Payment method</span>
							<span className='font-medium text-gray-800'>Card (Stripe)</span>
						</div>
						<div className='flex justify-between text-sm'>
							<span className='text-gray-600'>Payment status</span>
							<span className={`inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold ${
								order.paymentStatus === 'COMPLETED' 
									? 'bg-green-100 text-green-700'
									: 'bg-yellow-100 text-yellow-700'
							}`}>
								{order.paymentStatus === 'COMPLETED' ? 'Paid' : 'Pending'}
							</span>
						</div>
						{order.summary?.discount > 0 && (
							<div className='flex justify-between text-sm text-green-600'>
								<span>Discount</span>
								<span>-{formatCurrency(order.summary.discount)}</span>
							</div>
						)}
						<hr />
						<div className='flex justify-between text-base font-semibold'>
							<span>Total</span>
							<span className='text-indigo-600'>
								{formatCurrency(order.summary?.total || 0)}
							</span>
						</div>
					</div>

					<hr />

					{/* Shipping */}
					<div className='p-6'>
						<h2 className='flex items-center gap-2 text-lg font-semibold mb-3'>
							<TruckIcon className='w-5 h-5 text-indigo-600' />
							Shipping Information
						</h2>
						<p className='text-sm text-gray-600 mb-1'>
							<strong>Estimated delivery:</strong>{' '}
							{formatEstimatedDelivery()}
						</p>
						{order.shipping?.address && (
							<div className='text-sm text-gray-600'>
								<p><strong>Ship to:</strong> {order.shipping.address.fullName}</p>
								<p>{order.shipping.address.addressLine1}</p>
								{order.shipping.address.addressLine2 && <p>{order.shipping.address.addressLine2}</p>}
								<p>{order.shipping.address.city}, {order.shipping.address.postalCode}</p>
							</div>
						)}
					</div>

					<hr />

					{/* Items */}
					<div className='p-6'>
						<h2 className='flex items-center gap-2 text-lg font-semibold mb-4'>
							<PackageIcon className='w-5 h-5 text-indigo-600' />
							Items Ordered ({order.items.length})
						</h2>
						<ul className='divide-y'>
							{order.items.map((item) => (
								<li key={item.id} className='py-3 flex gap-4'>
									<div className='w-12 h-16 bg-slate-200 rounded flex items-center justify-center overflow-hidden flex-shrink-0'>
										{item.listing?.book?.coverImage ? (
											<Image
												src={item.listing.book.coverImage}
												alt={item.listing.book.title}
												width={48}
												height={64}
												className='w-full h-full object-cover'
											/>
										) : (
											<span className='text-sm text-slate-400'>📖</span>
										)}
									</div>
									<div className='flex-1 min-w-0'>
										<p className='font-medium text-slate-800 line-clamp-2'>
											{item.listing?.book?.title || 'Book'}
										</p>
										<p className='text-sm text-slate-500'>Qty: {item.quantity}</p>
									</div>
									<div className='text-right'>
										<span className='font-medium'>
											{formatCurrency(item.priceAtPurchase * item.quantity)}
										</span>
									</div>
								</li>
							))}
						</ul>
					</div>

					<hr />

					{/* Actions */}
					<div className='p-6 flex flex-col gap-4'>
						{/* Primary action: View this specific order */}
						<Link
							href={`/home/orders/${order.id}`}
							className='text-center rounded-lg bg-indigo-600 px-6 py-3 text-white font-semibold hover:bg-indigo-700'
						>
							View Order Details
						</Link>
						{/* Secondary actions */}
						<div className='flex flex-col sm:flex-row gap-4'>
							<Link
								href='/home/my-account?tab=orders'
								className='flex-1 text-center rounded-lg border border-indigo-600 px-6 py-3 font-semibold text-indigo-600 hover:bg-indigo-50'
							>
								View All Orders
							</Link>
							<Link
								href='/home/dashboard'
								className='flex-1 text-center rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50'
							>
								Continue Shopping
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
