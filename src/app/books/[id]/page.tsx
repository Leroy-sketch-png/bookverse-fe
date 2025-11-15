'use client'

import { Star, ArrowLeft } from 'lucide-react'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import routes from '@/configs/routes'
import { use, useState } from 'react'
import BookReviews from './components/BookReviews'
import { useGetBookReviews } from '@/hooks/use-reviews'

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
		rating: 4.0,
		category: 'Fiction, Horror',
		condition: 'Like-new',
		seller: {
			name: 'Book Lover VN',
			slug: 'booklover-vn',
		},
		image: '/images/logo.png',
		description:
			'Gunty was born and raised in South Bend, Indiana. She graduated from the University of Notre Dame with a Bachelor of Arts in English and from New York University.',
	},
]

const BookDetailPage = ({ params }: BookDetailPageProps) => {
	const { id } = use(params)
	const [activeTab, setActiveTab] = useState<
		'description' | 'reviews' | 'seller'
	>('description')

	const { data: reviewsData } = useGetBookReviews(id)
	const reviewStats = reviewsData?.result?.stats

	const book = booksData.find(b => b.id === id)
	if (!book) return notFound()

	return (
		<div className='min-h-screen bg-white px-6 sm:px-12 py-10'>
			<Link
				href={routes.dashboard}
				className='inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors mb-6'
			>
				<ArrowLeft className='w-4 h-4' />
				<span className='text-sm font-medium'>Back to Shop</span>
			</Link>

			<div className='flex flex-col sm:flex-row gap-8'>
				<Image
					src={book.image || '/images/logo.png'}
					alt={book.title}
					width={320}
					height={480}
					sizes='(max-width: 640px) 100vw, 320px'
					className='w-full sm:w-[320px] h-[480px] object-cover rounded-2xl shadow-lg'
					priority
				/>

				<div className='flex-1 space-y-3'>
					<div className='flex items-start justify-between'>
						<h1 className='text-3xl font-bold'>{book.title}</h1>
						<button className='p-2 rounded-full text-sky-500 border border-sky-400 hover:bg-sky-50 transition'>
							💙
						</button>
					</div>

					<p className='text-gray-500 italic text-lg'>by {book.author}</p>

					<div className='grid grid-cols-2 gap-y-1 text-sm mt-4'>
						<p>
							<span className='font-semibold'>Categories:</span> {book.category}
						</p>
						<p>
							<span className='font-semibold'>Sold-by:</span>{' '}
							<Link
								href={routes.seller.publicProfile(book.seller.slug)}
								className='text-sky-500 hover:text-sky-600 font-semibold'
							>
								{book.seller.name}
							</Link>
						</p>
						<p>
							<span className='font-semibold'>Condition:</span> {book.condition}
						</p>
						{reviewStats && reviewStats.totalReviews > 0 ? (
							<p className='flex items-center gap-1'>
								<span className='font-semibold'>Rating:</span>
								<Star size={16} className='text-yellow-400 fill-yellow-400' />
								<span className='font-semibold'>
									{reviewStats.averageRating.toFixed(1)}
								</span>
								<span className='text-gray-500'>
									({reviewStats.totalReviews}{' '}
									{reviewStats.totalReviews === 1 ? 'review' : 'reviews'})
								</span>
							</p>
						) : (
							<p className='flex items-center gap-1 text-gray-500'>
								<span className='font-semibold'>Rating:</span>
								<span>No reviews yet</span>
							</p>
						)}
					</div>

					<div className='mt-3'>
						<p className='text-red-500 text-2xl font-semibold'>
							${book.price.toFixed(2)}
						</p>
						<p className='line-through text-gray-400 text-sm'>
							${book.oldPrice}
						</p>
					</div>

					{/* Nút hành động */}
					<div className='flex items-center gap-3 mt-6'>
						<div className='flex items-center border rounded-lg'>
							<button className='px-3 py-1 text-xl'>-</button>
							<span className='px-3'>1</span>
							<button className='px-3 py-1 text-xl'>+</button>
						</div>

						<button className='px-5 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition'>
							Add to Cart
						</button>
						<button className='px-5 py-2 rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition'>
							Buy Now
						</button>
					</div>

					{/* Delivery info */}
					<div className='mt-8 bg-gray-50 border rounded-lg p-5 text-sm'>
						<p className='font-semibold mb-1'>🚚 Delivery Info</p>
						<p>Ships from Ho Chi Minh City</p>
						<p>Estimated days: 2–3 days</p>
						<p>Free shipping on orders over $20</p>
					</div>
				</div>
			</div>

			{/* Tabs + Content */}
			<div className='mt-12 border-b flex gap-8 text-base font-semibold'>
				<button
					onClick={() => setActiveTab('description')}
					className={`pb-2 ${
						activeTab === 'description'
							? 'text-sky-500 border-b-2 border-sky-500'
							: 'text-gray-500'
					}`}
				>
					Description
				</button>
				<button
					onClick={() => setActiveTab('reviews')}
					className={`pb-2 ${
						activeTab === 'reviews'
							? 'text-sky-500 border-b-2 border-sky-500'
							: 'text-gray-500'
					}`}
				>
					Reviews
				</button>
				<button
					onClick={() => setActiveTab('seller')}
					className={`pb-2 ${
						activeTab === 'seller'
							? 'text-sky-500 border-b-2 border-sky-500'
							: 'text-gray-500'
					}`}
				>
					Seller
				</button>
			</div>

			{/* Tab Content */}
			<div className='mt-6'>
				{activeTab === 'description' && (
					<p className='text-gray-700 leading-relaxed text-justify'>
						{book.description}
					</p>
				)}
				{activeTab === 'reviews' && <BookReviews bookId={id} />}
				{activeTab === 'seller' && (
					<div className='space-y-4'>
						<h3 className='font-semibold text-lg'>About the Seller</h3>
						<div className='border rounded-lg p-6'>
							<div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
								<div>
									<p className='font-medium mb-2'>{book.seller.name}</p>
									<p className='text-sm text-muted-foreground'>
										Seller information and ratings will appear here.
									</p>
								</div>
								<Link
									href={routes.seller.publicProfile(book.seller.slug)}
									className='inline-flex items-center justify-center rounded-full bg-slate-900 text-white text-sm font-semibold px-5 py-2 hover:bg-slate-800 transition'
								>
									View full profile
								</Link>
							</div>
						</div>
					</div>
				)}
			</div>

			{/* AI Recommendation */}
			<div className='mt-10'>
				<h3 className='font-semibold text-lg flex items-center gap-1'>
					⭐ AI Recommendation
				</h3>

				<div className='flex gap-4 overflow-x-auto mt-4 pb-4'>
					{[1, 2, 3, 4].map(i => (
						<div
							key={i}
							className='min-w-[160px] flex-shrink-0 space-y-1 hover:scale-105 transition'
						>
							<Image
								src={`https://picsum.photos/200/300?random=${i}`}
								alt='recommend'
								width={200}
								height={300}
								className='w-full h-48 object-cover rounded-xl'
							/>
							<p className='text-sm font-medium truncate'>The Kite Runner</p>
							<p className='text-red-500 text-sm font-semibold'>
								${14.99 + i * 2}
							</p>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
export default BookDetailPage
