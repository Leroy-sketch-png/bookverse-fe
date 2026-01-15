'use client'

import { Suspense } from 'react'
import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import AnalyticsDashboardClient from './components/AnalyticsDashboardClient'
import { toast } from 'react-toastify'

function AnalyticsDashboardContent() {
	const { user } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()

	// Redirect unauthenticated users to login
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	// Redirect buyers to become-seller onboarding
	useEffect(() => {
		if (hasHydrated && user && user.accountType === 'BUYER') {
			toast.info('Become a seller to access analytics')
			router.replace(routes.seller.onboarding)
		}
	}, [hasHydrated, user, router])

	// Show loading during hydration or redirect
	if (!hasHydrated || !user || !isLoggedIn) return <Loading />

	// Loading during redirect for buyers
	if (user.accountType === 'BUYER') {
		return <Loading />
	}

	return <AnalyticsDashboardClient />
}

export default function AnalyticsPage() {
	return (
		<Suspense fallback={<Loading />}>
			<AnalyticsDashboardContent />
		</Suspense>
	)
}
