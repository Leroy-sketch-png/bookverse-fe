'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { LoadingButton } from '@/components/ui/loading-button'
import { Package, Search, Truck } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'react-toastify'
import {
	useGetSellerOrders,
	useUpdateOrderStatus,
} from '@/hooks/use-seller'

type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

const OrdersTab = () => {
	const { data: ordersData, isLoading } = useGetSellerOrders()
	const { mutate: updateStatus } = useUpdateOrderStatus()
	const [searchQuery, setSearchQuery] = useState('')
	const [filterStatus, setFilterStatus] = useState<string>('all')
	const [showTrackingModal, setShowTrackingModal] = useState<string | null>(
		null,
	)
	const [trackingNumber, setTrackingNumber] = useState('')

	const orders = ordersData?.result || []

	const filteredOrders = orders.filter(order => {
		const matchesSearch =
			order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
			order.books.some(book =>
				book.title.toLowerCase().includes(searchQuery.toLowerCase()),
			) ||
			order.buyerName.toLowerCase().includes(searchQuery.toLowerCase())
		const matchesFilter =
			filterStatus === 'all' || order.status === filterStatus
		return matchesSearch && matchesFilter
	})

	const getStatusBadge = (status: OrderStatus) => {
		const badges = {
			pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
			processing: 'bg-blue-100 text-blue-800 border-blue-200',
			shipped: 'bg-purple-100 text-purple-800 border-purple-200',
			delivered: 'bg-green-100 text-green-800 border-green-200',
			cancelled: 'bg-red-100 text-red-800 border-red-200',
		}
		const labels = {
			pending: 'Pending',
			processing: 'Processing',
			shipped: 'Shipped',
			delivered: 'Delivered',
			cancelled: 'Cancelled',
		}
		return (
			<span
				className={`px-2 py-1 rounded-full text-xs font-medium border ${badges[status]}`}
			>
				{labels[status]}
			</span>
		)
	}

	const handleMarkAsProcessing = (orderId: string) => {
		updateStatus({
			id: orderId,
			data: {
				status: 'processing',
			},
		})
	}

	const handleShipOrder = (orderId: string) => {
		if (!trackingNumber.trim()) {
			toast.error('Please enter a tracking number')
			return
		}

		updateStatus({
			id: orderId,
			data: {
				status: 'shipped',
				trackingNumber: trackingNumber,
			},
		})
		setShowTrackingModal(null)
		setTrackingNumber('')
	}

	const formatDate = (date: Date | string) => {
		const dateObj = typeof date === 'string' ? new Date(date) : date
		return dateObj.toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		})
	}

	if (isLoading) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<LoadingButton text='Loading orders...' />
			</div>
		)
	}

	return (
		<div className='space-y-6'>
			{/* Header */}
			<div>
				<h2 className='text-2xl font-bold'>Orders</h2>
				<p className='text-muted-foreground mt-1'>
					Manage your incoming orders
				</p>
			</div>

			{/* Stats Cards */}
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
				<div className='bg-card border border-border rounded-lg p-4'>
					<p className='text-sm text-muted-foreground'>Total Orders</p>
					<p className='text-2xl font-bold mt-1'>{orders.length}</p>
				</div>
				<div className='bg-card border border-border rounded-lg p-4'>
					<p className='text-sm text-muted-foreground'>Pending</p>
					<p className='text-2xl font-bold mt-1 text-yellow-600'>
						{orders.filter((o) => o.status === 'pending').length}
					</p>
				</div>
				<div className='bg-card border border-border rounded-lg p-4'>
					<p className='text-sm text-muted-foreground'>Processing</p>
					<p className='text-2xl font-bold mt-1 text-blue-600'>
						{orders.filter((o) => o.status === 'processing').length}
					</p>
				</div>
				<div className='bg-card border border-border rounded-lg p-4'>
					<p className='text-sm text-muted-foreground'>Shipped</p>
					<p className='text-2xl font-bold mt-1 text-purple-600'>
						{orders.filter((o) => o.status === 'shipped').length}
					</p>
				</div>
			</div>

			{/* Filters */}
			<div className='bg-card border border-border rounded-lg p-4'>
				<div className='flex flex-col sm:flex-row gap-4'>
					{/* Search */}
					<div className='relative flex-1'>
						<Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
						<Input
							placeholder='Search by order number, book, or buyer...'
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className='pl-10'
						/>
					</div>

					{/* Status Filter */}
					<select
						value={filterStatus}
						onChange={(e) => setFilterStatus(e.target.value)}
						className='px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring min-w-[150px]'
					>
						<option value='all'>All Status</option>
						<option value='pending'>Pending</option>
						<option value='processing'>Processing</option>
						<option value='shipped'>Shipped</option>
						<option value='delivered'>Delivered</option>
					</select>
				</div>
			</div>

			{/* Orders List */}
			<div className='space-y-4'>
				{filteredOrders.length === 0 ? (
					<div className='bg-card border border-border rounded-lg p-12 text-center'>
						<Package className='h-12 w-12 mx-auto text-muted-foreground mb-4' />
						<p className='text-muted-foreground'>
							{searchQuery || filterStatus !== 'all'
								? 'No orders match your filters'
								: 'You have no orders yet'}
						</p>
					</div>
				) : (
					filteredOrders.map((order) => (
						<div
							key={order.id}
							className='bg-card border border-border rounded-lg p-4 sm:p-6 hover:shadow-md transition-shadow'
						>
							{/* Order Header */}
							<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4'>
								<div>
									<div className='flex items-center gap-3 mb-1'>
										<h3 className='font-semibold text-lg'>
											{order.orderNumber}
										</h3>
										{getStatusBadge(order.status)}
									</div>
									<p className='text-sm text-muted-foreground'>
										{formatDate(order.createdAt)}
									</p>
								</div>
								<p className='text-lg font-bold'>
									${order.totalPrice.toFixed(2)}
								</p>
							</div>

							{/* Order Content */}
							<div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-4'>
								{/* Book Info */}
								<div className='space-y-3'>
									{order.books.map((book, index) => (
										<div key={index} className='flex items-start gap-4'>
											<div className='w-16 h-20 bg-muted rounded flex-shrink-0 overflow-hidden'>
												<img
													src={book.image || '/images/placeholder-book.jpg'}
													alt={book.title}
													className='w-full h-full object-cover'
													onError={e => {
														e.currentTarget.src = '/images/placeholder-book.jpg'
													}}
												/>
											</div>
											<div>
												<p className='font-medium'>{book.title}</p>
												<p className='text-sm text-muted-foreground'>
													Quantity: {book.quantity} × ${book.price.toFixed(2)}
												</p>
											</div>
										</div>
									))}
								</div>

								{/* Buyer Info */}
								<div className='space-y-1'>
									<p className='text-sm font-semibold'>Buyer Information</p>
									<p className='text-sm'>{order.buyerName}</p>
									<p className='text-sm text-muted-foreground'>
										{order.buyerEmail}
									</p>
									<p className='text-sm text-muted-foreground'>
										{order.shippingAddress.street}, {order.shippingAddress.city}
										, {order.shippingAddress.state}{' '}
										{order.shippingAddress.zipCode}
									</p>
								</div>
							</div>

							{/* Tracking Info (if shipped) */}
							{order.status === 'shipped' && order.trackingNumber && (
								<div className='bg-muted/50 rounded-lg p-3 mb-4'>
									<div className='flex items-center gap-2 text-sm'>
										<Truck className='h-4 w-4 text-muted-foreground' />
										<span className='text-muted-foreground'>
											Tracking Number:
										</span>
										<span className='font-mono font-medium'>
											{order.trackingNumber}
										</span>
									</div>
									{order.shippedAt && (
										<p className='text-xs text-muted-foreground mt-1'>
											Shipped on {formatDate(order.shippedAt)}
										</p>
									)}
								</div>
							)}

							{/* Actions */}
							<div className='flex gap-2'>
								{order.status === 'pending' && (
									<Button
										size='sm'
										onClick={() => handleMarkAsProcessing(order.id)}
									>
										<Package className='h-4 w-4 mr-2' />
										Mark as Processing
									</Button>
								)}
								{order.status === 'processing' && (
									<Button
										size='sm'
										onClick={() => setShowTrackingModal(order.id)}
									>
										<Truck className='h-4 w-4 mr-2' />
										Ship Order
									</Button>
								)}
								{order.status === 'shipped' && (
									<Button size='sm' variant='outline' disabled>
										Awaiting Delivery
									</Button>
								)}
							</div>
						</div>
					))
				)}
			</div>

			{/* Tracking Number Modal */}
			{showTrackingModal && (
				<div className='fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50'>
					<div className='bg-card rounded-lg p-6 max-w-md w-full shadow-xl'>
						<h3 className='text-lg font-semibold mb-4'>
							Add Tracking Number
						</h3>
						<Input
							placeholder='Enter tracking number'
							value={trackingNumber}
							onChange={(e) => setTrackingNumber(e.target.value)}
							className='mb-4'
						/>
						<div className='flex gap-3'>
							<Button
								variant='outline'
								onClick={() => {
									setShowTrackingModal(null)
									setTrackingNumber('')
								}}
								className='flex-1'
							>
								Cancel
							</Button>
							<Button
								onClick={() => handleShipOrder(showTrackingModal)}
								className='flex-1'
							>
								Ship Order
							</Button>
						</div>
					</div>
				</div>
			)}

			{/* Results Summary */}
			{filteredOrders.length > 0 && (
				<p className='text-sm text-muted-foreground text-center'>
					Showing {filteredOrders.length} of {orders.length} order(s)
				</p>
			)}
		</div>
	)
}

export default OrdersTab

