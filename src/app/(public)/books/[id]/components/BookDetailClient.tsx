'use client'

import RecentlyViewedBooks from '@/components/RecentlyViewedBooks'
import RecommendedBooks from '@/app/(public)/books/[id]/components/RecommendedBooks'
import { AIReviewSummary } from '@/app/(public)/books/[id]/components/AIReviewSummary'
import routes from '@/configs/routes'
import { useAddToCart } from '@/hooks/use-cart'
import { useBookDetail } from '@/hooks/use-books'
import { useRecommendedBooks } from '@/hooks/use-recommend-books'
import { ImageLightbox } from '@/components/ImageLightbox'
import { AuthRequiredModal } from '@/components/modals/AuthRequiredModal'
import { ReportListingModal } from '@/components/modals/ReportListingModal'
import { AnimatedTabs } from '@/components/ui/animated-tabs'
import { formatCurrency } from '@/lib/utils'
import { DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'
import {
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
import { usePathname } from 'next/navigation'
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
	NEW: { label: 'New', color: 'bg-success/15 text-success' },
	LIKE_NEW: { label: 'Like New', color: 'bg-info/15 text-info' },
	GOOD: { label: 'Good', color: 'bg-warning/15 text-warning' },
	ACCEPTABLE: { label: 'Acceptable', color: 'bg-parchment text-walnut' },
}

// Condition ranking for sorting (NEW = 0, best condition)
const conditionRank: Record<string, number> = {
	NEW: 0,
	LIKE_NEW: 1,
	GOOD: 2,
	ACCEPTABLE: 3,
}

const BookDetailClient = ({ id }: BookDetailClientProps) => {
	const bookId = Number(id)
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
									<span className='flex items-center gap-1 rounded-full bg-gold/10 px-3 py-1 font-semibold text-gold'>
										<Star className='w-4 h-4 fill-gold text-gold' />
										{book.averageRating.toFixed(1)}
										<span className='text-gold/80'>({book.totalReviews})</span>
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
										type='button'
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
										type='button'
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
					{/* Using reusable AnimatedTabs component */}
					<div className='border-b pb-0'>
						<AnimatedTabs
							tabs={[
								{ id: 'description', label: 'Description' },
								{ id: 'sellers', label: 'Sellers', badge: hasListings ? book.totalListings : undefined },
							]}
							activeTab={activeTab}
							onTabChange={(id) => setActiveTab(id as typeof activeTab)}
							layoutId='book-detail-tab-indicator'
							ariaLabel='Book information tabs'
							gap='gap-10'
						/>
					</div>

					<div className='mt-6'>
						{activeTab === 'description' && (
							<div 
								id='description-panel'
								role='tabpanel'
								aria-labelledby='description-tab'
								className='space-y-8'
							>
								{/* Famous First Line - Marketing Gold! */}
								{book.firstLine && (
									<div className='bg-gradient-to-r from-amber-50 to-transparent border-l-4 border-amber-400 px-6 py-4 rounded-r-lg'>
										<p className='text-xs uppercase tracking-wide text-amber-600 font-semibold mb-2'>
											Opening Line
										</p>
										<p className='text-lg italic text-walnut leading-relaxed'>
											&ldquo;{book.firstLine}&rdquo;
										</p>
									</div>
								)}

								{/* Description */}
								<div>
									<p className='text-walnut leading-relaxed max-w-3xl'>
										{book.description || 'No description available for this book.'}
									</p>
								</div>

								{/* AI Review Summary - Shows when there are enough reviews */}
								<AIReviewSummary bookId={book.id} totalReviews={book.totalReviews || 0} />

								{/* Table of Contents - Collapsible Preview */}
								{book.tableOfContents && book.tableOfContents.length > 0 && (
									<div className='border rounded-lg overflow-hidden'>
										<details className='group'>
											<summary className='flex items-center justify-between px-6 py-4 bg-linen cursor-pointer hover:bg-stone/10 transition'>
												<span className='font-semibold text-walnut'>
													📖 Table of Contents ({book.tableOfContents.length} chapters)
												</span>
												<span className='text-stone text-sm group-open:hidden'>
													Click to expand
												</span>
												<span className='text-stone text-sm hidden group-open:block'>
													Click to collapse
												</span>
											</summary>
											<div className='px-6 py-4 bg-white max-h-80 overflow-y-auto'>
												<ol className='space-y-2'>
													{book.tableOfContents.map((entry, idx) => (
														<li
															key={idx}
															className='flex items-baseline gap-3 text-sm py-1.5 border-b border-linen last:border-0'
														>
															<span className='text-stone font-medium min-w-[80px]'>
																{entry.label || `Chapter ${idx + 1}`}
															</span>
															<span className='text-walnut'>{entry.title}</span>
														</li>
													))}
												</ol>
											</div>
										</details>
									</div>
								)}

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

								{/* External Links - Google Books, Open Library, Goodreads */}
								{(book.googleBooksId || book.openLibraryId || book.goodreadsId) && (
									<div className='flex flex-wrap gap-3 pt-4 border-t'>
										<p className='text-sm text-stone w-full mb-1'>Learn more about this book:</p>
										{book.googleBooksId && (
											<a
												href={`https://books.google.com/books?id=${book.googleBooksId}`}
												target='_blank'
												rel='noopener noreferrer'
												className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm hover:bg-blue-100 transition'
											>
												<svg className='w-4 h-4' viewBox='0 0 24 24' fill='currentColor'>
													<path d='M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z'/>
												</svg>
												Google Books Preview
											</a>
										)}
										{book.goodreadsId && (
											<a
												href={`https://www.goodreads.com/book/show/${book.goodreadsId}`}
												target='_blank'
												rel='noopener noreferrer'
												className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-700 text-sm hover:bg-amber-100 transition'
											>
												<svg className='w-4 h-4' viewBox='0 0 24 24' fill='currentColor'>
													<path d='M11.43 23.995c-3.608-.208-6.274-2.077-6.448-5.078.695.007 1.375-.013 2.07-.006.224 1.342 1.065 2.43 2.683 3.026 1.356.496 2.853.479 4.225.072 1.724-.51 2.892-1.588 3.048-3.098.036-1.313-.175-2.666-.234-3.997-.139.1-.275.196-.412.294-1.137.804-2.444 1.348-3.838 1.594-2.137.376-4.344.14-6.242-.97-1.563-.914-2.736-2.242-3.196-3.91-.39-1.411-.437-3.022-.126-4.397.4-1.773 1.303-3.321 2.755-4.527 1.256-1.044 2.755-1.64 4.418-1.836 1.662-.196 3.28.055 4.808.719 1.16.504 2.068 1.251 2.803 2.144V0h2.088v16.994c.032 2.474-.398 4.793-2.128 6.717-1.258 1.398-3.028 2.087-4.94 2.285h-1.334v-.001zm3.83-10.912c1.178-.62 2.178-1.468 2.673-2.672.394-.96.537-2.013.43-3.04-.093-.905-.315-1.747-.862-2.5-.88-1.213-2.127-1.914-3.538-2.28-1.42-.369-2.867-.342-4.297.01-1.197.294-2.245.843-3.024 1.745-1.085 1.255-1.466 2.724-1.385 4.268.07 1.32.502 2.509 1.389 3.478.948 1.036 2.166 1.67 3.56 1.965 1.772.377 3.525.27 5.054-.974z'/>
												</svg>
												Goodreads Reviews
											</a>
										)}
										{book.openLibraryId && (
											<a
												href={`https://openlibrary.org/books/${book.openLibraryId}`}
												target='_blank'
												rel='noopener noreferrer'
												className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-700 text-sm hover:bg-green-100 transition'
											>
												<svg className='w-4 h-4' viewBox='0 0 24 24' fill='currentColor'>
													<path d='M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'/>
												</svg>
												Open Library
											</a>
										)}
									</div>
								)}

								{/* Subject Context - Places, People, Time Periods */}
								{((book.subjectPlaces && book.subjectPlaces.length > 0) ||
									(book.subjectPeople && book.subjectPeople.length > 0) ||
									(book.subjectTimes && book.subjectTimes.length > 0)) && (
									<div className='space-y-3 pt-4 border-t'>
										<p className='text-sm text-stone font-medium'>Story Context</p>
										<div className='flex flex-wrap gap-4'>
											{book.subjectPlaces && book.subjectPlaces.length > 0 && (
												<div className='flex items-start gap-2'>
													<span className='text-base'>📍</span>
													<div>
														<p className='text-xs text-stone uppercase tracking-wide'>Settings</p>
														<p className='text-sm text-walnut'>
															{book.subjectPlaces.slice(0, 5).join(' • ')}
															{book.subjectPlaces.length > 5 && ` +${book.subjectPlaces.length - 5} more`}
														</p>
													</div>
												</div>
											)}
											{book.subjectPeople && book.subjectPeople.length > 0 && (
												<div className='flex items-start gap-2'>
													<span className='text-base'>👤</span>
													<div>
														<p className='text-xs text-stone uppercase tracking-wide'>Characters</p>
														<p className='text-sm text-walnut'>
															{book.subjectPeople.slice(0, 5).join(' • ')}
															{book.subjectPeople.length > 5 && ` +${book.subjectPeople.length - 5} more`}
														</p>
													</div>
												</div>
											)}
											{book.subjectTimes && book.subjectTimes.length > 0 && (
												<div className='flex items-start gap-2'>
													<span className='text-base'>🕐</span>
													<div>
														<p className='text-xs text-stone uppercase tracking-wide'>Time Period</p>
														<p className='text-sm text-walnut'>
															{book.subjectTimes.slice(0, 3).join(' • ')}
															{book.subjectTimes.length > 3 && ` +${book.subjectTimes.length - 3} more`}
														</p>
													</div>
												</div>
											)}
										</div>
									</div>
								)}
							</div>
						)}

						{activeTab === 'sellers' && (
							<div
								id='sellers-panel'
								role='tabpanel'
								aria-labelledby='sellers-tab'
							>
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
													type='button'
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
																				listing.seller.username
																			)}
																			className='font-medium hover:text-burgundy flex items-center gap-1'
																		>
																			{listing.seller.name}
																			{listing.seller.isPro && (
																				<Crown className='w-4 h-4 text-gold' />
																			)}
																		</Link>
																		<p className='text-xs text-stone flex items-center gap-1'>
																			<Star className='w-3 h-3 fill-gold text-gold' />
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
																		type='button'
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
																		href={`/listings/${listing.id}`}
																		className='rounded-full border px-3 py-2 text-sm hover:bg-linen flex items-center gap-1'
																		title='View full listing details, photos, seller notes'
																	>
																		<ChevronRight className='w-4 h-4' />
																		Details
																	</Link>
																	<Link
																		href={routes.seller.publicProfile(
																			listing.seller.username
																		)}
																		className='rounded-full border px-3 py-2 text-sm hover:bg-linen flex items-center gap-1'
																		title='View seller shop'
																	>
																		<Store className='w-4 h-4' />
																	</Link>
																	<button
																		type='button'
																		onClick={() => handleReport(listing)}
																		className='rounded-full border border-red-200 text-red-600 p-2 hover:bg-red-50'
																		title='Report listing'
																		aria-label='Report listing'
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
