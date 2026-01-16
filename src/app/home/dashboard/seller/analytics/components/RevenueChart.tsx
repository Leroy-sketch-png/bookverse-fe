'use client'

import { useState } from 'react'
import { Line } from 'react-chartjs-2'
import { formatCurrency } from '@/lib/utils'
import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend,
	Filler,
	TooltipItem,
} from 'chart.js'
import { useGetRevenueTrend } from '@/hooks/use-seller'
import { AnalyticsPeriod, RevenueTrendDataPoint } from '@/lib/@types'

// Register Chart.js components
ChartJS.register(
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend,
	Filler,
)

interface RevenueChartProps {
	period: AnalyticsPeriod
}

const periodOptions: { label: string; value: AnalyticsPeriod }[] = [
	{ label: '7 Days', value: '7d' },
	{ label: '30 Days', value: '30d' },
	{ label: '90 Days', value: '90d' },
	{ label: '1 Year', value: '1y' },
]

export default function RevenueChart({
	period: initialPeriod,
}: RevenueChartProps) {
	const [selectedPeriod, setSelectedPeriod] =
		useState<AnalyticsPeriod>(initialPeriod)
	const { data, isLoading } = useGetRevenueTrend(selectedPeriod)

	const revenueData = data?.result

	// Prepare chart data
	const chartData = {
		labels: revenueData?.data.map((d: RevenueTrendDataPoint) => {
			const date = new Date(d.date)
			return date.toLocaleDateString('en-US', {
				month: 'short',
				day: 'numeric',
			})
		}),
		datasets: [
			{
				label: 'Revenue',
				data: revenueData?.data.map((d: RevenueTrendDataPoint) => d.revenue),
				borderColor: 'rgb(249, 115, 22)', // Orange-500
				backgroundColor: 'rgba(249, 115, 22, 0.1)',
				fill: true,
				tension: 0.4,
				pointRadius: 3,
				pointHoverRadius: 6,
				pointBackgroundColor: 'rgb(249, 115, 22)',
				pointBorderColor: '#fff',
				pointBorderWidth: 2,
			},
		],
	}

	const options = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: {
			legend: {
				display: false,
			},
			tooltip: {
				backgroundColor: 'rgba(0, 0, 0, 0.8)',
				titleColor: '#fff',
				bodyColor: '#fff',
				padding: 12,
				borderColor: 'rgba(249, 115, 22, 0.3)',
				borderWidth: 1,
				callbacks: {
					label: (context: TooltipItem<'line'>) => {
						const value = context.parsed.y ?? 0
						const index = context.dataIndex
						const orders = revenueData?.data[index]?.orders || 0
						return [`Revenue: ${formatCurrency(value)}`, `Orders: ${orders}`]
					},
				},
			},
		},
		scales: {
			x: {
				grid: {
					display: false,
				},
				ticks: {
					font: {
						size: 11,
					},
					color: '#6b7280',
				},
			},
			y: {
				grid: {
					color: 'rgba(0, 0, 0, 0.05)',
				},
				ticks: {
					font: {
						size: 11,
					},
					color: '#6b7280',
					callback: (value: string | number) => {
						const numValue = typeof value === 'string' ? parseFloat(value) : value
						if (numValue >= 1000000) {
							return `${(numValue / 1000000).toFixed(1)}M ₫`
						} else if (numValue >= 1000) {
							return `${(numValue / 1000).toFixed(0)}K ₫`
						}
						return `${numValue} ₫`
					},
				},
			},
		},
	}

	return (
		<div className='bg-card rounded-xl shadow-sm border border-border p-6'>
			<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4'>
				<div>
					<h2 className='text-xl font-bold text-foreground'>
						📈 Revenue Trend
					</h2>
					{revenueData && (
						<div className='mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground'>
							<span>
								<strong className='text-foreground'>
									{formatCurrency(revenueData.summary.totalRevenue)}
								</strong>{' '}
								total
							</span>
							<span>•</span>
							<span>
								<strong className='text-foreground'>
									{formatCurrency(revenueData.summary.averageRevenue)}
								</strong>{' '}
								avg/day
							</span>
							<span>•</span>
							<span
								className={
									revenueData.summary.trend >= 0
										? 'text-green-600 font-semibold'
										: 'text-red-600 font-semibold'
								}
							>
								{revenueData.summary.trend >= 0 ? '↑' : '↓'}{' '}
								{Math.abs(revenueData.summary.trend).toFixed(1)}%
							</span>
						</div>
					)}
				</div>
				<div className='flex gap-2'>
					{periodOptions.map(option => (
						<button
							key={option.value}
							onClick={() => setSelectedPeriod(option.value)}
							className={`px-3 py-1 text-sm rounded-lg border-2 transition-colors ${
								selectedPeriod === option.value
									? 'border-orange-500 bg-orange-500 text-white font-semibold'
									: 'border-border hover:border-orange-500'
							}`}
						>
							{option.label}
						</button>
					))}
				</div>
			</div>

			{/* Chart */}
			<div className='h-72'>
				{isLoading ? (
					<div className='h-full bg-muted rounded-lg flex items-center justify-center'>
						<div className='text-muted-foreground'>Loading chart data...</div>
					</div>
				) : revenueData ? (
					<Line data={chartData} options={options} />
				) : (
					<div className='h-full bg-muted rounded-lg flex items-center justify-center'>
						<div className='text-muted-foreground'>No data available</div>
					</div>
				)}
			</div>
		</div>
	)
}
