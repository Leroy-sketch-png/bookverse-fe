'use client'

import { WishlistBook } from '@/app/home/dashboard/wishlist/components/WishlistGrid'
import { Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface WishlistCardProps {
	book: WishlistBook
	onRemove?: (id: string) => void
}

const WishlistCard = ({ book, onRemove }: WishlistCardProps) => {
	return (
		<div className='group relative rounded-2xl border bg-white shadow-sm hover:shadow-md transition'>
			{/* Remove */}
			<button
				onClick={() => onRemove?.(book.id)}
				className='absolute right-3 top-3 z-10 rounded-full bg-white p-1.5 text-slate-500 shadow hover:text-red-600 transition'
			>
				<Trash2 size={16} />
			</button>

			<Link href={`/books/${book.id}`}>
				<div className='relative h-52 overflow-hidden rounded-t-2xl bg-slate-100'>
					<Image
						src={book.image}
						alt={book.title}
						fill
						className='transition-transform group-hover:scale-105'
					/>
				</div>

				<div className='p-4'>
					<h3 className='line-clamp-2 font-semibold text-slate-800 group-hover:text-indigo-600 transition'>
						{book.title}
					</h3>
					<p className='text-sm text-slate-500'>{book.author}</p>

					{book.price && (
						<p className='mt-1 text-sm font-semibold text-slate-700'>
							${book.price.toFixed(2)}
						</p>
					)}
				</div>
			</Link>
		</div>
	)
}

export default WishlistCard
