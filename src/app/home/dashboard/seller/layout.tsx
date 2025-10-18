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
				<section className='relative flex-1 md:p-4 p-2'>{children}</section>
			</main>
		</Suspense>
	)
}
