'use client'

import Logo from '@/components/Logo'
import { ArrowLeft, LayoutDashboard, Store } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import routes from '@/configs/routes'

/**
 * Header for seller tools pages (/seller/listings/add, /seller/promotions, etc.)
 * 
 * These pages are "depth-2+" from the main dashboard, so users need:
 * 1. A way BACK (to previous page)
 * 2. A way HOME (direct escape to seller dashboard)
 * 
 * This prevents the "hallway" anti-pattern where users feel trapped
 * and must click back-back-back to escape.
 */
export function SellerToolsHeader() {
	const router = useRouter()
	
	const handleBack = () => {
		if (window.history.length > 1) {
			router.back()
		} else {
			// Fallback to seller dashboard
			router.push(routes.seller.dashboard)
		}
	}

	return (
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

				{/* Right section: Quick links to seller areas */}
				<div className="flex items-center gap-2">
					<Link
						href={routes.seller.dashboard}
						className="p-2 rounded-lg hover:bg-linen transition-colors text-walnut hover:text-charcoal flex items-center gap-2"
						aria-label="Seller Dashboard"
					>
						<LayoutDashboard size={20} />
						<span className="hidden sm:inline text-sm font-medium">Dashboard</span>
					</Link>
					
					<Link
						href={routes.seller.listings}
						className="p-2 rounded-lg hover:bg-linen transition-colors text-walnut hover:text-charcoal flex items-center gap-2"
						aria-label="My Listings"
					>
						<Store size={20} />
						<span className="hidden sm:inline text-sm font-medium">Products</span>
					</Link>
				</div>
			</div>
		</header>
	)
}
