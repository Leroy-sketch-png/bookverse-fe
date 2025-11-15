import React, { Suspense } from 'react'
import SideBar from './components/SideBar'
import Loading from '@/components/ui/loading'

interface MyAccountLayoutProps {
	children: React.ReactNode
}

export default function MyAccountLayout({ children }: MyAccountLayoutProps) {
	return (
		<Suspense fallback={<Loading />}>
			<main className='flex flex-col md:py-8 py-4 md:gap-5 gap-4 md:pl-8 pl-4'>
				<h1 className='md:text-3xl font-bold'>My Account</h1>
				<div className='relative flex md:gap-4 gap-2'>
					<SideBar />
					<section className='relative flex-1 md:p-4 p-2'>{children}</section>
				</div>
			</main>
		</Suspense>
	)
}
