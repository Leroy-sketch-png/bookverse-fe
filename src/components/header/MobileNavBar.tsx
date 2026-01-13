'use client'

import Profile from '@/app/home/dashboard/components/Profile'
import Logo from '@/components/Logo'
import { Button } from '@/components/ui/button'
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet'
import routes from '@/configs/routes'
import { useAuthStore, useUserStore } from '@/store'
import { RoleEnum } from '@/lib/enums'
import { Menu, Home, Search, Heart, ShoppingCart, Package, Store, Flag, Shield } from 'lucide-react'
import Link from 'next/link'

export function MobileNav() {
	const { isLoggedIn } = useAuthStore()
	const { user } = useUserStore()

	// Navigation items with proper routes
	const publicTabs = [
		{ title: 'Home', href: routes.dashboard, icon: Home },
		{ title: 'Search', href: routes.search, icon: Search },
	]

	const authTabs = [
		{ title: 'My Wishlist', href: '/home/my-account?tab=wishlist', icon: Heart },
		{ title: 'My Cart', href: '/home/cart', icon: ShoppingCart },
		{ title: 'My Orders', href: '/home/my-account?tab=orders', icon: Package },
	]

	const sellerTabs = user?.accountType !== 'BUYER' ? [
		{ title: 'Seller Dashboard', href: routes.seller.dashboard, icon: Store },
	] : []

	const moderationTabs = user?.roles?.includes(RoleEnum.MODERATOR) ? [
		{ title: 'Moderation', href: '/moderation', icon: Flag },
	] : []

	const adminTabs = user?.roles?.includes(RoleEnum.ADMIN) ? [
		{ title: 'Admin', href: '/admin', icon: Shield },
	] : []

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

			<SheetContent side='right' className='w-75 sm:w-80'>
				<SheetHeader>
					<SheetTitle className='text-lg font-semibold text-slate-700'>
						<Logo />
					</SheetTitle>
				</SheetHeader>

				<nav className='mt-6 flex flex-col gap-1'>
					{/* Public navigation */}
					{publicTabs.map(tab => (
						<SheetClose asChild key={tab.href}>
							<Link
								href={tab.href}
								className='
									flex items-center gap-3 px-4 py-3 rounded-lg
									text-base font-medium text-slate-700
									hover:bg-slate-100 hover:text-cyan-400
									transition-colors
								'
							>
								<tab.icon className='w-5 h-5' />
								{tab.title}
							</Link>
						</SheetClose>
					))}

					{/* Authenticated navigation */}
					{isLoggedIn && (
						<>
							<div className='my-2 border-t border-slate-200' />
							{authTabs.map(tab => (
								<SheetClose asChild key={tab.href}>
									<Link
										href={tab.href}
										className='
											flex items-center gap-3 px-4 py-3 rounded-lg
											text-base font-medium text-slate-700
											hover:bg-slate-100 hover:text-cyan-400
											transition-colors
										'
									>
										<tab.icon className='w-5 h-5' />
										{tab.title}
									</Link>
								</SheetClose>
							))}

							{/* Seller navigation */}
							{sellerTabs.length > 0 && (
								<>
									<div className='my-2 border-t border-slate-200' />
									{sellerTabs.map(tab => (
										<SheetClose asChild key={tab.href}>
											<Link
												href={tab.href}
												className='
													flex items-center gap-3 px-4 py-3 rounded-lg
													text-base font-medium text-slate-700
													hover:bg-slate-100 hover:text-cyan-400
													transition-colors
												'
											>
												<tab.icon className='w-5 h-5' />
												{tab.title}
											</Link>
										</SheetClose>
									))}
								</>
							)}

							{/* Moderation navigation */}
							{moderationTabs.length > 0 && (
								<>
									<div className='my-2 border-t border-slate-200' />
									{moderationTabs.map(tab => (
										<SheetClose asChild key={tab.href}>
											<Link
												href={tab.href}
												className='
													flex items-center gap-3 px-4 py-3 rounded-lg
													text-base font-medium text-orange-600
													hover:bg-orange-50
													transition-colors
												'
											>
												<tab.icon className='w-5 h-5' />
												{tab.title}
											</Link>
										</SheetClose>
									))}
								</>
							)}

							{/* Admin navigation */}
							{adminTabs.length > 0 && (
								<>
									<div className='my-2 border-t border-slate-200' />
									{adminTabs.map(tab => (
										<SheetClose asChild key={tab.href}>
											<Link
												href={tab.href}
												className='
													flex items-center gap-3 px-4 py-3 rounded-lg
													text-base font-medium text-red-600
													hover:bg-red-50
													transition-colors
												'
											>
												<tab.icon className='w-5 h-5' />
												{tab.title}
											</Link>
										</SheetClose>
									))}
								</>
							)}
						</>
					)}
				</nav>

				{/* Auth section */}
				<div className='mt-8'>
					{isLoggedIn ? (
						<div className='flex flex-col items-center justify-center'>
							<Profile user={user} />
						</div>
					) : (
						<div className='flex items-center justify-center gap-3 flex-col px-4'>
							<Button className='cursor-pointer w-full' variant='outline' asChild>
								<Link href={routes.logIn}>Login</Link>
							</Button>

							<Button className='cursor-pointer w-full' asChild>
								<Link href={routes.signUp}>Register</Link>
							</Button>
						</div>
					)}
				</div>
			</SheetContent>
		</Sheet>
	)
}
