'use client'

import LandingButtons from '@/components/buttons/LandingButtons'
import Logo from '@/components/Logo'
import { MobileNav } from '@/components/header/MobileNavBar'
import SearchBar from '@/components/SearchBar'
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover'
import { useAuthStore, useUserStore } from '@/store'
import { RoleEnum } from '@/lib/enums'
import {
	BellIcon,
	CompassIcon,
	GridIcon,
	HeartIcon,
	HomeIcon,
	SearchIcon,
	ShieldIcon,
	ShoppingCartIcon,
	StoreIcon,
	UsersIcon,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ReactNode, useState } from 'react'
import Profile from './dashboard/components/Profile'

interface HomeLayoutProps {
	children: ReactNode
}

export default function HomeLayout({ children }: HomeLayoutProps) {
	const pathname = usePathname()
	const { isLoggedIn } = useAuthStore()
	const { user } = useUserStore()
	const [searchText, setSearchText] = useState<string>('')

	const cleanPathname = (pathname || '/').split('?')[0]

	// Hàm kiểm tra active menu
	const isActive = (menuPath: string, exact = false) => {
		if (!cleanPathname) return false
		if (exact) return cleanPathname === menuPath
		// active nếu menuPath là prefix của URL
		return (
			cleanPathname === menuPath || cleanPathname.startsWith(menuPath + '/')
		)
	}

	const navItems = [
		{
			name: 'Home',
			icon: HomeIcon,
			href: '/home/dashboard',
			activeColor: 'text-blue-600',
			exact: true, // chỉ active khi đúng /home/dashboard
		},
		{
			name: 'Search',
			icon: SearchIcon,
			href: '/home/dashboard/search',
		},
		{
			name: 'Categories',
			icon: GridIcon,
			href: '/home/dashboard/categories',
		},
		{
			name: 'Discover',
			icon: CompassIcon,
			href: '/home/dashboard/discover',
		},
		{
			name: 'Authors',
			icon: UsersIcon,
			href: '/authors',
		},
		{
			name: 'Wishlist',
			icon: HeartIcon,
			href: '/home/my-account?tab=wishlist',
		},
		...(user?.accountType === 'CASUAL_SELLER' || user?.accountType === 'PRO_SELLER'
			? [
					{
						name: 'Seller',
						icon: StoreIcon,
						href: '/home/dashboard/seller?tab=analytics',
						activeColor: 'text-green-600',
					},
				]
			: []),
		...(user?.roles?.includes(RoleEnum.ADMIN)
			? [
					{
						name: 'Admin',
						icon: ShieldIcon,
						href: '/admin',
						activeColor: 'text-red-600',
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
				<div className='max-w-7xl mx-auto flex items-center justify-between px-6 py-4 relative'>
					<Logo />

					{/* Desktop Nav */}
						<nav className='items-center gap-6 md:flex hidden'>
						{navItems.map(item => {
							const Icon = item.icon
							const active = isActive(item.href, item.exact)
							return (
								<Link
									key={item.name}
									href={item.href}
									className={`flex flex-col items-center gap-1 transition-colors ${
										active
											? item.activeColor || 'text-blue-600'
											: 'text-slate-600 hover:text-slate-800'
									}`}
								>
									<Icon size={20} />
									<span className='text-xs font-medium'>{item.name}</span>
								</Link>
							)
						})}
					</nav>

					{/* Right-side actions */}
					<div className='items-center gap-4 hidden md:flex'>
						<SearchBar searchText={searchText} setSearchText={setSearchText} />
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

						{isLoggedIn ? <Profile user={user} /> : <LandingButtons />}
					</div>

					{/* Mobile Nav - Same component as landing, handles auth state correctly */}
					<div className='block md:hidden'>
						<MobileNav />
					</div>
				</div>
			</header>

			<main className='flex-1'>
				<div className='max-w-7xl mx-auto px-6'>{children}</div>
			</main>
		</div>
	)
}
