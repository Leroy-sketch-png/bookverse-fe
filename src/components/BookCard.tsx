'use client'

import { Star, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { BookCard as BookCardType } from '@/lib/@types'
import { cn, formatCurrency } from '@/lib/utils'
import { DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'

interface BookCardProps {
	book: BookCardType
	className?: string
	/** Priority loading for above-the-fold cards */
	priority?: boolean
	/** Sizes hint for responsive images (default: responsive) */
	sizes?: string
}

/**
 * MARKETPLACE Book Card — shows aggregated info across all sellers
 * 
 * Key differences from ListingCard:
 * - Shows "from $X" (lowest price) not single seller price
 * - Shows "N sellers" to indicate marketplace
 * - Shows book rating, not seller info
 * - Clicking goes to /books/:id to compare sellers
 */
const BookCard: React.FC<BookCardProps> = ({ book, className, priority = false, sizes }) => {
	const [imgError, setImgError] = useState(false)

	const coverImage = imgError
		? DEFAULT_BOOK_COVER
		: book.coverUrl ?? DEFAULT_BOOK_COVER

	const hasListings = book.totalListings > 0
	const hasPriceRange = book.minPrice !== null && book.maxPrice !== null
	const hasMultiplePrices = hasPriceRange && book.minPrice !== book.maxPrice
	
	// Responsive sizes: small screens show 2 cards, medium 3, large 4-5
	const imageSizes = sizes || '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw'

	return (
		<Link
			href={`/books/${book.id}`}
			className={cn(
				'block bg-white rounded border border-linen',
				'shadow-literary hover:shadow-literary-lg transition cursor-pointer select-none',
				className,
			)}
		>
			{/* Cover - 2:3 aspect ratio for book covers */}
			<div className='relative aspect-[2/3] rounded-t overflow-hidden bg-linen'>
				<Image
					src={coverImage}
					alt={book.title}
					fill
					sizes={imageSizes}
					priority={priority}
					loading={priority ? 'eager' : 'lazy'}
					className='object-contain transition-transform duration-300 hover:scale-105'
					onError={() => setImgError(true)}
				/>

				{/* Seller count badge - MARKETPLACE indicator */}
				{hasListings && (
					<span className='absolute top-2 right-2 z-10 bg-burgundy/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1'>
						<Users className='w-3 h-3' />
						{book.totalListings} {book.totalListings === 1 ? 'seller' : 'sellers'}
					</span>
				)}
			</div>

			{/* Content */}
			<div className='p-4 flex flex-col h-[160px]'>
				{/* Title */}
				<h3 className='font-semibold text-charcoal truncate hover:text-burgundy'>
					{book.title}
				</h3>

				{/* Author */}
				<p className='text-sm text-stone truncate mt-0.5'>
					{book.authors?.[0]?.name || 'Unknown author'}
				</p>

				{/* Rating */}
				{book.averageRating !== null && book.totalReviews !== null && book.totalReviews > 0 && (
					<div className='flex items-center gap-1 mt-2 text-xs text-stone'>
						<Star className='w-3.5 h-3.5 fill-gold text-gold' />
						<span className='font-medium text-charcoal'>{book.averageRating.toFixed(1)}</span>
						<span>({book.totalReviews})</span>
					</div>
				)}

				{/* Price - MARKETPLACE style: "from $X" */}
				<div className='mt-auto pt-2'>
					{hasListings && hasPriceRange ? (
						<div className='flex flex-col'>
							<span className='text-xs text-stone'>
								{hasMultiplePrices ? 'from' : 'price'}
							</span>
							<span className='text-lg font-bold text-burgundy'>
								{formatCurrency(book.minPrice!)}
							</span>
						</div>
					) : (
						<span className='text-sm text-stone italic'>No listings available</span>
					)}
				</div>
			</div>
		</Link>
	)
}

export default BookCard
