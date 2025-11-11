'use client'

import { AnalyticsPeriod } from '@/lib/types'

interface RevenueChartProps {
	sellerId: number
	period: AnalyticsPeriod
}

export default function RevenueChart({}: RevenueChartProps) {
	return (
		<div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6'>
			<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4'>
				<h2 className='text-xl font-bold text-gray-800'>📈 Revenue Trend</h2>
				<div className='flex gap-2'>
					<button className='px-3 py-1 text-sm rounded-lg border-2 border-gray-200 hover:border-orange-500 transition-colors'>
						7 Days
					</button>
					<button className='px-3 py-1 text-sm rounded-lg border-2 border-orange-500 bg-orange-500 text-white font-semibold'>
						30 Days
					</button>
					<button className='px-3 py-1 text-sm rounded-lg border-2 border-gray-200 hover:border-orange-500 transition-colors'>
						90 Days
					</button>
					<button className='px-3 py-1 text-sm rounded-lg border-2 border-gray-200 hover:border-orange-500 transition-colors'>
						1 Year
					</button>
				</div>
			</div>

			{/* Chart Placeholder */}
			<div className='h-[300px] bg-gray-50 rounded-lg flex flex-col items-center justify-center text-center p-6'>
				<div className='text-gray-600 font-semibold mb-2'>
					📊 Line Chart: Daily revenue over time
				</div>
				<div className='text-sm text-gray-500 space-y-1'>
					<p>Peak: 15/10 (2.5M đ) • Average: 1.5M đ/day • Trend: +24%</p>
					<p className='mt-4'>
						<span className='inline-block w-3 h-3 bg-blue-500 rounded-full mr-2'></span>
						Current Period •
						<span className='inline-block w-3 h-3 bg-red-500 rounded-full mx-2'></span>
						Previous Period (comparison)
					</p>
				</div>
			</div>
		</div>
	)
}
