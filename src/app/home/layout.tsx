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
import { AuthRequiredModal } from '@/components/modals/AuthRequiredModal'
import { useAuthStore, useUserStore } from '@/store'
import { useCart } from '@/hooks/use-cart'
import { useGetMe } from '@/hooks/use-get-me'
import { useUnreadCount } from '@/hooks/use-messaging'
import { useWishlistCount } from '@/hooks/use-wishlist'
import { RoleEnum } from '@/lib/enums'
import {
	BellIcon,
	Flag,
	HeartIcon,
	HomeIcon,
	InboxIcon,
	MessageSquare,
	SearchIcon,
	ShieldIcon,
	ShoppingCartIcon,
	StoreIcon,
	User,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ReactNode, useState, useEffect } from 'react'
import Profile from './dashboard/components/Profile'
import type { AuthRequiredAction } from '@/components/modals/AuthRequiredModal'

interface HomeLayoutProps {
	children: ReactNode
}

export default function HomeLayout({ children }: HomeLayoutProps) {
	const pathname = usePathname()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const { user, setUser } = useUserStore()
	const { data: cart } = useCart()
	const { data: unreadCount } = useUnreadCount()
	const { data: wishlistCountData } = useWishlistCount()
	const [searchText, setSearchText] = useState<string>('')
	const [showAuthModal, setShowAuthModal] = useState(false)
	const [authAction, setAuthAction] = useState<AuthRequiredAction>('generic')
	
	// POKE #16 FIX: Fetch fresh user data at layout level to prevent role flickering
	// Previously, layout used stale persisted user while page component fetched fresh data
	// This caused nav tabs to show wrong roles briefly on page load
	const { data: freshUserData, isLoading: isUserLoading } = useGetMe(hasHydrated && isLoggedIn === true)
	
	// Sync fresh user to store (same pattern as dashboard page)
	useEffect(() => {
		if (freshUserData) setUser(freshUserData.result)
	}, [freshUserData, setUser])
	
	// Use fresh data for role decisions, fall back to persisted only if not loading
	// While loading, we DON'T trust persisted data for role-based nav items
	const roleDataReady = !isLoggedIn || (isLoggedIn && !isUserLoading && !!freshUserData)
	const roleUser = freshUserData?.result ?? (roleDataReady ? user : null)
	
	// Cart item count (0 if not logged in or no cart)
	const cartItemCount = cart?.itemCount ?? 0
	
	// Unread messages count (0 if not logged in or no messages)
	const unreadMessagesCount = unreadCount ?? 0
	
	// Wishlist count (0 if not logged in or no wishlist items)
	const wishlistCount = wishlistCountData?.count ?? 0
	
	// Prevent hydration mismatch from Radix components generating different IDs on server vs client
	const [mounted, setMounted] = useState(false)
	useEffect(() => {
		setMounted(true)
	}, [])

	const cleanPathname = (pathname || '/').split('?')[0]

	// Check if menu item is active
	const isActive = (menuPath: string, exact = false) => {
		if (!cleanPathname) return false
		if (exact) return cleanPathname === menuPath
		// Active if menuPath is a prefix of current URL
		return (
			cleanPathname === menuPath || cleanPathname.startsWith(menuPath + '/')
		)
	}

	const navItems = [
		{
			name: 'Home',
			icon: HomeIcon,
			href: '/home/dashboard',
			activeColor: 'text-burgundy',
			exact: true, // Only active when exactly at /home/dashboard
			requiresAuth: false,
			authAction: 'generic' as AuthRequiredAction,
		},
		{
			name: 'Search',
			icon: SearchIcon,
			href: '/home/dashboard/search',
			requiresAuth: false,
			authAction: 'generic' as AuthRequiredAction,
		},
		{
			name: 'Wishlist',
			icon: HeartIcon,
			href: '/home/my-account?tab=wishlist',
			requiresAuth: true, // Guests should see AuthRequiredModal
			authAction: 'wishlist' as AuthRequiredAction,
			badgeCount: wishlistCount,
		},
		// P5 #177: My Account now prominent in nav (was hidden in Profile dropdown, unfair vs Seller)
		...(isLoggedIn
			? [
					{
						name: 'Account',
						icon: User,
						href: '/home/my-account?tab=profile',
						activeColor: 'text-burgundy',
						requiresAuth: true,
						authAction: 'generic' as AuthRequiredAction,
					},
				]
			: []),
		// POKE #16: Use roleUser (fresh data when available) to prevent stale role flickering
		...(roleUser?.accountType === 'CASUAL_SELLER' || roleUser?.accountType === 'PRO_SELLER'
			? [
					{
						name: 'Seller',
						icon: StoreIcon,
						href: '/home/dashboard/seller?tab=analytics',
						activeColor: 'text-green-600',
						requiresAuth: true,
						authAction: 'generic' as AuthRequiredAction,
					},
				]
			: []),
		...(roleUser?.roles?.includes(RoleEnum.MODERATOR)
			? [
					{
						name: 'Moderation',
						icon: Flag,
						href: '/moderation',
						activeColor: 'text-orange-600',
						requiresAuth: true,
						authAction: 'generic' as AuthRequiredAction,
					},
				]
			: []),
		...(roleUser?.roles?.includes(RoleEnum.ADMIN)
			? [
					{
						name: 'Admin',
						icon: ShieldIcon,
						href: '/admin',
						activeColor: 'text-red-600',
						requiresAuth: true,
						authAction: 'generic' as AuthRequiredAction,
					},
				]
			: []),
	]

	// Handle nav item click - show auth modal for guests on protected routes
	const handleNavClick = (item: typeof navItems[0], e: React.MouseEvent) => {
		if (item.requiresAuth && !isLoggedIn) {
			e.preventDefault()
			setAuthAction(item.authAction)
			setShowAuthModal(true)
		}
	}
	
	// Handle cart click - show auth modal for guests
	const handleCartClick = (e: React.MouseEvent) => {
		if (!isLoggedIn) {
			e.preventDefault()
			setAuthAction('cart')
			setShowAuthModal(true)
		}
	}

	// P5 #173: Handle messages click - show auth modal for guests (discoverability)
	const handleMessagesClick = (e: React.MouseEvent) => {
		if (!isLoggedIn) {
			e.preventDefault()
			setAuthAction('messages')
			setShowAuthModal(true)
		}
	}

	return (
		<div className='flex flex-col min-h-screen'>
			<header
				className='sticky top-0 z-50 bg-white backdrop-blur-md border-b border-linen'
				style={{ height: 'var(--header-height)' }}
			>
				<div className='max-w-7xl mx-auto flex items-center justify-between px-6 py-4 relative'>
					<Logo />

					{/* Desktop Nav - only show at lg (1024px+) to prevent tablet collision */}
						<nav className='items-center gap-4 lg:gap-6 lg:flex hidden'>
						{navItems.map(item => {
							const Icon = item.icon
							const active = isActive(item.href, item.exact)
							const badgeCount = (item as { badgeCount?: number }).badgeCount ?? 0
							return (
								<Link
									key={item.name}
									href={item.href}
									onClick={(e) => handleNavClick(item, e)}
									className={`flex flex-col items-center gap-1 transition-colors ${
										active
												? item.activeColor || 'text-burgundy'
												: 'text-walnut hover:text-charcoal'
									}`}
								>
									<div className='relative'>
										<Icon size={20} />
										{badgeCount > 0 && (
											<span className='absolute -top-2 -right-2 bg-burgundy text-white text-[10px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-1'>
												{badgeCount > 99 ? '99+' : badgeCount}
											</span>
										)}
									</div>
									<span className='text-xs font-medium'>{item.name}</span>
								</Link>
							)
						})}
					</nav>

					{/* Right-side actions - only show at lg (1024px+) */}
					<div className='items-center gap-3 lg:gap-4 hidden lg:flex'>
						<SearchBar searchText={searchText} setSearchText={setSearchText} />
						
						{/* Notifications - honest empty state until real notification system exists */}
						{mounted ? (
							<Popover>
								<PopoverTrigger asChild>
									<button className='relative p-2 rounded-xl hover:bg-linen transition-colors duration-200'>
										<BellIcon className='text-walnut' size={22} />
									</button>
								</PopoverTrigger>
								<PopoverContent className='mr-4 w-80 p-4 shadow-xl border-linen'>
									<div className='flex items-center justify-between mb-4'>
										<h3 className='font-semibold text-charcoal'>
											Notifications
										</h3>
									</div>
									<div className='flex flex-col items-center justify-center py-8 text-center'>
										<InboxIcon className='text-walnut/40 mb-3' size={40} />
										<p className='text-sm text-walnut'>
											No notifications yet
										</p>
										<p className='text-xs text-walnut/60 mt-1'>
											We&apos;ll notify you when something arrives
										</p>
									</div>
									</PopoverContent>
							</Popover>
						) : (
							<button className='relative p-2 rounded-xl hover:bg-linen transition-colors duration-200'>
								<BellIcon className='text-walnut' size={22} />
							</button>
						)}

						{/* Messages - P5 #173: Now visible to guests with auth modal (discoverability) */}
						<Link
							href='/home/messages'
							onClick={handleMessagesClick}
							className='relative p-2 rounded-xl hover:bg-linen transition-colors duration-200'
						>
							<MessageSquare className='text-walnut' size={22} />
							{isLoggedIn && unreadMessagesCount > 0 && (
								<span className='absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center bg-burgundy text-white text-xs font-medium rounded-full border-2 border-white px-1'>
									{unreadMessagesCount > 99 ? '99+' : unreadMessagesCount}
								</span>
							)}
						</Link>

						{/* Cart - protected for guests, shows real item count */}
						<Link
							href='/home/cart'
							onClick={handleCartClick}
							className='relative p-2 rounded-xl hover:bg-linen transition-colors duration-200'
						>
							<ShoppingCartIcon className='text-walnut' size={22} />
							{cartItemCount > 0 && (
								<span className='absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center bg-burgundy text-white text-xs font-medium rounded-full border-2 border-white px-1'>
									{cartItemCount > 99 ? '99+' : cartItemCount}
								</span>
							)}
						</Link>

						{isLoggedIn ? <Profile user={user} /> : <LandingButtons />}
					</div>

					{/* Mobile Nav - visible up to lg breakpoint (handles tablets too) */}
					<div className='block lg:hidden'>
						<MobileNav />
					</div>
				</div>
			</header>

			<main className='flex-1'>
				<div className='max-w-7xl mx-auto px-6'>{children}</div>
			</main>

			{/* Auth Required Modal - shown when guests try to access protected features */}
			<AuthRequiredModal 
				open={showAuthModal} 
				onOpenChange={setShowAuthModal}
				action={authAction}
			/>
		</div>
	)
}
