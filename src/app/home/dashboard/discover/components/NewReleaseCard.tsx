import { Book } from '@/lib/@types'
import { BadgeCheck } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface Props {
	book: Book
}

const NewReleaseCard = ({ book }: Props) => {
	const authorName = book.authors?.[0]?.name ?? 'Unknown author'
	const categoryName = book.categories?.[0]?.name

	const releaseDate = new Date(book.publicationDate).toLocaleDateString(
		'en-US',
		{
			year: 'numeric',
			month: 'short',
		},
	)

	const formatPrice = (price: number, currency: string) =>
		`${price.toLocaleString('vi-VN')} ${currency}`

	return (
		<Link href={`/books/${book.id}`} className='block h-full'>
			<div
				className='
					group h-full bg-white rounded-2xl
					border border-slate-100
					shadow-sm hover:shadow-lg
					transition
				'
			>
				{/* ================= COVER ================= */}
				<div className='relative h-56 bg-slate-100 rounded-t-2xl overflow-hidden'>
					<Image
						src={book.coverImageUrl}
						alt={book.title}
						fill
						className='object-cover group-hover:scale-105 transition-transform duration-300'
					/>

					{/* NEW badge */}
					<span className='absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-2 py-1 rounded-full'>
						NEW
					</span>

					{/* Discount badge */}
					{book.discount && (
						<span className='absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full'>
							{book.discount.type === 'PERCENT'
								? `-${book.discount.value}%`
								: `-${book.discount.value.toLocaleString('vi-VN')}₫`}
						</span>
					)}
				</div>

				{/* ================= CONTENT ================= */}
				<div className='p-4 flex flex-col h-[200px]'>
					{/* Category (giữ chỗ) */}
					<span className='text-xs text-indigo-600 font-medium mb-1 min-h-[1.25rem]'>
						{categoryName ?? ''}
					</span>

					{/* Title */}
					<h3
						className='
			font-semibold text-slate-800
			line-clamp-2 leading-snug
			min-h-[3rem]
			transition-all duration-300
			group-hover:text-transparent
			group-hover:bg-gradient-to-r
			group-hover:from-indigo-500
			group-hover:to-purple-500
			group-hover:bg-clip-text
		'
					>
						{book.title}
					</h3>

					{/* Author */}
					<p className='text-sm text-slate-500 line-clamp-1 mt-1 min-h-[1.25rem]'>
						{authorName}
					</p>

					{/* Seller */}
					<div className='flex items-center gap-1 text-xs text-slate-500 mt-1 min-h-[1rem]'>
						<span className='truncate'>{book.seller.displayName}</span>
						{book.seller.isVerified && (
							<BadgeCheck className='w-3.5 h-3.5 text-indigo-600' />
						)}
					</div>

					{/* Bottom */}
					<div className='mt-auto flex items-end justify-between'>
						<div>
							{book.discount && (
								<p className='text-xs text-slate-400 line-through'>
									{formatPrice(book.price, book.currency)}
								</p>
							)}
							<p className='text-lg font-bold text-indigo-600'>
								{formatPrice(book.finalPrice, book.currency)}
							</p>
						</div>

						<p className='text-xs text-slate-400'>{releaseDate}</p>
					</div>
				</div>
			</div>
		</Link>
	)
}

export default NewReleaseCard
