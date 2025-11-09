'use client'

import WelcomeSection from '@/app/home/dashboard/components/WelcomeSection'
import PopularBooks from '@/components/PopularBooks'
import TrendingBooks from '@/components/TrendingBooks'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import { useGetMe } from '@/hooks'
import { useBooks } from '@/hooks/useBooks'
import { useAuthStore, useUserStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import BookSlider from './components/BookSlider'
import CategoryTabs from './components/CategoryTabs'
import OfferBanner from './components/OfferBanner'
import SearchBar from './components/SearchBook'
import AuthorsList from '@/app/home/dashboard/components/AuthorsList'

const HomePage = () => {
	const router = useRouter()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const { setUser, user } = useUserStore()
	const { books } = useBooks()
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
			{user && <WelcomeSection user={user} />}
			<TrendingBooks />
			<OfferBanner />
			<PopularBooks />

			<div className='relative flex flex-col md:gap-3 gap-2 md:mt-8 mt-4'>
				<div className='flex flex-col'>
					<h2 className='text-xl font-bold text-slate-800'>Available Books</h2>
					<p className='text-sm text-slate-600'>
						Browse our collection of books currently in stock and ready for you
						to explore.
					</p>
				</div>

				<div className='relative flex flex-col'>
					<div className='flex items-center justify-between md:gap-2 gap-1'>
						<CategoryTabs />
						<SearchBar />
					</div>

					<div className='px-4 flex flex-col md:gap-3 gap-2'>
						<BookSlider books={books} />
					</div>
				</div>
			</div>

			<div className='relative flex flex-col'>
				<div className='flex items-end justify-between md:mb-5 mb-3'>
					<div className='flex flex-col'>
						<h2 className='text-xl font-bold text-slate-800'>
							Featured Authors
						</h2>
						<p className='text-sm text-slate-600'>
							Discover inspiring authors and follow them for their newest
							releases.
						</p>
					</div>

					<button
						className='text-sm font-medium text-indigo-600 
	hover:text-indigo-700 cursor-pointer transition-colors 
	hover:bg-indigo-50 px-3 py-1.5 rounded-md'
					>
						See all →
					</button>
				</div>

				<AuthorsList />
			</div>
		</div>
	)
}

export default HomePage
