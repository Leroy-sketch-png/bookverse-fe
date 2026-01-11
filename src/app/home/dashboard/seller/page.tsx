'use client'

import { Suspense } from 'react'
import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import SellerAnalyticsClient from './components/SellerAnalyticsClient'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'
import routes from '@/configs/routes'

/**
 * Seller Dashboard Page
 * 
 * P1 Security Note #15: Frontend role checks are UX gates, NOT security controls.
 * The real authorization happens on the backend via @PreAuthorize annotations.
 * If a user manipulates localStorage to fake seller access, they will see the UI
 * but all API calls will fail with 403 Forbidden.
 * 
 * This pattern is standard for SPAs - client-side checks improve UX, server-side
 * checks provide actual security.
 */
function SellerDashboardContent() {
	const { user } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	if (!hasHydrated) return <Loading />

	// UX gate: Show 404 for non-sellers (actual security is backend @PreAuthorize)
	const isSeller =
		user?.accountType === 'CASUAL_SELLER' || user?.accountType === 'PRO_SELLER'
	if (!user || !isLoggedIn || !isSeller) {
		return <NotFoundPage />
	}

	return <SellerAnalyticsClient />
}

export default function SellerAnalyticsPage() {
	return (
		<Suspense fallback={<Loading />}>
			<SellerDashboardContent />
		</Suspense>
	)
}
