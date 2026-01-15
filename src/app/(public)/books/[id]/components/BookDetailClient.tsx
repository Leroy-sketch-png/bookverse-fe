'use client'

import RecentlyViewedBooks from '@/components/RecentlyViewedBooks'
import RecommendedBooks from '@/app/(public)/books/[id]/components/RecommendedBooks'
import routes from '@/configs/routes'
import { useAddToCart } from '@/hooks/use-cart'
import { useBookDetail } from '@/hooks/use-books'
import { useRecommendedBooks } from '@/hooks/use-recommend-books'
import { ImageLightbox } from '@/components/ImageLightbox'
import { AuthRequiredModal } from '@/components/modals/AuthRequiredModal'
import { ReportListingModal } from '@/components/modals/ReportListingModal'
import { formatCurrency } from '@/lib/utils'
import { DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'
import {
	ArrowLeft,
	ArrowUpDown,
	ChevronRight,
	Crown,
	Flag,
	Loader2,
	ShoppingCart,
	Star,
	Store,
	Users,
	Check,
	Package,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { notFound } from 'next/navigation'
import { useState, useEffect, useMemo } from 'react'
import { useAuthStore } from '@/store'
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore'
import { ListingPreview } from '@/lib/@types/listing.type'

type SortOption = 'price-asc' | 'price-desc' | 'condition' | 'rating'

interface BookDetailClientProps {
	id: string
}

const conditionLabels: Record<string, { label: string; color: string }> = {
	NEW: { label: 'New', color: 'bg-green-100 text-green-700' },
	LIKE_NEW: { label: 'Like New', color: 'bg-emerald-100 text-emerald-700' },
	GOOD: { label: 'Good', color: 'bg-yellow-100 text-yellow-700' },
	ACCEPTABLE: { label: 'Acceptable', color: 'bg-orange-100 text-orange-700' },
}

const BookDetailClient = ({ id }: BookDetailClientProps) => {
	const bookId = Number(id)
	const router = useRouter()
	const pathname = usePathname()
	const { isLoggedIn } = useAuthStore()

	const [activeTab, setActiveTab] = useState<'description' | 'sellers'>('sellers')
	const [authModalOpen, setAuthModalOpen] = useState(false)
	const [authModalAction, setAuthModalAction] = useState<'cart' | 'wishlist'>('cart')
	const [reportModalOpen, setReportModalOpen] = useState(false)
	const [reportListingId, setReportListingId] = useState<number | null>(null)
	const [reportListingTitle, setReportListingTitle] = useState('')
	const [imgError, setImgError] = useState(false)
	const [addingListingId, setAddingListingId] = useState<number | null>(null)
	const [sortBy, setSortBy] = useState<SortOption>('price-asc')
	const [conditionFilter, setConditionFilter] = useState<string | null>(null)

	const { listings: recommendedListings, loading: recommendedLoading } = useRecommendedBooks(true)
	const { data: book, isLoading, isError } = useBookDetail(bookId)
	const addToCart = useAddToCart()

	// Condition ranking for sorting (NEW = 0, best condition)
	const conditionRank: Record<string, number> = {
		NEW: 0,
		LIKE_NEW: 1,
		GOOD: 2,
		ACCEPTABLE: 3,
	}

	// Sort and filter listings
	const sortedListings = useMemo(() => {
		if (!book?.listings) return []

		let listings = [...book.listings]

		// Filter by condition
		if (conditionFilter) {
			listings = listings.filter((l) => l.condition === conditionFilter)
		}

		// Sort
		switch (sortBy) {
			case 'price-asc':
				listings.sort((a, b) => a.finalPrice - b.finalPrice)
				break
			case 'price-desc':
				listings.sort((a, b) => b.finalPrice - a.finalPrice)
				break
			case 'condition':
				listings.sort(
					(a, b) =>
						(conditionRank[a.condition] ?? 99) - (conditionRank[b.condition] ?? 99)
				)
				break
			case 'rating':
				listings.sort((a, b) => (b.seller.rating ?? 0) - (a.seller.rating ?? 0))
				break
		}

		return listings
	}, [book?.listings, sortBy, conditionFilter])

	// Track recently viewed
	const addToRecentlyViewed = useRecentlyViewedStore((state) => state.addBook)

	useEffect(() => {
		if (book && book.listings && book.listings.length > 0) {
			const lowestListing = book.listings[0] // Already sorted by price
			addToRecentlyViewed({
				id: book.id,
				listingId: lowestListing.id,
				title: book.title,
				author: (book.authors || []).map((a) => a.name).join(', '),
				imageUrl: book.coverImageUrl ?? null,
				price: lowestListing.finalPrice,
			})
		}
	}, [book, addToRecentlyViewed])

	const handleAddToCart = (listing: ListingPreview) => {
		if (!isLoggedIn) {
			setAuthModalAction('cart')
			setAuthModalOpen(true)
			return
		}

		setAddingListingId(listing.id)
		addToCart.mutate(
			{ listingId: listing.id, quantity: 1 },
			{
				onSettled: () => setAddingListingId(null),
			}
		)
	}

	const handleBuyNow = (listing: ListingPreview) => {
		if (!isLoggedIn) {
			setAuthModalAction('cart')
			setAuthModalOpen(true)
			return
		}

		setAddingListingId(listing.id)
		addToCart.mutate(
			{ listingId: listing.id, quantity: 1 },
			{
				onSuccess: () => router.push('/home/checkout/shipping'),
				onSettled: () => setAddingListingId(null),
			}
		)
	}

	const handleReport = (listing: ListingPreview) => {
		if (!isLoggedIn) {
			setAuthModalAction('cart')
			setAuthModalOpen(true)
			return
		}
		setReportListingId(listing.id)
		setReportListingTitle(book?.title || 'Listing')
		setReportModalOpen(true)
	}

	// Loading state
	if (isLoading) {
		return (
			<div className='min-h-screen bg-parchment flex items-center justify-center'>
				<div className='flex flex-col items-center gap-4'>
					<Loader2 className='w-8 h-8 animate-spin text-stone' />
					<p className='text-stone'>Loading book details...</p>
				</div>
			</div>
		)
	}

	// Error or not found
	if (isError || !book) return notFound()

	// Cover image with fallback
	const coverImage = imgError ? DEFAULT_BOOK_COVER : book.coverImageUrl || DEFAULT_BOOK_COVER

	// Price range display
	const hasPriceRange = book.priceRange && book.priceRange.min !== book.priceRange.max
	const hasListings = book.listings && book.listings.length > 0

	return (
		<div className='min-h-screen bg-parchment'>
			<div className='mx-auto max-w-7xl px-4 sm:px-8 py-10'>
				{/* Breadcrumb navigation */}
				<nav className='flex items-center gap-2 text-sm text-stone mb-6'>
					<Link href={routes.dashboard} className='hover:text-charcoal hover:underline'>
						Shop
					</Link>
					{book.categories && book.categories.length > 0 && (
						<>
							<ChevronRight className='w-4 h-4' />
							<Link
								href={`${routes.search}?category=${book.categories[0].slug || book.categories[0].name.toLowerCase()}`}
								className='hover:text-charcoal hover:underline'
							>
								{book.categories[0].name}
							</Link>
						</>
					)}
					<ChevronRight className='w-4 h-4' />
					<span className='text-walnut font-medium truncate max-w-[200px]' title={book.title}>
						{book.title}
					</span>
				</nav>

				{/* BACK */}
				<Link
					href={routes.dashboard}
					className='inline-flex items-center gap-2 text-walnut hover:text-charcoal mb-8'
				>
					<ArrowLeft className='w-4 h-4' />
					Back to shop
				</Link>

				{/* ================= TOP SECTION ================= */}
				<div className='grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12'>
					{/* COVER */}
					<div className='flex justify-center self-start'>
						<ImageLightbox src={coverImage} alt={book.title}>
							<Image
								src={coverImage}
								alt={book.title}
								width={380}
								height={560}
								className='rounded shadow-literary-lg object-cover'
								priority
								onError={() => setImgError(true)}
							/>
						</ImageLightbox>
					</div>

					{/* BOOK INFO */}
					<div className='space-y-8'>
						<div className='rounded bg-white p-8 shadow-literary space-y-6'>
							{/* TITLE & AUTHORS */}
							<div>
								<h1 className='text-3xl font-bold leading-tight'>{book.title}</h1>
								{book.authors && book.authors.length > 0 && (
									<p className='text-stone italic mt-1'>
										by{' '}
										{book.authors.map((a, idx) => (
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

							{/* CATEGORIES & RATING */}
							<div className='flex flex-wrap gap-2 text-sm'>
								{book.categories &&
									book.categories.map((cat) => (
										<span key={cat.id} className='rounded-full bg-linen px-3 py-1'>
											📚 {cat.name}
										</span>
									))}

								{book.averageRating ? (
									<span className='flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-1 font-semibold text-yellow-600'>
										<Star className='w-4 h-4 fill-yellow-400' />
										{book.averageRating.toFixed(1)}
										<span className='text-yellow-500'>({book.totalReviews})</span>
									</span>
								) : (
									<span className='rounded-full bg-linen px-3 py-1 text-stone'>
										No reviews yet
									</span>
								)}
							</div>

							{/* MARKETPLACE PRICE DISPLAY */}
							<div className='bg-gradient-to-r from-burgundy/5 to-transparent rounded-lg p-6 border border-burgundy/10'>
								{hasListings ? (
									<>
										<div className='flex items-center gap-2 text-sm text-stone mb-2'>
											<Users className='w-4 h-4' />
											<span>
												{book.totalListings} seller{book.totalListings !== 1 ? 's' : ''} offering
												this book
											</span>
										</div>
										<div className='flex items-end gap-3'>
											<span className='text-sm text-stone'>Starting from</span>
											<p className='text-3xl font-bold text-burgundy'>
												{formatCurrency(book.priceRange!.min)}
											</p>
											{hasPriceRange && (
												<span className='text-stone'>
													to {formatCurrency(book.priceRange!.max)}
												</span>
											)}
										</div>
										<p className='text-sm text-stone mt-2'>
											Compare sellers below to find the best deal
										</p>
									</>
								) : (
									<div className='text-center py-4'>
										<Package className='w-8 h-8 text-stone mx-auto mb-2' />
										<p className='text-stone font-medium'>No sellers currently offering this book</p>
										<p className='text-sm text-stone mt-1'>Check back later or explore similar titles</p>
									</div>
								)}
							</div>

							{/* Quick action for lowest price */}
							{hasListings && (
								<div className='flex gap-3'>
									<button
										onClick={() => handleAddToCart(book.listings![0])}
										disabled={addToCart.isPending}
										className='flex-1 rounded-full bg-charcoal text-white py-3 font-semibold hover:bg-walnut disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
									>
										{addingListingId === book.listings![0].id ? (
											<Loader2 className='w-5 h-5 animate-spin' />
										) : (
											<>
												<ShoppingCart className='w-5 h-5' />
												Add Best Price to Cart
											</>
										)}
									</button>
									<button
										onClick={() => setActiveTab('sellers')}
										className='rounded-full border border-charcoal text-charcoal px-6 py-3 font-semibold hover:bg-linen'
									>
										Compare All Sellers
									</button>
								</div>
							)}
						</div>
					</div>
				</div>

				{/* ================= TABS ================= */}
				<div className='mt-20 rounded bg-white p-8 shadow-literary'>
					<div className='flex gap-10 border-b font-semibold'>
						{['description', 'sellers'].map((tab) => (
							<button
								key={tab}
								onClick={() => setActiveTab(tab as typeof activeTab)}
								className={`pb-3 capitalize transition flex items-center gap-2 ${
									activeTab === tab
										? 'border-b-2 border-burgundy text-burgundy'
										: 'text-stone hover:text-walnut'
								}`}
							>
								{tab}
								{tab === 'sellers' && hasListings && (
									<span className='text-xs bg-burgundy/10 text-burgundy px-2 py-0.5 rounded-full'>
										{book.totalListings}
									</span>
								)}
							</button>
						))}
					</div>

					<div className='mt-6'>
						{activeTab === 'description' && (
							<div className='space-y-8'>
								{/* Description */}
								<div>
									<p className='text-walnut leading-relaxed max-w-3xl'>
										{book.description || 'No description available for this book.'}
									</p>
								</div>

								{/* Book Details Grid */}
								<div className='grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t'>
									{book.isbn && (
										<div>
											<p className='text-sm text-stone'>ISBN</p>
											<p className='font-medium'>{book.isbn}</p>
										</div>
									)}
									{book.publisher && (
										<div>
											<p className='text-sm text-stone'>Publisher</p>
											<p className='font-medium'>{book.publisher}</p>
										</div>
									)}
									{book.publicationDate && (
										<div>
											<p className='text-sm text-stone'>Published</p>
											<p className='font-medium'>{book.publicationDate}</p>
										</div>
									)}
									{book.pageCount && (
										<div>
											<p className='text-sm text-stone'>Pages</p>
											<p className='font-medium'>{book.pageCount}</p>
										</div>
									)}
									{book.language && (
										<div>
											<p className='text-sm text-stone'>Language</p>
											<p className='font-medium'>{book.language}</p>
										</div>
									)}
								</div>
							</div>
						)}

						{activeTab === 'sellers' && (
							<div>
								{hasListings ? (
									<div className='space-y-4'>
										{/* Sorting & Filtering Controls */}
										<div className='flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-linen'>
											<p className='text-sm text-stone'>
												{sortedListings.length === book.totalListings
													? `Compare ${book.totalListings} offer${book.totalListings !== 1 ? 's' : ''}`
													: `Showing ${sortedListings.length} of ${book.totalListings} offers`}
											</p>
											<div className='flex items-center gap-3'>
												{/* Condition Filter */}
												<select
													value={conditionFilter || ''}
													onChange={(e) => setConditionFilter(e.target.value || null)}
													className='text-sm border border-linen rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/20'
												>
													<option value=''>All Conditions</option>
													<option value='NEW'>New</option>
													<option value='LIKE_NEW'>Like New</option>
													<option value='GOOD'>Good</option>
													<option value='ACCEPTABLE'>Acceptable</option>
												</select>
												{/* Sort Dropdown */}
												<div className='flex items-center gap-2'>
													<ArrowUpDown className='w-4 h-4 text-stone' />
													<select
														value={sortBy}
														onChange={(e) => setSortBy(e.target.value as SortOption)}
														className='text-sm border border-linen rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/20'
													>
														<option value='price-asc'>Price: Low to High</option>
														<option value='price-desc'>Price: High to Low</option>
														<option value='condition'>Best Condition</option>
														<option value='rating'>Seller Rating</option>
													</select>
												</div>
											</div>
										</div>

										{sortedListings.length === 0 ? (
											<div className='text-center py-8'>
												<p className='text-stone'>No sellers match your filter.</p>
												<button
													onClick={() => setConditionFilter(null)}
													className='text-burgundy hover:underline mt-2'
												>
													Clear filter
												</button>
											</div>
										) : (
										/* Sellers Table */
										<div className='overflow-x-auto'>
											<table className='w-full'>
												<thead>
													<tr className='border-b text-left text-sm text-stone'>
														<th className='pb-3 font-medium'>Seller</th>
														<th className='pb-3 font-medium'>Condition</th>
														<th className='pb-3 font-medium'>Price</th>
														<th className='pb-3 font-medium'>Stock</th>
														<th className='pb-3 font-medium text-right'>Action</th>
													</tr>
												</thead>
												<tbody className='divide-y'>
													{sortedListings.map((listing, idx) => (
														<tr
															key={listing.id}
															className={`hover:bg-linen/50 transition ${
																idx === 0 && sortBy === 'price-asc' ? 'bg-green-50/50' : ''
															}`}
														>
															{/* Seller */}
															<td className='py-4'>
																<div className='flex items-center gap-3'>
																	<Image
																		src={
																			listing.seller.avatar ||
																			`https://ui-avatars.com/api/?name=${encodeURIComponent(
																				listing.seller.name
																			)}&background=random`
																		}
																		alt={listing.seller.name}
																		width={40}
																		height={40}
																		className='rounded-full object-cover'
																	/>
																	<div>
																		<Link
																			href={routes.seller.publicProfile(
																				listing.seller.id.toString()
																			)}
																			className='font-medium hover:text-burgundy flex items-center gap-1'
																		>
																			{listing.seller.name}
																			{listing.seller.isPro && (
																				<Crown className='w-4 h-4 text-yellow-500' />
																			)}
																		</Link>
																		<p className='text-xs text-stone flex items-center gap-1'>
																			<Star className='w-3 h-3 fill-yellow-400 text-yellow-400' />
																			{listing.seller.rating?.toFixed(1) || 'New'}
																		</p>
																	</div>
																</div>
															</td>

															{/* Condition */}
															<td className='py-4'>
																<span
																	className={`text-xs px-2 py-1 rounded-full font-medium ${
																		conditionLabels[listing.condition]?.color ||
																		'bg-gray-100 text-gray-700'
																	}`}
																>
																	{conditionLabels[listing.condition]?.label ||
																		listing.condition}
																</span>
															</td>

															{/* Price */}
															<td className='py-4'>
																<div className='flex items-center gap-2'>
																	<span className='font-bold text-burgundy'>
																		{formatCurrency(listing.finalPrice)}
																	</span>
																	{listing.originalPrice &&
																		listing.originalPrice > listing.finalPrice && (
																			<span className='text-xs line-through text-stone'>
																				{formatCurrency(listing.originalPrice)}
																			</span>
																		)}
																	{idx === 0 && sortBy === 'price-asc' && !conditionFilter && (
																		<span className='text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full flex items-center gap-1'>
																			<Check className='w-3 h-3' />
																			Best Price
																		</span>
																	)}
																</div>
															</td>

															{/* Stock */}
															<td className='py-4'>
																{listing.quantity > 5 ? (
																	<span className='text-green-600 text-sm'>In Stock</span>
																) : listing.quantity > 0 ? (
																	<span className='text-amber-600 text-sm'>
																		Only {listing.quantity} left
																	</span>
																) : (
																	<span className='text-red-600 text-sm'>Out of Stock</span>
																)}
															</td>

															{/* Actions */}
															<td className='py-4'>
																<div className='flex items-center justify-end gap-2'>
																	<button
																		onClick={() => handleAddToCart(listing)}
																		disabled={
																			addToCart.isPending || listing.quantity === 0
																		}
																		className='rounded-full bg-charcoal text-white px-4 py-2 text-sm font-medium hover:bg-walnut disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1'
																	>
																		{addingListingId === listing.id ? (
																			<Loader2 className='w-4 h-4 animate-spin' />
																		) : (
																			<>
																				<ShoppingCart className='w-4 h-4' />
																				Add
																			</>
																		)}
																	</button>
																	<Link
																		href={routes.seller.publicProfile(
																			listing.seller.id.toString()
																		)}
																		className='rounded-full border px-3 py-2 text-sm hover:bg-linen flex items-center gap-1'
																	>
																		<Store className='w-4 h-4' />
																		Shop
																	</Link>
																	<button
																		onClick={() => handleReport(listing)}
																		className='rounded-full border border-red-200 text-red-600 p-2 hover:bg-red-50'
																		title='Report listing'
																	>
																		<Flag className='w-4 h-4' />
																	</button>
																</div>
															</td>
														</tr>
													))}
												</tbody>
											</table>
										</div>
										)}
									</div>
								) : (
									<div className='text-center py-12'>
										<Package className='w-12 h-12 text-stone mx-auto mb-4' />
										<h3 className='font-semibold text-lg mb-2'>No sellers yet</h3>
										<p className='text-stone'>
											Be the first to sell this book on Bookverse!
										</p>
									</div>
								)}
							</div>
						)}
					</div>
				</div>

				<RecommendedBooks listings={recommendedListings} loading={recommendedLoading} />

				{/* Recently Viewed Section */}
				<div className='mt-12'>
					<RecentlyViewedBooks
						excludeListingId={hasListings ? book.listings![0].id : undefined}
						maxItems={6}
					/>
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
			{reportListingId && (
				<ReportListingModal
					open={reportModalOpen}
					onOpenChange={(open) => {
						setReportModalOpen(open)
						if (!open) setReportListingId(null)
					}}
					listingId={reportListingId}
					listingTitle={reportListingTitle}
				/>
			)}
		</div>
	)
}

export default BookDetailClient
