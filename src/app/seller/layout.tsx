import { SellerToolsHeader } from '@/components/header/SellerToolsHeader'
import { ReactNode } from 'react'

interface SellerToolsLayoutProps {
	children: ReactNode
}

/**
 * Layout for seller tools pages (/seller/listings/add, /seller/promotions, etc.)
 * 
 * Provides navigation context so users don't feel stranded.
 * The SellerToolsHeader gives them:
 * - Back button (step-by-step return)
 * - Dashboard link (direct escape to hub)
 * - Products link (quick access to listings)
 */
export default function SellerToolsLayout({ children }: SellerToolsLayoutProps) {
	return (
		<div className="flex flex-col min-h-screen bg-cream">
			<SellerToolsHeader />
			<main className="flex-1">
				{children}
			</main>
		</div>
	)
}
