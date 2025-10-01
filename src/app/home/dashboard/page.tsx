'use client'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import { useGetMe } from '@/hooks'
import { useAuthStore, useUserStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const HomePage = () => {
	const router = useRouter()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const { setUser, user } = useUserStore()
	const { data, isLoading, error } = useGetMe(isLoggedIn === true)

	useEffect(() => {
		if (error) {
			const axiosError = error as any
			if (axiosError?.response?.data?.message === 'Profile not found') {
				router.push(routes.setupProfile)
			}
		}
	}, [error, router])

	useEffect(() => {
		if (data) {
			setUser(data.result)
		}
	}, [data, setUser])

	useEffect(() => {
		if (!isLoggedIn && hasHydrated) {
			router.push(routes.logIn)
		}
	}, [isLoggedIn, router, hasHydrated])

	if (!hasHydrated || isLoading || !user) return <Loading />

	return <div>{JSON.stringify(user)}</div>
}

export default HomePage
