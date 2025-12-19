'use client'

import WelcomeSection from '@/app/home/dashboard/components/WelcomeSection'
import AvailableBooks from '@/components/AvailableBooks'
import FeaturedAuthors from '@/components/FeaturedAuthors'
import PopularBooks from '@/components/PopularBooks'
import RecommendedBooks from '@/components/RecommendedBooks'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import { useGetMe } from '@/hooks'
import { useAuthStore, useUserStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import OfferBanner from './components/OfferBanner'

const HomePage = () => {
	const router = useRouter()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const { setUser, user } = useUserStore()
	const { data, isLoading, error } = useGetMe(isLoggedIn === true)

	useEffect(() => {
		if (data) setUser(data.result)
	}, [data, setUser])

	useEffect(() => {
		if (error) {
			const axiosError = error as any
			if (axiosError?.response?.data?.message === 'Profile not found') {
				router.push(routes.setupProfile)
			}
		}
	}, [error, router])

	// useEffect(() => {
	// 	if (!isLoggedIn && hasHydrated) {
	// 		router.push(routes.logIn)
	// 	}
	// }, [isLoggedIn, router, hasHydrated])

	if (!hasHydrated || isLoading) return <Loading />

	return (
		<div className='space-y-6 md:py-6 py-4'>
			<WelcomeSection user={user} />
			<OfferBanner />
			<RecommendedBooks />
			<PopularBooks />
			<AvailableBooks />
			<FeaturedAuthors />
		</div>
	)
}

export default HomePage
