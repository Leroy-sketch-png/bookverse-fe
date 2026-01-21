'use client'

import { useRecommendations } from '@/hooks/use-ai'
import { useAuthStore } from '@/store/authStore'
import { useUserStore } from '@/store/userStore'
import { Sparkles, ArrowRight, BookOpen, Star, ShoppingBag } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Skeleton } from '@/components/ui/skeleton'
import { cn, formatCurrency } from '@/lib/utils'
import { designTokens } from '@/lib/design-tokens'
import { DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'
import type { ListingCard } from '@/lib/@types/ai.type'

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
		<section>
			{/* Header */}
			<div className='flex items-center justify-between mb-6'>
				<div className='flex items-center gap-3'>
					<div 
						className='p-2 rounded-sm'
						style={{ backgroundColor: `${designTokens.colors.burgundy}15` }}
					>
						<Sparkles className='w-5 h-5' style={{ color: designTokens.colors.burgundy }} />
					</div>
					<div>
						<h2 
							className='text-xl font-bold'
							style={{ 
								color: designTokens.colors.text.primary,
								fontFamily: designTokens.typography.fontFamily.serif
							}}
						>
							{isLoggedIn ? 'For You' : 'Popular Right Now'}
						</h2>
						<p className='text-sm' style={{ color: designTokens.colors.text.muted }}>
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
					className='text-sm font-medium flex items-center gap-1 group transition-opacity hover:opacity-80'
					style={{ color: designTokens.colors.burgundy }}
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
				<div 
					className='mt-6 p-4 rounded border'
					style={{ 
						backgroundColor: designTokens.colors.parchment,
						borderColor: designTokens.colors.border.light
					}}
				>
					<div className='flex items-center justify-between'>
						<div className='flex items-center gap-3'>
							<BookOpen className='w-5 h-5' style={{ color: designTokens.colors.burgundy }} />
							<div>
								<p className='font-medium' style={{ color: designTokens.colors.text.primary }}>
									Get personalized recommendations
								</p>
								<p className='text-sm' style={{ color: designTokens.colors.text.muted }}>
									Tell us what you like to read in 60 seconds
								</p>
							</div>
						</div>
						<Link 
							href='/onboarding/reading'
							className='px-4 py-2 text-white rounded-sm font-medium transition-opacity hover:opacity-90'
							style={{ backgroundColor: designTokens.colors.burgundy }}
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
function RecommendationCard({ listing }: { listing: ListingCard }) {
	const imageUrl = listing.book?.coverUrl || listing.imageUrl || DEFAULT_BOOK_COVER
	
	return (
		<Link 
			href={`/listings/${listing.id}`}
			className='group block rounded border overflow-hidden hover:shadow-literary-lg transition-all duration-200'
			style={{ 
				backgroundColor: designTokens.colors.ivory,
				borderColor: designTokens.colors.border.light
			}}
		>
			{/* Image */}
			<div className='relative aspect-[3/4] overflow-hidden' style={{ backgroundColor: designTokens.colors.parchment }}>
				<Image
					src={imageUrl}
					alt={listing.book?.title || listing.title}
					fill
					sizes='(max-width: 768px) 50vw, 25vw'
					className='object-cover group-hover:scale-105 transition-transform duration-300'
					onError={(e) => { e.currentTarget.src = DEFAULT_BOOK_COVER }}
				/>
				
				{/* Condition badge — uses semantic colors from design tokens */}
				<div className={cn(
					'absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-medium',
					listing.condition === 'NEW' && 'bg-success/15 text-success',
					listing.condition === 'LIKE_NEW' && 'bg-info/15 text-info',
					listing.condition === 'GOOD' && 'bg-warning/15 text-warning',
					listing.condition === 'ACCEPTABLE' && 'bg-parchment text-walnut'
				)}>
					{listing.condition?.replace('_', ' ').toLowerCase()}
				</div>
			</div>

			{/* Content */}
			<div className='p-3'>
				{/* Title */}
				<h3 
					className='font-medium line-clamp-2 text-sm mb-1 transition-colors'
					style={{ 
						color: designTokens.colors.text.primary,
						fontFamily: designTokens.typography.fontFamily.serif
					}}
				>
					{listing.book?.title || listing.title}
				</h3>

				{/* Author */}
				{listing.book?.authors?.length > 0 && (
					<p className='text-xs mb-2 line-clamp-1' style={{ color: designTokens.colors.text.muted }}>
						{listing.book.authors.map((a: { name?: string } | string) => typeof a === 'string' ? a : a.name).join(', ')}
					</p>
				)}

				{/* Price & Stats */}
				<div className='flex items-center justify-between'>
					<span className='font-bold' style={{ color: designTokens.colors.burgundy }}>
						{formatCurrency(listing.price)}
					</span>
					
					<div className='flex items-center gap-2 text-xs' style={{ color: designTokens.colors.text.muted }}>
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
		<div 
			className='rounded border overflow-hidden'
			style={{ 
				backgroundColor: designTokens.colors.ivory,
				borderColor: designTokens.colors.border.light
			}}
		>
			<Skeleton className='aspect-[3/4]' style={{ backgroundColor: designTokens.colors.parchment }} />
			<div className='p-3 space-y-2'>
				<Skeleton className='h-4 w-full' style={{ backgroundColor: designTokens.colors.parchment }} />
				<Skeleton className='h-3 w-2/3' style={{ backgroundColor: designTokens.colors.parchment }} />
				<Skeleton className='h-4 w-1/3' style={{ backgroundColor: designTokens.colors.parchment }} />
			</div>
		</div>
	)
}

export default ForYouRecommendations
