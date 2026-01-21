'use client'

import { useState, useEffect } from 'react'
import Profile from '@/app/home/dashboard/components/Profile'
import Logo from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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
import { useUnreadCount } from '@/hooks/use-messaging'
import { useCart } from '@/hooks/use-cart'
import { RoleEnum, isSeller } from '@/lib/enums'
import { designTokens } from '@/lib/design-tokens'
import { Menu, Home, Search, Heart, ShoppingCart, Package, Store, Flag, Shield, MessageSquare } from 'lucide-react'
import Link from 'next/link'

export function MobileNav() {
	const { isLoggedIn } = useAuthStore()
	const { user } = useUserStore()
	const { data: unreadCount = 0 } = useUnreadCount()
	const { data: cart } = useCart()
	const cartItemCount = cart?.itemCount ?? 0
	
	// Prevent hydration mismatch: Radix Dialog generates random IDs on SSR vs client
	const [isMounted, setIsMounted] = useState(false)
	useEffect(() => { setIsMounted(true) }, [])

	// Navigation items with proper routes
	const publicTabs = [
		{ title: 'Home', href: routes.dashboard, icon: Home },
		{ title: 'Search', href: routes.search, icon: Search },
	]

	const authTabs = [
		{ title: 'Messages', href: '/home/messages', icon: MessageSquare },
		{ title: 'My Wishlist', href: '/home/my-account?tab=wishlist', icon: Heart },
		{ title: 'My Cart', href: '/home/cart', icon: ShoppingCart },
		{ title: 'My Orders', href: '/home/my-account?tab=orders', icon: Package },
	]

	// FIX: Use isSeller() helper to handle backend/frontend enum mismatch
	const sellerTabs = isSeller(user?.accountType) ? [
		{ title: 'Seller Dashboard', href: routes.seller.dashboard, icon: Store },
	] : []

	const moderationTabs = user?.roles?.includes(RoleEnum.MODERATOR) ? [
		{ title: 'Moderation', href: '/moderation', icon: Flag },
	] : []

	const adminTabs = user?.roles?.includes(RoleEnum.ADMIN) ? [
		{ title: 'Admin', href: '/admin', icon: Shield },
	] : []

	// Hydration guard: Don't render Sheet on SSR to avoid aria-controls mismatch
	if (!isMounted) {
		return (
			<Button
				variant='ghost'
				size='icon'
				className='lg:hidden hover:bg-transparent focus-visible:ring-0'
			>
				<Menu className='h-6 w-6' style={{ color: designTokens.colors.walnut }} />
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
					className='lg:hidden hover:bg-transparent focus-visible:ring-0'
				>
					<Menu className='h-6 w-6' style={{ color: designTokens.colors.walnut }} />
					<span className='sr-only'>Open menu</span>
				</Button>
			</SheetTrigger>

			<SheetContent 
				side='right' 
				className='w-75 sm:w-80'
				style={{ backgroundColor: designTokens.colors.ivory }}
			>
				<SheetHeader>
					<SheetTitle className='text-lg font-semibold' style={{ color: designTokens.colors.charcoal }}>
						<Logo />
					</SheetTitle>
				</SheetHeader>

				<nav className='mt-6 flex flex-col gap-1'>
					{/* Public navigation */}
					{publicTabs.map(tab => (
						<SheetClose asChild key={tab.href}>
							<Link
								href={tab.href}
								className='flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-colors hover:opacity-90'
								style={{ color: designTokens.colors.walnut }}
								onMouseEnter={(e) => {
									e.currentTarget.style.backgroundColor = designTokens.colors.parchment
									e.currentTarget.style.color = designTokens.colors.burgundy
								}}
								onMouseLeave={(e) => {
									e.currentTarget.style.backgroundColor = 'transparent'
									e.currentTarget.style.color = designTokens.colors.walnut
								}}
							>
								<tab.icon className='w-5 h-5' />
								{tab.title}
							</Link>
						</SheetClose>
					))}

					{/* Authenticated navigation */}
					{isLoggedIn && (
						<>
							<div className='my-2 border-t' style={{ borderColor: designTokens.colors.linen }} />
							{authTabs.map(tab => (
								<SheetClose asChild key={tab.href}>
									<Link
										href={tab.href}
										className='flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-colors'
										style={{ color: designTokens.colors.walnut }}
										onMouseEnter={(e) => {
											e.currentTarget.style.backgroundColor = designTokens.colors.parchment
											e.currentTarget.style.color = designTokens.colors.burgundy
										}}
										onMouseLeave={(e) => {
											e.currentTarget.style.backgroundColor = 'transparent'
											e.currentTarget.style.color = designTokens.colors.walnut
										}}
									>
										<tab.icon className='w-5 h-5' />
										<span className='flex-1'>{tab.title}</span>
										{/* Show unread badge for Messages */}
										{tab.title === 'Messages' && unreadCount > 0 && (
											<Badge variant="destructive" className="h-5 min-w-[20px] px-1.5 text-xs">
												{unreadCount > 99 ? '99+' : unreadCount}
											</Badge>
										)}
										{/* Show cart item count badge */}
										{tab.title === 'My Cart' && cartItemCount > 0 && (
											<Badge variant="secondary" className="h-5 min-w-[20px] px-1.5 text-xs bg-burgundy text-white">
												{cartItemCount > 99 ? '99+' : cartItemCount}
											</Badge>
										)}
									</Link>
								</SheetClose>
							))}

							{/* Seller navigation */}
							{sellerTabs.length > 0 && (
								<>
									<div className='my-2 border-t' style={{ borderColor: designTokens.colors.linen }} />
									{sellerTabs.map(tab => (
										<SheetClose asChild key={tab.href}>
											<Link
												href={tab.href}
												className='flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-colors'
												style={{ color: designTokens.colors.forest }}
												onMouseEnter={(e) => {
													e.currentTarget.style.backgroundColor = designTokens.colors.parchment
													e.currentTarget.style.color = designTokens.colors.forest
												}}
												onMouseLeave={(e) => {
													e.currentTarget.style.backgroundColor = 'transparent'
													e.currentTarget.style.color = designTokens.colors.forest
												}}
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
									<div className='my-2 border-t' style={{ borderColor: designTokens.colors.linen }} />
									{moderationTabs.map(tab => (
										<SheetClose asChild key={tab.href}>
											<Link
												href={tab.href}
												className='flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-colors'
												style={{ color: designTokens.colors.warning }}
												onMouseEnter={(e) => {
													e.currentTarget.style.backgroundColor = designTokens.colors.parchment
												}}
												onMouseLeave={(e) => {
													e.currentTarget.style.backgroundColor = 'transparent'
												}}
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
									<div className='my-2 border-t' style={{ borderColor: designTokens.colors.linen }} />
									{adminTabs.map(tab => (
										<SheetClose asChild key={tab.href}>
											<Link
												href={tab.href}
												className='flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-colors'
												style={{ color: designTokens.colors.error }}
												onMouseEnter={(e) => {
													e.currentTarget.style.backgroundColor = designTokens.colors.parchment
												}}
												onMouseLeave={(e) => {
													e.currentTarget.style.backgroundColor = 'transparent'
												}}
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
