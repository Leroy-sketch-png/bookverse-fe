'use client'

import { useState } from 'react'
import AnalyticsHeader from './AnalyticsHeader'
import AnalyticsFilters from './AnalyticsFilters'
import StatsGrid from './StatsGrid'
import RevenueChart from './RevenueChart'
import AnalyticsInsights from './AnalyticsInsights'
import {
	useGetSellerStats,
	useGetTopProducts,
	useGetTrafficSources,
	useGetConversionFunnel,
	useGetCustomerInsights,
	useGetRevenueTrend,
} from '@/hooks/use-seller'
import { toast } from 'react-toastify'
import { AnalyticsPeriod } from '@/lib/@types'

interface AnalyticsDashboardClientProps {
	sellerId: number
}

export default function AnalyticsDashboardClient({
	sellerId,
}: AnalyticsDashboardClientProps) {
	const [period, setPeriod] = useState<AnalyticsPeriod>('30d')
	const [category, setCategory] = useState<string>('all')

	// Fetch all analytics data
	const { data: statsData } = useGetSellerStats(sellerId, period)
	const { data: topProductsData } = useGetTopProducts(sellerId, period)
	const { data: trafficData } = useGetTrafficSources(sellerId, period)
	const { data: conversionData } = useGetConversionFunnel(sellerId, period)
	const { data: customerData } = useGetCustomerInsights(sellerId, period)
	const { data: revenueData } = useGetRevenueTrend(sellerId, period)

	const handleExportCSV = () => {
		try {
			// Prepare CSV content
			const csvContent: string[] = []

			// Header
			csvContent.push('Bookverse Analytics Report')
			csvContent.push(`Period: ${period}`)
			csvContent.push(`Generated: ${new Date().toLocaleString()}`)
			csvContent.push('')

			// Stats Summary
			if (statsData?.result) {
				csvContent.push('=== OVERVIEW STATISTICS ===')
				csvContent.push(
					`Total Revenue,${statsData.result.revenue.total.toLocaleString()} đ,${statsData.result.revenue.trend >= 0 ? '+' : ''}${statsData.result.revenue.trend}%`,
				)
				csvContent.push(
					`Total Sales,${statsData.result.sales.total.toLocaleString()},${statsData.result.sales.trend >= 0 ? '+' : ''}${statsData.result.sales.trend}%`,
				)
				csvContent.push(`Pending Orders,${statsData.result.orders.pending}`)
				csvContent.push(
					`Processing Orders,${statsData.result.orders.processing}`,
				)
				csvContent.push(`Shipped Orders,${statsData.result.orders.shipped}`)
				csvContent.push(`Delivered Orders,${statsData.result.orders.delivered}`)
				if (statsData.result.avgOrderValue) {
					csvContent.push(
						`Average Order Value,${statsData.result.avgOrderValue.toLocaleString()} đ`,
					)
				}
				csvContent.push('')
			}

			// Revenue Trend
			if (revenueData?.result) {
				csvContent.push('=== REVENUE TREND ===')
				csvContent.push('Date,Revenue,Orders')
				revenueData.result.data.forEach((item: any) => {
					csvContent.push(`${item.date},${item.revenue},${item.orders}`)
				})
				csvContent.push('')
			}

			// Top Products
			if (topProductsData?.result) {
				csvContent.push('=== TOP PRODUCTS ===')
				csvContent.push('Product ID,Title,Price,Sales,Revenue')
				topProductsData.result.forEach((product: any) => {
					csvContent.push(
						`${product.productId},"${product.title}",${product.price},${product.sales},${product.revenue}`,
					)
				})
				csvContent.push('')
			}

			// Traffic Sources
			if (trafficData?.result) {
				csvContent.push('=== TRAFFIC SOURCES ===')
				csvContent.push('Source,Visits,Percentage')
				csvContent.push(
					`Total Traffic,${trafficData.result.totalTraffic.toLocaleString()},100%`,
				)
				csvContent.push(
					`Bounce Rate,${trafficData.result.bounceRate.toFixed(1)}%,-`,
				)
				trafficData.result.sources.forEach((source: any) => {
					csvContent.push(
						`${source.source},${source.visits.toLocaleString()},${source.percentage}%`,
					)
				})
				csvContent.push('')
			}

			// Conversion Funnel
			if (conversionData?.result) {
				csvContent.push('=== CONVERSION FUNNEL ===')
				csvContent.push('Stage,Count,Conversion Rate')
				csvContent.push(
					`Overall Conversion Rate,${conversionData.result.overallConversionRate.toFixed(2)}%,-`,
				)
				conversionData.result.steps.forEach((step: any) => {
					csvContent.push(
						`${step.stage.charAt(0).toUpperCase() + step.stage.slice(1)},${step.count.toLocaleString()},${step.conversionRate.toFixed(2)}%`,
					)
				})
				csvContent.push('')
			}

			// Customer Insights
			if (customerData?.result) {
				csvContent.push('=== CUSTOMER INSIGHTS ===')
				const insights = customerData.result
				csvContent.push(
					`Total Customers,${insights.totalCustomers.toLocaleString()}`,
				)
				csvContent.push(
					`New Customers,${insights.newCustomers.toLocaleString()},${insights.newCustomersTrend >= 0 ? '+' : ''}${insights.newCustomersTrend}%`,
				)
				csvContent.push(
					`Repeat Customers,${insights.repeatCustomers.toLocaleString()}`,
				)
				csvContent.push(`Repeat Rate,${insights.repeatRate}%`)
				csvContent.push(
					`Avg Lifetime Value,${insights.avgLifetimeValue.toLocaleString()} đ`,
				)
				csvContent.push('')
				csvContent.push('Top Regions:')
				csvContent.push('Region,Customers')
				insights.topRegions.forEach((region: any) => {
					csvContent.push(`${region.region},${region.orders.toLocaleString()}`)
				})
				csvContent.push('')
			}

			// Create blob and download
			const blob = new Blob([csvContent.join('\n')], { type: 'text/csv' })
			const url = window.URL.createObjectURL(blob)
			const link = document.createElement('a')
			link.href = url
			link.download = `bookverse-analytics-${period}-${Date.now()}.csv`
			document.body.appendChild(link)
			link.click()
			document.body.removeChild(link)
			window.URL.revokeObjectURL(url)

			toast.success('Analytics report exported successfully!')
		} catch (error) {
			console.error('Export error:', error)
			toast.error('Failed to export report. Please try again.')
		}
	}

	return (
		<div className='min-h-screen bg-muted/30'>
			<AnalyticsHeader onExport={handleExportCSV} />

			<div className='max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6'>
				<AnalyticsFilters
					period={period}
					onPeriodChange={setPeriod}
					category={category}
					onCategoryChange={setCategory}
				/>

				<StatsGrid sellerId={sellerId} period={period} />

				<RevenueChart sellerId={sellerId} period={period} />

				<AnalyticsInsights sellerId={sellerId} period={period} />
			</div>
		</div>
	)
}
