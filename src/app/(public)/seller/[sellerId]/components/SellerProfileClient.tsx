'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
	MapPin,
	ShieldCheck,
	ShoppingBag,
	Star,
	Clock,
	Share2,
	Check,
} from 'lucide-react'
import ProBadge from '@/components/ProBadge'
import {
	useGetSellerProfile,
	useGetSellerProfileListings,
	useGetSellerProfileReviews,
} from '@/hooks/use-seller'
import routes from '@/configs/routes'
import { LoadingButton } from '@/components/ui/loading-button'
import { AnimatedCounter, AnimatedPercent } from '@/components/ui/animated-counter'
import { AnimatedTabs } from '@/components/ui/animated-tabs'
import { cn, formatCurrency } from '@/lib/utils'
import { DEFAULT_AVATAR, DEFAULT_BOOK_COVER, DEFAULT_SELLER_COVER } from '@/lib/image-fallbacks'
import { Button } from '@/components/ui/button'
import { toast } from 'react-toastify'

interface SellerProfileClientProps {
	sellerId: string
}

/**
 * Seller Profile Client Component
 * 
 * NOTE: This page is under (public) layout which provides PublicBrowsingHeader
 * with back button, home, cart, and search. NO in-page back button needed.
 */
const SellerProfileClient = ({ sellerId }: SellerProfileClientProps) => {
	const [activeTab, setActiveTab] = useState<'listings' | 'reviews'>('listings')
	const [copied, setCopied] = useState(false)
	const copyTimeoutRef = useRef<NodeJS.Timeout | null>(null)

	// Cleanup timeout on unmount
	useEffect(() => {
		return () => {
			if (copyTimeoutRef.current) {
				clearTimeout(copyTimeoutRef.current)
			}
		}
	}, [])

	const { data: profileData, isLoading: isProfileLoading } =
		useGetSellerProfile(sellerId)
	const { data: listingsData, isLoading: isListingsLoading } =
		useGetSellerProfileListings(sellerId)
	const { data: reviewsData, isLoading: isReviewsLoading } =
		useGetSellerProfileReviews(sellerId)

	const profile = profileData?.result
	const listings = listingsData?.result ?? []
	const reviews = reviewsData?.result?.reviews ?? []
	const reviewStats = reviewsData?.result?.stats

	const isLoading = isProfileLoading && !profile

	// Use branded seller cover placeholder - matches the literary design system
	const coverImage = DEFAULT_SELLER_COVER
	const avatarImage = profile?.avatarUrl || DEFAULT_AVATAR

	// Share functionality with Web Share API fallback
	const handleShare = async () => {
		const shareUrl = window.location.href
		const shareTitle = `${profile?.displayName} on Bookverse`
		const shareText = profile?.bio || `Check out ${profile?.displayName}'s book store on Bookverse!`

		// Try Web Share API first (mobile, modern browsers)
		if (navigator.share) {
			try {
				await navigator.share({
					title: shareTitle,
					text: shareText,
					url: shareUrl,
				})
				return
			} catch (err) {
				// User cancelled or API failed, fall through to clipboard
				if ((err as Error).name === 'AbortError') return
			}
		}

		// Fallback: Copy to clipboard
		try {
			await navigator.clipboard.writeText(shareUrl)
			setCopied(true)
			toast.success('Link copied to clipboard!')
			if (copyTimeoutRef.current) {
				clearTimeout(copyTimeoutRef.current)
			}
			copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000)
		} catch {
			toast.error('Failed to copy link')
		}
	}

	const renderStats = () => {
		if (!profile) return null

		const isVerifiedStat = (label: string) => 
			profile.stats.statsVerified && 
			(label === 'Fulfillment Rate' || label === 'Response Time')

		const stats = [
			{
				label: 'Total Sales',
				numericValue: profile.stats.totalSales,
				type: 'number' as const,
				icon: <ShoppingBag className='h-5 w-5 text-burgundy' />,
			},
			{
				label: 'Average Rating',
				numericValue: profile.stats.averageRating,
				type: 'rating' as const,
				icon: <Star className='h-5 w-5 text-gold fill-gold' />,
			},
			{
				label: 'Fulfillment Rate',
				numericValue: profile.stats.fulfillmentRate,
				type: 'percent' as const,
				icon: <ShieldCheck className='h-5 w-5 text-forest' />,
			},
			{
				label: 'Response Time',
				value: profile.stats.responseTime,
				type: 'string' as const,
				icon: <Clock className='h-5 w-5 text-burgundy' />,
			},
		]

		const containerVariants = {
			hidden: { opacity: 0 },
			visible: {
				opacity: 1,
				transition: { staggerChildren: 0.1 },
			},
		}

		const cardVariants = {
			hidden: { opacity: 0, y: 20, scale: 0.95 },
			visible: {
				opacity: 1,
				y: 0,
				scale: 1,
				transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const },
			},
		}

		return (
			<motion.div
				className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'
				variants={containerVariants}
				initial='hidden'
				animate='visible'
			>
				{stats.map(stat => (
					<motion.div
						key={stat.label}
						variants={cardVariants}
						className='bg-white border border-linen rounded p-4 shadow-literary flex items-center gap-4'
					>
						<div className='p-3 rounded-full bg-parchment'>{stat.icon}</div>
						<div>
							<p className='text-sm text-stone flex items-center gap-1'>
								{stat.label}
								{isVerifiedStat(stat.label) && (
									<span className='text-xs text-forest bg-forest/10 px-1.5 py-0.5 rounded-full font-medium'>
										Verified
									</span>
								)}
							</p>
							<div className='text-2xl font-semibold text-charcoal'>
								{stat.type === 'number' && (
									<AnimatedCounter value={stat.numericValue!} />
								)}
								{stat.type === 'rating' && (
									<AnimatedCounter
										value={stat.numericValue!}
										formatFn={(v) => v.toFixed(1)}
									/>
								)}
								{stat.type === 'percent' && (
									<AnimatedPercent value={stat.numericValue!} decimals={0} />
								)}
								{stat.type === 'string' && stat.value}
							</div>
						</div>
					</motion.div>
				))}
			</motion.div>
		)
	}

	if (isLoading) {
		return (
			<div className='flex items-center justify-center min-h-[60vh]'>
				<LoadingButton text='Loading seller profile...' />
			</div>
		)
	}

	if (!profile) {
		return (
			<div className='min-h-[60vh] flex flex-col items-center justify-center gap-3 text-center px-6'>
				<p className='text-3xl'>📚</p>
				<h2 className='text-xl font-semibold'>Seller profile not found</h2>
				<p className='text-sm text-stone max-w-md'>
					Sorry, we couldn&rsquo;t find the seller you&rsquo;re looking for.
					Please check the link or explore other trusted sellers on Bookverse.
				</p>
				<Link
					href={routes.dashboard}
					className='text-burgundy hover:text-burgundy/80 text-sm font-medium'
				>
					Back to marketplace
				</Link>
			</div>
		)
	}

	return (
		<div className='pb-16'>
			{/* Cover banner - NO IN-PAGE BACK BUTTON - Layout header handles navigation */}
			<div
				className='h-48 sm:h-64 w-full bg-cover bg-center'
				style={{
					backgroundImage: `linear-gradient(180deg, rgba(5,9,30,0.2), rgba(5,9,30,0.7)), url(${coverImage})`,
				}}
			/>

			<div className='max-w-6xl mx-auto px-6 -mt-20 relative z-10'>
				<div className='bg-white rounded shadow-literary-lg border border-linen p-6 sm:p-8'>
					<div className='flex flex-col md:flex-row gap-6'>
						<div className='flex flex-col items-center text-center md:text-left md:items-start'>
							<Image
								src={avatarImage}
								alt={profile.displayName}
								width={140}
								height={140}
								className='w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover'
								priority
							/>
							<div className='flex flex-col gap-2 mt-4'>
								<div className='flex flex-col sm:flex-row sm:items-center gap-2'>
									<h1 className='text-2xl font-bold text-charcoal'>
										{profile.displayName}
									</h1>
									{profile.isProSeller && <ProBadge variant='compact' />}
									{profile.isVerified && (
										<span className='inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-forest/10 text-forest border border-forest/20'>
											<ShieldCheck className='h-3.5 w-3.5' /> Verified
										</span>
									)}
								</div>
								<p className='text-sm text-stone'>@{profile.username}</p>
							</div>
						</div>

						<div className='flex-1 space-y-4'>
							<div className='flex flex-col gap-4 text-sm text-walnut'>
								<p className='leading-relaxed text-base text-walnut'>
									{profile.bio}
								</p>
								<div className='flex flex-wrap gap-4 text-sm text-stone'>
									{profile.location && (
										<span className='inline-flex items-center gap-2'>
											<MapPin className='h-4 w-4 text-burgundy' />{' '}
											{profile.location}
										</span>
									)}
									<span className='inline-flex items-center gap-2'>
										<Clock className='h-4 w-4 text-burgundy' /> Member since{' '}
									</span>
								</div>
							</div>

							{/* Share Button */}
							<div className='flex gap-3 pt-2'>
								<Button
									variant='outline'
									size='sm'
									onClick={handleShare}
									className='gap-2'
								>
									{copied ? (
										<>
											<Check className='h-4 w-4 text-forest' />
											Copied!
										</>
									) : (
										<>
											<Share2 className='h-4 w-4' />
											Share Profile
										</>
									)}
								</Button>
							</div>
						</div>
					</div>

					<div className='mt-8'>{renderStats()}</div>
				</div>
			</div>

			<div className='max-w-6xl mx-auto px-6 mt-10 space-y-6'>
				<div className='bg-white border border-linen rounded shadow-literary'>
					<div className='flex flex-col sm:flex-row items-center justify-between border-b border-linen px-6 py-4 gap-4'>
						{/* Using reusable AnimatedTabs component */}
						<AnimatedTabs
							tabs={[
								{ id: 'listings', label: 'Active Listings' },
								{ id: 'reviews', label: 'Reviews' },
							]}
							activeTab={activeTab}
							onTabChange={(id) => setActiveTab(id as 'listings' | 'reviews')}
							layoutId='seller-tab-indicator'
							ariaLabel='Seller content tabs'
						/>
						<div className='flex items-center gap-3 text-sm text-stone'>
							{activeTab === 'listings' && (
								<span>{listings.length} active listings</span>
							)}
							{activeTab === 'reviews' && reviewStats && (
								<div className='flex items-center gap-2'>
									<span className='font-semibold text-charcoal text-base'>
										{reviewStats.averageRating.toFixed(1)}
									</span>
									<Star className='h-4 w-4 text-gold fill-gold' />
									<span className='text-stone'>
										({reviewStats.totalReviews} reviews)
									</span>
								</div>
							)}
						</div>
					</div>

					<div className='p-6'>
						{activeTab === 'listings' && (
							<div
								id='listings-panel'
								role='tabpanel'
								aria-labelledby='listings-tab'
							>
								{isListingsLoading ? (
									<div className='flex items-center justify-center py-20'>
										<LoadingButton text='Fetching listings...' />
									</div>
								) : listings.length ? (
									<>
										{/* Listing cards */}
										<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
											{listings.map(listing => (
												<Link
													key={listing.id}
													href={`/listings/${listing.id}`}
													className='border border-linen rounded overflow-hidden shadow-literary hover:shadow-literary-lg transition-all group'
												>
													<div className='relative h-48 bg-parchment'>
														<Image
															src={listing.image || DEFAULT_BOOK_COVER}
															alt={listing.title}
															fill
															className='object-cover'
															sizes='(max-width: 768px) 50vw, 33vw'
															onError={(e) => { e.currentTarget.src = DEFAULT_BOOK_COVER }}
														/>
													</div>
													<div className='p-4 space-y-2'>
														<p className='text-sm font-semibold text-charcoal line-clamp-2'>
															{listing.title}
														</p>
														<p className='text-2xl font-bold text-charcoal'>
															{formatCurrency(listing.price)}
														</p>
														<div className='flex items-center justify-between text-xs text-stone'>
															<span>{listing.condition.replace('_', ' ')}</span>
															<span>{listing.category}</span>
														</div>
													</div>
												</Link>
											))}
										</div>
									</>
								) : (
									<div className='text-center py-16 text-sm text-stone'>
										This seller has no active listings yet.
									</div>
								)}
							</div>
						)}

						{activeTab === 'reviews' && (
							<div
								id='reviews-panel'
								role='tabpanel'
								aria-labelledby='reviews-tab'
							>
								{isReviewsLoading ? (
									<div className='flex items-center justify-center py-20'>
										<LoadingButton text='Fetching reviews...' />
									</div>
								) : reviews.length ? (
									<div className='space-y-6'>
										{reviews.map(review => (
											<div
												key={review.id}
												className='border-b border-linen pb-6 last:border-0'
											>
												<div className='flex items-center gap-4'>
													<div className='w-12 h-12 rounded-full bg-linen flex items-center justify-center font-semibold text-walnut'>
														{review.reviewerName.charAt(0)}
													</div>
													<div className='flex-1'>
														<p className='font-semibold text-charcoal'>
															{review.reviewerName}
														</p>
														<div className='flex items-center gap-2 text-sm text-stone'>
															<div className='flex items-center gap-1 text-gold'>
																{Array.from({ length: 5 }).map((_, index) => (
																	<Star
																		key={index}
																		size={14}
																		className={cn(
																			'fill-current',
																			index < review.rating
																				? 'text-gold'
																				: 'text-stone/30',
																		)}
																	/>
																))}
															</div>
															<span>
																{new Date(
																	review.createdAt,
																).toLocaleDateString()}
															</span>
														</div>
													</div>
												</div>
												<p className='mt-4 text-walnut leading-relaxed'>
													{review.comment}
												</p>
												{review.verifiedPurchase && (
													<span className='inline-flex items-center gap-1 text-xs font-semibold text-forest bg-forest/10 border border-forest/20 px-3 py-1 rounded-full mt-3'>
														<ShieldCheck className='h-3.5 w-3.5' /> Verified
														purchase
													</span>
												)}
											</div>
										))}
									</div>
								) : (
									<div className='text-center py-16 text-sm text-stone'>
										No reviews yet. Buyers will see reviews here after
										purchases.
									</div>
								)}
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	)
}

export default SellerProfileClient
