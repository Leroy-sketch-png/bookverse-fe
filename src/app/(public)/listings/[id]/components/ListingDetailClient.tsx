'use client'

import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/configs/query-keys'
import { getListingById } from '@/services/books'
import { formatCurrency } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useRef, useEffect } from 'react'
import { 
	ChevronLeft, 
	ChevronRight,
	Star, 
	ShoppingCart, 
	Heart, 
	Share2, 
	Shield,
	Truck,
	Clock,
	MessageCircle,
	Store,
	Users,
	Flag
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { useRouter } from 'next/navigation'
import routes from '@/configs/routes'
import { useAddToCart } from '@/hooks/use-cart'
import { useToggleWishlist, useWishlistStatus } from '@/hooks/use-wishlist'
import { useAuthStore } from '@/store/authStore'
import { useUserStore } from '@/store/userStore'
import { AuthRequiredModal } from '@/components/modals/AuthRequiredModal'
import { ContactSellerModal } from '@/components/modals/ContactSellerModal'
import { DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'
import { cn } from '@/lib/utils'
import ListingReviews from '@/app/(public)/books/[id]/components/BookReviews'
import { toast } from 'react-toastify'
import { ReportListingModal } from '@/components/modals/ReportListingModal'

interface ListingDetailClientProps {
	listingId: number
}

const conditionLabels: Record<string, { label: string; color: string; description: string }> = {
	NEW: { 
		label: 'New', 
		color: 'bg-forest/10 text-forest border-forest/20',
		description: 'Brand new, unread, perfect condition'
	},
	LIKE_NEW: { 
		label: 'Like New', 
		color: 'bg-forest/10 text-forest border-forest/20',
		description: 'Unread, minimal shelf wear'
	},
	VERY_GOOD: { 
		label: 'Very Good', 
		color: 'bg-burgundy/10 text-burgundy border-burgundy/20',
		description: 'Minor wear, no major defects'
	},
	GOOD: { 
		label: 'Good', 
		color: 'bg-warning/10 text-warning border-warning/20',
		description: 'Some wear, all pages intact'
	},
	ACCEPTABLE: { 
		label: 'Acceptable', 
		color: 'bg-copper/10 text-copper border-copper/20',
		description: 'Noticeable wear, readable'
	},
}

export default function ListingDetailClient({ listingId }: ListingDetailClientProps) {
	const router = useRouter()
	const { isLoggedIn } = useAuthStore()
	const { user } = useUserStore()
	const addToCart = useAddToCart()
	const { toggle: toggleWishlist, isPending: wishlistPending } = useToggleWishlist()
	const { data: wishlistStatus } = useWishlistStatus(listingId)
	const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0)
	const [showAuthModal, setShowAuthModal] = useState(false)
	const [authAction, setAuthAction] = useState<'cart' | 'wishlist' | 'messages'>('cart')
	const [showContactModal, setShowContactModal] = useState(false)
	const [copied, setCopied] = useState(false)
	const [showReportModal, setShowReportModal] = useState(false)
	const copyTimeoutRef = useRef<NodeJS.Timeout | null>(null)

	// Cleanup timeout on unmount
	useEffect(() => {
		return () => {
			if (copyTimeoutRef.current) {
				clearTimeout(copyTimeoutRef.current)
			}
		}
	}, [])

	// CRITICAL FIX: Backend returns `inWishlist`, not `isWishlisted`
	const isInWishlist = wishlistStatus?.inWishlist ?? false

	const { data: listing, isLoading, error } = useQuery({
		queryKey: queryKeys.listings.detail(listingId),
		queryFn: () => getListingById(String(listingId)),
		enabled: !!listingId,
	})
	
	// POKE #21: Check if current user owns this listing (to hide self-actions)
	const isOwner = isLoggedIn && user?.id && listing?.seller?.id === user.id

	const handleContactSeller = () => {
		if (!isLoggedIn) {
			setAuthAction('messages')
			setShowAuthModal(true)
			return
		}
		setShowContactModal(true)
	}

	const handleAddToCart = () => {
		if (!isLoggedIn) {
			setAuthAction('cart')
			setShowAuthModal(true)
			return
		}
		if (listing) {
			addToCart.mutate(
				{ listingId: listing.id, quantity: 1 },
				{
					onSuccess: () => {
						// Cart hook handles success toast
					},
				}
			)
		}
	}

	const handleToggleWishlist = () => {
		if (!isLoggedIn) {
			setAuthAction('wishlist')
			setShowAuthModal(true)
			return
		}
		toggleWishlist(listingId, isInWishlist)
	}

	const photos: string[] = listing?.photos?.length 
		? listing.photos 
		: [listing?.book?.coverImage ?? DEFAULT_BOOK_COVER]

	const prevPhoto = () => {
		setSelectedPhotoIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1))
	}

	const nextPhoto = () => {
		setSelectedPhotoIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1))
	}

	// Share functionality with Web Share API fallback
	const handleShare = async () => {
		const shareUrl = window.location.href
		const shareTitle = listing?.book?.title || 'Check out this book on Bookverse'
		const shareText = `${shareTitle} - ${formatCurrency(listing?.price || 0)} on Bookverse`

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

	if (isLoading) {
		return (
			<div className='container mx-auto px-4 py-8'>
				<Skeleton className='h-8 w-32 mb-6' />
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
					<Skeleton className='aspect-[3/4] rounded-lg' />
					<div className='space-y-4'>
						<Skeleton className='h-10 w-3/4' />
						<Skeleton className='h-6 w-1/2' />
						<Skeleton className='h-8 w-32' />
						<Skeleton className='h-24 w-full' />
						<Skeleton className='h-12 w-full' />
					</div>
				</div>
			</div>
		)
	}

	if (error || !listing) {
		return (
			<div className='container mx-auto px-4 py-16 text-center'>
				<h1 className='text-2xl font-bold text-charcoal mb-4'>Listing Not Found</h1>
				<p className='text-stone mb-6'>This listing may have been sold or removed.</p>
				<Button onClick={() => router.push(routes.search)}>
					Browse Books
				</Button>
			</div>
		)
	}

	const conditionInfo = conditionLabels[listing.condition] || conditionLabels['GOOD']

	return (
		<>
			<div className='container mx-auto px-4 py-8'>
				{/* NO IN-PAGE BACK BUTTON - PublicBrowsingHeader handles navigation */}
				{/* Contextual breadcrumb kept for "where am I" context */}
				<nav className='flex items-center gap-2 text-sm text-stone mb-6'>
					<Link 
						href={listing.book?.id ? `/books/${listing.book.id}` : '/home/dashboard/search'}
						className='hover:text-burgundy transition-colors'
					>
						<span>{listing.book?.id ? 'See all sellers for this book' : 'Browse more books'}</span>
					</Link>
				</nav>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12'>
					{/* Photo Gallery */}
					<div className='space-y-4'>
						{/* Main Photo */}
						<div className='relative aspect-[3/4] bg-linen rounded-lg overflow-hidden'>
							<Image
								src={photos[selectedPhotoIndex]}
								alt={listing.book?.title || 'Book'}
								fill
								sizes='(max-width: 1024px) 100vw, 50vw'
								className='object-cover'
							/>
							{photos.length > 1 && (
								<>
									<button
										type='button'
										onClick={prevPhoto}
										className='absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-md hover:bg-white transition-colors'
										aria-label='Previous photo'
									>
										<ChevronLeft className='w-5 h-5' />
									</button>
									<button
										type='button'
										onClick={nextPhoto}
										className='absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-md hover:bg-white transition-colors'
										aria-label='Next photo'
									>
										<ChevronRight className='w-5 h-5' />
									</button>
								</>
							)}
						</div>

						{/* Thumbnails */}
						{photos.length > 1 && (
							<div className='flex gap-2 overflow-x-auto py-2'>
								{photos.map((photo, index) => (
									<button
										type='button'
										key={index}
										onClick={() => setSelectedPhotoIndex(index)}
										className={cn(
											'relative w-16 h-20 rounded-md overflow-hidden flex-shrink-0 border-2 transition-colors',
											selectedPhotoIndex === index 
												? 'border-burgundy' 
												: 'border-linen hover:border-stone'
										)}
										aria-label={`View photo ${index + 1}`}
										aria-pressed={selectedPhotoIndex === index}
									>
										<Image
											src={photo}
											alt={`Photo ${index + 1}`}
											fill
											sizes='64px'
											className='object-cover'
										/>
									</button>
								))}
							</div>
						)}
					</div>

					{/* Listing Info */}
					<div className='space-y-6'>
						{/* Book Title & Author */}
						<div>
							<Link 
								href={`/books/${listing.book?.id}`}
								className='text-sm text-burgundy hover:underline'
							>
								Compare all sellers for this book →
							</Link>
							<h1 className='text-2xl lg:text-3xl font-bold text-charcoal mt-2'>
								{listing.book?.title}
							</h1>
							<p className='text-lg text-stone mt-1'>
								by {listing.book?.authors?.[0]?.name || 'Unknown Author'}
							</p>
						</div>

						{/* Condition */}
						<div className='flex items-start gap-4'>
							<Badge 
								variant='outline'
								className={cn('text-sm px-3 py-1', conditionInfo.color)}
							>
								{conditionInfo.label}
							</Badge>
							<p className='text-sm text-stone'>{conditionInfo.description}</p>
						</div>

						{/* Price */}
						<div className='bg-ivory rounded-lg p-4 border border-linen'>
							<div className='flex items-baseline gap-3'>
								<span className='text-3xl font-bold text-burgundy'>
									{formatCurrency(listing.finalPrice ?? listing.price)}
								</span>
								{listing.originalPrice && listing.originalPrice > listing.finalPrice && (
									<span className='text-lg text-stone line-through'>
										{formatCurrency(listing.originalPrice)}
									</span>
								)}
							</div>
							<p className='text-sm text-stone mt-1'>
								{listing.quantity > 0 
									? `${listing.quantity} in stock`
									: 'Out of stock'
								}
							</p>
						</div>

						{/* Seller Info */}
						<div className='bg-white rounded-lg p-4 border border-linen'>
							<div className='flex items-center justify-between'>
								<div className='flex items-center gap-3'>
									<div className='w-12 h-12 rounded-full bg-linen flex items-center justify-center'>
										{listing.seller?.avatar ? (
											<Image
												src={listing.seller.avatar}
												alt={listing.seller.name}
												width={48}
												height={48}
												className='rounded-full'
											/>
										) : (
											<Store className='w-6 h-6 text-stone' />
										)}
									</div>
									<div>
										<Link 
											href={`/seller/${listing.seller?.username || listing.seller?.id}`}
											className='font-semibold text-charcoal hover:text-burgundy transition-colors'
										>
											{listing.seller?.name || 'Unknown Seller'}
										</Link>
										<div className='flex items-center gap-2 text-sm text-stone'>
											{listing.seller?.isPro && (
												<Badge variant='secondary' className='text-xs bg-gold/20 text-gold border-gold/30'>
													PRO
												</Badge>
											)}
											{listing.seller?.rating && (
												<div className='flex items-center gap-1'>
													<Star className='w-3.5 h-3.5 fill-gold text-gold' />
													<span>{listing.seller.rating.toFixed(1)}</span>
												</div>
											)}
										</div>
									</div>
								</div>
								{!isOwner && (
									<Button variant='outline' size='sm' onClick={handleContactSeller}>
										<MessageCircle className='w-4 h-4 mr-1' />
										Contact
									</Button>
								)}
							</div>

							{/* Seller stats */}
							<div className='grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-linen text-center'>
								<div>
									<p className='text-lg font-semibold text-charcoal'>
										{listing.seller?.totalSales || 0}
									</p>
									<p className='text-xs text-stone'>Sales</p>
								</div>
								<div>
									<p className='text-lg font-semibold text-charcoal'>
										{listing.seller?.responseTime || '—'}
									</p>
									<p className='text-xs text-stone'>Response</p>
								</div>
								<div>
									<p className='text-lg font-semibold text-charcoal'>
										{listing.views || 0}
									</p>
									<p className='text-xs text-stone'>Views</p>
								</div>
							</div>
						</div>

						{/* Seller Notes */}
						{listing.sellerNote && (
							<div className='bg-parchment/30 rounded-lg p-4 border border-linen'>
								<h3 className='font-semibold text-charcoal mb-2'>Seller Notes</h3>
								<p className='text-sm text-walnut whitespace-pre-wrap'>
									{listing.sellerNote}
								</p>
							</div>
						)}

						{/* Action Buttons - Hidden for owner viewing their own listing */}
						{isOwner ? (
							<div className='bg-amber-50 border border-amber-200 rounded-lg p-4 text-center'>
								<p className='text-amber-800 font-medium'>This is your listing</p>
								<Link 
									href={`/seller/listings/${listingId}/edit`}
									className='text-sm text-burgundy hover:underline mt-1 inline-block'
								>
									Edit listing →
								</Link>
							</div>
						) : (
							<div className='flex gap-3'>
								<Button
									size='lg'
									className={cn(
										'flex-1',
										listing.quantity === 0 
											? 'bg-stone hover:bg-stone cursor-not-allowed' 
											: 'bg-burgundy hover:bg-burgundy/90'
									)}
									onClick={handleAddToCart}
									disabled={listing.quantity === 0 || addToCart.isPending}
								>
									<ShoppingCart className='w-5 h-5 mr-2' />
									{listing.quantity === 0 ? 'Sold Out' : addToCart.isPending ? 'Adding...' : 'Add to Cart'}
								</Button>
								<Button 
									variant='outline' 
									size='lg'
									onClick={handleToggleWishlist}
									disabled={wishlistPending}
									className={cn(isInWishlist && 'bg-rose-50 border-rose-200')}
								>
									<Heart className={cn('w-5 h-5', isInWishlist && 'fill-rose-500 text-rose-500')} />
								</Button>
								<Button 
									variant='outline' 
									size='lg'
									onClick={handleShare}
									className={cn(copied && 'bg-forest/10 border-forest/20')}
								>
									<Share2 className={cn('w-5 h-5', copied && 'text-forest')} />
								</Button>
							</div>
						)}

{/* Trust badges - Platform guarantees only, no fabricated seller metrics */}
							<div className='flex flex-wrap gap-4 text-sm text-stone'>
								<div className='flex items-center gap-1'>
									<Shield className='w-4 h-4 text-forest' />
									<span>Buyer Protection</span>
								</div>
								<div className='flex items-center gap-1'>
									<Truck className='w-4 h-4' />
									<span>Tracked Shipping</span>
								</div>
								<div className='flex items-center gap-1'>
									<Clock className='w-4 h-4' />
									<span>7-day Returns</span>
							</div>
						</div>

						{/* Report link */}
						<div className='pt-4 border-t border-linen'>
							<button 
								type='button'
								onClick={() => setShowReportModal(true)}
								className='text-sm text-stone hover:text-burgundy flex items-center gap-1'
							>
								<Flag className='w-3.5 h-3.5' />
								Report this listing
							</button>
						</div>
					</div>
				</div>

				{/* Reviews Section — Transaction-based feedback for seller */}
				<section className='mt-12 pt-8 border-t border-linen'>
					<ListingReviews
						listingId={listing.id}
						sellerId={listing.seller?.id || 0}
					/>
				</section>

				{/* Related Listings (Other sellers with this book) */}
				{listing.relatedListings && listing.relatedListings.length > 0 && (
					<section className='mt-12 pt-8 border-t border-linen'>
						<div className='flex items-center justify-between mb-6'>
							<h2 className='text-xl font-bold text-charcoal flex items-center gap-2'>
								<Users className='w-5 h-5' />
								Other Sellers Have This Book
							</h2>
							<Link 
								href={`/books/${listing.book?.id}`}
								className='text-sm text-burgundy hover:underline'
							>
								View all →
							</Link>
						</div>
						<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
							{listing.relatedListings.slice(0, 4).map((related) => (
								<Link
									key={related.id}
									href={`/listings/${related.id}`}
									className='bg-white rounded-lg border border-linen p-3 hover:shadow-literary transition-shadow'
								>
									<div className='relative aspect-[2/3] mb-2'>
										<Image
											src={related.book?.coverImage || DEFAULT_BOOK_COVER}
											alt={related.book?.title || 'Book'}
											fill
											sizes='(max-width: 640px) 50vw, 150px'
											className='object-contain rounded'
										/>
									</div>
									<p className='text-sm font-semibold text-burgundy'>
										{formatCurrency(related.price)}
									</p>
									<p className='text-xs text-stone'>
										{related.condition?.replace('_', ' ')}
									</p>
								</Link>
							))}
						</div>
					</section>
				)}
			</div>

			<AuthRequiredModal
				open={showAuthModal}
				onOpenChange={setShowAuthModal}
				action={authAction}
			/>
			
			<ContactSellerModal
				open={showContactModal}
				onOpenChange={setShowContactModal}
				sellerName={listing?.seller?.name || 'Seller'}
				sellerId={listing?.seller?.id}
				listingId={listing?.id}
				listingTitle={listing?.book?.title}
			/>

			<ReportListingModal
				open={showReportModal}
				onOpenChange={setShowReportModal}
				listingId={listing?.id || 0}
				listingTitle={listing?.book?.title || 'This listing'}
			/>
		</>
	)
}
