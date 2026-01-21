'use client'

import { useState, useEffect } from 'react'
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
import { RoleEnum, isSeller } from '@/lib/enums'

export function MobileAuthenticatedNavbar() {
	const pathname = usePathname()
	const { user } = useUserStore()
	
	// Prevent hydration mismatch: Radix Dialog generates random IDs
	const [isMounted, setIsMounted] = useState(false)
	useEffect(() => { setIsMounted(true) }, [])

	const navItems = [
		{
			name: 'Home',
			icon: HomeIcon,
			href: '/home/dashboard',
			activeColor: 'text-burgundy',
		},
		{ name: 'Search', icon: SearchIcon, href: '/home/dashboard/search' },
		{ name: 'Wishlist', icon: HeartIcon, href: '/home/my-account?tab=wishlist' },
		// FIX: Use isSeller() to handle backend/frontend enum mismatch
		...(isSeller(user?.accountType)
			? [
					{
						name: 'Seller',
						icon: StoreIcon,
						href: '/home/dashboard/seller?tab=analytics',
						activeColor: 'text-forest',
					},
				]
			: []),
		...(user?.roles?.includes(RoleEnum.MODERATOR)
			? [
					{
						name: 'Moderation',
						icon: Flag,
						href: '/moderation',
						activeColor: 'text-warning',
					},
				]
			: []),
		...(user?.roles?.includes(RoleEnum.ADMIN)
			? [
					{
						name: 'Admin',
						icon: ShieldIcon,
						href: '/admin',
						activeColor: 'text-error',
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
	
	// Hydration guard: Don't render Sheet on SSR
	if (!isMounted) {
		return (
			<Button
				variant='ghost'
				size='icon'
				className='md:hidden hover:bg-transparent focus-visible:ring-0'
			>
				<Menu className='h-6 w-6 text-walnut' />
				<span className='sr-only'>Open menu</span>
			</Button>
		)
	}

	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button
					variant='ghost'
					size='icon'
					className='md:hidden hover:bg-transparent focus-visible:ring-0'
				>
					<Menu className='h-6 w-6 text-walnut' />
					<span className='sr-only'>Open menu</span>
				</Button>
			</SheetTrigger>

			<SheetContent side='right' className='w-72 sm:w-80 bg-ivory'>
				<SheetHeader>
					<SheetTitle className='text-lg font-semibold text-charcoal'>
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
											? 'bg-parchment text-burgundy'
											: 'text-walnut hover:bg-parchment'
									}`}
								>
									<Icon size={20} />
									<span className='font-medium'>{item.name}</span>
								</Link>
							</SheetClose>
						)
					})}
				</nav>

				<div className='my-6 h-px bg-linen' />

				<div className='flex flex-col gap-2 px-4'>
					<SheetClose asChild>
						<Link
							href='/home/cart'
							className='flex items-center gap-3 px-3 py-2 rounded-lg text-walnut hover:bg-parchment'
						>
							<ShoppingCartIcon size={20} />
							<span className='font-medium'>Cart</span>
						</Link>
					</SheetClose>

					<SheetClose asChild>
						<Link
							href='/notifications'
							className='flex items-center gap-3 px-3 py-2 rounded-lg text-walnut hover:bg-parchment'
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
