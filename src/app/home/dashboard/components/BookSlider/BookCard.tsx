'use client'

import routes from '@/configs/routes'
import { Book } from '@/lib/@types'
import Image from 'next/image'
import Link from 'next/link'

interface BookCardProps {
	book: Book
}

const BookCard = ({ book }: BookCardProps) => {
	const authorNames = book.authors.map(a => a.name).join(', ')
	const categoryNames = book.categories.map(c => c.name).join(', ')

	const hasDiscount = book.discount && book.discount.value > 0
	const finalPrice =
		book.discount?.type === 'PERCENT'
			? book.price * (1 - book.discount.value / 100)
			: book.price - (book.discount?.value || 0)

	return (
		<div className='bg-white rounded-2xl shadow border border-gray-100 overflow-hidden flex flex-col h-full group cursor-default'>
			{/* Book Cover */}
			<div className='relative h-52 overflow-hidden'>
				<Image
					src={book.coverImageUrl}
					alt={book.title}
					fill
					className='object-cover transition-transform duration-500 group-hover:scale-105'
				/>
				{/* Category Badge */}
				{book.categories.length > 0 && (
					<div className='absolute top-3 left-3'>
						<span className='px-2 py-1 bg-indigo-500 text-white text-xs rounded-full font-medium'>
							{categoryNames}
						</span>
					</div>
				)}
			</div>

			{/* Book Info */}
			<div className='p-4 flex flex-col flex-1'>
				<h3 className='font-semibold text-gray-800 line-clamp-2 mb-1 transition-colors group-hover:text-indigo-600'>
					{book.title}
				</h3>
				<p className='text-sm text-gray-600 mb-2'>
					{authorNames || 'Unknown author'}
				</p>

				{/* Price */}
				<div className='flex items-center gap-2 mb-3 mt-auto'>
					{hasDiscount ? (
						<>
							<span className='text-lg font-bold text-indigo-600'>
								${finalPrice.toFixed(2)}
							</span>
							<span className='text-sm text-gray-400 line-through'>
								${book.price.toFixed(2)}
							</span>
						</>
					) : (
						<span className='text-lg font-bold text-indigo-600'>
							${book.price.toFixed(2)}
						</span>
					)}
				</div>

				{/* View Button */}
				<div className='flex justify-end'>
					<Link
						href={routes.books.detail(book.id.toString())}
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
