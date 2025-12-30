'use client'

import { format } from 'date-fns'
import { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp, PackageX } from 'lucide-react'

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
import Image from 'next/image'
import { ScrollArea } from '@/components/ui/scroll-area'

const PAGE_SIZE = 5

export default function OrderHistory() {
	const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all')
	const [page, setPage] = useState(1)

	/* ===== MODAL STATE ===== */
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
	const [showItems, setShowItems] = useState(false)

	useEffect(() => {
		setPage(1)
	}, [statusFilter])

	/* ===== FILTER + PAGINATION ===== */
	const filteredOrders = mockOrders.filter(order =>
		statusFilter === 'all' ? true : order.status === statusFilter,
	)

	const totalPages = Math.ceil(filteredOrders.length / PAGE_SIZE)

	const paginatedOrders = filteredOrders.slice(
		(page - 1) * PAGE_SIZE,
		page * PAGE_SIZE,
	)

	/* ===== STATUS ===== */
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

		return order.discount.type === 'fixed'
			? `-₫${order.discount.value.toLocaleString('vi-VN')}`
			: `-${order.discount.value}%`
	}

	/* ===== HANDLERS ===== */
	const handleViewDetails = (order: Order) => {
		setSelectedOrder(order)
		setShowItems(false)
		setIsModalOpen(true)
	}

	const handleCloseModal = () => {
		setIsModalOpen(false)
		setSelectedOrder(null)
		setShowItems(false)
	}

	return (
		<>
			{/* ================= TABLE ================= */}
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
						onValueChange={v => setStatusFilter(v as OrderStatus | 'all')}
					>
						<SelectTrigger className='w-48'>
							<SelectValue placeholder='All Statuses' />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value='all'>All Statuses</SelectItem>
							{Object.keys(statusLabel).map(s => (
								<SelectItem key={s} value={s}>
									{statusLabel[s as OrderStatus]}
								</SelectItem>
							))}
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
										<td colSpan={7} className='px-6 py-16 text-center'>
											<div className='flex flex-col items-center gap-2 text-muted-foreground'>
												<PackageX className='w-10 h-10 opacity-60' />
												<p className='font-medium'>No orders found</p>
												<p className='text-xs'>
													Try adjusting filters or check back later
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
													'—'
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

				{/* ================= PAGINATION ================= */}
				{totalPages > 1 && (
					<div className='flex justify-end gap-2'>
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
				maxWidth={showItems ? 'lg' : 'md'}
			>
				{selectedOrder && (
					<ScrollArea className='h-[450px]'>
						<div className='space-y-6 text-sm mb-3'>
							{/* ===== ORDER META ===== */}
							<div className='grid grid-cols-2 gap-4'>
								<div className='space-y-1'>
									<p className='text-muted-foreground'>Order ID</p>
									<p className='font-medium'>#{selectedOrder.orderNumber}</p>
								</div>

								<div className='space-y-1'>
									<p className='text-muted-foreground'>Order Date</p>
									<p>{format(selectedOrder.createdAt, 'MMM dd, yyyy')}</p>
								</div>

								<div className='space-y-1'>
									<p className='text-muted-foreground'>Status</p>
									<Badge variant={statusVariant(selectedOrder.status)}>
										{statusLabel[selectedOrder.status]}
									</Badge>
								</div>
							</div>

							<hr />

							{/* ===== SHIPPING ADDRESS ===== */}
							<div className='space-y-1'>
								<h3 className='font-semibold'>Shipping Address</h3>

								<p className='font-medium'>
									{selectedOrder.shippingAddress.fullName}
								</p>

								<p className='text-muted-foreground'>
									{selectedOrder.shippingAddress.phone}
								</p>

								<p>
									{selectedOrder.shippingAddress.street}
									{selectedOrder.shippingAddress.ward &&
										`, ${selectedOrder.shippingAddress.ward}`}
									, {selectedOrder.shippingAddress.district},{' '}
									{selectedOrder.shippingAddress.city}
								</p>

								{selectedOrder.shippingAddress.note && (
									<p className='text-xs italic text-muted-foreground'>
										Note: {selectedOrder.shippingAddress.note}
									</p>
								)}
							</div>

							<hr />

							{/* ===== PAYMENT SUMMARY ===== */}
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

							{/* ===== TOGGLE ITEMS ===== */}
							<Button
								variant='outline'
								size='sm'
								className='w-full flex items-center gap-2'
								onClick={() => setShowItems(prev => !prev)}
							>
								{showItems ? (
									<>
										Hide items
										<ChevronUp className='w-4 h-4' />
									</>
								) : (
									<>
										View items ({selectedOrder.items.length})
										<ChevronDown className='w-4 h-4' />
									</>
								)}
							</Button>

							{/* ===== ORDER ITEMS ===== */}
							{showItems && (
								<div className='space-y-3'>
									{selectedOrder.items.map(item => {
										const subtotal = item.book.finalPrice * item.quantity

										return (
											<div
												key={item.id}
												className='flex gap-4 border rounded-lg p-3'
											>
												<Image
													src={item.book.coverImageUrl}
													alt={item.book.title}
													width={64}
													height={80}
													className='object-cover rounded'
												/>

												<div className='flex-1 space-y-1'>
													<p className='font-medium'>{item.book.title}</p>

													<p className='text-xs text-muted-foreground'>
														by {item.book.authors.map(a => a.name).join(', ')}
													</p>

													<p className='text-xs text-muted-foreground'>
														Seller: {item.book.seller.displayName}
													</p>

													<div className='flex justify-between items-center mt-2'>
														<div className='text-xs text-muted-foreground'>
															<span className='line-through mr-2'>
																₫{item.book.price.toLocaleString('vi-VN')}
															</span>
															<span>
																₫{item.book.finalPrice.toLocaleString('vi-VN')}{' '}
																× {item.quantity}
															</span>
														</div>

														<span className='font-semibold'>
															₫{subtotal.toLocaleString('vi-VN')}
														</span>
													</div>
												</div>
											</div>
										)
									})}
								</div>
							)}
						</div>
					</ScrollArea>
				)}
			</Modal>
		</>
	)
}
