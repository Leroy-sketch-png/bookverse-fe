'use client'

import { Eye, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { Listing } from '@/lib/@types'
import { Badge } from '@/components/ui/badge'
import { cn, formatCurrency } from '@/lib/utils'
import { getListingCover, DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'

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
	const router = useRouter()
	const [imgError, setImgError] = useState(false)

	// Use centralized image fallback logic
	const coverImage = imgError
		? DEFAULT_BOOK_COVER
		: getListingCover(listing.photos, listing.book?.coverImage, listing.book?.title)

	const conditionColors: Record<string, string> = {
		NEW: 'bg-green-100 text-green-700',
		LIKE_NEW: 'bg-blue-100 text-blue-700',
		VERY_GOOD: 'bg-indigo-100 text-indigo-700',
		GOOD: 'bg-yellow-100 text-yellow-700',
		ACCEPTABLE: 'bg-orange-100 text-orange-700',
	}

	const handleClick = () => {
		router.push(`/books/${listing.id}`)
	}

	return (
		<div
			onClick={handleClick}
			className={cn(
				'bg-white rounded-2xl border border-slate-100',
				'shadow-sm hover:shadow-lg transition cursor-pointer select-none',
				className,
			)}
		>
			{/* Cover - 2:3 aspect ratio for book covers */}
			<div className='relative aspect-[2/3] rounded-t-2xl overflow-hidden bg-slate-100'>
				<Image
					src={coverImage}
					alt={listing.book?.title || 'Book'}
					fill
					sizes='(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw'
					className='object-contain transition-transform duration-300 hover:scale-105'
					onError={() => setImgError(true)}
				/>

				{/* Stock Badge - positioned to not overlap title */}
				{listing.quantity <= 3 && listing.quantity > 0 && (
					<span className='absolute top-2 left-2 z-10 bg-amber-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-sm'>
						Only {listing.quantity} left
					</span>
				)}
			</div>

			{/* Content */}
			<div className='p-4 flex flex-col h-[180px]'>
				{/* Title */}
				<h3 className='font-semibold text-slate-800 truncate hover:text-indigo-600'>
					{listing.book?.title || 'Untitled'}
				</h3>

				{/* Author */}
				<p className='text-sm text-slate-500 truncate mt-0.5'>
					{listing.book?.authors?.[0]?.name || 'Unknown author'}
				</p>

				{/* Seller */}
				<p className='text-xs text-slate-400 truncate'>
					Sold by {listing.seller?.name || 'Unknown seller'}
				</p>

				{/* Condition Badge */}
				<div className='flex items-center gap-2 mt-2'>
					<Badge
						className={cn(
							'text-xs font-medium',
							conditionColors[listing.condition] || 'bg-slate-100 text-slate-600',
						)}
					>
						{listing.condition?.replace('_', ' ')}
					</Badge>
				</div>

				{/* Stats */}
				<div className='flex items-center gap-3 mt-2 text-xs text-slate-400'>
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
				<div className='mt-auto pt-2'>
					<span className='text-lg font-bold text-indigo-600'>
						{formatCurrency(listing.finalPrice ?? listing.price)}
					</span>
				</div>
			</div>
		</div>
	)
}

export default ListingCard
