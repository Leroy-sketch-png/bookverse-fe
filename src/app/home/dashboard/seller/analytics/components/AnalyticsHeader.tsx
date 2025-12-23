'use client'

import { Button } from '@/components/ui/button'
import { Download, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import routes from '@/configs/routes'
import { toast } from 'react-toastify'
import ProBadge from '@/components/ProBadge'
import { useUserStore } from '@/store'

interface AnalyticsHeaderProps {
	onExport?: () => void
}

export default function AnalyticsHeader({ onExport }: AnalyticsHeaderProps) {
	const { user } = useUserStore()
	const isPro = user?.accountType === 'PRO_SELLER'

	const handleExport = () => {
		if (onExport) {
			onExport()
		} else {
			toast.info('Export feature will be available soon!')
		}
	}

	return (
		<div className='bg-gradient-to-r from-orange-500 to-orange-600 text-white sticky top-0 z-10 shadow-lg'>
			<div className='max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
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
						<div className='flex items-center gap-3 mb-2'>
							<h1 className='text-2xl font-bold'>Analytics Dashboard</h1>
							{isPro && <ProBadge variant='default' />}
						</div>
						<p className='text-white/90 text-sm'>
							Track your sales, revenue, and customer insights
						</p>
					</div>
					<Button
						onClick={handleExport}
						className='bg-white text-orange-600 hover:bg-white/90'
					>
						<Download className='h-4 w-4 mr-2' />
						Export Reports
					</Button>
				</div>
			</div>
		</div>
	)
}
