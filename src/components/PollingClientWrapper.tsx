'use client'

import PollingClient from '@/components/PollingClient'
import { useAuthStore } from '@/store'

export default function PollingClientWrapper() {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)

	if (!isLoggedIn) return null

	return <PollingClient />
}
