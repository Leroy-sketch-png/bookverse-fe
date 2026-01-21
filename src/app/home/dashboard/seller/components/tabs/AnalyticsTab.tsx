'use client'
import {
	BarChart3,
	Coins,
	ShoppingBag,
	Users,
	ArrowRight,
	Star,
	Package,
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'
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
import {
	AnalyticsStatsSkeleton,
	RecentOrdersListSkeleton,
	TopProductsListSkeleton,
} from './AnalyticsSkeleton'
import type { SellerOrder, ProductPerformance } from '@/lib/@types'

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
	const getStatusClass = (status: string) => {
		const classes: Record<string, string> = {
			PENDING: 'text-warning',
			CONFIRMED: 'text-burgundy',
			PROCESSING: 'text-burgundy',
			SHIPPED: 'text-burgundy',
			DELIVERED: 'text-success',
			CANCELLED: 'text-error',
			REFUNDED: 'text-copper',
		}
		return classes[status] || 'text-walnut'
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
				<AnalyticsStatsSkeleton />
			) : (
				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
					<div className='bg-card p-4 rounded-lg shadow-sm border border-border flex items-center justify-between'>
						<div>
							<p className='text-sm text-muted-foreground'>Total Revenue</p>
							<h3 className='text-xl font-semibold'>
								{formatCurrency(stats?.revenue?.total || 0)}
							</h3>
						</div>
						<div className='p-3 bg-green-100 dark:bg-green-900/30 rounded-lg'>
							<Coins className='text-green-600' size={20} />
						</div>
					</div>

					<div className='bg-card p-4 rounded-lg shadow-sm border border-border flex items-center justify-between'>
						<div>
							<p className='text-sm text-muted-foreground'>Orders</p>
							<h3 className='text-xl font-semibold'>
								{stats?.sales?.total?.toLocaleString() || '0'}
							</h3>
						</div>
						<div className='p-3 bg-burgundy/10 dark:bg-burgundy/20 rounded-lg'>
							<ShoppingBag className='text-burgundy' size={20} />
						</div>
					</div>

					<div className='bg-card p-4 rounded-lg shadow-sm border border-border flex items-center justify-between'>
						<div>
							<p className='text-sm text-muted-foreground'>Active Listings</p>
							<h3 className='text-xl font-semibold'>
								{stats?.listings?.active?.toLocaleString() || '0'}
							</h3>
						</div>
						<div className='p-3 bg-warning/10 dark:bg-warning/20 rounded-lg'>
							<Users className='text-warning' size={20} />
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
						<div className='p-3 bg-burgundy/10 dark:bg-burgundy/20 rounded-lg'>
							<BarChart3 className='text-burgundy' size={20} />
						</div>
					</div>
				</div>
			)}

			<div className='bg-card border border-border rounded-lg shadow-sm p-5'>
				<div className='flex items-center justify-between mb-3'>
					<h2 className='text-lg font-semibold'>Sales Overview</h2>
					{!isPro && (
						<span className='text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-medium'>
							PRO Feature
						</span>
					)}
				</div>
				{!isPro ? (
					// Casual sellers see teaser with blur
					<div className='relative'>
						<div className='blur-sm pointer-events-none select-none'>
							<div className='h-48 bg-gradient-to-r from-orange-100 to-amber-50 rounded-lg flex items-center justify-center'>
								<BarChart3 className='h-16 w-16 text-orange-200' />
							</div>
						</div>
						<div className='absolute inset-0 flex flex-col items-center justify-center bg-white/60 backdrop-blur-[2px] rounded-lg'>
							<Star className='h-8 w-8 text-amber-500 mb-2' />
							<p className='text-sm font-medium text-charcoal mb-1'>Detailed Charts for PRO Sellers</p>
							<p className='text-xs text-walnut mb-3'>Track daily revenue trends and growth</p>
							<Link href={routes.seller.upgradeToPro}>
								<Button size='sm' variant='outline' className='text-orange-600 border-orange-200 hover:bg-orange-50'>
									Upgrade to PRO
								</Button>
							</Link>
						</div>
					</div>
				) : stats?.revenue?.byDay && stats.revenue.byDay.length > 0 ? (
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
							<RecentOrdersListSkeleton rows={3} />
						) : recentOrders.length === 0 ? (
							<div className='text-center py-8 text-muted-foreground'>
								<Package className='h-8 w-8 mx-auto mb-2' />
								<p className='text-sm'>No orders yet</p>
							</div>
						) : (
							recentOrders.map((order: SellerOrder) => (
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

				{/* Top Products - PRO Feature */}
				<div className='bg-card border border-border rounded-lg shadow-sm p-5'>
					<div className='flex items-center justify-between mb-4'>
						<div className='flex items-center gap-2'>
							<h2 className='text-lg font-semibold'>Top Products</h2>
							{!isPro && (
								<span className='text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-medium'>
									PRO
								</span>
							)}
						</div>
						{isPro && (
							<Link
								href='?tab=products'
								className='text-sm text-orange-600 hover:text-orange-700 font-medium'
							>
								View all →
							</Link>
						)}
					</div>
					<div className='space-y-3'>
						{!isPro ? (
							// Casual sellers see teaser
							<div className='text-center py-6'>
								<div className='w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-3'>
									<ShoppingBag className='h-6 w-6 text-amber-600' />
								</div>
								<p className='text-sm font-medium text-charcoal mb-1'>Product Performance Analytics</p>
								<p className='text-xs text-walnut mb-3'>See your best-selling books and revenue breakdown</p>
								<Link href={routes.seller.upgradeToPro}>
									<Button size='sm' variant='outline' className='text-orange-600 border-orange-200 hover:bg-orange-50'>
										Unlock with PRO
									</Button>
								</Link>
							</div>
						) : isLoadingProducts ? (
							<TopProductsListSkeleton rows={3} />
						) : topProducts.length === 0 ? (
							<div className='text-center py-8 text-muted-foreground'>
								<ShoppingBag className='h-8 w-8 mx-auto mb-2' />
								<p className='text-sm'>No products sold yet</p>
							</div>
						) : (
							topProducts.map((product: ProductPerformance) => (
								<div
									key={product.listingId}
									className='flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors'
								>
									<div className='w-10 h-12 bg-muted rounded overflow-hidden relative flex-shrink-0'>
										<Image
											src={product.imageUrl || DEFAULT_BOOK_COVER}
											alt={product.title}
											fill
											className='object-cover'
											sizes='40px'
											onError={(e) => { e.currentTarget.src = DEFAULT_BOOK_COVER }}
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
										{formatCurrency(product.revenue)}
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
