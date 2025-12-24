'use client'

import RecommendedBooks from '@/app/books/[id]/components/RecommendedBooks'
import routes from '@/configs/routes'
import { useGetBookReviews } from '@/hooks/use-reviews'
import { ArrowLeft, Heart, Star, Store } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { use, useState } from 'react'
import BookReviews from './components/BookReviews'

interface BookDetailPageProps {
	params: Promise<{ id: string }>
}

const booksData = [
	{
		id: '1',
		title: 'The Kite Runner',
		author: 'Khaled Hosseini',
		price: 39.99,
		oldPrice: 59.99,
		category: 'Fiction',
		condition: 'Like-new',
		seller: {
			name: 'Book Lover VN',
			slug: 'booklover-vn',
			rating: 4.8,
			reviews: 1234,
			booksSold: 3200,
		},
		image: '/images/books/it/clean-code.jpg',
		description:
			'Gunty was born and raised in South Bend, Indiana. She graduated from the University of Notre Dame with a Bachelor of Arts in English and from New York University.',
	},
]

const BookDetailPage = ({ params }: BookDetailPageProps) => {
	const { id } = use(params)
	const [quantity, setQuantity] = useState(1)
	const [activeTab, setActiveTab] = useState<'description' | 'reviews'>(
		'description',
	)

	const { data: reviewsData } = useGetBookReviews(id)
	const reviewStats = reviewsData?.result?.stats

	const book = booksData.find(b => b.id === id)
	if (!book) return notFound()

	return (
		<div className='min-h-screen bg-slate-50'>
			<div className='mx-auto max-w-7xl px-4 sm:px-8 py-10'>
				{/* Back */}
				<Link
					href={routes.dashboard}
					className='inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-8'
				>
					<ArrowLeft className='w-4 h-4' />
					Back to shop
				</Link>

				{/* ================= TOP ================= */}
				<div className='grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12'>
					{/* Image */}
					<div className='flex justify-center self-start'>
						<Image
							src={book.image}
							alt={book.title}
							width={380}
							height={560}
							className='rounded-3xl shadow-xl object-cover'
							priority
						/>
					</div>

					{/* Info */}
					<div className='space-y-8'>
						{/* MAIN INFO */}
						<div className='rounded-3xl bg-white p-8 shadow-sm space-y-6'>
							{/* Title */}
							<div className='flex justify-between items-start gap-4'>
								<div>
									<h1 className='text-3xl font-bold leading-tight'>
										{book.title}
									</h1>
									<p className='text-gray-500 italic mt-1'>by {book.author}</p>
								</div>

								<button className='p-2 rounded-full border hover:bg-slate-100'>
									<Heart className='text-red-500' />
								</button>
							</div>

							{/* Meta */}
							<div className='flex flex-wrap gap-2 text-sm'>
								<span className='rounded-full bg-slate-100 px-3 py-1'>
									📂 {book.category}
								</span>
								<span className='rounded-full bg-slate-100 px-3 py-1'>
									📘 {book.condition}
								</span>

								{reviewStats?.totalReviews ? (
									<span className='flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-1 font-semibold text-yellow-600'>
										<Star className='w-4 h-4 fill-yellow-400' />
										{reviewStats.averageRating.toFixed(1)}
										<span className='text-yellow-500'>
											({reviewStats.totalReviews})
										</span>
									</span>
								) : (
									<span className='rounded-full bg-slate-100 px-3 py-1 text-gray-500'>
										No reviews yet
									</span>
								)}
							</div>

							{/* Price */}
							<div className='flex items-end gap-3'>
								<p className='text-3xl font-bold text-red-500'>
									${book.price.toFixed(2)}
								</p>
								<p className='line-through text-gray-400'>${book.oldPrice}</p>
							</div>

							{/* CTA */}
							<div className='space-y-4 pt-2'>
								<div className='flex items-center gap-4'>
									<div className='flex items-center border rounded-full overflow-hidden'>
										<button
											onClick={() => setQuantity(q => Math.max(1, q - 1))}
											className='px-4 py-2 hover:bg-slate-100'
										>
											-
										</button>
										<span className='px-4 font-semibold'>{quantity}</span>
										<button
											onClick={() => setQuantity(q => q + 1)}
											className='px-4 py-2 hover:bg-slate-100'
										>
											+
										</button>
									</div>

									<button className='flex-1 rounded-full bg-slate-900 text-white py-3 font-semibold hover:bg-slate-800'>
										Add to Cart
									</button>
								</div>

								<button className='w-full rounded-full bg-sky-500 text-white py-3 font-semibold hover:bg-sky-600'>
									Buy Now
								</button>
							</div>
						</div>

						{/* ================= SELLER ================= */}
						<div className='rounded-3xl bg-white p-6 shadow-sm border'>
							<p className='text-sm text-gray-500 mb-4 flex items-center gap-2'>
								<Store className='w-4 h-4' />
								Sold by
							</p>

							<div className='flex items-center justify-between gap-6'>
								<div className='flex items-center gap-4'>
									<div className='w-14 h-14 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 font-bold text-lg'>
										{book.seller.name.charAt(0)}
									</div>

									<div>
										<Link
											href={routes.seller.publicProfile(book.seller.slug)}
											className='font-semibold hover:text-sky-600'
										>
											{book.seller.name}
										</Link>

										<p className='text-xs text-gray-500'>
											{book.seller.booksSold.toLocaleString()} books sold
										</p>
										<p className='text-xs text-yellow-500'>
											⭐ {book.seller.rating} (
											{book.seller.reviews.toLocaleString()})
										</p>
									</div>
								</div>

								<div className='flex gap-2'>
									<Link
										href={routes.seller.publicProfile(book.seller.slug)}
										className='rounded-full border px-4 py-1.5 text-sm font-semibold hover:bg-slate-50'
									>
										View shop
									</Link>
									<button className='rounded-full bg-sky-500 px-4 py-1.5 text-sm font-semibold text-white hover:bg-sky-600'>
										Follow
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* ================= TABS ================= */}
				<div className='mt-20 rounded-3xl bg-white p-8 shadow-sm'>
					<div className='flex gap-10 border-b font-semibold'>
						{['description', 'reviews'].map(tab => (
							<button
								key={tab}
								onClick={() => setActiveTab(tab as any)}
								className={`pb-3 capitalize transition ${
									activeTab === tab
										? 'border-b-2 border-sky-500 text-sky-500'
										: 'text-gray-500 hover:text-gray-700'
								}`}
							>
								{tab}
							</button>
						))}
					</div>

					<div className='mt-6'>
						{activeTab === 'description' && (
							<p className='text-gray-700 leading-relaxed max-w-3xl'>
								{book.description}
							</p>
						)}
						{activeTab === 'reviews' && <BookReviews bookId={id} />}
					</div>
				</div>

				<RecommendedBooks
					books={[
						{
							id: '11',
							title: 'Kafka on the Shore',
							image: 'https://picsum.photos/300/400?11',
							price: 21,
							rating: 4.7,
						},
						{
							id: '12',
							title: 'Norwegian Wood',
							image: 'https://picsum.photos/300/400?12',
							price: 17.5,
							rating: 4.6,
						},
					]}
				/>
			</div>
		</div>
	)
}

export default BookDetailPage
