import React, { Suspense } from 'react'
import SideBar from './components/SideBar'
import Loading from '@/components/ui/loading'

interface SellerAnalyticsLayoutProps {
	children: React.ReactNode
}

export default function SellerAnalyticsLayout({
	children,
}: SellerAnalyticsLayoutProps) {
	return (
		<Suspense fallback={<Loading />}>
			<main className='flex md:py-8 py-4'>
				<SideBar />
				{/* Add bottom padding on mobile for the fixed bottom nav */}
				<section className='relative flex-1 md:p-4 p-2 pb-20 md:pb-4'>
					{children}
				</section>
			</main>
		</Suspense>
	)
}
