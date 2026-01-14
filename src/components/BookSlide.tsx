'use client'

import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from '@/components/ui/tooltip'
import { Listing } from '@/lib/@types'
import { formatCurrency } from '@/lib/utils'
import { getListingCover, DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'
import { BadgeCheck, Eye } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

interface BookSlideProps {
	listing: Listing
	/** @deprecated Use listing prop instead */
	book?: Listing
}

const BookSlide: React.FC<BookSlideProps> = ({ listing, book }) => {
	const router = useRouter()
	const [imgError, setImgError] = useState(false)
	
	// Support legacy 'book' prop during migration
	const item = listing || book
	
	if (!item) return null

	const hasDiscount = item.originalPrice && item.originalPrice > item.price

	// Use centralized image fallback logic
	const coverImage = imgError
		? DEFAULT_BOOK_COVER
		: getListingCover(item.photos, item.book?.coverImage, item.book?.title)

	return (
		<div
			className='bg-white rounded border border-linen 
			shadow-literary hover:shadow-literary-lg transition select-none'
		>
			{/* Cover */}
			<div className='relative h-56 rounded-t overflow-hidden bg-linen'>
				<Image
					src={coverImage}
					alt={item.book?.title || 'Book'}
					fill
					sizes='(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw'
					className='object-cover transition-transform duration-300 hover:scale-105'
					onError={() => setImgError(true)}
				/>

				{/* Discount Badge */}
				{hasDiscount && (
					<span className='absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full'>
						-{Math.round(((item.originalPrice! - item.price) / item.originalPrice!) * 100)}%
					</span>
				)}
			</div>

			{/* Content */}
			<div className='p-4 flex flex-col h-[190px]'>
				{/* Title */}
				<h3 className='font-semibold text-charcoal truncate hover:text-burgundy'>
					{item.book?.title || 'Untitled'}
				</h3>

				{/* Author */}
				<p className='text-sm text-stone line-clamp-1 mt-0.5'>
					{item.book?.authors?.[0]?.name || 'Unknown author'}
				</p>

				{/* Category */}
				{item.category && (
					<div className='flex flex-wrap gap-1 mt-2'>
						<span
							className='text-xs font-medium bg-burgundy/10 text-burgundy px-2 py-0.5 rounded-full'
						>
							{item.category.name}
						</span>
					</div>
				)}

				{/* Seller */}
				<div className='flex items-center gap-1 mt-3 text-xs text-stone'>
					<span className='truncate'>{item.seller?.name}</span>
					{item.seller?.isPro && (
						<BadgeCheck className='w-3.5 h-3.5 text-burgundy' />
					)}
				</div>

				{/* Price + View Detail */}
				<div className='mt-auto flex items-center justify-between'>
					<div>
						{hasDiscount && (
							<p className='text-xs text-stone line-through'>
								{formatCurrency(item.originalPrice!)}
							</p>
						)}
						<p className='text-lg font-bold text-burgundy'>
							{formatCurrency(item.finalPrice || item.price)}
						</p>
					</div>

					<Tooltip>
						<TooltipTrigger asChild>
							<button
								onClick={() => router.push(`/books/${item.id}`)}
								className='flex items-center justify-center 
								w-9 h-9 rounded-full 
								border border-burgundy/20 
								text-burgundy hover:bg-burgundy/10 
								transition cursor-pointer'
							>
								<Eye className='w-4 h-4' />
							</button>
						</TooltipTrigger>
						<TooltipContent>
							<p>View details</p>
						</TooltipContent>
					</Tooltip>
				</div>
			</div>
		</div>
	)
}

export default BookSlide
