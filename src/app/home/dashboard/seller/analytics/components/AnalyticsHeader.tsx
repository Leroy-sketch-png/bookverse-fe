'use client'

import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'

export default function AnalyticsHeader() {
	const handleExport = () => {
		// TODO: Implement export functionality
		console.log('Exporting analytics report...')
	}

	return (
		<div className='bg-gradient-to-r from-orange-500 to-orange-600 text-white sticky top-0 z-10 shadow-lg'>
			<div className='max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6'>
				<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
					<div>
						<h1 className='text-2xl font-bold'>⭐ PRO Analytics Dashboard</h1>
						<div className='inline-block mt-2 px-3 py-1 bg-white text-orange-600 rounded-full text-sm font-bold'>
							⭐ PRO SELLER
						</div>
					</div>
					<Button
						onClick={handleExport}
						className='bg-white text-orange-600 hover:bg-gray-100'
					>
						<Download className='h-4 w-4 mr-2' />
						Export Reports
					</Button>
				</div>
			</div>
		</div>
	)
}
