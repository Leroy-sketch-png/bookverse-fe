'use client'

import { useState } from 'react'
import { AnalyticsPeriod } from '@/lib/types'
import AnalyticsHeader from './AnalyticsHeader'
import AnalyticsFilters from './AnalyticsFilters'
import StatsGrid from './StatsGrid'
import RevenueChart from './RevenueChart'
import AnalyticsInsights from './AnalyticsInsights'

interface AnalyticsDashboardClientProps {
	sellerId: number
}

export default function AnalyticsDashboardClient({
	sellerId,
}: AnalyticsDashboardClientProps) {
	const [period, setPeriod] = useState<AnalyticsPeriod>('30d')
	const [category, setCategory] = useState<string>('all')

	return (
		<div className='min-h-screen bg-gray-50'>
			<AnalyticsHeader />

			<div className='max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6'>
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
