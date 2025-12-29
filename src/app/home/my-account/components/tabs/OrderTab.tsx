'use client'

import { format } from 'date-fns'
import { useEffect, useState } from 'react'

import Modal from '@/components/Modal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

import { Order, OrderStatus } from '@/lib/@types'
import { mockOrders } from '@/mocks/data/mockData'
import { PackageX } from 'lucide-react'

const PAGE_SIZE = 5

export default function OrderHistory() {
	const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all')
	const [page, setPage] = useState(1)

	/* Modal state */
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

	useEffect(() => {
		setPage(1)
	}, [statusFilter])

	const filteredOrders = mockOrders.filter(order =>
		statusFilter === 'all' ? true : order.status === statusFilter,
	)

	const totalPages = Math.ceil(filteredOrders.length / PAGE_SIZE)

	const paginatedOrders = filteredOrders.slice(
		(page - 1) * PAGE_SIZE,
		page * PAGE_SIZE,
	)

	const statusLabel: Record<OrderStatus, string> = {
		pending: 'Pending',
		processing: 'Processing',
		shipped: 'Shipped',
		delivered: 'Delivered',
		cancelled: 'Cancelled',
	}

	const statusVariant = (status: OrderStatus) => {
		switch (status) {
			case 'delivered':
				return 'default'
			case 'shipped':
				return 'secondary'
			case 'cancelled':
				return 'destructive'
			default:
				return 'outline'
		}
	}

	const renderDiscount = (order: Order) => {
		if (!order.discount) return '—'

		if (order.discount.type === 'fixed') {
			return `-₫${order.discount.value.toLocaleString('vi-VN')}`
		}

		return `-${order.discount.value}%`
	}

	const handleViewDetails = (order: Order) => {
		setSelectedOrder(order)
		setIsModalOpen(true)
	}

	const handleCloseModal = () => {
		setIsModalOpen(false)
		setSelectedOrder(null)
	}

	return (
		<>
			{/* ===== TABLE ===== */}
			<div className='md:p-6 md:max-w-7xl md:mx-auto space-y-6'>
				<div className='flex flex-col md:flex-row md:justify-between gap-4'>
					<div>
						<h1 className='text-3xl font-bold'>Order History</h1>
						<p className='text-muted-foreground'>
							View and manage your order history
						</p>
					</div>

					<Select
						value={statusFilter}
						onValueChange={v => setStatusFilter(v as any)}
					>
						<SelectTrigger className='w-48'>
							<SelectValue placeholder='All Statuses' />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value='all'>All Statuses</SelectItem>
							<SelectItem value='pending'>Pending</SelectItem>
							<SelectItem value='processing'>Processing</SelectItem>
							<SelectItem value='shipped'>Shipped</SelectItem>
							<SelectItem value='delivered'>Delivered</SelectItem>
							<SelectItem value='cancelled'>Cancelled</SelectItem>
						</SelectContent>
					</Select>
				</div>

				<Card>
					<CardContent className='p-0'>
						<table className='w-full text-sm'>
							<thead className='bg-muted/50 border-b'>
								<tr>
									<th className='px-6 py-3 text-left'>Order ID</th>
									<th className='px-6 py-3 text-left'>Date</th>
									<th className='px-6 py-3 text-left'>Total</th>
									<th className='px-6 py-3 text-center'>Discount</th>
									<th className='px-6 py-3 text-left'>Final</th>
									<th className='px-6 py-3 text-left'>Status</th>
									<th className='px-6 py-3 text-left'>Actions</th>
								</tr>
							</thead>

							<tbody>
								{paginatedOrders.length === 0 ? (
									<tr>
										<td colSpan={7} className='px-6 py-14 text-center'>
											<div className='flex flex-col items-center gap-2 text-muted-foreground'>
												<PackageX className='w-9 h-9 opacity-60' />

												<p className='font-medium text-sm'>No orders found</p>

												<p className='text-xs'>
													Try adjusting your filters or check back later
												</p>
											</div>
										</td>
									</tr>
								) : (
									paginatedOrders.map(order => (
										<tr key={order.id} className='border-b hover:bg-muted/30'>
											<td className='px-6 py-3 font-medium'>
												#{order.orderNumber}
											</td>

											<td className='px-6 py-3 text-muted-foreground'>
												{format(order.createdAt, 'MMM dd, yyyy')}
											</td>

											<td className='px-6 py-3'>
												<span
													className={
														order.discount
															? 'line-through text-muted-foreground'
															: 'font-semibold'
													}
												>
													₫{order.totalAmount.toLocaleString('vi-VN')}
												</span>
											</td>

											<td className='px-6 py-3 text-center'>
												{order.discount ? (
													<Badge variant='secondary'>
														{renderDiscount(order)}
													</Badge>
												) : (
													<span className='text-muted-foreground'>—</span>
												)}
											</td>

											<td className='px-6 py-3 font-semibold'>
												₫{order.finalAmount.toLocaleString('vi-VN')}
											</td>

											<td className='px-6 py-3'>
												<Badge variant={statusVariant(order.status)}>
													{statusLabel[order.status]}
												</Badge>
											</td>

											<td className='px-6 py-3'>
												<Button
													size='sm'
													onClick={() => handleViewDetails(order)}
												>
													View Details
												</Button>
											</td>
										</tr>
									))
								)}
							</tbody>
						</table>
					</CardContent>
				</Card>

				{totalPages > 1 && (
					<div className='flex justify-end items-center gap-2'>
						<Button
							size='sm'
							variant='outline'
							disabled={page === 1}
							onClick={() => setPage(p => p - 1)}
						>
							Previous
						</Button>

						{Array.from({ length: totalPages }).map((_, i) => (
							<Button
								key={i}
								size='sm'
								variant={page === i + 1 ? 'default' : 'outline'}
								onClick={() => setPage(i + 1)}
							>
								{i + 1}
							</Button>
						))}

						<Button
							size='sm'
							variant='outline'
							disabled={page === totalPages}
							onClick={() => setPage(p => p + 1)}
						>
							Next
						</Button>
					</div>
				)}
			</div>

			<Modal
				isOpen={isModalOpen}
				onClose={handleCloseModal}
				title='Order Details'
			>
				{selectedOrder && (
					<div className='space-y-5 text-sm'>
						{/* Order info */}
						<div className='grid grid-cols-2 gap-3'>
							<div className='flex flex-col gap-1'>
								<p className='text-muted-foreground'>Order ID</p>
								<p className='font-medium'>#{selectedOrder.orderNumber}</p>
							</div>
							<div className='flex flex-col gap-1'>
								<p className='text-muted-foreground'>Date</p>
								<p>{format(selectedOrder.createdAt, 'MMM dd, yyyy')}</p>
							</div>
							<div className='flex flex-col gap-1'>
								<p className='text-muted-foreground'>Status</p>
								<Badge variant={statusVariant(selectedOrder.status)}>
									{statusLabel[selectedOrder.status]}
								</Badge>
							</div>
						</div>

						<hr />

						{/* Shipping address */}
						<div>
							<h3 className='font-semibold mb-2'>Shipping Address</h3>
							<p className='font-medium'>
								{selectedOrder.shippingAddress.fullName}
							</p>
							<p className='text-muted-foreground'>
								{selectedOrder.shippingAddress.phone}
							</p>
							<p>
								{selectedOrder.shippingAddress.street},{' '}
								{selectedOrder.shippingAddress.ward &&
									`${selectedOrder.shippingAddress.ward}, `}
								{selectedOrder.shippingAddress.district},{' '}
								{selectedOrder.shippingAddress.city}
							</p>
							{selectedOrder.shippingAddress.note && (
								<p className='italic text-muted-foreground mt-1'>
									Note: {selectedOrder.shippingAddress.note}
								</p>
							)}
						</div>

						<hr />

						{/* Payment */}
						<div className='space-y-2'>
							<div className='flex justify-between'>
								<span>Total</span>
								<span>
									₫{selectedOrder.totalAmount.toLocaleString('vi-VN')}
								</span>
							</div>

							{selectedOrder.discount && (
								<div className='flex justify-between text-muted-foreground'>
									<span>Discount</span>
									<span>{renderDiscount(selectedOrder)}</span>
								</div>
							)}

							<div className='flex justify-between font-semibold text-base'>
								<span>Final Amount</span>
								<span>
									₫{selectedOrder.finalAmount.toLocaleString('vi-VN')}
								</span>
							</div>
						</div>
					</div>
				)}
			</Modal>
		</>
	)
}
