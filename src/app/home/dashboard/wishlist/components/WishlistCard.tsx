'use client'

import { Book } from '@/lib/@types'
import { BadgeCheck, Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface WishlistCardProps {
	book: Book
	onRemove?: (id: string) => void
}

const WishlistCard = ({ book, onRemove }: WishlistCardProps) => {
	const authorName = book.authors?.[0]?.name ?? 'Unknown author'

	const formatPrice = (price: number, currency: string) =>
		`${price.toLocaleString('vi-VN')} ${currency}`

	return (
		<div className='group relative rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition'>
			{/* Remove */}
			<button
				onClick={e => {
					e.preventDefault()
					onRemove?.(book.id.toString())
				}}
				className='absolute right-3 top-3 z-10 rounded-full bg-white p-1.5 text-slate-500 shadow hover:text-red-600 transition'
			>
				<Trash2 size={16} />
			</button>

			<Link href={`/books/${book.id}`} className='block h-full'>
				{/* ================= COVER ================= */}
				<div className='relative h-52 overflow-hidden rounded-t-2xl bg-slate-100'>
					<Image
						src={book.coverImageUrl}
						alt={book.title}
						fill
						className='object-cover transition-transform group-hover:scale-105'
					/>

					{/* Discount badge */}
					{book.discount && (
						<span className='absolute top-3 left-3 rounded-full bg-red-500 px-2 py-1 text-xs font-semibold text-white'>
							{book.discount.type === 'PERCENT'
								? `-${book.discount.value}%`
								: `-${book.discount.value.toLocaleString('vi-VN')}₫`}
						</span>
					)}
				</div>

				{/* ================= CONTENT ================= */}
				<div className='p-4 flex flex-col h-[150px]'>
					{/* Title */}
					<h3 className='line-clamp-2 font-semibold text-slate-800 group-hover:text-indigo-600 transition'>
						{book.title}
					</h3>

					{/* Author */}
					<p className='text-sm text-slate-500 line-clamp-1'>{authorName}</p>

					{/* Seller */}
					<div className='mt-1 flex items-center gap-1 text-xs text-slate-500'>
						<span className='truncate'>{book.seller.displayName}</span>
						{book.seller.isVerified && (
							<BadgeCheck className='h-3.5 w-3.5 text-indigo-600' />
						)}
					</div>

					{/* Price */}
					<div className='mt-auto'>
						{book.discount && (
							<p className='text-xs text-slate-400 line-through'>
								{formatPrice(book.price, book.currency)}
							</p>
						)}
						<p className='text-sm font-semibold text-slate-700'>
							{formatPrice(book.finalPrice, book.currency)}
						</p>
					</div>
				</div>
			</Link>
		</div>
	)
}

export default WishlistCard
