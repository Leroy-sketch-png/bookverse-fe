'use client'

import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import { useGetMe } from '@/hooks'
import { useGetAIPicks, useGetTrendingBooks } from '@/hooks/use-get-books'
import { useAuthStore, useUserStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import AuthorsSection from './components/AuthorsSection'
import BookSection from './components/BookSection'
import CategoryTabs from './components/CategoryTabs'
import OfferBanner from './components/OfferBanner'
import WelcomeSection from './components/WelcomeSection'
import BestSellingBooks from '@/app/home/dashboard/components/BestSellingBooks'
import SearchBar from './components/SearchBook'
import { useBooks } from '@/hooks/useBooks'
import BookSlider from './components/BookSlider'

const HomePage = () => {
	const router = useRouter()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const { setUser, user } = useUserStore()
	const { books } = useBooks()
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
			<BestSellingBooks />
			<OfferBanner />
			<div className='flex items-center justify-between md:gap-2 gap-1'>
				<CategoryTabs />
				<SearchBar />
			</div>
			<div className='container mx-auto px-4'>
				<BookSlider books={books} />
			</div>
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
