'use client'

import { Eye, ShoppingCart, Percent } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { Listing } from '@/lib/@types'
import { Badge } from '@/components/ui/badge'
import { cn, formatCurrency } from '@/lib/utils'
import { DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'

interface ListingCardProps {
	listing: Listing
	className?: string
}

/**
 * Card component for displaying a listing item.
 * Uses nested structure matching backend ListingResponse.
 * 
 * Expected shape:
 * - listing.book.title, listing.book.coverImage, listing.book.authors
 * - listing.seller.name
 * - listing.stats.views, listing.stats.soldCount
 * - listing.photos: string[]
 */
const ListingCard: React.FC<ListingCardProps> = ({ listing, className }) => {
	const [imgError, setImgError] = useState(false)
	const [showSellerPhoto, setShowSellerPhoto] = useState(false)

	// Check if seller has uploaded their own photos
	const hasSellerPhotos = listing.photos && listing.photos.length > 0 && listing.photos[0]
	const metaCover = listing.book?.coverImage
	
	// Determine which image to show:
	// - Default: Book meta cover (polished, from Open Library/Google)
	// - On hover: Seller's photo (authentic, shows actual condition)
	// - Fallback chain if either is missing
	const displayImage = imgError
		? DEFAULT_BOOK_COVER
		: showSellerPhoto && hasSellerPhotos
			? listing.photos![0]
			: metaCover || (hasSellerPhotos ? listing.photos![0] : DEFAULT_BOOK_COVER)

	// Discount detection: originalPrice exists and is higher than current price
	const hasDiscount = listing.originalPrice && listing.originalPrice > (listing.finalPrice ?? listing.price)
	const discountPercent = hasDiscount 
		? Math.round(((listing.originalPrice! - (listing.finalPrice ?? listing.price)) / listing.originalPrice!) * 100)
		: 0
	// P5 #153: Show absolute savings for more impact ("Save $15" > "-35%")
	const savingsAmount = hasDiscount
		? listing.originalPrice! - (listing.finalPrice ?? listing.price)
		: 0

	const conditionColors: Record<string, string> = {
		NEW: 'bg-forest/10 text-forest',
		LIKE_NEW: 'bg-forest/10 text-forest',
		VERY_GOOD: 'bg-burgundy/10 text-burgundy',
		GOOD: 'bg-warning/10 text-warning',
		ACCEPTABLE: 'bg-copper/10 text-copper',
	}

	return (
		<Link
			href={`/listings/${listing.id}`}
			className={cn(
				'block bg-white rounded border border-linen',
				'shadow-literary hover:shadow-literary-lg transition cursor-pointer select-none',
				className,
			)}
		>
			{/* Cover - 2:3 aspect ratio for book covers */}
			{/* Hover to reveal seller's actual photo (if available) */}
			<div 
				className='relative aspect-[2/3] rounded-t overflow-hidden bg-linen'
				onMouseEnter={() => hasSellerPhotos && setShowSellerPhoto(true)}
				onMouseLeave={() => setShowSellerPhoto(false)}
			>
				<Image
					src={displayImage}
					alt={listing.book?.title || 'Book'}
					fill
					sizes='(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw'
					className='object-contain transition-all duration-300 hover:scale-105'
					onError={() => setImgError(true)}
				/>

				{/* Indicator: seller photos available */}
				{hasSellerPhotos && metaCover && !showSellerPhoto && (
					<span className='absolute bottom-2 left-2 z-10 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full backdrop-blur-sm'>
						📷 Hover for seller photo
					</span>
				)}

				{/* Discount Badge - top right with savings amount */}
				{hasDiscount && (
					<span 
						className='absolute top-2 right-2 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-0.5'
						title={`Save ${formatCurrency(savingsAmount)}`}
					>
						<Percent className='w-2.5 h-2.5' />
						-{discountPercent}%
					</span>
				)}

				{/* Sold Out Badge */}
				{listing.quantity === 0 && (
					<div className='absolute inset-0 bg-black/40 z-10 flex items-center justify-center'>
						<span className='bg-red-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg'>
							SOLD OUT
						</span>
					</div>
				)}

				{/* Low Stock Badge - positioned to not overlap title */}
				{listing.quantity <= 3 && listing.quantity > 0 && (
					<span className='absolute top-2 left-2 z-10 bg-amber-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-sm'>
						Only {listing.quantity} left
					</span>
				)}
			</div>

			{/* Content */}
			<div className='p-4 flex flex-col h-[180px]'>
				{/* Title */}
				<h3 className='font-semibold text-charcoal truncate hover:text-burgundy'>
					{listing.book?.title || 'Untitled'}
				</h3>

				{/* Author */}
				<p className='text-sm text-stone truncate mt-0.5'>
					{listing.book?.authors?.[0]?.name || 'Unknown author'}
				</p>

				{/* Seller */}
				<p className='text-xs text-stone truncate'>
					Sold by {listing.seller?.name || 'Unknown seller'}
				</p>

				{/* Condition Badge */}
				<div className='flex items-center gap-2 mt-2'>
					<Badge
						className={cn(
							'text-xs font-medium',
							conditionColors[listing.condition] || 'bg-linen text-walnut',
						)}
					>
						{listing.condition?.replace('_', ' ')}
					</Badge>
				</div>

				{/* Stats */}
				<div className='flex items-center gap-3 mt-2 text-xs text-stone'>
					<span className='flex items-center gap-1'>
						<Eye className='w-3.5 h-3.5' />
						{listing.stats?.views ?? 0}
					</span>
					<span className='flex items-center gap-1'>
						<ShoppingCart className='w-3.5 h-3.5' />
						{listing.stats?.soldCount ?? 0} sold
					</span>
				</div>

				{/* Price - anchored to bottom */}
				<div className='mt-auto pt-2 flex items-baseline gap-2'>
					<span className='text-lg font-bold text-burgundy'>
						{formatCurrency(listing.finalPrice ?? listing.price)}
					</span>
					{hasDiscount && (
						<span className='text-sm text-stone line-through'>
							{formatCurrency(listing.originalPrice!)}
						</span>
					)}
				</div>
			</div>
		</Link>
	)
}

export default ListingCard
