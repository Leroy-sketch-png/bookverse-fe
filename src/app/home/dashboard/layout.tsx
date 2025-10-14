'use client'

import { ReactNode } from 'react'

interface AppLayoutProps {
	children: ReactNode
}

const AppLayout = ({ children }: AppLayoutProps) => {
	return (
		<div className='flex flex-col min-h-screen'>
			<main className='flex-1 overflow-y-auto'>
				<div className='mx-auto px-6 '>{children}</div>
			</main>
		</div>
	)
}

export default AppLayout
