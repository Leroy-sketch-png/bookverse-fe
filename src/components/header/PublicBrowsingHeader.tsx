'use client'

import Logo from '@/components/Logo'
import SearchBar from '@/components/SearchBar'
import { AuthRequiredModal } from '@/components/modals/AuthRequiredModal'
import { useAuthStore } from '@/store'
import { useCart } from '@/hooks/use-cart'
import { ShoppingCartIcon, ArrowLeft, Home } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

/**
 * Lightweight header for public browsing pages (/books, /listings, /authors).
 * Provides essential navigation: logo, search, cart, and back/home buttons.
 * Prevents users from being "stranded" on detail pages.
 */
export function PublicBrowsingHeader() {
	const router = useRouter()
	const { isLoggedIn } = useAuthStore()
	const { data: cart } = useCart()
	const [searchText, setSearchText] = useState('')
	const [showAuthModal, setShowAuthModal] = useState(false)
	
	// Cart item count (0 if not logged in or no cart)
	const cartItemCount = cart?.itemCount ?? 0
	
	const handleCartClick = (e: React.MouseEvent) => {
		if (!isLoggedIn) {
			e.preventDefault()
			setShowAuthModal(true)
		}
	}
	
	const handleBack = () => {
		// Try to go back, fallback to home if no history
		if (window.history.length > 1) {
			router.back()
		} else {
			router.push('/home/dashboard')
		}
	}

	return (
		<>
			<header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-linen shadow-sm">
				<div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
					{/* Left section: Back button + Logo */}
					<div className="flex items-center gap-3">
						<button
							type='button'
							onClick={handleBack}
							className="p-2 rounded-lg hover:bg-linen transition-colors text-walnut hover:text-charcoal"
							aria-label="Go back"
						>
							<ArrowLeft size={20} />
						</button>
						<Logo />
					</div>

					{/* Center: Search bar (hidden on very small screens) */}
					<div className="hidden sm:block flex-1 max-w-md mx-4">
						<SearchBar searchText={searchText} setSearchText={setSearchText} />
					</div>

					{/* Right section: Home + Cart */}
					<div className="flex items-center gap-2">
						<Link
							href="/home/dashboard"
							className="p-2 rounded-lg hover:bg-linen transition-colors text-walnut hover:text-charcoal"
							aria-label="Go to home"
						>
							<Home size={20} />
						</Link>
						
						<Link
							href="/home/my-account?tab=cart"
							onClick={handleCartClick}
							className="relative p-2 rounded-lg hover:bg-linen transition-colors text-walnut hover:text-charcoal"
							aria-label="View cart"
						>
							<ShoppingCartIcon size={20} />
							{cartItemCount > 0 && (
								<span className="absolute -top-1 -right-1 bg-burgundy text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
									{cartItemCount > 99 ? '99+' : cartItemCount}
								</span>
							)}
						</Link>
					</div>
				</div>
				
				{/* Mobile search bar */}
				<div className="sm:hidden px-4 pb-3">
					<SearchBar searchText={searchText} setSearchText={setSearchText} />
				</div>
			</header>
			
			<AuthRequiredModal
				open={showAuthModal}
				onOpenChange={setShowAuthModal}
				action="cart"
			/>
		</>
	)
}
