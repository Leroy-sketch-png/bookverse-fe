import { Book } from '@/lib/@types'
import { ShoppingCart, BadgeCheck } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

interface BookSlideProps {
	book: Book
}

const BookSlide: React.FC<BookSlideProps> = ({ book }) => {
	const router = useRouter()

	const formatPrice = (price: number) =>
		`${price.toLocaleString()}${book.currency}`

	return (
		<div
			onClick={() => router.push(`/books/${book.id}`)}
			className='relative bg-white rounded-2xl border border-slate-100
      shadow-sm hover:shadow-lg transition group cursor-pointer'
		>
			{book.discount && (
				<span className='absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full'>
					{book.discount.type === 'PERCENT'
						? `-${book.discount.value}%`
						: `-${book.discount.value.toLocaleString()}₫`}
				</span>
			)}

			{/* Cover */}
			<div className='relative h-56 rounded-t-2xl overflow-hidden bg-slate-100'>
				<Image
					src={book.coverImageUrl}
					alt={book.title}
					fill
					className='object-cover group-hover:scale-105 transition-transform duration-300'
				/>
			</div>

			{/* Content */}
			<div className='p-4 flex flex-col h-[160px]'>
				{/* Title */}
				<h3 className='font-semibold text-slate-800 line-clamp-2 leading-snug group-hover:text-indigo-600'>
					{book.title}
				</h3>

				{/* Author */}
				<p className='text-sm text-slate-500 line-clamp-1 mt-0.5'>
					{book.authors[0].name}
				</p>

				{/* Seller */}
				<div className='flex items-center gap-1 mt-1 text-xs text-slate-500'>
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

					<button
						onClick={e => {
							e.stopPropagation()
						}}
						className='bg-indigo-600 text-white p-2 rounded-full
            hover:bg-indigo-700 transition'
					>
						<ShoppingCart className='w-4 h-4' />
					</button>
				</div>
			</div>
		</div>
	)
}

export default BookSlide
