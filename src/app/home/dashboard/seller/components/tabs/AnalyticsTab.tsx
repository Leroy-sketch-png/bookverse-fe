'use client'
import {
	BarChart3,
	DollarSign,
	ShoppingBag,
	Users,
	ArrowRight,
	Star,
} from 'lucide-react'
import Link from 'next/link'
import SalesChart from '../SalesChart'
import routes from '@/configs/routes'
import { Button } from '@/components/ui/button'
import { useUserStore } from '@/store'
import { useGetSellerStats } from '@/hooks/use-seller'
import { LoadingButton } from '@/components/ui/loading-button'

const AnalyticsTab = () => {
	const { user } = useUserStore()
	const isPro = user?.accountType === 'PRO_SELLER'

	// Fetch real seller stats
	const { data: statsData, isLoading } = useGetSellerStats(
		user?.id || 0,
		'30d',
	)
	const stats = statsData?.result

	return (
		<div className='space-y-6'>
			<div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
				<div>
					<h1 className='text-2xl font-semibold text-gray-800'>
						Seller Analytics
					</h1>
					<p className='text-sm text-gray-500 mt-1'>Updated just now</p>
				</div>
				<Link href={routes.seller.analytics}>
					<Button
						variant='outline'
						className='border-orange-200 text-orange-600 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-300 transition-colors'
					>
						View Full Analytics
						<ArrowRight size={16} className='ml-2' />
					</Button>
				</Link>
			</div>

			{/* PRO Upgrade Banner - Only for regular sellers */}
			{!isPro && (
				<div className='bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white'>
					<div className='flex items-start justify-between gap-4'>
						<div className='flex-1'>
							<div className='flex items-center gap-2 mb-2'>
								<Star className='h-6 w-6 fill-white' />
								<h3 className='text-xl font-bold'>Upgrade to PRO Seller</h3>
							</div>
							<p className='text-white/90 mb-4'>
								Unlock bulk uploads, promotions, advanced analytics, and
								priority support. Take your book business to the next level.
							</p>
							<Link href={routes.seller.upgradeToPro}>
								<Button
									variant='secondary'
									className='bg-white text-orange-600 hover:bg-gray-100'
								>
									Learn More & Apply
									<ArrowRight size={16} className='ml-2' />
								</Button>
							</Link>
						</div>
						<div className='hidden sm:block text-6xl'>⭐</div>
					</div>
				</div>
			)}

			{isLoading ? (
				<div className='flex justify-center py-12'>
					<LoadingButton text='Loading stats...' />
				</div>
			) : (
				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
					<div className='bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between'>
						<div>
							<p className='text-sm text-gray-500'>Total Revenue</p>
							<h3 className='text-xl font-semibold text-gray-800'>
								${stats?.revenue?.total?.toLocaleString() || '0'}
							</h3>
						</div>
						<div className='p-3 bg-green-100 rounded-lg'>
							<DollarSign className='text-green-600' size={20} />
						</div>
					</div>

					<div className='bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between'>
						<div>
							<p className='text-sm text-gray-500'>Orders</p>
							<h3 className='text-xl font-semibold text-gray-800'>
								{stats?.sales?.total?.toLocaleString() || '0'}
							</h3>
						</div>
						<div className='p-3 bg-blue-100 rounded-lg'>
							<ShoppingBag className='text-blue-600' size={20} />
						</div>
					</div>

					<div className='bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between'>
						<div>
							<p className='text-sm text-gray-500'>Active Listings</p>
							<h3 className='text-xl font-semibold text-gray-800'>
								{stats?.listings?.active?.toLocaleString() || '0'}
							</h3>
						</div>
						<div className='p-3 bg-yellow-100 rounded-lg'>
							<Users className='text-yellow-600' size={20} />
						</div>
					</div>

					<div className='bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between'>
						<div>
							<p className='text-sm text-gray-500'>Conversion Rate</p>
							<h3 className='text-xl font-semibold text-gray-800'>
								{stats?.conversionRate
									? `${stats.conversionRate.toFixed(1)}%`
									: '0%'}
							</h3>
						</div>
						<div className='p-3 bg-purple-100 rounded-lg'>
							<BarChart3 className='text-purple-600' size={20} />
						</div>
					</div>
				</div>
			)}

			<div className='bg-white border border-gray-100 rounded-xl shadow-sm p-5'>
				<h2 className='text-lg font-semibold text-gray-800 mb-3'>
					Sales Overview
				</h2>
				<div className='text-sm text-gray-500 md:mb-3 mb-2'>
					<p>
						This week&apos;s sales increased by{' '}
						<span className='text-green-600'>12%</span> compared to last week.
						You&apos;re on track to exceed your monthly goal!
					</p>
				</div>
				<SalesChart
					data={[50, 70, 40, 90, 60, 80, 100]}
					labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
				/>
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
