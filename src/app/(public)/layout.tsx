import { PublicBrowsingHeader } from '@/components/header/PublicBrowsingHeader'
import { ReactNode } from 'react'

interface PublicLayoutProps {
	children: ReactNode
}

/**
 * Layout for public browsing pages (/books, /listings, /authors).
 * Provides a lightweight navigation header so users aren't stranded.
 */
export default function PublicLayout({ children }: PublicLayoutProps) {
	return (
		<div className="flex flex-col min-h-screen bg-cream">
			<PublicBrowsingHeader />
			<main className="flex-1">
				{children}
			</main>
		</div>
	)
}
