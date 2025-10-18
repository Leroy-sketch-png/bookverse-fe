'use client'
import React, { useEffect, useRef } from 'react'
import {
	Chart,
	BarController,
	BarElement,
	CategoryScale,
	LinearScale,
	Tooltip,
	Legend,
} from 'chart.js'

Chart.register(
	BarController,
	BarElement,
	CategoryScale,
	LinearScale,
	Tooltip,
	Legend,
)

interface SalesChartProps {
	data: number[]
	labels: string[]
}

const SalesChart: React.FC<SalesChartProps> = ({ data, labels }) => {
	const canvasRef = useRef<HTMLCanvasElement>(null)

	useEffect(() => {
		if (!canvasRef.current) return

		const ctx = canvasRef.current.getContext('2d')
		if (!ctx) return

		const chart = new Chart(ctx, {
			type: 'bar',
			data: {
				labels,
				datasets: [
					{
						label: 'Sales',
						data,
						backgroundColor: '#3b82f6',
						borderRadius: 4,
					},
				],
			},
			options: {
				responsive: true,
				plugins: {
					legend: {
						display: false,
					},
					tooltip: {
						enabled: true,
					},
				},
				scales: {
					x: {
						grid: { display: false },
					},
					y: {
						beginAtZero: true,
						ticks: { stepSize: 20 },
					},
				},
			},
		})

		return () => {
			chart.destroy()
		}
	}, [data, labels])

	return <canvas ref={canvasRef} />
}

export default SalesChart
