'use client'

import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import { useGetMe } from '@/hooks'
import { useGetTrendingBooks, useGetAIPicks } from '@/hooks/use-get-books'
import { useAuthStore, useUserStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import WelcomeSection from './components/WelcomeSection'
import OfferBanner from './components/OfferBanner'
import CategoryTabs from './components/CategoryTabs'
import BookSection from './components/BookSection'
import AuthorsSection from './components/AuthorsSection'

const HomePage = () => {
	const router = useRouter()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const { setUser, user } = useUserStore()
	const { data, isLoading, error } = useGetMe(isLoggedIn === true)

	const { data: trendingData, isLoading: trendingLoading } =
		useGetTrendingBooks()
	const { data: aiPicksData, isLoading: aiPicksLoading } = useGetAIPicks()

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

	useEffect(() => {
		if (!isLoggedIn && hasHydrated) {
			router.push(routes.logIn)
		}
	}, [isLoggedIn, router, hasHydrated])

	if (!hasHydrated || isLoading || !user) return <Loading />

	return (
		<div className='p-4 space-y-6'>
			<WelcomeSection user={user} />
			<OfferBanner />
			<CategoryTabs />
			<BookSection
				title='🔥 Trending in Vietnam'
				books={trendingData?.result.data ?? []}
				loading={trendingLoading}
			/>
			<BookSection
				title='🤖 AI Picks for You'
				books={aiPicksData?.result.data ?? []}
				loading={aiPicksLoading}
			/>
			<AuthorsSection />
		</div>
	)
}

export default HomePage
