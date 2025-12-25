'use client'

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
import { useState } from 'react'

interface Order {
	id: string
	date: string
	total: string
	status: 'Delivered' | 'Shipped' | 'Cancelled'
}

const orders: Order[] = [
	{
		id: '#BV-10293',
		date: 'Sep 02, 2025',
		total: '₫205,000',
		status: 'Delivered',
	},
	{
		id: '#BV-10215',
		date: 'Aug 27, 2025',
		total: '₫235,000',
		status: 'Shipped',
	},
	{
		id: '#BV-10180',
		date: 'Aug 15, 2025',
		total: '₫180,000',
		status: 'Delivered',
	},
	{
		id: '#BV-10100',
		date: 'Jul 20, 2025',
		total: '₫300,000',
		status: 'Delivered',
	},
	{
		id: '#BV-10050',
		date: 'Jul 01, 2025',
		total: '₫150,000',
		status: 'Cancelled',
	},
]

export default function OrderHistory() {
	const [timeFilter, setTimeFilter] = useState('30')
	const [statusFilter, setStatusFilter] = useState('All')

	const filteredOrders = orders.filter(order => {
		if (statusFilter === 'All') return true
		return order.status === statusFilter
	})

	const getStatusVariant = (status: Order['status']) => {
		switch (status) {
			case 'Delivered':
				return 'default'
			case 'Shipped':
				return 'secondary'
			case 'Cancelled':
				return 'destructive'
			default:
				return 'outline'
		}
	}

	return (
		<div className='md:p-6 md:max-w-7xl md:mx-auto space-y-6'>
			{/* Header */}
			<div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
				<div>
					<h1 className='text-2xl md:text-3xl font-bold tracking-tight'>
						Order History
					</h1>
					<p className='text-muted-foreground mt-1'>
						View and manage your order history
					</p>
				</div>

				{/* Filters */}
				<div className='flex flex-col sm:flex-row gap-3'>
					<Select value={timeFilter} onValueChange={setTimeFilter}>
						<SelectTrigger className='w-full sm:w-48'>
							<SelectValue placeholder='Last 30 Days' />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value='30'>Last 30 Days</SelectItem>
							<SelectItem value='90'>Last 90 Days</SelectItem>
							<SelectItem value='365'>Last Year</SelectItem>
						</SelectContent>
					</Select>

					<Select value={statusFilter} onValueChange={setStatusFilter}>
						<SelectTrigger className='w-full sm:w-48'>
							<SelectValue placeholder='All Statuses' />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value='All'>All Statuses</SelectItem>
							<SelectItem value='Delivered'>Delivered</SelectItem>
							<SelectItem value='Shipped'>Shipped</SelectItem>
							<SelectItem value='Cancelled'>Cancelled</SelectItem>
						</SelectContent>
					</Select>
				</div>
			</div>

			{/* Orders Table */}
			<Card className='border shadow-sm'>
				<CardContent className='p-0'>
					<div className='overflow-x-auto'>
						<table className='w-full text-sm min-w-[600px] md:min-w-full'>
							<thead>
								<tr className='border-b bg-muted/50'>
									<th className='px-4 md:px-6 py-3 text-left font-semibold text-foreground'>
										Order ID
									</th>
									<th className='px-4 md:px-6 py-3 text-left font-semibold text-foreground'>
										Date
									</th>
									<th className='px-4 md:px-6 py-3 text-left font-semibold text-foreground'>
										Total
									</th>
									<th className='px-4 md:px-6 py-3 text-left font-semibold text-foreground'>
										Status
									</th>
									<th className='px-4 md:px-6 py-3 text-left font-semibold text-foreground'>
										Actions
									</th>
								</tr>
							</thead>
							<tbody>
								{filteredOrders.map((order, idx) => (
									<tr
										key={order.id}
										className={`border-b transition-colors hover:bg-muted/30 ${
											idx === filteredOrders.length - 1 ? 'border-b-0' : ''
										}`}
									>
										<td className='px-4 md:px-6 py-3 font-medium'>
											{order.id}
										</td>
										<td className='px-4 md:px-6 py-3 text-muted-foreground'>
											{order.date}
										</td>
										<td className='px-4 md:px-6 py-3 font-semibold'>
											{order.total}
										</td>
										<td className='px-4 md:px-6 py-3'>
											<Badge variant={getStatusVariant(order.status)}>
												{order.status}
											</Badge>
										</td>
										<td className='px-4 md:px-6 py-3'>
											<div className='flex flex-col sm:flex-row gap-2'>
												<Button
													size='sm'
													variant={
														order.status === 'Cancelled' ? 'outline' : 'default'
													}
													disabled={order.status === 'Cancelled'}
													className='min-w-[100px]'
												>
													{order.status === 'Cancelled'
														? 'Cancelled'
														: 'View Details'}
												</Button>
												<Button
													size='sm'
													variant='outline'
													className='min-w-[80px]'
												>
													Reorder
												</Button>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					{/* Empty State */}
					{filteredOrders.length === 0 && (
						<div className='text-center py-12'>
							<div className='text-muted-foreground'>
								No orders found matching your filters
							</div>
						</div>
					)}
				</CardContent>
			</Card>

			{/* Pagination */}
			<div className='flex flex-col sm:flex-row justify-center items-center gap-2'>
				<Button size='sm' variant='outline' disabled>
					Previous
				</Button>
				<div className='flex gap-1'>
					<Button size='sm' variant='default'>
						1
					</Button>
					<Button size='sm' variant='outline'>
						2
					</Button>
					<Button size='sm' variant='outline'>
						3
					</Button>
				</div>
				<Button size='sm' variant='outline'>
					Next
				</Button>
			</div>

			{/* Summary */}
			<div className='text-center text-sm text-muted-foreground'>
				Showing {filteredOrders.length} of {orders.length} orders
			</div>
		</div>
	)
}
