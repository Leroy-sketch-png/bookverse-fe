'use client'

import WelcomeSection from '@/app/home/dashboard/components/WelcomeSection'
import NewReleasesSection from '@/components/NewReleasesSection'
import TrendingBookSection from '@/components/TrendingBookSection'
import PopularBooks from '@/components/PopularBooks'
import RecentlyViewedBooks from '@/components/RecentlyViewedBooks'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import { useCategories } from '@/hooks/use-get-categories'
import { useGetMe } from '@/hooks'
import { useAuthStore, useUserStore } from '@/store'
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Clock, TrendingUp, Flame, Sparkles, Grid3X3, BookOpen } from 'lucide-react'
import Link from 'next/link'
import OfferBanner from './components/OfferBanner'

/**
 * Unified Home Page — Discovery + Personalization in ONE place
 * 
 * Philosophy: No artificial split between "Home" and "Discover".
 * Users expect ONE surface for everything. This is it.
 */
const HomePage = () => {
	const router = useRouter()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const { setUser, user } = useUserStore()
	const { data, isLoading, error } = useGetMe(isLoggedIn === true)
	const recentlyViewed = useRecentlyViewedStore(state => state.books)
	const hasRecentlyViewed = recentlyViewed.length > 0
	const { categories, loading: categoriesLoading } = useCategories()

	useEffect(() => {
		if (data) setUser(data.result)
	}, [data, setUser])

	const profileNotFound =
		(error as any)?.response?.data?.message === 'Profile not found'

	if (profileNotFound) {
		router.push(routes.setupProfile)
		return <Loading />
	}

	if (!hasHydrated || isLoading) return <Loading />

	return (
		<div className='space-y-10 md:py-6 py-4'>
			{/* 1. Personalized Welcome */}
			<WelcomeSection user={user} />
			
			{/* 2. Marketing Banner */}
			<OfferBanner />

			{/* 3. Continue Browsing (if has history) */}
			{hasRecentlyViewed && (
				<section>
					<div className='flex items-center gap-2 mb-6'>
						<Clock className='w-5 h-5 text-slate-600' />
						<h2 className='text-xl font-semibold text-slate-900'>Continue Browsing</h2>
					</div>
					<RecentlyViewedBooks showHeader={false} />
				</section>
			)}

			{/* 4. Trending Now — Social proof */}
			<section>
				<div className='flex items-center gap-2 mb-6'>
					<TrendingUp className='w-5 h-5 text-orange-500' />
					<h2 className='text-xl font-semibold text-slate-900'>Trending Now</h2>
				</div>
				<TrendingBookSection />
			</section>

			{/* 5. Best Sellers — Trust signal */}
			<section>
				<div className='flex items-center gap-2 mb-6'>
					<Flame className='w-5 h-5 text-red-500' />
					<h2 className='text-xl font-semibold text-slate-900'>Best Sellers</h2>
				</div>
				<PopularBooks />
			</section>

			{/* 6. New Releases — Freshness */}
			<section>
				<div className='flex items-center gap-2 mb-6'>
					<Sparkles className='w-5 h-5 text-emerald-500' />
					<h2 className='text-xl font-semibold text-slate-900'>Just Added</h2>
				</div>
				<NewReleasesSection />
			</section>

			{/* 7. Browse by Category — Quick filters */}
			<section>
				<div className='flex items-center justify-between mb-6'>
					<div className='flex items-center gap-2'>
						<Grid3X3 className='w-5 h-5 text-indigo-500' />
						<h2 className='text-xl font-semibold text-slate-900'>Browse Categories</h2>
					</div>
					<Link 
						href={routes.search} 
						className='text-sm text-indigo-600 hover:text-indigo-800 font-medium'
					>
						Search All →
					</Link>
				</div>
				{categoriesLoading ? (
					<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3'>
						{Array.from({ length: 6 }).map((_, i) => (
							<div key={i} className='h-12 bg-slate-100 rounded-lg animate-pulse' />
						))}
					</div>
				) : (
					<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3'>
						{categories.slice(0, 12).map(category => (
							<Link
								key={category.id}
								href={`${routes.search}?category=${category.slug}`}
								className='flex items-center justify-center px-4 py-3 bg-white border border-slate-200 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition text-sm font-medium text-slate-700 hover:text-indigo-700'
							>
								{category.name}
							</Link>
						))}
					</div>
				)}
			</section>

			{/* 8. CTA for guests */}
			{!isLoggedIn && (
				<section className='bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-center text-white'>
					<BookOpen className='w-12 h-12 mx-auto mb-4 opacity-90' />
					<h2 className='text-2xl font-bold mb-2'>Get Personalized Recommendations</h2>
					<p className='text-white/80 mb-6 max-w-md mx-auto'>
						Sign in to see books based on your interests and browsing history.
					</p>
					<div className='flex justify-center gap-4'>
						<Link
							href={routes.signUp}
							className='bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold hover:bg-white/90 transition'
						>
							Create Account
						</Link>
						<Link
							href={routes.logIn}
							className='border border-white/50 text-white px-6 py-2 rounded-lg font-medium hover:bg-white/10 transition'
						>
							Sign In
						</Link>
					</div>
				</section>
			)}
		</div>
	)
}

export default HomePage
