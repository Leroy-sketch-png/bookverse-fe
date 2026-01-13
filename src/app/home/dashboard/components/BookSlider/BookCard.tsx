'use client'

import routes from '@/configs/routes'
import { Listing } from '@/lib/@types'
import { formatCurrency } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'

interface BookCardProps {
	listing: Listing
	/** @deprecated Use listing prop instead */
	book?: Listing
}

const BookCard = ({ listing, book }: BookCardProps) => {
	// Support legacy 'book' prop during migration
	const item = listing || book
	
	if (!item) return null
	
	const authorNames = item.book?.authors?.map(a => a.name).join(', ') || ''
	const categoryName = item.category?.name || ''

	const hasDiscount = item.originalPrice && item.originalPrice > item.price
	const discountPercent = hasDiscount 
		? Math.round(((item.originalPrice! - item.price) / item.originalPrice!) * 100)
		: 0

	return (
		<div className='bg-white rounded-2xl shadow border border-gray-100 overflow-hidden flex flex-col h-full group cursor-default'>
			{/* Book Cover */}
			<div className='relative h-52 overflow-hidden'>
				<Image
					src={item.book?.coverImage || item.photos?.[0] || '/images/book-placeholder.svg'}
					alt={item.book?.title || 'Book'}
					fill
					sizes='(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw'
					className='object-cover transition-transform duration-500 group-hover:scale-105'
				/>
				{/* Category Badge */}
				{categoryName && (
					<div className='absolute top-3 left-3'>
						<span className='px-2 py-1 bg-indigo-500 text-white text-xs rounded-full font-medium'>
							{categoryName}
						</span>
					</div>
				)}
			</div>

			{/* Book Info */}
			<div className='p-4 flex flex-col flex-1'>
				<h3 className='font-semibold text-gray-800 line-clamp-2 mb-1 transition-colors group-hover:text-indigo-600'>
					{item.book?.title || 'Untitled'}
				</h3>
				<p className='text-sm text-gray-600 mb-2'>
					{authorNames || 'Unknown author'}
				</p>

				{/* Price */}
				<div className='flex items-center gap-2 mb-3 mt-auto'>
					{hasDiscount ? (
						<>
							<span className='text-lg font-bold text-indigo-600'>
								{formatCurrency(item.finalPrice || item.price)}
							</span>
							<span className='text-sm text-gray-400 line-through'>
								{formatCurrency(item.originalPrice!)}
							</span>
							<span className='text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded'>
								-{discountPercent}%
							</span>
						</>
					) : (
						<span className='text-lg font-bold text-indigo-600'>
							{formatCurrency(item.price)}
						</span>
					)}
				</div>

				{/* View Button */}
				<div className='flex justify-end'>
					<Link
						href={routes.books.detail(item.id.toString())}
						className='px-3 py-1.5 bg-indigo-500 group-hover:bg-indigo-600 text-white text-sm rounded-lg transition-colors duration-300'
					>
						View Details
					</Link>
				</div>
			</div>
		</div>
	)
}

export default BookCard
