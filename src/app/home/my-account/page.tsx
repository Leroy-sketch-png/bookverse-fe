'use client'

import Loading from '@/components/ui/loading'
import { Suspense } from 'react'
import MyAccountClient from './components/MyAccountClient'

function MyAccountContent() {
	// const { hasHydrated, isLoggedIn } = useAuthStore()
	// const router = useRouter()

	// useEffect(() => {
	// 	if (hasHydrated && !isLoggedIn) {
	// 		router.push(routes.logIn)
	// 	}
	// }, [hasHydrated, isLoggedIn, router])

	// if (!hasHydrated) return <Loading />

	return <MyAccountClient />
}

export default function MyAccountPage() {
	return (
		<Suspense fallback={<Loading />}>
			<MyAccountContent />
		</Suspense>
	)
}
