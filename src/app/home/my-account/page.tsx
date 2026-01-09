'use client'

import Loading from '@/components/ui/loading'
import { Suspense } from 'react'
import { useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import routes from '@/configs/routes'
import MyAccountClient from './components/MyAccountClient'

function MyAccountContent() {
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	if (!hasHydrated) return <Loading />

	if (!isLoggedIn) return <Loading />

	return <MyAccountClient />
}

export default function MyAccountPage() {
	return (
		<Suspense fallback={<Loading />}>
			<MyAccountContent />
		</Suspense>
	)
}
