'use client'

import WelcomeSection from '@/app/home/dashboard/components/WelcomeSection'
import NewReleasesSection from '@/components/NewReleasesSection'
import TrendingBookSection from '@/components/TrendingBookSection'
import PopularBooks from '@/components/PopularBooks'
import PopularAuthors from '@/components/PopularAuthors'
import PlatformStats from '@/components/PlatformStats'
import ForYouRecommendations from '@/components/ForYouRecommendations'
import RecentlyViewedBooks from '@/components/RecentlyViewedBooks'
import MoodPicks from '@/components/MoodPicks'
import OnSaleSection from '@/components/OnSaleSection'
import Loading from '@/components/ui/loading'
import { LazySection, AISectionSkeleton, SectionSkeleton } from '@/components/LazySection'
import routes from '@/configs/routes'
import { useCategories } from '@/hooks/use-get-categories'
import { useGetMe } from '@/hooks'
import { useAuthStore, useUserStore } from '@/store'
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'
import OfferBanner from './components/OfferBanner'
import { designTokens, categoryVisuals } from '@/lib/design-tokens'
import { getCategoryIcon } from '@/components/icons/CategoryIcons'

/**
 * Unified Home Page — Discovery + Personalization in ONE place
 * 
 * Philosophy: No artificial split between "Home" and "Discover".
 * Users expect ONE surface for everything. This is it.
 * 
 * Design Aesthetic: Literary marketplace. Powell's Books meets Strand.
 * Warm tones, sophisticated typography, subtle textures.
 * NO emojis. NO SaaS gradients. NO startup-speak.
 */
const HomePage = () => {
	const router = useRouter()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const { setUser, user } = useUserStore()
	const { data, isLoading, error } = useGetMe(isLoggedIn === true)
	const recentlyViewed = useRecentlyViewedStore(state => state.books)
	const hasRecentlyViewed = recentlyViewed.length > 0
	const { data: categories = [], isLoading: categoriesLoading } = useCategories()

	useEffect(() => {
		if (data) setUser(data.result)
	}, [data, setUser])

	const axiosErr = error as { response?: { data?: { message?: string } } }
	const profileNotFound = axiosErr?.response?.data?.message === 'Profile not found'

	if (profileNotFound) {
		router.push(routes.setupProfile)
		return <Loading />
	}

	if (!hasHydrated || isLoading) return <Loading />

	return (
		<div className='space-y-10 md:py-6 py-4'>
			{/* 1. Personalized Welcome */}
			<WelcomeSection user={user} />

			{/* 2. Continue Browsing — FIRST for returning users (if has history) */}
			{hasRecentlyViewed && (
				<section>
					<div className='flex items-center gap-3 mb-6'>
						<div className='w-1 h-6 rounded-full' style={{ backgroundColor: designTokens.colors.walnut }} />
						<h2 className='text-xl font-semibold' style={{ 
							color: designTokens.colors.text.primary,
							fontFamily: designTokens.typography.fontFamily.serif 
						}}>
							Continue Browsing
						</h2>
					</div>
					<RecentlyViewedBooks showHeader={false} />
				</section>
			)}
			
			{/* 3. Platform Stats — Social Proof (builds trust) */}
			<PlatformStats />

			{/* 4. Marketing Banner */}
			<OfferBanner />

			{/* 5. For You — Personalized Recommendations (AI-powered, viewport-triggered) */}
			<LazySection 
				placeholderHeight="350px" 
				skeleton={<AISectionSkeleton />}
				rootMargin="200px"
			>
				<ForYouRecommendations />
			</LazySection>

			{/* 6. Mood Discovery — AI-powered atmospheric picks (viewport-triggered) */}
			<LazySection 
				placeholderHeight="400px" 
				skeleton={<AISectionSkeleton />}
				rootMargin="200px"
			>
				<MoodPicks />
			</LazySection>
			
			{/* 7. On Sale — Listings with active promotions (only shows if items exist) */}
			<LazySection placeholderHeight="300px" skeleton={<SectionSkeleton cardCount={4} />}>
				<OnSaleSection />
			</LazySection>

			{/* 8. Popular Authors — #413 in audit: "I want more Haruki Murakami" had NO pathway */}
			<LazySection placeholderHeight="250px" skeleton={<SectionSkeleton cardCount={6} />}>
				<section>
					<div className='flex items-center justify-between mb-6'>
						<div className='flex items-center gap-3'>
							<div className='w-1 h-6 rounded-full' style={{ backgroundColor: designTokens.colors.forest }} />
							<h2 className='text-xl font-semibold' style={{ 
								color: designTokens.colors.text.primary,
								fontFamily: designTokens.typography.fontFamily.serif 
							}}>
								Popular Authors
							</h2>
						</div>
						<Link 
							href={routes.authors.list}
							className='text-sm font-medium transition-colors hover:opacity-80'
							style={{ color: designTokens.colors.forest }}
						>
							View All →
						</Link>
					</div>
					<PopularAuthors />
				</section>
			</LazySection>

			{/* 9. Trending Now — Social proof */}
			<LazySection placeholderHeight="300px" skeleton={<SectionSkeleton cardCount={4} />}>
				<section>
					<div className='flex items-center justify-between mb-6'>
						<div className='flex items-center gap-3'>
							<div className='w-1 h-6 rounded-full' style={{ backgroundColor: designTokens.colors.copper }} />
							<h2 className='text-xl font-semibold' style={{ 
								color: designTokens.colors.text.primary,
								fontFamily: designTokens.typography.fontFamily.serif 
							}}>
								Trending Now
							</h2>
						</div>
						<Link 
							href={`${routes.search}?sort=trending`}
							className='text-sm font-medium transition-colors hover:opacity-80'
							style={{ color: designTokens.colors.copper }}
						>
							View All →
						</Link>
					</div>
					<TrendingBookSection />
				</section>
			</LazySection>

			{/* 10. Best Sellers — Trust signal */}
			<LazySection placeholderHeight="300px" skeleton={<SectionSkeleton cardCount={4} />}>
				<section>
					<div className='flex items-center justify-between mb-6'>
						<div className='flex items-center gap-3'>
							<div className='w-1 h-6 rounded-full' style={{ backgroundColor: designTokens.colors.burgundy }} />
							<h2 className='text-xl font-semibold' style={{ 
								color: designTokens.colors.text.primary,
								fontFamily: designTokens.typography.fontFamily.serif 
							}}>
								Best Sellers
							</h2>
						</div>
						<Link 
							href={`${routes.search}?sort=bestselling`}
							className='text-sm font-medium transition-colors hover:opacity-80'
							style={{ color: designTokens.colors.burgundy }}
						>
							View All →
						</Link>
					</div>
					<PopularBooks />
				</section>
			</LazySection>

				{/* 11. New Releases — Freshness */}
			<LazySection placeholderHeight="300px" skeleton={<SectionSkeleton cardCount={4} />}>
				<section>
					<div className='flex items-center justify-between mb-6'>
						<div className='flex items-center gap-3'>
							<div className='w-1 h-6 rounded-full' style={{ backgroundColor: designTokens.colors.forest }} />
							<h2 className='text-xl font-semibold' style={{ 
								color: designTokens.colors.text.primary,
								fontFamily: designTokens.typography.fontFamily.serif 
							}}>
								Just Added
							</h2>
						</div>
						<Link 
							href={`${routes.search}?sort=newest`}
							className='text-sm font-medium transition-colors hover:opacity-80'
							style={{ color: designTokens.colors.forest }}
						>
							View All →
						</Link>
					</div>
					<NewReleasesSection />
				</section>
			</LazySection>

			{/* 12. Browse by Category — Elegant grid with icons */}
			<section>
				<div className='flex items-center justify-between mb-6'>
					<div className='flex items-center gap-3'>
						<div className='w-1 h-6 rounded-full' style={{ backgroundColor: designTokens.colors.navy }} />
						<h2 className='text-xl font-semibold' style={{ 
							color: designTokens.colors.text.primary,
							fontFamily: designTokens.typography.fontFamily.serif 
						}}>
							Browse Categories
						</h2>
					</div>
					<Link 
						href={routes.search} 
						className='text-sm font-medium transition-colors hover:opacity-80'
						style={{ color: designTokens.colors.navy }}
					>
						View All →
					</Link>
				</div>
				{categoriesLoading ? (
					<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3'>
						{Array.from({ length: 6 }).map((_, i) => (
							<div 
								key={i} 
								className='h-20 rounded-lg animate-pulse' 
								style={{ backgroundColor: designTokens.colors.parchment }} 
							/>
						))}
					</div>
				) : (
					<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4'>
						{categories.slice(0, 12).map((category) => {
							const visual = categoryVisuals[category.slug || ''] || { color: designTokens.colors.navy, iconKey: 'book', accent: designTokens.colors.gold }
							const IconComponent = getCategoryIcon(visual.iconKey)
							
							return (
								<Link
									key={category.id}
									href={`${routes.search}?category=${category.slug}`}
									className='group relative overflow-hidden rounded-lg p-4 transition-all duration-300 hover:shadow-lg'
									style={{
										backgroundColor: designTokens.colors.ivory,
										border: `1px solid ${designTokens.colors.border.light}`,
									}}
								>
									{/* Subtle top accent bar */}
									<div 
										className='absolute top-0 left-0 right-0 h-1 opacity-60 group-hover:opacity-100 transition-opacity'
										style={{ backgroundColor: visual.color }}
									/>
									
									<div className='relative z-10 flex flex-col items-center text-center gap-3 pt-2'>
										{/* Icon with category color */}
										<div 
											className='w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110'
											style={{ 
												backgroundColor: `${visual.color}15`,
											}}
										>
											<IconComponent 
												size={22} 
												strokeWidth={1.75}
												style={{ color: visual.color }} 
											/>
										</div>
										<span 
											className='text-sm font-medium transition-colors'
											style={{ 
												color: designTokens.colors.text.primary,
												fontFamily: designTokens.typography.fontFamily.sans,
											}}
										>
											{category.name}
										</span>
									</div>
								</Link>
							)
						})}
					</div>
				)}
			</section>

			{/* 13. CTA for guests — Literary, not startup-speak */}
			{!isLoggedIn && (
				<section 
					className='relative overflow-hidden rounded p-8 md:p-12 text-center'
					style={{
						background: `linear-gradient(135deg, ${designTokens.colors.burgundy} 0%, ${designTokens.colors.walnut} 100%)`,
					}}
				>
					{/* Subtle texture overlay */}
					<div 
						className='absolute inset-0 opacity-10'
						style={{
							backgroundImage: 'url("data:image/svg+xml,%3Csvg width="20" height="20" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0 0h20v20H0z" fill="none"/%3E%3Cpath d="M10 0v20M0 10h20" stroke="%23fff" stroke-width="0.5" opacity="0.3"/%3E%3C/svg%3E")',
						}}
					/>
					
					<div className='relative z-10'>
						{/* Book silhouette decoration */}
						<div 
							className='w-16 h-16 mx-auto mb-6 rounded-lg flex items-center justify-center'
							style={{ 
								backgroundColor: 'rgba(255,255,255,0.15)',
								backdropFilter: 'blur(10px)',
							}}
						>
							<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
								<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
								<path d="M8 7h6" />
								<path d="M8 11h4" />
							</svg>
						</div>
						
						<h2 
							className='text-2xl md:text-3xl font-bold mb-3 text-white'
							style={{ fontFamily: designTokens.typography.fontFamily.serif }}
						>
							Your Next Great Read Awaits
						</h2>
						<p className='text-white/80 mb-8 max-w-lg mx-auto text-lg'>
							Discover rare editions, connect with passionate booksellers, 
							and build a library that tells your story.
						</p>
						<div className='flex flex-col sm:flex-row justify-center gap-4'>
							{/* Sign In first (existing users = primary action) */}
							<Link
								href={routes.logIn}
								className='px-8 py-3 rounded-sm font-semibold transition-literary shadow-literary hover:shadow-literary-lg'
								style={{ 
									backgroundColor: designTokens.colors.ivory,
									color: designTokens.colors.burgundy,
								}}
							>
								Sign In
							</Link>
							{/* Create Account second (new users = secondary action) */}
							<Link
								href={routes.signUp}
								className='border-2 border-white/50 text-white px-8 py-3 rounded-sm font-semibold hover:bg-white/10 transition-literary'
							>
								Create Account
							</Link>
						</div>
					</div>
				</section>
			)}
		</div>
	)
}

export default HomePage
