'use client'

import { ReactNode } from 'react'
import Profile from './components/Profile'
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover'
import { BellIcon } from 'lucide-react'

interface AppLayoutProps {
	children: ReactNode
}

const AppLayout = ({ children }: AppLayoutProps) => {
	return (
		<div className='flex flex-col min-h-screen bg-white'>
			<header
				className='flex items-center justify-between px-4 py-3 shadow-sm 
			sticky top-0 bg-white z-10'
			>
				<div className='w-5'></div>
				<h1 className='font-semibold text-lg'>Home</h1>
				<div className='flex items-center md:gap-3 gap-2'>
					<Popover>
						<PopoverTrigger>
							<BellIcon
								className='cursor-pointer opacity-80 hover:opacity-100'
								size={20}
							/>
						</PopoverTrigger>
						<PopoverContent className='mr-2'>
							Place content for the popover here.
						</PopoverContent>
					</Popover>
					<Profile />
				</div>
			</header>

			<main className='flex-1 overflow-y-auto'>{children}</main>
		</div>
	)
}

export default AppLayout
