'use client'

import { AnalyticsPeriod } from '@/lib/@types'

interface AnalyticsFiltersProps {
	period: AnalyticsPeriod
	onPeriodChange: (period: AnalyticsPeriod) => void
	category: string
	onCategoryChange: (category: string) => void
}

export default function AnalyticsFilters({
	period,
	onPeriodChange,
	category,
	onCategoryChange,
}: AnalyticsFiltersProps) {
	return (
		<div className='bg-card rounded-xl shadow-sm border border-border p-4'>
			<div className='flex flex-wrap gap-4 items-center'>
				<div className='flex items-center gap-2'>
					<span className='text-sm font-semibold text-foreground'>
						📅 Time Period:
					</span>
					<select
						value={period}
						onChange={e => onPeriodChange(e.target.value as AnalyticsPeriod)}
						className='px-3 py-2 border-2 border-border rounded-lg text-sm font-medium bg-background text-foreground focus:outline-none focus:border-orange-500 transition-colors'
					>
						<option value='7d'>Last 7 Days</option>
						<option value='30d'>Last 30 Days</option>
						<option value='90d'>Last 90 Days</option>
						<option value='1y'>Last Year</option>
					</select>
				</div>

				<div className='flex items-center gap-2'>
					<span className='text-sm font-semibold text-foreground'>
						📚 Category:
					</span>
					<select
						value={category}
						onChange={e => onCategoryChange(e.target.value)}
						className='px-3 py-2 border-2 border-border rounded-lg text-sm font-medium bg-background text-foreground focus:outline-none focus:border-orange-500 transition-colors'
					>
						<option value='all'>All Categories</option>
						<option value='van-hoc'>Văn học</option>
						<option value='ky-nang-song'>Kỹ năng sống</option>
						<option value='thieu-nhi'>Thiếu nhi</option>
						<option value='kinh-te'>Kinh tế</option>
					</select>
				</div>

				<div className='flex items-center gap-2'>
					<span className='text-sm font-semibold text-foreground'>
						📊 Compare:
					</span>
					<select
						className='px-3 py-2 border-2 border-border rounded-lg text-sm font-medium bg-background text-foreground focus:outline-none focus:border-orange-500 transition-colors'
						defaultValue='previous'
					>
						<option value='previous'>Previous Period</option>
						<option value='lastyear'>Last Year</option>
						<option value='none'>No Comparison</option>
					</select>
				</div>
			</div>
		</div>
	)
}
