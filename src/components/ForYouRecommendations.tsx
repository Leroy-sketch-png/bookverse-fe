'use client'

import { useRecommendations } from '@/hooks/use-ai'
import { useAuthStore } from '@/store/authStore'
import { useUserStore } from '@/store/userStore'
import { Sparkles, ArrowRight, BookOpen, Star, ShoppingBag } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

/**
 * For You Recommendations — Personalized Book Suggestions
 * 
 * Design Philosophy:
 * - Personal, not generic — feels curated for the user
 * - Quick to scan — cards with essential info
 * - Clear value prop — "Based on your preferences"
 * - Graceful degradation — works for guests too (shows popular)
 */
export function ForYouRecommendations() {
	const { isLoggedIn } = useAuthStore()
	const { user } = useUserStore()
	const { data: recommendations, isLoading, error } = useRecommendations(8)

	// Don't render if no recommendations available
	if (error || (!isLoading && (!recommendations || recommendations.length === 0))) {
		return null
	}

	const hasPreferences = user?.profile?.preferences && 
		JSON.parse(user.profile.preferences || '{}')?.onboardingCompleted

	return (
		<section className='py-8'>
			{/* Header */}
			<div className='flex items-center justify-between mb-6'>
				<div className='flex items-center gap-3'>
					<div className='p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl'>
						<Sparkles className='w-5 h-5 text-white' />
					</div>
					<div>
						<h2 className='text-xl font-bold text-slate-900'>
							{isLoggedIn ? 'For You' : 'Popular Right Now'}
						</h2>
						<p className='text-sm text-slate-500'>
							{hasPreferences 
								? 'Based on your reading preferences' 
								: isLoggedIn 
									? 'Complete your reading profile for personalized picks'
									: 'Trending books on Bookverse'}
						</p>
					</div>
				</div>

				<Link 
					href='/home/dashboard/search'
					className='text-sm font-medium text-purple-600 hover:text-purple-700 flex items-center gap-1 group'
				>
					Browse All
					<ArrowRight className='w-4 h-4 group-hover:translate-x-0.5 transition-transform' />
				</Link>
			</div>

			{/* Recommendations Grid */}
			<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
				{isLoading
					? Array.from({ length: 8 }).map((_, i) => (
							<RecommendationSkeleton key={i} />
					  ))
					: recommendations?.map((listing) => (
							<RecommendationCard key={listing.id} listing={listing} />
					  ))}
			</div>

			{/* CTA for non-personalized */}
			{isLoggedIn && !hasPreferences && (
				<div className='mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100'>
					<div className='flex items-center justify-between'>
						<div className='flex items-center gap-3'>
							<BookOpen className='w-5 h-5 text-purple-500' />
							<div>
								<p className='font-medium text-slate-900'>Get personalized recommendations</p>
								<p className='text-sm text-slate-500'>
									Tell us what you like to read in 60 seconds
								</p>
							</div>
						</div>
						<Link 
							href='/home/my-account?tab=preferences'
							className='px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors'
						>
							Set Preferences
						</Link>
					</div>
				</div>
			)}
		</section>
	)
}

/**
 * Individual recommendation card
 */
function RecommendationCard({ listing }: { listing: any }) {
	const imageUrl = listing.book?.coverUrl || listing.imageUrl || '/images/placeholder-book.png'
	
	return (
		<Link 
			href={`/home/dashboard/book/${listing.id}`}
			className='group block bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-purple-200 transition-all duration-200'
		>
			{/* Image */}
			<div className='relative aspect-[3/4] bg-slate-100 overflow-hidden'>
				<Image
					src={imageUrl}
					alt={listing.book?.title || listing.title}
					fill
					sizes='(max-width: 768px) 50vw, 25vw'
					className='object-cover group-hover:scale-105 transition-transform duration-300'
				/>
				
				{/* Condition badge */}
				<div className={cn(
					'absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-medium',
					listing.condition === 'NEW' && 'bg-green-100 text-green-700',
					listing.condition === 'LIKE_NEW' && 'bg-blue-100 text-blue-700',
					listing.condition === 'GOOD' && 'bg-amber-100 text-amber-700',
					listing.condition === 'ACCEPTABLE' && 'bg-slate-100 text-slate-700'
				)}>
					{listing.condition?.replace('_', ' ').toLowerCase()}
				</div>
			</div>

			{/* Content */}
			<div className='p-3'>
				{/* Title */}
				<h3 className='font-medium text-slate-900 line-clamp-2 text-sm mb-1 group-hover:text-purple-600 transition-colors'>
					{listing.book?.title || listing.title}
				</h3>

				{/* Author */}
				{listing.book?.authors?.length > 0 && (
					<p className='text-xs text-slate-500 mb-2 line-clamp-1'>
						{listing.book.authors.join(', ')}
					</p>
				)}

				{/* Price & Stats */}
				<div className='flex items-center justify-between'>
					<span className='font-bold text-purple-600'>
						${listing.price?.toFixed(2)}
					</span>
					
					<div className='flex items-center gap-2 text-xs text-slate-400'>
						{listing.seller?.rating && (
							<span className='flex items-center gap-0.5'>
								<Star className='w-3 h-3 fill-amber-400 text-amber-400' />
								{listing.seller.rating.toFixed(1)}
							</span>
						)}
						{listing.stats?.soldCount > 0 && (
							<span className='flex items-center gap-0.5'>
								<ShoppingBag className='w-3 h-3' />
								{listing.stats.soldCount}
							</span>
						)}
					</div>
				</div>
			</div>
		</Link>
	)
}

/**
 * Loading skeleton
 */
function RecommendationSkeleton() {
	return (
		<div className='bg-white rounded-xl border border-slate-200 overflow-hidden'>
			<Skeleton className='aspect-[3/4]' />
			<div className='p-3 space-y-2'>
				<Skeleton className='h-4 w-full' />
				<Skeleton className='h-3 w-2/3' />
				<Skeleton className='h-4 w-1/3' />
			</div>
		</div>
	)
}

export default ForYouRecommendations
