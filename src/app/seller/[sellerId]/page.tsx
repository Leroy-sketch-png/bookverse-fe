'use client'

import { use } from 'react'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
	MapPin,
	ShieldCheck,
	Star,
	ShoppingBag,
	MessageCircle,
	Clock,
} from 'lucide-react'
import {
	useGetSellerProfile,
	useGetSellerProfileListings,
	useGetSellerProfileReviews,
} from '@/hooks/use-seller'
import routes from '@/configs/routes'
import { Button } from '@/components/ui/button'
import { LoadingButton } from '@/components/ui/loading-button'
import { cn, formatCurrency } from '@/lib/utils'

interface SellerProfilePageProps {
	params: Promise<{ sellerId: string }>
}

const SellerProfilePage = ({ params }: SellerProfilePageProps) => {
	const { sellerId } = use(params)
	const [activeTab, setActiveTab] = useState<'listings' | 'reviews'>('listings')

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

	const coverImage = profile?.coverImageUrl || '/images/stack-of-books.svg'
	const avatarImage = profile?.avatarUrl || '/images/logo.png'

	const renderStats = () => {
		if (!profile) return null

		const stats = [
			{
				label: 'Total Sales',
				value: profile.stats.totalSales.toLocaleString(),
				icon: <ShoppingBag className='h-5 w-5 text-sky-500' />,
			},
			{
				label: 'Average Rating',
				value: profile.stats.averageRating.toFixed(1),
				icon: <Star className='h-5 w-5 text-yellow-500' />,
			},
			{
				label: 'Fulfillment Rate',
				value: `${profile.stats.fulfillmentRate}%`,
				icon: <ShieldCheck className='h-5 w-5 text-emerald-500' />,
			},
			{
				label: 'Response Time',
				value: profile.stats.responseTime,
				icon: <Clock className='h-5 w-5 text-purple-500' />,
			},
		]

		return (
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
				{stats.map(stat => (
					<div
						key={stat.label}
						className='bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex items-center gap-4'
					>
						<div className='p-3 rounded-full bg-slate-50'>{stat.icon}</div>
						<div>
							<p className='text-sm text-gray-500'>{stat.label}</p>
							<p className='text-2xl font-semibold text-slate-900'>
								{stat.value}
							</p>
						</div>
					</div>
				))}
			</div>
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
				<p className='text-sm text-gray-500 max-w-md'>
					Sorry, we couldn&rsquo;t find the seller you&rsquo;re looking for.
					Please check the link or explore other trusted sellers on Bookverse.
				</p>
				<Link
					href={routes.dashboard}
					className='text-sky-500 hover:text-sky-600 text-sm font-medium'
				>
					Back to marketplace
				</Link>
			</div>
		)
	}

	return (
		<div className='pb-16'>
			{/* Cover banner - h-48 matches team's standard for hero images */}
			<div
				className='h-48 sm:h-64 w-full bg-cover bg-center'
				style={{
					backgroundImage: `linear-gradient(180deg, rgba(5,9,30,0.2), rgba(5,9,30,0.7)), url(${coverImage})`,
				}}
			/>

			<div className='max-w-6xl mx-auto px-6 -mt-20 relative z-10'>
				<div className='bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8'>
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
									<h1 className='text-2xl font-bold text-slate-900'>
										{profile.displayName}
									</h1>
									{profile.isProSeller && (
										<span className='inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-600 border border-amber-100'>
											<ShieldCheck className='h-3.5 w-3.5' /> PRO Seller
										</span>
									)}
									{profile.isVerified && (
										<span className='inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100'>
											<ShieldCheck className='h-3.5 w-3.5' /> Verified
										</span>
									)}
								</div>
								<p className='text-sm text-gray-500'>@{profile.username}</p>
							</div>
						</div>

						<div className='flex-1 space-y-4'>
							<div className='flex flex-col gap-4 text-sm text-gray-600'>
								<p className='leading-relaxed text-base text-slate-700'>
									{profile.bio}
								</p>
								<div className='flex flex-wrap gap-4 text-sm text-gray-500'>
									{profile.location && (
										<span className='inline-flex items-center gap-2'>
											<MapPin className='h-4 w-4 text-sky-500' />{' '}
											{profile.location}
										</span>
									)}
									<span className='inline-flex items-center gap-2'>
										<Clock className='h-4 w-4 text-purple-500' /> Member since{' '}
										{profile.memberSince}
									</span>
								</div>
							</div>

							<div className='flex flex-col sm:flex-row gap-2'>
								<Button size='lg' className='flex-1'>
									<MessageCircle className='h-4 w-4 mr-2' /> Contact Seller
								</Button>
								<Button size='lg' variant='outline' className='flex-1'>
									<ShoppingBag className='h-4 w-4 mr-2' /> Follow Shop
								</Button>
							</div>
						</div>
					</div>

					<div className='mt-8'>{renderStats()}</div>
				</div>
			</div>

			<div className='max-w-6xl mx-auto px-6 mt-10 space-y-6'>
				<div className='bg-white border border-gray-100 rounded-2xl shadow-sm'>
					<div className='flex flex-col sm:flex-row items-center justify-between border-b border-gray-100 px-6 py-4 gap-4'>
						<div className='flex gap-6 text-sm font-semibold'>
							<button
								onClick={() => setActiveTab('listings')}
								className={cn(
									'pb-2 border-b-2 transition-colors',
									activeTab === 'listings'
										? 'text-sky-500 border-sky-500'
										: 'text-gray-500 border-transparent hover:text-slate-700',
								)}
							>
								Active Listings
							</button>
							<button
								onClick={() => setActiveTab('reviews')}
								className={cn(
									'pb-2 border-b-2 transition-colors',
									activeTab === 'reviews'
										? 'text-sky-500 border-sky-500'
										: 'text-gray-500 border-transparent hover:text-slate-700',
								)}
							>
								Reviews
							</button>
						</div>
						<div className='flex items-center gap-3 text-sm text-gray-500'>
							{activeTab === 'listings' && (
								<span>{listings.length} active listings</span>
							)}
							{activeTab === 'reviews' && reviewStats && (
								<div className='flex items-center gap-2'>
									<span className='font-semibold text-slate-900 text-base'>
										{reviewStats.averageRating.toFixed(1)}
									</span>
									<Star className='h-4 w-4 text-yellow-400 fill-yellow-400' />
									<span className='text-gray-500'>
										({reviewStats.totalReviews} reviews)
									</span>
								</div>
							)}
						</div>
					</div>

					<div className='p-6'>
						{activeTab === 'listings' && (
							<div>
								{isListingsLoading ? (
									<div className='flex items-center justify-center py-20'>
										<LoadingButton text='Fetching listings...' />
									</div>
								) : listings.length ? (
									<>
										{/* Listing cards - h-48 matches team's standard for product images */}
										<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
											{listings.map(listing => (
												<Link
													key={listing.id}
													href={`/books/${listing.id}`}
													className='border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group'
												>
													<div className='relative h-48 bg-slate-50'>
														<Image
															src={listing.image || '/images/logo.png'}
															alt={listing.title}
															fill
															className='object-cover'
															sizes='(max-width: 768px) 50vw, 33vw'
														/>
													</div>
													<div className='p-4 space-y-2'>
														<p className='text-sm font-semibold text-slate-900 line-clamp-2'>
															{listing.title}
														</p>
														<p className='text-2xl font-bold text-slate-900'>
														{formatCurrency(listing.price)}
														</p>
														<div className='flex items-center justify-between text-xs text-gray-500'>
															<span>{listing.condition}</span>
															<span>{listing.category}</span>
														</div>
													</div>
												</Link>
											))}
										</div>
									</>
								) : (
									<div className='text-center py-16 text-sm text-gray-500'>
										This seller has no active listings yet.
									</div>
								)}
							</div>
						)}

						{activeTab === 'reviews' && (
							<div>
								{isReviewsLoading ? (
									<div className='flex items-center justify-center py-20'>
										<LoadingButton text='Fetching reviews...' />
									</div>
								) : reviews.length ? (
									<div className='space-y-6'>
										{reviews.map(review => (
											<div
												key={review.id}
												className='border-b border-gray-100 pb-6 last:border-0'
											>
												<div className='flex items-center gap-4'>
													<div className='w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-semibold text-slate-600'>
														{review.reviewerName.charAt(0)}
													</div>
													<div className='flex-1'>
														<p className='font-semibold text-slate-900'>
															{review.reviewerName}
														</p>
														<div className='flex items-center gap-2 text-sm text-gray-500'>
															<div className='flex items-center gap-1 text-yellow-500'>
																{Array.from({ length: 5 }).map((_, index) => (
																	<Star
																		key={index}
																		size={14}
																		className={cn(
																			'fill-current',
																			index < review.rating
																				? 'text-yellow-400'
																				: 'text-slate-200',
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
												<p className='mt-4 text-slate-700 leading-relaxed'>
													{review.comment}
												</p>
												{review.verifiedPurchase && (
													<span className='inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full mt-3'>
														<ShieldCheck className='h-3.5 w-3.5' /> Verified
														purchase
													</span>
												)}
											</div>
										))}
									</div>
								) : (
									<div className='text-center py-16 text-sm text-gray-500'>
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

export default SellerProfilePage
