'use client'

import Logo from '@/components/Logo'
import { MobileAuthenticatedNavbar } from '@/components/navbar/MobileAuthenticatedNavbar'
import SearchBar from '@/components/SearchBar'
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover'
import { useUserStore } from '@/store'
import {
	BellIcon,
	CompassIcon,
	GridIcon,
	HeartIcon,
	HomeIcon,
	SearchIcon,
	ShoppingCartIcon,
	StoreIcon,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ReactNode } from 'react'
import Profile from './dashboard/components/Profile'

interface HomeLayoutProps {
	children: ReactNode
}

export default function HomeLayout({ children }: HomeLayoutProps) {
	const pathname = usePathname()
	const { user } = useUserStore()

	const isActive = (path: string) => {
		const cleanPath = path.split('?')[0]
		return pathname === cleanPath
	}

	const navItems = [
		{
			name: 'Home',
			icon: HomeIcon,
			href: '/home/dashboard',
			activeColor: 'text-blue-600',
		},
		{ name: 'Search', icon: SearchIcon, href: '/home/dashboard/search' },
		{ name: 'Categories', icon: GridIcon, href: '/home/dashboard/categories' },
		{ name: 'Discover', icon: CompassIcon, href: '/home/dashboard/discover' },
		{ name: 'Wishlist', icon: HeartIcon, href: '/home/dashboard/wishlist' },
		...(user?.accountType === 'SELLER' || user?.accountType === 'PRO_SELLER'
			? [
					{
						name: 'Seller',
						icon: StoreIcon,
						href: '/home/dashboard/seller?tab=analytics',
						activeColor: 'text-green-600',
					},
				]
			: []),
	]

	return (
		<div className='flex flex-col min-h-screen'>
			<header
				className='sticky top-0 z-50 bg-white backdrop-blur-md border-b border-slate-200'
				style={{ height: 'var(--header-height)' }}
			>
				<div className='flex items-center justify-between px-6 py-4 relative'>
					<Logo />
					<nav className='items-center md:gap-10 gap-8 md:flex hidden'>
						{navItems.map(item => {
							const Icon = item.icon
							const active = isActive(item.href)
							return (
								<Link
									key={item.name}
									href={item.href}
									className={`flex flex-col items-center gap-1 transition-colors ${
										active
											? 'text-blue-600'
											: 'text-slate-600 hover:text-slate-800'
									}`}
								>
									<Icon size={20} />
									<span className='text-xs font-medium'>{item.name}</span>
								</Link>
							)
						})}
					</nav>

					<div className='items-center gap-4 hidden md:flex'>
						<SearchBar />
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
						<Link
							href='/home/cart'
							className='relative p-2 rounded-xl hover:bg-slate-100 transition-colors duration-200'
						>
							<ShoppingCartIcon className='text-slate-600' size={22} />
							<span className='absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white'></span>
						</Link>

						<Profile />
					</div>

					<div className='block md:hidden'>
						<MobileAuthenticatedNavbar />
					</div>
				</div>
			</header>
			<main className='flex-1'>
				<div className='mx-auto px-6'>{children}</div>
			</main>
		</div>
	)
}
