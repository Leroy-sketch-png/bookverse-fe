'use client'

import {
	DollarSign,
	ShoppingCart,
	TrendingUp,
	Eye,
	Heart,
	Percent,
} from 'lucide-react'
import { useGetSellerStats } from '@/hooks/use-seller'
import { AnalyticsPeriod } from '@/lib/types'
import { LoadingButton } from '@/components/ui/loading-button'

interface StatsGridProps {
	sellerId: number
	period: AnalyticsPeriod
}

export default function StatsGrid({ sellerId, period }: StatsGridProps) {
	const { data: statsData, isLoading } = useGetSellerStats(sellerId, period)

	if (isLoading) {
		return (
			<div className='flex items-center justify-center min-h-[200px]'>
				<LoadingButton text='Loading stats...' />
			</div>
		)
	}

	const stats = statsData?.result

	const formatCurrency = (amount: number) => {
		return new Intl.NumberFormat('vi-VN', {
			style: 'currency',
			currency: 'VND',
		}).format(amount)
	}

	const formatTrend = (trend: number) => {
		const sign = trend > 0 ? '↑' : trend < 0 ? '↓' : ''
		return `${sign} ${Math.abs(trend)}%`
	}

	const getTrendColor = (trend: number) => {
		return trend > 0
			? 'text-green-600'
			: trend < 0
				? 'text-red-600'
				: 'text-muted-foreground'
	}

	const statCards = [
		{
			label: 'Total Revenue',
			value: formatCurrency(stats?.revenue.total || 0),
			trend: stats?.revenue.trend || 0,
			icon: DollarSign,
			bgColor: 'bg-green-100 dark:bg-green-900/30',
			iconColor: 'text-green-600',
		},
		{
			label: 'Total Orders',
			value: stats?.sales.total || 0,
			trend: stats?.sales.trend || 0,
			icon: ShoppingCart,
			bgColor: 'bg-blue-100 dark:bg-blue-900/30',
			iconColor: 'text-blue-600',
		},
		{
			label: 'Avg Order Value',
			value: formatCurrency(stats?.avgOrderValue || 0),
			trend: 5,
			icon: TrendingUp,
			bgColor: 'bg-orange-100 dark:bg-orange-900/30',
			iconColor: 'text-orange-600',
		},
		{
			label: 'Conversion Rate',
			value: `${stats?.conversionRate?.toFixed(1) || 0}%`,
			trend: 1.2,
			icon: Percent,
			bgColor: 'bg-purple-100 dark:bg-purple-900/30',
			iconColor: 'text-purple-600',
		},
		{
			label: 'Total Views',
			value: stats?.views.total?.toLocaleString() || '0',
			trend: stats?.views.trend || 0,
			icon: Eye,
			bgColor: 'bg-indigo-100 dark:bg-indigo-900/30',
			iconColor: 'text-indigo-600',
		},
		{
			label: 'Wishlist Adds',
			value: stats?.wishlistAdds?.total?.toLocaleString() || '0',
			trend: stats?.wishlistAdds?.trend || 0,
			icon: Heart,
			bgColor: 'bg-pink-100 dark:bg-pink-900/30',
			iconColor: 'text-pink-600',
		},
	]

	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
			{statCards.map((stat, index) => {
				const Icon = stat.icon
				return (
					<div
						key={index}
						className='bg-card rounded-xl shadow-sm border border-border p-6'
					>
						<div className='flex items-start justify-between mb-4'>
							<div className={`p-3 rounded-lg ${stat.bgColor}`}>
								<Icon className={`${stat.iconColor} h-6 w-6`} />
							</div>
						</div>
						<div className='space-y-1'>
							<p className='text-2xl font-bold text-foreground'>{stat.value}</p>
							<p className='text-sm text-muted-foreground'>{stat.label}</p>
							<p
								className={`text-sm font-semibold ${getTrendColor(stat.trend)}`}
							>
								{formatTrend(stat.trend)} vs previous period
							</p>
						</div>
					</div>
				)
			})}
		</div>
	)
}
