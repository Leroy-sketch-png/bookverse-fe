'use client'

import { Eye, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'
import { ListingItem } from '@/services/listings'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ListingCardProps {
	listing: ListingItem
	className?: string
}

/**
 * Card component for displaying a listing item.
 * Used in homepage sections like New Releases, Trending, Popular.
 */
const ListingCard: React.FC<ListingCardProps> = ({ listing, className }) => {
	const router = useRouter()

	const formatPrice = (price: number) => {
		return new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: listing.currency || 'USD',
		}).format(price)
	}

	const coverImage =
		listing.photos?.[0]?.url ||
		listing.bookCoverImage ||
		'https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg'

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
			{/* Cover */}
			<div className='relative h-56 rounded-t-2xl overflow-hidden bg-slate-100'>
				<Image
					src={coverImage}
					alt={listing.titleOverride || listing.bookTitle}
					fill
					className='object-cover transition-transform duration-300 hover:scale-105'
				/>

				{/* Stock Badge */}
				{listing.quantity <= 3 && listing.quantity > 0 && (
					<span className='absolute top-3 left-3 z-10 bg-amber-500 text-white text-xs font-semibold px-2 py-1 rounded-full'>
						Only {listing.quantity} left
					</span>
				)}
			</div>

			{/* Content */}
			<div className='p-4 flex flex-col h-[180px]'>
				{/* Title */}
				<h3 className='font-semibold text-slate-800 truncate hover:text-indigo-600'>
					{listing.titleOverride || listing.bookTitle}
				</h3>

				{/* Author */}
				<p className='text-sm text-slate-500 truncate mt-0.5'>
					{listing.authors?.[0]?.name || 'Unknown author'}
				</p>

				{/* Seller */}
				<p className='text-xs text-slate-400 truncate'>
					Sold by {listing.sellerName}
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
						{listing.views}
					</span>
					<span className='flex items-center gap-1'>
						<ShoppingCart className='w-3.5 h-3.5' />
						{listing.soldCount} sold
					</span>
				</div>

				{/* Price - anchored to bottom */}
				<div className='mt-auto pt-2'>
					<span className='text-lg font-bold text-indigo-600'>
						{formatPrice(listing.price)}
					</span>
				</div>
			</div>
		</div>
	)
}

export default ListingCard
