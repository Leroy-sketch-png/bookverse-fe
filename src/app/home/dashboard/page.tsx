'use client'
import Loading from '@/components/ui/loading'
import { useGetMe } from '@/hooks'
import { useAuthStore, useUserStore } from '@/store'
import { useEffect } from 'react'

const HomePage = () => {
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const { setUser, user } = useUserStore()
	const { data, isLoading } = useGetMe(isLoggedIn === true)

	useEffect(() => {
		if (data) {
			setUser(data.result)
		}
	}, [data, setUser])

	if (!hasHydrated || isLoading) return <Loading />

	return <div>{JSON.stringify(user)}</div>
}

export default HomePage
