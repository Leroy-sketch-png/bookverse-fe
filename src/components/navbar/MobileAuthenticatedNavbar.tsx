'use client'

import {
	Flag,
	HeartIcon,
	HomeIcon,
	Menu,
	SearchIcon,
	ShieldIcon,
	StoreIcon,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet'
import { ShoppingCartIcon, BellIcon } from 'lucide-react'
import { useUserStore } from '@/store'
import { RoleEnum } from '@/lib/enums'

export function MobileAuthenticatedNavbar() {
	const pathname = usePathname()
	const { user } = useUserStore()

	const navItems = [
		{
			name: 'Home',
			icon: HomeIcon,
			href: '/home/dashboard',
			activeColor: 'text-blue-600',
		},
		{ name: 'Search', icon: SearchIcon, href: '/home/dashboard/search' },
		{ name: 'Wishlist', icon: HeartIcon, href: '/home/my-account?tab=wishlist' },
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
		...(user?.roles?.includes(RoleEnum.MODERATOR)
			? [
					{
						name: 'Moderation',
						icon: Flag,
						href: '/moderation',
						activeColor: 'text-orange-600',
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

	const isActive = (href: string) => {
		const pathSegments = pathname.split('/').filter(Boolean)
		const hrefSegments = href.split('/').filter(Boolean)

		const isPrefix = hrefSegments.every((seg, i) => pathSegments[i] === seg)

		if (!isPrefix) return false

		return !navItems.some(item => {
			if (item.href === href) return false

			const itemSegments = item.href.split('/').filter(Boolean)
			return (
				itemSegments.length > hrefSegments.length &&
				itemSegments.every((seg, i) => pathSegments[i] === seg)
			)
		})
	}

	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button
					variant='ghost'
					size='icon'
					className='md:hidden hover:bg-transparent focus-visible:ring-0'
				>
					<Menu className='h-6 w-6' />
					<span className='sr-only'>Open menu</span>
				</Button>
			</SheetTrigger>

			<SheetContent side='right' className='w-72 sm:w-80'>
				<SheetHeader>
					<SheetTitle className='text-lg font-semibold text-slate-800'>
						Menu
					</SheetTitle>
				</SheetHeader>

				<nav className='mt-6 flex flex-col gap-2 px-4'>
					{navItems.map(item => {
						const Icon = item.icon
						const active = isActive(item.href)

						return (
							<SheetClose asChild key={item.name}>
								<Link
									href={item.href}
									className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
										active
											? 'bg-blue-50 text-blue-600'
											: 'text-slate-700 hover:bg-slate-100'
									}`}
								>
									<Icon size={20} />
									<span className='font-medium'>{item.name}</span>
								</Link>
							</SheetClose>
						)
					})}
				</nav>

				<div className='my-6 h-px bg-slate-200' />

				<div className='flex flex-col gap-2 px-4'>
					<SheetClose asChild>
						<Link
							href='/home/cart'
							className='flex items-center gap-3 px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100'
						>
							<ShoppingCartIcon size={20} />
							<span className='font-medium'>Cart</span>
						</Link>
					</SheetClose>

					<SheetClose asChild>
						<Link
							href='/notifications'
							className='flex items-center gap-3 px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100'
						>
							<BellIcon size={20} />
							<span className='font-medium'>Notifications</span>
						</Link>
					</SheetClose>
				</div>
			</SheetContent>
		</Sheet>
	)
}
