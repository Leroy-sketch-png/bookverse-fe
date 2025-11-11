'use client'

import { Suspense } from 'react'
import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'
import routes from '@/configs/routes'
import AnalyticsDashboardClient from './components/AnalyticsDashboardClient'

function AnalyticsDashboardContent() {
	const { user } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	if (!hasHydrated) return <Loading />

	// Only sellers can access analytics
	if (!user || !isLoggedIn || user.accountType !== 'SELLER') {
		return <NotFoundPage />
	}

	return <AnalyticsDashboardClient sellerId={user.userId} />
}

export default function AnalyticsPage() {
	return (
		<Suspense fallback={<Loading />}>
			<AnalyticsDashboardContent />
		</Suspense>
	)
}
