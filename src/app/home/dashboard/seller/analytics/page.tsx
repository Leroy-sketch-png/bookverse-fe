'use client'

import { Suspense } from 'react'
import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useGetMe } from '@/hooks/use-get-me'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import AnalyticsDashboardClient from './components/AnalyticsDashboardClient'
import { toast } from 'react-toastify'
import { isSeller as checkIsSeller } from '@/lib/enums'

function AnalyticsDashboardContent() {
	const { setUser } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()
	
	// Use fresh API data for role check
	const { data: freshUserData, isLoading } = useGetMe(hasHydrated && isLoggedIn === true)
	
	useEffect(() => {
		if (freshUserData) setUser(freshUserData.result)
	}, [freshUserData, setUser])
	
	const user = freshUserData?.result
	// FIX: Use helper to handle backend SELLER vs frontend CASUAL_SELLER mismatch
	const isSeller = checkIsSeller(user?.accountType)

	// Redirect unauthenticated users to login
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	// Redirect buyers to become-seller onboarding
	useEffect(() => {
		if (hasHydrated && isLoggedIn && !isLoading && freshUserData && !isSeller) {
			toast.info('Become a seller to access analytics')
			router.replace(routes.seller.onboarding)
		}
	}, [hasHydrated, isLoggedIn, isLoading, freshUserData, isSeller, router])

	// Show loading during hydration, fetch, or redirect
	if (!hasHydrated || !isLoggedIn || isLoading || !isSeller) return <Loading />

	return <AnalyticsDashboardClient />
}

export default function AnalyticsPage() {
	return (
		<Suspense fallback={<Loading />}>
			<AnalyticsDashboardContent />
		</Suspense>
	)
}
