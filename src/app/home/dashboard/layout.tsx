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
import Profile from './components/Profile'

interface AppLayoutProps {
	children: ReactNode
}

const AppLayout = ({ children }: AppLayoutProps) => {
	return (
		<div className='flex flex-col min-h-screen'>
			<header className='sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200'>
				<div className='flex items-center justify-between px-6 py-4 relative'>
					<Logo />

					<nav className='flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'>
						<button className='flex flex-col items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors group'>
							<HomeIcon size={20} />
							<span className='text-xs font-medium'>Home</span>
						</button>

						<button className='flex flex-col items-center gap-1 text-slate-600 hover:text-slate-800 transition-colors group'>
							<LibraryIcon size={20} />
							<span className='text-xs font-medium'>Library</span>
						</button>

						<button className='flex flex-col items-center gap-1 text-slate-600 hover:text-slate-800 transition-colors group'>
							<GridIcon size={20} />
							<span className='text-xs font-medium'>Categories</span>
						</button>

						<button className='flex flex-col items-center gap-1 text-slate-600 hover:text-slate-800 transition-colors group'>
							<CompassIcon size={20} />
							<span className='text-xs font-medium'>Discover</span>
						</button>

						<button className='flex flex-col items-center gap-1 text-slate-600 hover:text-slate-800 transition-colors group'>
							<StarIcon size={20} />
							<span className='text-xs font-medium'>Top Charts</span>
						</button>
					</nav>

					<div className='flex items-center gap-4'>
						<Popover>
							<PopoverTrigger asChild>
								<button className='relative p-2 rounded-xl hover:bg-slate-100 transition-colors duration-200'>
									<BellIcon className='text-slate-600' size={22} />
									<span className='absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white'></span>
								</button>
							</PopoverTrigger>
							<PopoverContent className='mr-4 w-80 p-4 shadow-xl border-slate-200'>
								<div className='flex items-center justify-between mb-4'>
									<h3 className='font-semibold text-slate-800'>
										Notifications
									</h3>
									<span className='text-xs text-blue-600 font-medium'>
										3 new
									</span>
								</div>
								<div className='space-y-3'>
									<div className='p-3 bg-blue-50 rounded-lg border border-blue-100'>
										<p className='text-sm font-medium text-slate-800'>
											New book recommendation
										</p>
										<p className='text-xs text-slate-600 mt-1'>
											&apos;The Midnight Library&apos; matches your interests
										</p>
									</div>
									<div className='p-3 rounded-lg border border-slate-100'>
										<p className='text-sm font-medium text-slate-800'>
											Reading goal achieved
										</p>
										<p className='text-xs text-slate-600 mt-1'>
											You&apos;ve completed this week&apos;s reading target
										</p>
									</div>
								</div>
							</PopoverContent>
						</Popover>

						<Profile />
					</div>
				</div>
			</header>

			<main className='flex-1 overflow-y-auto'>
				<div className='mx-auto px-6 '>{children}</div>
			</main>
		</div>
	)
}

export default AppLayout
