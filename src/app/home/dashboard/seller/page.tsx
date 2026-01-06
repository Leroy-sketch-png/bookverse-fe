'use client'

import { Suspense } from 'react'
import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import SellerAnalyticsClient from './components/SellerAnalyticsClient'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'
import routes from '@/configs/routes'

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

	// Only sellers (including PRO sellers) can access this dashboard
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
