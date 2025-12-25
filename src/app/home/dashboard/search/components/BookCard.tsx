'use client'

import { Book } from '@/app/home/dashboard/search/data/books'
import { ShoppingCart, Star } from 'lucide-react'
import Image from 'next/image'

export default function BookCard({ book }: { book: Book }) {
	const hasDiscount = !!book.discount

	const originalPrice = hasDiscount
		? book.price / (1 - book.discount! / 100)
		: null

	function renderStars(rating: number) {
		return (
			<div className='flex items-center gap-0.5'>
				{Array.from({ length: 5 }).map((_, i) => (
					<Star
						key={i}
						className={`h-4 w-4 ${
							i < Math.round(rating)
								? 'fill-yellow-400 text-yellow-400'
								: 'text-slate-300'
						}`}
					/>
				))}
			</div>
		)
	}

	return (
		<div
			className='group flex flex-col rounded-2xl bg-white
			border border-slate-100 shadow-sm
			hover:shadow-lg transition-all cursor-pointer'
		>
			{/* Cover */}
			<div className='relative md:h-56 h-65 overflow-hidden rounded-t-2xl bg-slate-100'>
				<Image
					src={book.coverUrl}
					alt={book.title}
					fill
					className='transition-transform duration-500 group-hover:scale-105'
				/>

				{hasDiscount && (
					<span
						className='absolute top-3 left-3 rounded-full bg-red-500 px-2 
					py-1 text-xs font-semibold text-white'
					>
						-{book.discount}%
					</span>
				)}
			</div>

			{/* Content */}
			<div className='flex flex-col gap-2 p-4 flex-1'>
				<h3
					className='line-clamp-2 min-h-[3rem] font-semibold text-slate-800 
				group-hover:text-indigo-600 transition'
				>
					{book.title}
				</h3>

				<p className='text-sm text-slate-600 line-clamp-1'>{book.author}</p>

				{renderStars(book.rating)}

				{/* Bottom row */}
				<div className='mt-auto flex items-end justify-between'>
					{/* Price */}
					<div className='flex flex-col'>
						<span className='text-lg font-bold text-slate-800'>
							${book.price.toFixed(2)}
						</span>

						{hasDiscount && (
							<span className='text-xs text-slate-400 line-through'>
								${originalPrice!.toFixed(2)}
							</span>
						)}
					</div>

					{/* Cart button */}
					<button
						onClick={e => e.preventDefault()}
						className='rounded-xl p-2
						bg-indigo-50 text-indigo-600
						hover:bg-indigo-100 active:scale-95 transition'
					>
						<ShoppingCart className='h-4 w-4' />
					</button>
				</div>
			</div>
		</div>
	)
}
