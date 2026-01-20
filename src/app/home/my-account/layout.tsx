'use client'

import React, { Suspense, useState } from 'react'
import Loading from '@/components/ui/loading'
import { Menu, X, User } from 'lucide-react'
import SideBar from '@/app/home/my-account/components/SideBar'

interface MyAccountLayoutProps {
	children: React.ReactNode
}

export default function MyAccountLayout({ children }: MyAccountLayoutProps) {
	const [isSidebarOpen, setIsSidebarOpen] = useState(false)

	return (
		<Suspense fallback={<Loading />}>
			<main className='flex flex-col md:py-8 py-4 md:gap-5 gap-4 md:pl-8 pl-4'>
				<div className='flex flex-col md:gap-2 relative'>
					<h1 className='md:text-3xl text-2xl font-bold flex justify-between items-center text-charcoal'>
						<div className='flex items-center gap-3'>
							<div className='w-10 h-10 rounded-full bg-burgundy/10 flex items-center justify-center'>
								<User className='w-5 h-5 text-burgundy' />
							</div>
							My Account
						</div>
						<button
							type='button'
							className='md:hidden inline-flex items-center p-2 rounded-md border border-stone'
							onClick={() => setIsSidebarOpen(true)}
							aria-label='Open navigation menu'
						>
							<Menu className='w-5 h-5' />
						</button>
					</h1>
					<p className='text-sm text-walnut max-w-2xl md:mr-0 mr-14 ml-13'>
						Manage your profile, orders, addresses, and account settings.
					</p>
				</div>

				<div className='relative flex flex-col md:flex-row md:gap-4 gap-2'>
					<aside className='hidden md:block md:w-64'>
						<SideBar />
					</aside>

					{isSidebarOpen && (
						<div className='fixed inset-0 z-50 flex'>
							<div
								className='flex-1 bg-black/30'
								onClick={() => setIsSidebarOpen(false)}
							/>

							<div className='w-64 h-full bg-white shadow-md p-4 relative'>
								<button
									type='button'
									className='absolute top-4 right-4'
									onClick={() => setIsSidebarOpen(false)}
									aria-label='Close navigation menu'
								>
									<X className='w-5 h-5' />
								</button>
								<SideBar onTabChange={() => setIsSidebarOpen(false)} />
							</div>
						</div>
					)}

					<section className='relative flex-1 md:p-4 p-2'>{children}</section>
				</div>
			</main>
		</Suspense>
	)
}
