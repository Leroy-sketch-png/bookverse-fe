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

	/**
	 * Journey 3 Fix #3: Check profile error BEFORE rendering content.
	 * Before: Dashboard rendered → API failed → redirect (jarring flicker).
	 * After: Redirect happens during loading state, no content flicker.
	 */
	const profileNotFound =
		(error as any)?.response?.data?.message === 'Profile not found'

	// Redirect during loading phase — user never sees dashboard content
	if (profileNotFound) {
		router.push(routes.setupProfile)
		return <Loading />
	}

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
