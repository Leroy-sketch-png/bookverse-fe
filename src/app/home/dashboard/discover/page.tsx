'use client'

import HeroSection from '@/app/home/dashboard/discover/components/HeroSection'
import NewReleasesSection from '@/app/home/dashboard/discover/components/NewReleasesSection'
import TrendingBookSection from '@/app/home/dashboard/discover/components/TrendingBookSection'
import RecentlyViewedBooks from '@/components/RecentlyViewedBooks'
import { useCategories } from '@/hooks/use-get-categories'
import { useAuthStore } from '@/store'
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore'
import { Sparkles, Clock, TrendingUp, BookOpen, Grid3X3 } from 'lucide-react'
import Link from 'next/link'
import routes from '@/configs/routes'

/**
 * P2 #27: Enhanced discover page with personalization sections
 */
const DiscoverPage = () => {
	const { isLoggedIn } = useAuthStore()
	const recentlyViewed = useRecentlyViewedStore(state => state.books)
	const hasRecentlyViewed = recentlyViewed.length > 0
	const { categories, loading: categoriesLoading } = useCategories()

	return (
		<main className='space-y-12 md:py-6 py-4'>
			{/* Hero Section */}
			<HeroSection />

			{/* Recently Viewed - Only show if user has history (personalization) */}
			{hasRecentlyViewed && (
				<section>
					<div className='flex items-center justify-between mb-6'>
						<div className='flex items-center gap-2'>
							<Clock className='w-5 h-5 text-slate-600' />
							<h2 className='text-xl font-semibold text-slate-900'>Continue Browsing</h2>
						</div>
					</div>
					<RecentlyViewedBooks />
				</section>
			)}

			{/* Trending Books */}
			<section>
				<div className='flex items-center gap-2 mb-6'>
					<TrendingUp className='w-5 h-5 text-orange-500' />
					<h2 className='text-xl font-semibold text-slate-900'>Trending Now</h2>
				</div>
				<TrendingBookSection />
			</section>

			{/* Browse by Category */}
			<section>
				<div className='flex items-center justify-between mb-6'>
					<div className='flex items-center gap-2'>
						<Grid3X3 className='w-5 h-5 text-indigo-500' />
						<h2 className='text-xl font-semibold text-slate-900'>Browse Categories</h2>
					</div>
					<Link 
						href={routes.categories} 
						className='text-sm text-indigo-600 hover:text-indigo-800 font-medium'
					>
						View All →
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

			{/* New Releases */}
			<section>
				<div className='flex items-center gap-2 mb-6'>
					<Sparkles className='w-5 h-5 text-emerald-500' />
					<h2 className='text-xl font-semibold text-slate-900'>New Releases</h2>
				</div>
				<NewReleasesSection />
			</section>

			{/* Call to Action for non-logged-in users */}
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
		</main>
	)
}

export default DiscoverPage
