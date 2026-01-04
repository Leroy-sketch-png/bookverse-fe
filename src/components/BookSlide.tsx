'use client'

import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from '@/components/ui/tooltip'
import { Book } from '@/lib/@types'
import { BadgeCheck, Eye } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

interface BookSlideProps {
	book: Book
}

const BookSlide: React.FC<BookSlideProps> = ({ book }) => {
	const router = useRouter()

	const formatPrice = (price: number) =>
		`${price?.toLocaleString()} ${book.currency}`

	return (
		<div
			className='bg-white rounded-2xl border border-slate-100 
			shadow-sm hover:shadow-lg transition select-none'
		>
			{/* Cover */}
			<div className='relative h-56 rounded-t-2xl overflow-hidden bg-slate-100'>
				<Image
					src={
						book.coverImageUrl ||
						'https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg'
					}
					alt={book.title}
					fill
					className='object-cover transition-transform duration-300 hover:scale-105'
				/>

				{/* Discount Badge */}
				{book.discount && (
					<span className='absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full'>
						{book.discount.type === 'PERCENT'
							? `-${book.discount.value}%`
							: `-${book.discount.value.toLocaleString('vi-VN')}₫`}
					</span>
				)}
			</div>

			{/* Content */}
			<div className='p-4 flex flex-col h-[190px]'>
				{/* Title */}
				<h3 className='font-semibold text-slate-800 truncate hover:text-indigo-600'>
					{book.title}
				</h3>

				{/* Author */}
				<p className='text-sm text-slate-500 line-clamp-1 mt-0.5'>
					{book.authors[0]?.name || 'Unknown author'}
				</p>

				{/* Categories */}
				<div className='flex flex-wrap gap-1 mt-2'>
					{book.categories.map(category => (
						<span
							key={category.id}
							className='text-xs font-medium bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full'
						>
							{category.name}
						</span>
					))}
				</div>

				{/* Seller */}
				<div className='flex items-center gap-1 mt-3 text-xs text-slate-500'>
					<span className='truncate'>{book.seller?.displayName}</span>
					{book.seller?.isVerified && (
						<BadgeCheck className='w-3.5 h-3.5 text-indigo-600' />
					)}
				</div>

				{/* Price + View Detail */}
				<div className='mt-auto flex items-center justify-between'>
					<div>
						{book.discount && (
							<p className='text-xs text-slate-400 line-through'>
								{formatPrice(book.price ?? 0)}
							</p>
						)}
						<p className='text-lg font-bold text-indigo-600'>
							{formatPrice(book.finalPrice)}
						</p>
					</div>

					<Tooltip>
						<TooltipTrigger asChild>
							<button
								onClick={() => router.push(`/books/${book.id}`)}
								className='flex items-center justify-center 
								w-9 h-9 rounded-full 
								border border-indigo-100 
								text-indigo-600 hover:bg-indigo-50 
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
