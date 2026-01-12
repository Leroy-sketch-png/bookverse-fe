'use client'
import {
	BarChart3,
	DollarSign,
	ShoppingBag,
	Users,
	ArrowRight,
	Star,
	Package,
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import SalesChart from '../SalesChart'
import routes from '@/configs/routes'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'
import { useUserStore } from '@/store'
import {
	useGetSellerStats,
	useGetTopProducts,
	useGetSellerOrdersPaginated,
} from '@/hooks/use-seller'
import { LoadingButton } from '@/components/ui/loading-button'
import { Skeleton } from '@/components/ui/skeleton'

const AnalyticsTab = () => {
	const { user } = useUserStore()
	const isPro = user?.accountType === 'PRO_SELLER'

	// Fetch real seller stats (uses auth context - no sellerId needed)
	const { data: statsData, isLoading, dataUpdatedAt } = useGetSellerStats('30d')
	const stats = statsData?.result

	// Fetch top products (real data from API)
	const { data: topProductsData, isLoading: isLoadingProducts } =
		useGetTopProducts('30d')
	const topProducts = topProductsData?.result?.slice(0, 3) || []

	// Fetch recent orders (real data from API) - limit to 4 most recent
	const { data: ordersData, isLoading: isLoadingOrders } =
		useGetSellerOrdersPaginated({
			page: 1,
			limit: 4,
			sortBy: 'createdAt',
			sortOrder: 'desc',
		})
	const recentOrders =
		ordersData?.result && 'data' in ordersData.result
			? ordersData.result.data.slice(0, 4)
			: []

	// Helper to format time ago - new Date() handles string, number, or Date
	const getTimeAgo = (date: Date | string | number) => {
		const now = new Date()
		const orderDate = new Date(date)
		const diffMs = now.getTime() - orderDate.getTime()
		const diffMins = Math.floor(diffMs / (1000 * 60))
		const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
		const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

		if (diffMins < 60) return `${diffMins}m ago`
		if (diffHours < 24) return `${diffHours}h ago`
		return `${diffDays}d ago`
	}

	// Helper to get status styling
	const getStatusClass = (
		status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled',
	) => {
		const classes = {
			pending: 'text-yellow-600',
			processing: 'text-blue-600',
			shipped: 'text-purple-600',
			delivered: 'text-green-600',
			cancelled: 'text-red-600',
		}
		return classes[status]
	}

	return (
		<div className='space-y-6'>
			<div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
				<div>
					<h1 className='text-2xl font-semibold'>Seller Analytics</h1>
					<p className='text-sm text-muted-foreground mt-1'>
						{dataUpdatedAt ? `Updated ${getTimeAgo(dataUpdatedAt)}` : 'Loading...'}
					</p>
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
				<div className='bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg shadow-lg p-6 text-white'>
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
									className='bg-white text-orange-600 hover:bg-white/90'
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
					<div className='bg-card p-4 rounded-lg shadow-sm border border-border flex items-center justify-between'>
						<div>
							<p className='text-sm text-muted-foreground'>Total Revenue</p>
							<h3 className='text-xl font-semibold'>
								${stats?.revenue?.total?.toLocaleString() || '0'}
							</h3>
						</div>
						<div className='p-3 bg-green-100 dark:bg-green-900/30 rounded-lg'>
							<DollarSign className='text-green-600' size={20} />
						</div>
					</div>

					<div className='bg-card p-4 rounded-lg shadow-sm border border-border flex items-center justify-between'>
						<div>
							<p className='text-sm text-muted-foreground'>Orders</p>
							<h3 className='text-xl font-semibold'>
								{stats?.sales?.total?.toLocaleString() || '0'}
							</h3>
						</div>
						<div className='p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg'>
							<ShoppingBag className='text-blue-600' size={20} />
						</div>
					</div>

					<div className='bg-card p-4 rounded-lg shadow-sm border border-border flex items-center justify-between'>
						<div>
							<p className='text-sm text-muted-foreground'>Active Listings</p>
							<h3 className='text-xl font-semibold'>
								{stats?.listings?.active?.toLocaleString() || '0'}
							</h3>
						</div>
						<div className='p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg'>
							<Users className='text-yellow-600' size={20} />
						</div>
					</div>

					<div className='bg-card p-4 rounded-lg shadow-sm border border-border flex items-center justify-between'>
						<div>
							<p className='text-sm text-muted-foreground'>Conversion Rate</p>
							<h3 className='text-xl font-semibold'>
								{stats?.conversionRate
									? `${stats.conversionRate.toFixed(1)}%`
									: '0%'}
							</h3>
						</div>
						<div className='p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg'>
							<BarChart3 className='text-purple-600' size={20} />
						</div>
					</div>
				</div>
			)}

			<div className='bg-card border border-border rounded-lg shadow-sm p-5'>
				<h2 className='text-lg font-semibold mb-3'>Sales Overview</h2>
				{stats?.revenue?.byDay && stats.revenue.byDay.length > 0 ? (
					<>
						<div className='text-sm text-muted-foreground md:mb-3 mb-2'>
							<p>
								{stats.revenue.trend >= 0 ? (
									<>
										Revenue is up by{' '}
										<span className='text-green-600'>
											{stats.revenue.trend.toFixed(1)}%
										</span>{' '}
										compared to the previous period.
									</>
								) : (
									<>
										Revenue is down by{' '}
										<span className='text-red-600'>
											{Math.abs(stats.revenue.trend).toFixed(1)}%
										</span>{' '}
										compared to the previous period.
									</>
								)}
							</p>
						</div>
						<SalesChart
							data={stats.revenue.byDay.map(d => d.amount)}
							labels={stats.revenue.byDay.map(d =>
								new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' }),
							)}
						/>
					</>
				) : (
					<div className='text-center py-8 text-muted-foreground'>
						<BarChart3 className='h-8 w-8 mx-auto mb-2' />
						<p className='text-sm'>No sales data available yet</p>
					</div>
				)}
			</div>

			{/* Recent Orders + Top Products */}
			<div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
				{/* Recent Orders */}
				<div className='bg-card border border-border rounded-lg shadow-sm p-5'>
					<div className='flex items-center justify-between mb-4'>
						<h2 className='text-lg font-semibold'>Recent Orders</h2>
						<Link
							href='?tab=orders'
							className='text-sm text-orange-600 hover:text-orange-700 font-medium'
						>
							View all →
						</Link>
					</div>
					<div className='space-y-3'>
						{isLoadingOrders ? (
							<>
								{[1, 2, 3].map(i => (
									<div
										key={i}
										className='flex items-center justify-between p-3 rounded-lg border border-border'
									>
										<div className='space-y-2'>
											<Skeleton className='h-4 w-20' />
											<Skeleton className='h-3 w-24' />
										</div>
										<div className='space-y-2 text-right'>
											<Skeleton className='h-4 w-16 ml-auto' />
											<Skeleton className='h-3 w-12 ml-auto' />
										</div>
									</div>
								))}
							</>
						) : recentOrders.length === 0 ? (
							<div className='text-center py-8 text-muted-foreground'>
								<Package className='h-8 w-8 mx-auto mb-2' />
								<p className='text-sm'>No orders yet</p>
							</div>
						) : (
							recentOrders.map((order: any) => (
								<div
									key={order.id}
									className='flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors'
								>
									<div>
										<p className='text-sm font-medium'>{order.orderNumber}</p>
										<p className='text-xs text-muted-foreground'>
											{order.buyerName} • {getTimeAgo(order.createdAt)}
										</p>
									</div>
									<div className='text-right'>
										<p className='text-sm font-semibold'>
											{formatCurrency(order.totalPrice)}
										</p>
										<p
											className={`text-xs font-medium capitalize ${getStatusClass(order.status)}`}
										>
											{order.status}
										</p>
									</div>
								</div>
							))
						)}
					</div>
				</div>

				{/* Top Products */}
				<div className='bg-card border border-border rounded-lg shadow-sm p-5'>
					<div className='flex items-center justify-between mb-4'>
						<h2 className='text-lg font-semibold'>Top Products</h2>
						<Link
							href='?tab=products'
							className='text-sm text-orange-600 hover:text-orange-700 font-medium'
						>
							View all →
						</Link>
					</div>
					<div className='space-y-3'>
						{isLoadingProducts ? (
							<>
								{[1, 2, 3].map(i => (
									<div
										key={i}
										className='flex items-center gap-3 p-3 rounded-lg border border-border'
									>
										<Skeleton className='h-12 w-10 rounded' />
										<div className='flex-1 space-y-2'>
											<Skeleton className='h-4 w-32' />
											<Skeleton className='h-3 w-20' />
										</div>
										<Skeleton className='h-4 w-16' />
									</div>
								))}
							</>
						) : topProducts.length === 0 ? (
							<div className='text-center py-8 text-muted-foreground'>
								<ShoppingBag className='h-8 w-8 mx-auto mb-2' />
								<p className='text-sm'>No products sold yet</p>
							</div>
						) : (
							topProducts.map((product: any) => (
								<div
									key={product.productId}
									className='flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors'
								>
									<div className='w-10 h-12 bg-muted rounded overflow-hidden relative flex-shrink-0'>
										<Image
											src={product.imageUrl || '/images/placeholder-book.jpg'}
											alt={product.title}
											fill
											className='object-cover'
											sizes='40px'
										/>
									</div>
									<div className='flex-1 min-w-0'>
										<p className='text-sm font-medium truncate'>
											{product.title}
										</p>
										<p className='text-xs text-muted-foreground'>
											{product.sales} sold
										</p>
									</div>
									<p className='text-sm font-semibold'>
										${product.revenue.toLocaleString()}
									</p>
								</div>
							))
						)}
					</div>
				</div>
			</div>
		</div>
	)
}

export default AnalyticsTab
