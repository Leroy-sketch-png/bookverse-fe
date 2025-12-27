'use client'

import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from '@/components/ui/tooltip'
import { Book } from '@/lib/@types'
import { BadgeCheck, Eye, ShoppingCart, Trash2 } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

interface BookCardProps {
	book: Book
	onRemove?: (bookId: number) => void // callback xóa
}

const BookCard: React.FC<BookCardProps> = ({ book, onRemove }) => {
	const router = useRouter()

	const handleRemove = (e: React.MouseEvent) => {
		e.stopPropagation() // tránh click ảnh hưởng card
		if (onRemove) onRemove(book.id)
	}

	const formatPrice = (price: number) =>
		`${price.toLocaleString()} ${book.currency}`

	return (
		<div
			className='relative bg-white rounded-2xl border 
		border-slate-100 shadow-sm hover:shadow-lg transition group select-none'
		>
			{/* Cover */}
			<div className='relative h-56 rounded-t-2xl overflow-hidden bg-slate-100'>
				<Image
					src={book.coverImageUrl}
					alt={book.title}
					fill
					className='object-cover group-hover:scale-105 
					transition-transform duration-300 select-none cursor-pointer'
				/>

				{/* Eye Icon */}
				<Tooltip>
					<TooltipTrigger asChild>
						<button
							onClick={() => router.push(`/books/${book.id}`)}
							className='absolute top-3 right-3 bg-indigo-500 text-white p-2 rounded-full 
                hover:bg-indigo-600 transition-opacity opacity-0 group-hover:opacity-100 z-10 cursor-pointer'
						>
							<Eye className='w-4 h-4' />
						</button>
					</TooltipTrigger>
					<TooltipContent>
						<p>View detail</p>
					</TooltipContent>
				</Tooltip>

				{/* Discount Badge */}
				{book.discount && (
					<span className='absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full'>
						{book.discount.type === 'PERCENT'
							? `-${book.discount.value}%`
							: `-${book.discount.value.toLocaleString()}₫`}
					</span>
				)}
			</div>

			{/* Content */}
			<div className='p-4 flex flex-col h-[180px] justify-between'>
				{/* Title */}
				<h3 className='font-semibold text-slate-800 truncate group-hover:text-indigo-600'>
					{book.title}
				</h3>

				{/* Author */}
				<p className='text-sm text-slate-500 line-clamp-1 mt-0.5'>
					{book.authors[0]?.name || 'Unknown author'}
				</p>

				{/* Categories as badges */}
				<div className='flex flex-wrap gap-1 mt-1'>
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
				<div className='flex items-center gap-1 mt-4 text-xs text-slate-500'>
					<span className='truncate'>{book.seller.displayName}</span>
					{book.seller.isVerified && (
						<BadgeCheck className='w-3.5 h-3.5 text-indigo-600' />
					)}
				</div>

				{/* Price + Cart */}
				<div className='mt-auto flex items-end justify-between'>
					<div>
						{book.discount && (
							<p className='text-xs text-slate-400 line-through'>
								{formatPrice(book.price)}
							</p>
						)}
						<p className='text-lg font-bold text-indigo-600'>
							{formatPrice(book.finalPrice)}
						</p>
					</div>

					<div className='flex items-center md:gap-2 gap-1'>
						{onRemove && (
							<Tooltip>
								<TooltipTrigger asChild>
									<button
										onClick={handleRemove}
										className='bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-opacity opacity-0 group-hover:opacity-100 z-10 cursor-pointer'
									>
										<Trash2 className='w-4 h-4' />
									</button>
								</TooltipTrigger>
								<TooltipContent>
									<p>Remove from collection</p>
								</TooltipContent>
							</Tooltip>
						)}

						<Tooltip>
							<TooltipTrigger asChild>
								<button
									onClick={e => e.stopPropagation()}
									className='bg-indigo-600
								 text-white p-2 rounded-full hover:bg-indigo-700 transition cursor-pointer'
								>
									<ShoppingCart className='w-4 h-4' />
								</button>
							</TooltipTrigger>
							<TooltipContent>
								<p>Add to Cart</p>
							</TooltipContent>
						</Tooltip>
					</div>
				</div>
			</div>
		</div>
	)
}

export default BookCard
