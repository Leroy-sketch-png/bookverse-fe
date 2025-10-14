'use client'

import Logo from '@/components/Logo'
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover'
import {
	BellIcon,
	CompassIcon,
	GridIcon,
	HomeIcon,
	LibraryIcon,
	StarIcon,
} from 'lucide-react'
import { ReactNode } from 'react'
import Profile from '../Profile'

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
