'use client'

import { Suspense } from 'react'
import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import SellerAnalyticsClient from './components/SellerAnalyticsClient'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'

/**
 * Seller Dashboard Page
 * 
 * P1 Security Note #15: Frontend role checks are UX gates, NOT security controls.
 * The real authorization happens on the backend via @PreAuthorize annotations.
 * If a user manipulates localStorage to fake seller access, they will see the UI
 * but all API calls will fail with 403 Forbidden.
 * 
 * P6 Fix: Redirect non-sellers to onboarding instead of showing hostile 404.
 */
function SellerDashboardContent() {
	const { user } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()

	const isSeller =
		user?.accountType === 'CASUAL_SELLER' || user?.accountType === 'PRO_SELLER'

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		} else if (hasHydrated && isLoggedIn && !isSeller) {
			// P6 Fix: Guide non-sellers to become sellers instead of 404
			router.push(routes.seller.onboarding)
		}
	}, [hasHydrated, isLoggedIn, isSeller, router])

	// Show loading during hydration or redirect
	if (!hasHydrated || !isLoggedIn || !isSeller) return <Loading />

	return <SellerAnalyticsClient />
}

export default function SellerAnalyticsPage() {
	return (
		<Suspense fallback={<Loading />}>
			<SellerDashboardContent />
		</Suspense>
	)
}
