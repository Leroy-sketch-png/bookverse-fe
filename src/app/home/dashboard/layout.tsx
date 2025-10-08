'use client'

import { ReactNode } from 'react'

interface AppLayoutProps {
	children: ReactNode
}

const AppLayout = ({ children }: AppLayoutProps) => {
	return (
		<div className='flex flex-col min-h-screen bg-white'>
			<header className='flex items-center justify-between px-4 py-3 shadow-sm'>
				<div className='w-5'></div>
				<h1 className='font-semibold text-lg'>Home</h1>
				<button className='text-gray-600'>🔔</button>
			</header>

			<main className='flex-1 overflow-y-auto'>{children}</main>
		</div>
	)
}

export default AppLayout
