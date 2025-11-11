'use client'

import { Button } from '@/components/ui/button'
import { Download, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import routes from '@/configs/routes'
import { toast } from 'react-toastify'

interface AnalyticsHeaderProps {
	onExport?: () => void
}

export default function AnalyticsHeader({ onExport }: AnalyticsHeaderProps) {
	const handleExport = () => {
		if (onExport) {
			onExport()
		} else {
			toast.info('Export feature will be available soon!')
		}
	}

	return (
		<div className='bg-gradient-to-r from-orange-500 to-orange-600 text-white sticky top-0 z-10 shadow-lg'>
			<div className='max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6'>
				{/* Back button */}
				<Link
					href={routes.seller.dashboard}
					className='inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors mb-4'
				>
					<ArrowLeft className='w-4 h-4' />
					<span className='text-sm font-medium'>Back to Dashboard</span>
				</Link>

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
