'use client'

import { Suspense } from 'react'
import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useGetMe } from '@/hooks/use-get-me'
import SellerAnalyticsClient from './components/SellerAnalyticsClient'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import { isSeller as checkIsSeller } from '@/lib/enums'

/**
 * Seller Dashboard Page
 * 
 * P1 Security Note #15: Frontend role checks are UX gates, NOT security controls.
 * The real authorization happens on the backend via @PreAuthorize annotations.
 * If a user manipulates localStorage to fake seller access, they will see the UI
 * but all API calls will fail with 403 Forbidden.
 * 
 * P6 Fix: Redirect non-sellers to onboarding instead of showing hostile 404.
 * POKE #17 Fix: Use fresh API data for role check, not stale persisted data.
 */
function SellerDashboardContent() {
	const { setUser } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()
	
	// Fetch fresh user data to avoid stale role decisions
	const { data: freshUserData, isLoading } = useGetMe(hasHydrated && isLoggedIn === true)
	
	// Sync fresh data to store
	useEffect(() => {
		if (freshUserData) setUser(freshUserData.result)
	}, [freshUserData, setUser])
	
	const user = freshUserData?.result

	// FIX: Use helper to handle backend SELLER vs frontend CASUAL_SELLER mismatch
	const isSeller = checkIsSeller(user?.accountType)

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		} else if (hasHydrated && isLoggedIn && !isLoading && freshUserData && !isSeller) {
			// P6 Fix: Guide non-sellers to become sellers instead of 404
			// Only redirect after we have fresh data to avoid false positives
			router.push(routes.seller.onboarding)
		}
	}, [hasHydrated, isLoggedIn, isLoading, freshUserData, isSeller, router])

	// Show loading during hydration, API fetch, or redirect
	if (!hasHydrated || !isLoggedIn || isLoading || !isSeller) return <Loading />

	return <SellerAnalyticsClient />
}

export default function SellerAnalyticsPage() {
	return (
		<Suspense fallback={<Loading />}>
			<SellerDashboardContent />
		</Suspense>
	)
}
