import Image from 'next/image'
import Link from 'next/link'
import { Star } from 'lucide-react'
import routes from '@/configs/routes'

interface Book {
	id: string
	title: string
	author: string
	cover: string
	rating: number
	price: number
	category: string
}

interface BookCardProps {
	book: Book
}

const BookCard = ({ book }: BookCardProps) => {
	return (
		<Link href={routes.books.detail(book.id)} className='block'>
			<div className='bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100 overflow-hidden group cursor-pointer'>
				{/* Book Cover */}
				<div className='relative h-48 overflow-hidden'>
					<Image
						src={book.cover}
						alt={book.title}
						fill
						className='object-cover group-hover:scale-110 transition-transform duration-500'
					/>
					{/* Category Badge */}
					<div className='absolute top-3 left-3'>
						<span className='px-2 py-1 bg-indigo-500 text-white text-xs rounded-full font-medium'>
							{book.category}
						</span>
					</div>
				</div>

				{/* Book Info */}
				<div className='p-4'>
					<h3 className='font-semibold text-gray-800 line-clamp-2 mb-1 group-hover:text-indigo-600 transition-colors'>
						{book.title}
					</h3>
					<p className='text-sm text-gray-600 mb-2'>{book.author}</p>

					{/* Rating */}
					<div className='flex items-center gap-1 mb-3'>
						<div className='flex'>
							{[...Array(5)].map((_, i) => (
								<Star
									key={i}
									className={`w-3 h-3 ${
										i < Math.floor(book.rating)
											? 'fill-yellow-400 text-yellow-400'
											: 'fill-gray-300 text-gray-300'
									}`}
								/>
							))}
						</div>
						<span className='text-xs text-gray-600 font-medium'>
							{book.rating.toFixed(1)}
						</span>
						<span className='text-xs text-gray-400'>(Reviews)</span>
					</div>

					{/* Price */}
					<div className='flex items-center justify-between'>
						<span className='text-lg font-bold text-indigo-600'>
							${book.price}
						</span>
						<span className='px-3 py-1.5 bg-indigo-500 group-hover:bg-indigo-600 text-white text-sm rounded-lg transition-colors duration-300'>
							View Details
						</span>
					</div>
				</div>
			</div>
		</Link>
	)
}

export default BookCard
