'use client'

import WelcomeSection from '@/app/home/dashboard/components/WelcomeSection'
import NewReleasesSection from '@/components/NewReleasesSection'
import TrendingBookSection from '@/components/TrendingBookSection'
import PopularBooks from '@/components/PopularBooks'
import PlatformStats from '@/components/PlatformStats'
import ForYouRecommendations from '@/components/ForYouRecommendations'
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
 * 
 * Design Principles (Steve Jobs / Tesla):
 * 1. Social proof builds trust — Platform stats front and center
 * 2. Every section earns its place — No filler content
 * 3. Visual richness — Gradients, animations, micro-interactions
 * 4. Personalization depth — Different experience for guests vs users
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
			
			{/* 2. Platform Stats — Social Proof (builds trust) */}
			<PlatformStats />

			{/* 3. Marketing Banner */}
			<OfferBanner />

			{/* 4. For You — Personalized Recommendations */}
			<ForYouRecommendations />

			{/* 5. Continue Browsing (if has history) */}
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
					<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4'>
						{categories.slice(0, 12).map((category, index) => (
							<Link
								key={category.id}
								href={`${routes.search}?category=${category.slug}`}
								className='group relative overflow-hidden rounded-xl p-4 bg-gradient-to-br from-white to-slate-50 border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300'
							>
								{/* Background gradient on hover */}
								<div className='absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity' />
								
								<div className='relative z-10 flex flex-col items-center text-center gap-2'>
									<span className='text-2xl'>{getCategoryEmoji(category.slug || category.name)}</span>
									<span className='text-sm font-medium text-slate-700 group-hover:text-indigo-700 transition-colors'>
										{category.name}
									</span>
								</div>
							</Link>
						))}
					</div>
				)}
			</section>

			{/* 8. CTA for guests */}
			{!isLoggedIn && (
				<section className='relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-3xl p-8 md:p-12 text-center text-white'>
					{/* Background decoration */}
					<div className='absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl' />
					<div className='absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl' />
					
					<div className='relative z-10'>
						<div className='w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center'>
							<BookOpen className='w-8 h-8' />
						</div>
						<h2 className='text-2xl md:text-3xl font-bold mb-3'>Join 10,000+ Book Lovers</h2>
						<p className='text-white/80 mb-8 max-w-lg mx-auto text-lg'>
							Get personalized recommendations, track your reading journey, and connect with sellers worldwide.
						</p>
						<div className='flex flex-col sm:flex-row justify-center gap-4'>
							<Link
								href={routes.signUp}
								className='bg-white text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:bg-white/90 transition shadow-lg hover:shadow-xl'
							>
								Create Free Account
							</Link>
							<Link
								href={routes.logIn}
								className='border-2 border-white/50 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition'
							>
								Sign In
							</Link>
						</div>
					</div>
				</section>
			)}
		</div>
	)
}

/**
 * Map category slugs to meaningful emojis for visual richness
 */
function getCategoryEmoji(slug: string): string {
	const emojiMap: Record<string, string> = {
		fiction: '📖',
		'non-fiction': '📚',
		mystery: '🔍',
		thriller: '🎭',
		romance: '💕',
		'science-fiction': '🚀',
		'sci-fi': '🚀',
		fantasy: '🧙',
		horror: '👻',
		biography: '👤',
		history: '🏛️',
		science: '🔬',
		technology: '💻',
		business: '💼',
		'self-help': '✨',
		health: '🏃',
		cooking: '👨‍🍳',
		travel: '✈️',
		children: '🧒',
		education: '🎓',
		art: '🎨',
		music: '🎵',
		poetry: '📝',
		comics: '💬',
		manga: '🇯🇵',
		religion: '🙏',
		philosophy: '🤔',
		psychology: '🧠',
		politics: '🏛️',
		sports: '⚽',
		nature: '🌿',
		animals: '🐾',
		vietnamese: '🇻🇳',
	}
	
	const normalized = slug.toLowerCase().replace(/\s+/g, '-')
	return emojiMap[normalized] || '📚'
}

export default HomePage
