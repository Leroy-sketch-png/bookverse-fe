'use client'

import { LoadingButton } from '@/components/ui/loading-button'
import { useGetCustomerInsights, useGetTopProducts } from '@/hooks/use-seller'
import { AnalyticsPeriod, ProductPerformance } from '@/lib/@types'
import Image from 'next/image'
import { DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'

interface AnalyticsInsightsProps {
	period: AnalyticsPeriod
}

export default function AnalyticsInsights({
	period,
}: AnalyticsInsightsProps) {
	const { data: topProductsData, isLoading: loadingProducts } =
		useGetTopProducts(period)
	const { data: customerData, isLoading: loadingCustomers } =
		useGetCustomerInsights(period)

	const topProducts = topProductsData?.result || []
	const insights = customerData?.result

	if (loadingProducts && loadingCustomers) {
		return (
			<div className='flex items-center justify-center min-h-48'>
				<LoadingButton text='Loading insights...' />
			</div>
		)
	}

	const formatCurrency = (amount: number) => {
		return new Intl.NumberFormat('vi-VN', {
			style: 'currency',
			currency: 'VND',
		}).format(amount)
	}

	return (
		<div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
			{/* Top Performing Products */}
			<div className='bg-card rounded-xl shadow-sm border border-border p-6'>
				<h2 className='text-xl font-bold text-foreground mb-4'>
					🏆 Top Performing Products
				</h2>
				{loadingProducts ? (
					<LoadingButton text='Loading...' />
				) : (
					<div className='space-y-3'>
						{topProducts.slice(0, 5).map((product: ProductPerformance) => (
							<div
								key={product.listingId}
								className='flex items-center gap-4 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors'
							>
								<div className='w-10 h-14 bg-muted rounded flex-shrink-0 relative overflow-hidden'>
									<Image
										src={product.imageUrl || DEFAULT_BOOK_COVER}
										alt={product.title}
										fill
										className='object-cover rounded'
										sizes='40px'
										onError={(e) => { e.currentTarget.src = DEFAULT_BOOK_COVER }}
									/>
								</div>
								<div className='flex-1 min-w-0'>
									<p className='text-sm font-semibold text-foreground truncate'>
										{product.title}
									</p>
									<p className='text-xs text-muted-foreground'>
										{formatCurrency(product.price)}
									</p>
								</div>
								<div className='text-right'>
									<p className='text-sm font-bold text-foreground'>
										{product.sales}
									</p>
									<p className='text-xs text-muted-foreground'>sales</p>
								</div>
								<div className='text-right'>
									<p className='text-sm font-bold text-green-600'>
										{formatCurrency(product.revenue)}
									</p>
									<p className='text-xs text-muted-foreground'>revenue</p>
								</div>
							</div>
						))}
					</div>
				)}
			</div>

			{/* Customer Insights */}
			<div className='bg-card rounded-xl shadow-sm border border-border p-6'>
				<h2 className='text-xl font-bold text-foreground mb-4'>
					👥 Customer Insights
				</h2>
				{loadingCustomers ? (
					<LoadingButton text='Loading...' />
				) : (
					<div className='space-y-3'>
						<div className='p-4 bg-muted rounded-lg'>
							<p className='text-sm text-muted-foreground mb-1'>
								Total Customers
							</p>
							<p className='text-2xl font-bold text-foreground'>
								{insights?.totalCustomers?.toLocaleString() || '0'}
							</p>
						</div>
						<div className='p-4 bg-muted rounded-lg'>
							<p className='text-sm text-muted-foreground mb-1'>
								Repeat Customers
							</p>
							<p className='text-2xl font-bold text-foreground'>
								{insights?.repeatCustomers?.toLocaleString() || '0'} (
								{insights?.repeatRate?.toFixed(1) || '0'}%)
							</p>
						</div>
						<div className='p-4 bg-muted rounded-lg'>
							<p className='text-sm text-muted-foreground mb-1'>
								New Customers (30d)
							</p>
							<p className='text-2xl font-bold text-foreground'>
								{insights?.newCustomers?.toLocaleString() || '0'}
								<span className='text-sm text-green-600 ml-2'>
									↑ {insights?.newCustomersTrend?.toFixed(1) || '0'}%
								</span>
							</p>
						</div>
						<div className='p-4 bg-muted rounded-lg'>
							<p className='text-sm text-muted-foreground mb-1'>
								Avg Customer Lifetime Value
							</p>
							<p className='text-2xl font-bold text-foreground'>
								{formatCurrency(insights?.avgLifetimeValue || 0)}
							</p>
						</div>
					</div>
				)}
			</div>
		</div>
	)
}
