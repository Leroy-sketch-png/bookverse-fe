'use client'

import { format } from 'date-fns'
import { PackageX, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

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
import { Skeleton } from '@/components/ui/skeleton'

import { useMyOrders } from '@/hooks/use-orders'
import type { OrderStatus } from '@/lib/@types/order.type'

const PAGE_SIZE = 10

export default function OrderHistory() {
	const router = useRouter()
	const searchParams = useSearchParams()
	
	// P2 #22: Persist status filter and page in URL
	const statusFilter = (searchParams.get('status') as OrderStatus | null) || 'all'
	const page = parseInt(searchParams.get('page') || '1', 10)

	const updateParams = (updates: Record<string, string | null>) => {
		const params = new URLSearchParams(searchParams.toString())
		Object.entries(updates).forEach(([key, value]) => {
			if (value === null || value === 'all' || value === '1') {
				params.delete(key) // Remove default values from URL
			} else {
				params.set(key, value)
			}
		})
		// Keep the tab parameter
		params.set('tab', 'orders')
		router.push(`?${params.toString()}`, { scroll: false })
	}

	const setStatusFilter = (value: OrderStatus | 'all') => {
		updateParams({ status: value, page: '1' }) // Reset to page 1 on filter change
	}

	const setPage = (newPage: number) => {
		updateParams({ page: newPage.toString() })
	}

	const { data, isLoading, error } = useMyOrders({
		page,
		limit: PAGE_SIZE,
		status: statusFilter === 'all' ? undefined : statusFilter,
	})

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

	const paymentStatusVariant = (status: string) => {
		switch (status) {
			case 'paid':
				return 'default'
			case 'pending':
				return 'outline'
			case 'failed':
			case 'refunded':
				return 'destructive'
			default:
				return 'outline'
		}
	}

	// Loading skeleton
	if (isLoading) {
		return (
			<div className='md:p-6 md:max-w-7xl md:mx-auto space-y-6'>
				<div className='flex flex-col md:flex-row md:justify-between gap-4'>
					<div>
						<Skeleton className='h-9 w-48 mb-2' />
						<Skeleton className='h-5 w-64' />
					</div>
					<Skeleton className='h-10 w-48' />
				</div>
				<Card>
					<CardContent className='p-0'>
						<div className='space-y-4 p-6'>
							{[...Array(5)].map((_, i) => (
								<Skeleton key={i} className='h-16 w-full' />
							))}
						</div>
					</CardContent>
				</Card>
			</div>
		)
	}

	// Error state
	if (error) {
		return (
			<div className='md:p-6 md:max-w-7xl md:mx-auto'>
				<div className='flex flex-col items-center justify-center py-16 text-center'>
					<PackageX className='w-16 h-16 text-red-400 mb-4' />
					<h2 className='text-xl font-semibold text-slate-800 mb-2'>
						Failed to load orders
					</h2>
					<p className='text-slate-600 mb-4'>
						Something went wrong. Please try again.
					</p>
					<Button onClick={() => window.location.reload()}>Retry</Button>
				</div>
			</div>
		)
	}

	const orders = data?.data || []
	const totalPages = data?.meta?.totalPages || 1
	const totalItems = data?.meta?.totalItems || 0

	return (
		<div className='md:p-6 md:max-w-7xl md:mx-auto space-y-6'>
			<div className='flex flex-col md:flex-row md:justify-between gap-4'>
				<div>
					<h1 className='text-3xl font-bold'>Order History</h1>
					<p className='text-muted-foreground'>
						View and track your orders
					</p>
				</div>

				<Select
					value={statusFilter}
					onValueChange={(v) => setStatusFilter(v as OrderStatus | 'all')}
				>
					<SelectTrigger className='w-48'>
						<SelectValue placeholder='All Statuses' />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value='all'>All Statuses</SelectItem>
						{Object.keys(statusLabel).map((s) => (
							<SelectItem key={s} value={s}>
								{statusLabel[s as OrderStatus]}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>

			<Card>
				<CardContent className='p-0'>
					{/* Desktop Table */}
					<div className='hidden md:block overflow-x-auto'>
						<table className='w-full text-sm'>
							<thead className='bg-muted/50 border-b'>
								<tr>
									<th className='px-6 py-3 text-left font-medium'>Order</th>
									<th className='px-6 py-3 text-left font-medium'>Date</th>
									<th className='px-6 py-3 text-left font-medium'>Items</th>
									<th className='px-6 py-3 text-left font-medium'>Total</th>
									<th className='px-6 py-3 text-left font-medium'>Status</th>
									<th className='px-6 py-3 text-left font-medium'>Payment</th>
									<th className='px-6 py-3 text-left font-medium'>Actions</th>
								</tr>
							</thead>

							<tbody>
								{orders.length === 0 ? (
									<tr>
										<td colSpan={7} className='px-6 py-16 text-center'>
											<div className='flex flex-col items-center gap-2 text-muted-foreground'>
												<PackageX className='w-10 h-10 opacity-60' />
												<p className='font-medium'>No orders found</p>
												<p className='text-xs'>
													{statusFilter !== 'all'
														? 'Try adjusting your filter'
														: 'Your orders will appear here'}
												</p>
												<Link href='/home/dashboard'>
													<Button size='sm' className='mt-2'>
														Start Shopping
													</Button>
												</Link>
											</div>
										</td>
									</tr>
								) : (
									orders.map((order) => (
										<tr key={order.id} className='border-b hover:bg-muted/30'>
											<td className='px-6 py-4'>
												<span className='font-medium'>#{order.orderNumber}</span>
											</td>
											<td className='px-6 py-4 text-muted-foreground'>
												{format(new Date(order.createdAt), 'MMM dd, yyyy')}
											</td>
											<td className='px-6 py-4 text-muted-foreground'>
												{order.items.length} item{order.items.length !== 1 ? 's' : ''}
											</td>
											<td className='px-6 py-4 font-semibold'>
												${order.summary.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
											</td>
											<td className='px-6 py-4'>
												<Badge variant={statusVariant(order.status)}>
													{statusLabel[order.status]}
												</Badge>
											</td>
											<td className='px-6 py-4'>
												<Badge variant={paymentStatusVariant(order.paymentStatus)}>
													{order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
												</Badge>
											</td>
											<td className='px-6 py-4'>
												<Link href={`/home/orders/${order.id}`}>
													<Button size='sm' variant='outline' className='gap-1'>
														View
														<ExternalLink className='w-3 h-3' />
													</Button>
												</Link>
											</td>
										</tr>
									))
								)}
							</tbody>
						</table>
					</div>

					{/* Mobile Cards */}
					<div className='md:hidden divide-y'>
						{orders.length === 0 ? (
							<div className='px-4 py-12 text-center'>
								<PackageX className='w-10 h-10 opacity-60 mx-auto mb-2' />
								<p className='font-medium text-muted-foreground'>No orders found</p>
								<Link href='/home/dashboard'>
									<Button size='sm' className='mt-4'>
										Start Shopping
									</Button>
								</Link>
							</div>
						) : (
							orders.map((order) => (
								<Link
									key={order.id}
									href={`/home/orders/${order.id}`}
									className='block p-4 hover:bg-muted/30 transition-colors'
								>
									<div className='flex items-start justify-between mb-2'>
										<div>
											<span className='font-medium'>#{order.orderNumber}</span>
											<p className='text-xs text-muted-foreground'>
												{format(new Date(order.createdAt), 'MMM dd, yyyy')}
											</p>
										</div>
										<Badge variant={statusVariant(order.status)}>
											{statusLabel[order.status]}
										</Badge>
									</div>
									<div className='flex items-center justify-between'>
										<span className='text-sm text-muted-foreground'>
											{order.items.length} item{order.items.length !== 1 ? 's' : ''}
										</span>
										<span className='font-semibold'>
											${order.summary.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
										</span>
									</div>
								</Link>
							))
						)}
					</div>
				</CardContent>
			</Card>

			{/* Pagination */}
			{totalPages > 1 && (
				<div className='flex items-center justify-between'>
					<p className='text-sm text-muted-foreground'>
						Page {page} of {totalPages}
						{totalItems > 0 && ` · ${totalItems} orders`}
					</p>
					<div className='flex gap-2'>
						<Button
							size='sm'
							variant='outline'
							disabled={page === 1}
							onClick={() => setPage(page - 1)}
						>
							<ChevronLeft className='w-4 h-4 mr-1' />
							Previous
						</Button>
						<Button
							size='sm'
							variant='outline'
							disabled={page === totalPages}
							onClick={() => setPage(page + 1)}
						>
							Next
							<ChevronRight className='w-4 h-4 ml-1' />
						</Button>
					</div>
				</div>
			)}
		</div>
	)
}
