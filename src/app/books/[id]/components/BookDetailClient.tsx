'use client'

import RecentlyViewedBooks from '@/components/RecentlyViewedBooks'
import RecommendedBooks from '@/app/books/[id]/components/RecommendedBooks'
import routes from '@/configs/routes'
import { useAddToCart } from '@/hooks/use-cart'
import { useListing } from '@/hooks/use-listing'
import { useRecommendedBooks } from '@/hooks/use-recommend-books'
import { useGetListingRatingStats } from '@/hooks/use-reviews'
import { useWishlistStatus, useToggleWishlist } from '@/hooks/use-wishlist'
import { ImageLightbox } from '@/components/ImageLightbox'
import { AuthRequiredModal } from '@/components/modals/AuthRequiredModal'
import { ReportListingModal } from '@/components/modals/ReportListingModal'
import { formatCurrency } from '@/lib/utils'
import { getListingCover, DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'
import { ArrowLeft, ChevronRight, Crown, Flag, Heart, Loader2, ShoppingCart, Star, Store } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { notFound } from 'next/navigation'
import { useState, useEffect } from 'react'
import BookReviews from './BookReviews'
import { useAuthStore } from '@/store'
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore'

interface BookDetailClientProps {
	id: string
}

const BookDetailClient = ({ id }: BookDetailClientProps) => {
	const listingId = Number(id)
	const router = useRouter()
	const pathname = usePathname()
	const { isLoggedIn } = useAuthStore()
	
	const [quantity, setQuantity] = useState(1)
	const [activeTab, setActiveTab] = useState<'description' | 'reviews'>(
		'description',
	)
	const [authModalOpen, setAuthModalOpen] = useState(false)
	const [authModalAction, setAuthModalAction] = useState<'cart' | 'wishlist'>('cart')
	const [reportModalOpen, setReportModalOpen] = useState(false)
	const [imgError, setImgError] = useState(false)

	const { listings: recommendedListings, loading: recommendedLoading } = useRecommendedBooks(true)
	const { data: listing, isLoading, isError } = useListing(id)
	const { data: reviewStats } = useGetListingRatingStats(listingId)
	const addToCart = useAddToCart()
	
	// Wishlist state
	const { data: wishlistStatus } = useWishlistStatus(listingId)
	const { toggle: toggleWishlist, isPending: isWishlistPending } = useToggleWishlist()
	const isInWishlist = wishlistStatus?.isWishlisted ?? false

	// Track recently viewed
	const addToRecentlyViewed = useRecentlyViewedStore((state) => state.addBook)
	
	useEffect(() => {
		if (listing) {
			addToRecentlyViewed({
				id: listing.book.id,
				listingId: listing.id,
				title: listing.book.title,
				author: (listing.book.authors || []).map((a) => a.name).join(', '),
				imageUrl: listing.book.coverImage,
				price: listing.finalPrice,
			})
		}
	}, [listing, addToRecentlyViewed])

	const handleAddToCart = () => {
		if (!listing) return
		
		// Check auth before adding to cart
		if (!isLoggedIn) {
			setAuthModalAction('cart')
			setAuthModalOpen(true)
			return
		}
		
		addToCart.mutate({ listingId: listing.id, quantity })
	}

	const handleBuyNow = () => {
		if (!listing) return
		
		// Check auth before buying
		if (!isLoggedIn) {
			setAuthModalAction('cart')
			setAuthModalOpen(true)
			return
		}
		
		// Add to cart then navigate to checkout
		addToCart.mutate(
			{ listingId: listing.id, quantity },
			{
				onSuccess: () => {
					router.push('/home/checkout/shipping')
				},
			}
		)
	}
	
	const handleWishlistToggle = () => {
		if (!listing) return
		
		// Check auth before wishlist action
		if (!isLoggedIn) {
			setAuthModalAction('wishlist')
			setAuthModalOpen(true)
			return
		}
		
		toggleWishlist(listing.id, isInWishlist)
	}

	// Loading state
	if (isLoading) {
		return (
			<div className='min-h-screen bg-slate-50 flex items-center justify-center'>
				<div className='flex flex-col items-center gap-4'>
					<Loader2 className='w-8 h-8 animate-spin text-slate-500' />
					<p className='text-slate-500'>Loading book details...</p>
				</div>
			</div>
		)
	}

	// Error or not found
	if (isError || !listing) return notFound()

	// Check for discount: originalPrice exists and is greater than finalPrice
	const hasDiscount = listing.originalPrice && listing.originalPrice > listing.finalPrice
	const discountPercent = hasDiscount 
		? Math.round(((listing.originalPrice! - listing.finalPrice) / listing.originalPrice!) * 100)
		: 0

	// Cover image with fallback
	const coverImage = imgError
		? DEFAULT_BOOK_COVER
		: getListingCover(listing.photos, listing.book.coverImage, listing.book.title)

	return (
		<div className='min-h-screen bg-slate-50'>
			<div className='mx-auto max-w-7xl px-4 sm:px-8 py-10'>
				{/* P2 #23: Breadcrumb navigation */}
				<nav className='flex items-center gap-2 text-sm text-slate-500 mb-6'>
					<Link href={routes.dashboard} className='hover:text-slate-900 hover:underline'>
						Shop
					</Link>
					{listing.category && (
						<>
							<ChevronRight className='w-4 h-4' />
							<Link 
								href={`${routes.search}?category=${listing.category.slug}`} 
								className='hover:text-slate-900 hover:underline'
							>
								{listing.category.name}
							</Link>
						</>
					)}
					<ChevronRight className='w-4 h-4' />
					<span className='text-slate-700 font-medium truncate max-w-[200px]' title={listing.book.title}>
						{listing.book.title}
					</span>
				</nav>

				{/* BACK */}
				<Link
					href={routes.dashboard}
					className='inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-8'
				>
					<ArrowLeft className='w-4 h-4' />
					Back to shop
				</Link>

				{/* ================= TOP ================= */}
				<div className='grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12'>
					{/* COVER */}
					<div className='flex justify-center self-start'>
						<ImageLightbox src={coverImage} alt={listing.book.title}>
							<Image
								src={coverImage}
								alt={listing.book.title}
								width={380}
								height={560}
								className='rounded-3xl shadow-xl object-cover'
								priority
								onError={() => setImgError(true)}
							/>
						</ImageLightbox>
					</div>

					{/* INFO */}
					<div className='space-y-8'>
						{/* MAIN INFO */}
						<div className='rounded-3xl bg-white p-8 shadow-sm space-y-6'>
							{/* TITLE */}
							<div className='flex justify-between items-start gap-4'>
								<div>
									<h1 className='text-3xl font-bold leading-tight'>
										{listing.book.title}
									</h1>
									{listing.book.authors && listing.book.authors.length > 0 && (
										<p className='text-gray-500 italic mt-1'>
											by{' '}
											{listing.book.authors.map((a, idx) => (
												<span key={a.id}>
													{idx > 0 && ', '}
													<Link
														href={routes.authors.detail(a.id)}
														className='text-primary hover:underline'
													>
														{a.name}
													</Link>
												</span>
											))}
										</p>
									)}
								</div>

								<button
									onClick={handleWishlistToggle}
									disabled={isWishlistPending}
									className={`p-2 rounded-full border transition-colors ${
										isInWishlist
											? 'bg-red-50 border-red-200 hover:bg-red-100'
											: 'hover:bg-slate-100'
									} ${isWishlistPending ? 'opacity-50 cursor-not-allowed' : ''}`}
									title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
								>
									<Heart
										className={`w-5 h-5 transition-colors ${
											isInWishlist ? 'fill-red-500 text-red-500' : 'text-red-500'
										}`}
									/>
								</button>
							</div>

							{/* CATEGORY */}
							<div className='flex flex-wrap gap-2 text-sm'>
								<span
									className='rounded-full bg-slate-100 px-3 py-1'
								>
									📚 {listing.category?.name ?? 'Uncategorized'}
								</span>

								{reviewStats?.totalReviews ? (
									<span className='flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-1 font-semibold text-yellow-600'>
										<Star className='w-4 h-4 fill-yellow-400' />
										{reviewStats.averageRating.toFixed(1)}
										<span className='text-yellow-500'>
											({reviewStats.totalReviews})
										</span>
									</span>
								) : (
									<span className='rounded-full bg-slate-100 px-3 py-1 text-gray-500'>
										No reviews yet
									</span>
								)}
							</div>

							{/* PRICE */}
							<div className='flex items-end gap-3'>
								<p className='text-3xl font-bold text-red-500'>
									{formatCurrency(listing.finalPrice)}
								</p>

								{hasDiscount && (
									<>
										<p className='line-through text-gray-400'>
											{formatCurrency(listing.originalPrice!)}
										</p>

										<span className='rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-600'>
											-{discountPercent}%
										</span>
									</>
								)}
							</div>

							{/* CTA */}
							<div className='space-y-4 pt-2'>
								{/* Stock indicator */}
								{listing.quantity <= 5 && listing.quantity > 0 && (
									<p className='text-sm text-amber-600 font-medium'>
										⚠️ Only {listing.quantity} left in stock
									</p>
								)}
								{listing.quantity === 0 && (
									<p className='text-sm text-red-600 font-medium'>
										❌ Out of stock
									</p>
								)}
								
								<div className='flex items-center gap-4'>
									<div className='flex items-center border rounded-full overflow-hidden'>
										<button
											onClick={() => setQuantity(q => Math.max(1, q - 1))}
											className='px-4 py-2 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed'
											disabled={quantity <= 1}
										>
											-
										</button>
										<span className='px-4 font-semibold'>{quantity}</span>
										<button
											onClick={() => setQuantity(q => Math.min(listing.quantity, q + 1))}
											className='px-4 py-2 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed'
											disabled={quantity >= listing.quantity}
										>
											+
										</button>
									</div>

									<button
										onClick={handleAddToCart}
										disabled={addToCart.isPending || listing.quantity === 0}
										className='flex-1 rounded-full bg-slate-900 text-white py-3 font-semibold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
									>
										{addToCart.isPending ? (
											<Loader2 className='w-5 h-5 animate-spin' />
										) : (
											<>
												<ShoppingCart className='w-5 h-5' />
												Add to Cart
											</>
										)}
									</button>
								</div>

								<button
									onClick={handleBuyNow}
									disabled={addToCart.isPending || listing.quantity === 0}
									className='w-full rounded-full bg-sky-500 text-white py-3 font-semibold hover:bg-sky-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
								>
									{addToCart.isPending ? (
										<Loader2 className='w-5 h-5 animate-spin' />
									) : (
										'Buy Now'
									)}
								</button>
							</div>
						</div>

						{/* ================= SELLER ================= */}
						<div className='rounded-3xl bg-white p-6 shadow-sm border'>
							<p className='text-sm text-gray-500 mb-4 flex items-center gap-2'>
								<Store className='w-4 h-4' />
								Sold by
							</p>

							<div className='flex items-center justify-between gap-6'>
								<div className='flex items-center gap-4'>
									<Image
										src={listing.seller.avatar ?? '/images/avatar-placeholder.svg'}
										alt={listing.seller.name}
										width={56}
										height={56}
										className='rounded-full object-cover'
									/>

									<div>
										<Link
											href={routes.seller.publicProfile(listing.seller.id.toString())}
											className='font-semibold hover:text-sky-600 flex items-center gap-1'
										>
											{listing.seller.name}
											{listing.seller.isPro && (
												<Crown className='w-4 h-4 text-yellow-500' />
											)}
										</Link>

										<p className='text-xs text-gray-500'>
											{listing.seller.totalSales?.toLocaleString() ?? 0} sales · ⭐{' '}
											{listing.seller.rating?.toFixed(1) ?? 'N/A'}
										</p>

										{listing.seller.responseTime && (
											<p className='text-xs text-gray-400'>
												Response time: {listing.seller.responseTime}
											</p>
										)}
									</div>
								</div>

								<div className='flex gap-2'>
									<Link
										href={routes.seller.publicProfile(listing.seller.id.toString())}
										className='rounded-full border px-4 py-1.5 text-sm font-semibold hover:bg-slate-50'
									>
										View shop
									</Link>
									<button
										onClick={() => {
											if (!isLoggedIn) {
												setAuthModalAction('cart') // Reuse for report action
												setAuthModalOpen(true)
												return
											}
											setReportModalOpen(true)
										}}
										className='rounded-full border border-red-200 text-red-600 px-3 py-1.5 text-sm font-medium hover:bg-red-50 flex items-center gap-1.5'
										title='Report this listing'
									>
										<Flag className='w-3.5 h-3.5' />
										Report
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* ================= TABS ================= */}
				<div className='mt-20 rounded-3xl bg-white p-8 shadow-sm'>
					<div className='flex gap-10 border-b font-semibold'>
						{['description', 'reviews'].map(tab => (
							<button
								key={tab}
								onClick={() => setActiveTab(tab as any)}
								className={`pb-3 capitalize transition ${
									activeTab === tab
										? 'border-b-2 border-sky-500 text-sky-500'
										: 'text-gray-500 hover:text-gray-700'
								}`}
							>
								{tab}
							</button>
						))}
					</div>

					<div className='mt-6'>
						{activeTab === 'description' && (
							<div className='space-y-8'>
								{/* Famous Opening Line */}
								{listing.book.firstLine && (
									<blockquote className='relative border-l-4 border-sky-300 pl-6 py-2 bg-sky-50/50 rounded-r-lg'>
										<p className='text-lg italic text-gray-700'>
											&ldquo;{listing.book.firstLine}&rdquo;
										</p>
										<cite className='text-sm text-gray-500 mt-2 block'>
											— Opening line
										</cite>
									</blockquote>
								)}

								{/* Description */}
								<div>
									<p className='text-gray-700 leading-relaxed max-w-3xl'>
										{listing.book.description || 'No description available.'}
									</p>
								</div>

								{/* Tags */}
								{listing.book.tags && listing.book.tags.length > 0 && (
									<div>
										<h3 className='text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3'>
											Tags
										</h3>
										<div className='flex flex-wrap gap-2'>
											{listing.book.tags.map((tag, idx) => (
												<span
													key={idx}
													className='rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 hover:bg-slate-200 transition-colors'
												>
													{tag}
												</span>
											))}
										</div>
									</div>
								)}

								{/* Discovery Grid: Places, People, Times */}
								{(listing.book.subjectPlaces?.length ||
									listing.book.subjectPeople?.length ||
									listing.book.subjectTimes?.length) && (
									<div className='grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t'>
										{/* Places */}
										{listing.book.subjectPlaces && listing.book.subjectPlaces.length > 0 && (
											<div>
												<h3 className='text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2'>
													📍 Places
												</h3>
												<ul className='space-y-1'>
													{listing.book.subjectPlaces.slice(0, 5).map((place, idx) => (
														<li key={idx} className='text-gray-600 text-sm'>
															{place}
														</li>
													))}
												</ul>
											</div>
										)}

										{/* Characters */}
										{listing.book.subjectPeople && listing.book.subjectPeople.length > 0 && (
											<div>
												<h3 className='text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2'>
													👥 Characters
												</h3>
												<ul className='space-y-1'>
													{listing.book.subjectPeople.slice(0, 5).map((person, idx) => (
														<li key={idx} className='text-gray-600 text-sm'>
															{person}
														</li>
													))}
												</ul>
											</div>
										)}

										{/* Time Periods */}
										{listing.book.subjectTimes && listing.book.subjectTimes.length > 0 && (
											<div>
												<h3 className='text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2'>
													🕐 Time Period
												</h3>
												<ul className='space-y-1'>
													{listing.book.subjectTimes.slice(0, 5).map((time, idx) => (
														<li key={idx} className='text-gray-600 text-sm'>
															{time}
														</li>
													))}
												</ul>
											</div>
										)}
									</div>
								)}

								{/* External Links */}
								{listing.book.externalLinks && listing.book.externalLinks.length > 0 && (
									<div className='pt-4 border-t'>
										<h3 className='text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3'>
											Learn More
										</h3>
										<div className='flex flex-wrap gap-3'>
											{listing.book.externalLinks.map((link, idx) => (
												<a
													key={idx}
													href={link.url}
													target='_blank'
													rel='noopener noreferrer'
													className='inline-flex items-center gap-1.5 text-sm text-sky-600 hover:text-sky-700 hover:underline'
												>
													🔗 {link.title}
												</a>
											))}
										</div>
									</div>
								)}
							</div>
						)}
						{activeTab === 'reviews' && listing && (
							<BookReviews listingId={listingId} sellerId={listing.seller.id} />
						)}
					</div>
				</div>

				<RecommendedBooks listings={recommendedListings} loading={recommendedLoading} />

				{/* Recently Viewed Section */}
				<div className='mt-12'>
					<RecentlyViewedBooks excludeListingId={listingId} maxItems={6} />
				</div>
			</div>
			
			{/* Auth Required Modal for guests */}
			<AuthRequiredModal
				open={authModalOpen}
				onOpenChange={setAuthModalOpen}
				action={authModalAction}
				returnTo={pathname}
			/>
			
			{/* Report Listing Modal */}
			{listing && (
				<ReportListingModal
					open={reportModalOpen}
					onOpenChange={setReportModalOpen}
					listingId={listing.id}
					listingTitle={listing.book.title}
				/>
			)}
		</div>
	)
}

export default BookDetailClient
