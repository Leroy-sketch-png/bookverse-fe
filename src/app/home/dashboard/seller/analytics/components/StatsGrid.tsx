'use client'

import {
	DollarSign,
	ShoppingCart,
	TrendingUp,
	Eye,
	Heart,
	Percent,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useGetSellerStats } from '@/hooks/use-seller'
import { LoadingButton } from '@/components/ui/loading-button'
import { AnimatedCounter, AnimatedCurrency, AnimatedPercent } from '@/components/ui/animated-counter'
import { AnalyticsPeriod } from '@/lib/@types'

interface StatsGridProps {
	period: AnalyticsPeriod
}

export default function StatsGrid({ period }: StatsGridProps) {
	const { data: statsData, isLoading } = useGetSellerStats(period)

	if (isLoading) {
		return (
			<div className='flex items-center justify-center min-h-48'>
				<LoadingButton text='Loading stats...' />
			</div>
		)
	}

	const stats = statsData?.result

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
			numericValue: stats?.revenue.total || 0,
			type: 'currency' as const,
			trend: stats?.revenue.trend || 0,
			icon: DollarSign,
			bgColor: 'bg-green-100 dark:bg-green-900/30',
			iconColor: 'text-green-600',
		},
		{
			label: 'Total Orders',
			numericValue: stats?.sales.total || 0,
			type: 'number' as const,
			trend: stats?.sales.trend || 0,
			icon: ShoppingCart,
			bgColor: 'bg-blue-100 dark:bg-blue-900/30',
			iconColor: 'text-blue-600',
		},
		{
			label: 'Avg Order Value',
			numericValue: stats?.avgOrderValue || 0,
			type: 'currency' as const,
			trend: 5,
			icon: TrendingUp,
			bgColor: 'bg-orange-100 dark:bg-orange-900/30',
			iconColor: 'text-orange-600',
		},
		{
			label: 'Conversion Rate',
			numericValue: stats?.conversionRate || 0,
			type: 'percent' as const,
			trend: 1.2,
			icon: Percent,
			bgColor: 'bg-purple-100 dark:bg-purple-900/30',
			iconColor: 'text-purple-600',
		},
		{
			label: 'Total Views',
			numericValue: stats?.views.total || 0,
			type: 'number' as const,
			trend: stats?.views.trend || 0,
			icon: Eye,
			bgColor: 'bg-indigo-100 dark:bg-indigo-900/30',
			iconColor: 'text-indigo-600',
		},
		{
			label: 'Wishlist Adds',
			numericValue: stats?.wishlistAdds?.total || 0,
			type: 'number' as const,
			trend: stats?.wishlistAdds?.trend || 0,
			icon: Heart,
			bgColor: 'bg-pink-100 dark:bg-pink-900/30',
			iconColor: 'text-pink-600',
		},
	]

	const renderValue = (stat: (typeof statCards)[0]) => {
		switch (stat.type) {
			case 'currency':
				return (
					<AnimatedCurrency
						value={stat.numericValue}
						className='text-2xl font-bold text-foreground'
					/>
				)
			case 'percent':
				return (
					<AnimatedPercent
						value={stat.numericValue}
						className='text-2xl font-bold text-foreground'
					/>
				)
			default:
				return (
					<AnimatedCounter
						value={stat.numericValue}
						className='text-2xl font-bold text-foreground'
					/>
				)
		}
	}

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
			},
		},
	}

	const cardVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.4,
				ease: [0.25, 0.46, 0.45, 0.94] as const, // easeOut cubic bezier
			},
		},
	}

	return (
		<motion.div
			className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
			variants={containerVariants}
			initial='hidden'
			animate='visible'
		>
			{statCards.map((stat) => {
				const Icon = stat.icon
				return (
					<motion.div
						key={stat.label}
						variants={cardVariants}
						className='bg-card rounded-xl shadow-sm border border-border p-6'
					>
						<div className='flex items-start justify-between mb-4'>
							<div className={`p-3 rounded-lg ${stat.bgColor}`}>
								<Icon className={`${stat.iconColor} h-6 w-6`} />
							</div>
						</div>
						<div className='space-y-1'>
							{renderValue(stat)}
							<p className='text-sm text-muted-foreground'>{stat.label}</p>
							<p
								className={`text-sm font-semibold ${getTrendColor(stat.trend)}`}
							>
								{formatTrend(stat.trend)} vs previous period
							</p>
						</div>
					</motion.div>
				)
			})}
		</motion.div>
	)
}
