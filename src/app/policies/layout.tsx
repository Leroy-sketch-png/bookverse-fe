import { PublicBrowsingHeader } from '@/components/header/PublicBrowsingHeader'
import { ReactNode } from 'react'

interface PoliciesLayoutProps {
	children: ReactNode
}

/**
 * Layout for policy pages (/policies/terms, /privacy, /faq, etc.)
 * 
 * POKE #9 FIX: These pages had NO navigation header - users were stranded.
 * Now they have PublicBrowsingHeader with back button, home, and search.
 */
export default function PoliciesLayout({ children }: PoliciesLayoutProps) {
	return (
		<div className="flex flex-col min-h-screen">
			<PublicBrowsingHeader />
			<main className="flex-1">
				{children}
			</main>
		</div>
	)
}
