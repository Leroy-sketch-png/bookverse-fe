'use client'
import React from 'react'
import { BarChart3, DollarSign, ShoppingBag, Users } from 'lucide-react'

const AnalyticsTab = () => {
	return (
		<div className='space-y-6 h-[2000px]'>
			{/* Header */}
			<div className='flex flex-col sm:flex-row sm:items-center sm:justify-between'>
				<h1 className='text-2xl font-semibold text-gray-800'>
					Seller Analytics
				</h1>
				<p className='text-sm text-gray-500'>Updated just now</p>
			</div>

			{/* Stats cards */}
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
				<div className='bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between'>
					<div>
						<p className='text-sm text-gray-500'>Total Revenue</p>
						<h3 className='text-xl font-semibold text-gray-800'>$12,450</h3>
					</div>
					<div className='p-3 bg-green-100 rounded-lg'>
						<DollarSign className='text-green-600' size={20} />
					</div>
				</div>

				<div className='bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between'>
					<div>
						<p className='text-sm text-gray-500'>Orders</p>
						<h3 className='text-xl font-semibold text-gray-800'>324</h3>
					</div>
					<div className='p-3 bg-blue-100 rounded-lg'>
						<ShoppingBag className='text-blue-600' size={20} />
					</div>
				</div>

				<div className='bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between'>
					<div>
						<p className='text-sm text-gray-500'>Customers</p>
						<h3 className='text-xl font-semibold text-gray-800'>182</h3>
					</div>
					<div className='p-3 bg-yellow-100 rounded-lg'>
						<Users className='text-yellow-600' size={20} />
					</div>
				</div>

				<div className='bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between'>
					<div>
						<p className='text-sm text-gray-500'>Conversion Rate</p>
						<h3 className='text-xl font-semibold text-gray-800'>3.4%</h3>
					</div>
					<div className='p-3 bg-purple-100 rounded-lg'>
						<BarChart3 className='text-purple-600' size={20} />
					</div>
				</div>
			</div>

			{/* Sales trend */}
			<div className='bg-white border border-gray-100 rounded-xl shadow-sm p-5'>
				<h2 className='text-lg font-semibold text-gray-800 mb-3'>
					Sales Overview
				</h2>
				<div className='text-sm text-gray-500'>
					<p>
						This week’s sales increased by{' '}
						<span className='text-green-600'>12%</span> compared to last week.
						You’re on track to exceed your monthly goal!
					</p>
				</div>
				<div className='mt-5 h-32 flex items-end justify-between gap-2'>
					{[50, 70, 40, 90, 60, 80, 100].map((h, i) => (
						<div
							key={i}
							className='flex-1 bg-blue-100 rounded-md relative overflow-hidden'
							style={{ height: `${h}%` }}
						>
							<div className='absolute bottom-0 w-full bg-blue-500 h-full'></div>
						</div>
					))}
				</div>
				<div className='mt-3 flex justify-between text-xs text-gray-400'>
					{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
						<span key={day}>{day}</span>
					))}
				</div>
			</div>

			{/* Recent Orders + Top Products */}
			<div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
				{/* Recent Orders */}
				<div className='bg-white border border-gray-100 rounded-xl shadow-sm p-5'>
					<h2 className='text-lg font-semibold text-gray-800 mb-4'>
						Recent Orders
					</h2>
					<div className='space-y-3'>
						{[
							{
								id: '#1024',
								customer: 'John Doe',
								total: '$120.00',
								status: 'Completed',
							},
							{
								id: '#1023',
								customer: 'Jane Smith',
								total: '$85.50',
								status: 'Pending',
							},
							{
								id: '#1022',
								customer: 'David Nguyen',
								total: '$45.00',
								status: 'Cancelled',
							},
						].map(order => (
							<div
								key={order.id}
								className='flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors'
							>
								<div>
									<p className='text-sm font-medium text-gray-800'>
										{order.id}
									</p>
									<p className='text-xs text-gray-500'>{order.customer}</p>
								</div>
								<div className='text-right'>
									<p className='text-sm font-semibold text-gray-700'>
										{order.total}
									</p>
									<p
										className={`text-xs font-medium ${
											order.status === 'Completed'
												? 'text-green-600'
												: order.status === 'Pending'
													? 'text-yellow-600'
													: 'text-red-600'
										}`}
									>
										{order.status}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Top Products */}
				<div className='bg-white border border-gray-100 rounded-xl shadow-sm p-5'>
					<h2 className='text-lg font-semibold text-gray-800 mb-4'>
						Top Products
					</h2>
					<div className='space-y-3'>
						{[
							{ name: 'Wireless Headphones', sold: 124, revenue: '$3,720' },
							{ name: 'Smart Watch', sold: 98, revenue: '$2,940' },
							{ name: 'Bluetooth Speaker', sold: 76, revenue: '$1,520' },
						].map(product => (
							<div
								key={product.name}
								className='flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors'
							>
								<div>
									<p className='text-sm font-medium text-gray-800'>
										{product.name}
									</p>
									<p className='text-xs text-gray-500'>{product.sold} sold</p>
								</div>
								<p className='text-sm font-semibold text-gray-700'>
									{product.revenue}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}

export default AnalyticsTab
