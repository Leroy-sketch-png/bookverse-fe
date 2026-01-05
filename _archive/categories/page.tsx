'use client'

import { books } from '@/app/categories/data/books'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion, Variants } from 'framer-motion'

const categories = [
	{ name: 'All', icon: '📚' },
	{ name: 'Fiction', icon: '📖' },
	{ name: 'Non-fiction', icon: '🧠' },
	{ name: 'Science', icon: '🔬' },
	{ name: 'Technology', icon: '💻' },
	{ name: 'Business', icon: '📈' },
	{ name: 'Self-Help', icon: '🌱' },
]

const fadeUp: Variants = {
	hidden: {
		opacity: 0,
		y: 20,
	},
	show: {
		opacity: 1,
		y: 0,
		transition: {
			duration: 0.6,
			ease: [0.16, 1, 0.3, 1],
		},
	},
}

const ITEMS_PER_PAGE = 8

const formatPrice = (price: number) =>
	new Intl.NumberFormat('vi-VN').format(Math.round(price)) + '₫'

export default function CategoriesSection() {
	const router = useRouter()
	const [activeCategory, setActiveCategory] = useState('All')
	const [currentPage, setCurrentPage] = useState(1)

	useEffect(() => {
		setCurrentPage(1)
	}, [activeCategory])

	const filteredBooks =
		activeCategory === 'All'
			? books
			: books.filter(b => b.category === activeCategory)

	const totalPages = Math.ceil(filteredBooks.length / ITEMS_PER_PAGE)

	const paginatedBooks = filteredBooks.slice(
		(currentPage - 1) * ITEMS_PER_PAGE,
		currentPage * ITEMS_PER_PAGE,
	)

	return (
		<section className='py-16 md:py-24 bg-gradient-to-b from-white to-gray-50'>
			<div className='max-w-7xl mx-auto px-4 md:px-6'>
				{/* Header */}
				<div className='relative text-center mb-8 md:mb-12'>
					<button
						onClick={() => router.back()}
						className='absolute left-0 top-0 md:top-1
						flex items-center gap-1 text-xs md:text-sm
						text-gray-600 hover:text-indigo-600 cursor-pointer'
					>
						← Back
					</button>

					<motion.span
						variants={fadeUp}
						initial='hidden'
						animate='show'
						className='text-indigo-600 font-semibold tracking-wide text-sm md:text-base'
					>
						BookVerse
					</motion.span>

					<motion.h2
						variants={fadeUp}
						initial='hidden'
						animate='show'
						transition={{ delay: 0.1 }}
						className='text-2xl md:text-3xl lg:text-4xl
	font-bold text-gray-900 mt-2'
					>
						Explore Books by Category
					</motion.h2>

					<motion.p
						variants={fadeUp}
						initial='hidden'
						animate='show'
						transition={{ delay: 0.2 }}
						className='text-gray-600 max-w-xl mx-auto md:mt-1 mt-2 text-sm md:text-base'
					>
						Discover discounted books curated for your growth and curiosity.
					</motion.p>
				</div>

				{/* Category Tabs */}
				<div className='flex gap-2 md:gap-3 overflow-x-auto pb-2 mb-8 md:mb-12 justify-center'>
					{categories.map(cat => {
						const isActive = cat.name === activeCategory
						return (
							<button
								key={cat.name}
								onClick={() => setActiveCategory(cat.name)}
								className={`flex items-center gap-2 px-4 md:px-5 py-2
								rounded-full border text-xs md:text-sm
								whitespace-nowrap transition cursor-pointer
								${
									isActive
										? 'bg-indigo-600 text-white border-indigo-600'
										: 'bg-white text-gray-600 hover:bg-gray-100'
								}`}
							>
								<span>{cat.icon}</span>
								{cat.name}
							</button>
						)
					})}
				</div>

				{/* Books */}
				<div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6'>
					{paginatedBooks.map(book => {
						const finalPrice =
							book.discount > 0
								? book.price * (1 - book.discount / 100)
								: book.price

						return (
							<div
								key={book.id}
								className='rounded-2xl bg-white border shadow-sm
								hover:shadow-lg hover:-translate-y-1 transition'
							>
								{/* Image */}
								<div
									className='relative h-44 sm:h-56 md:h-64 lg:h-72
									rounded-t-2xl overflow-hidden
									bg-gradient-to-br from-indigo-100 to-indigo-200'
								>
									<Image
										src={book.coverImageUrl}
										alt={book.title}
										fill
										className='object-cover transition-transform duration-300
										hover:scale-105 cursor-pointer'
										sizes='(max-width: 640px) 50vw,
										       (max-width: 1024px) 33vw,
										       25vw'
										priority={currentPage === 1}
									/>

									{book.discount > 0 && (
										<span
											className='absolute top-2 left-2 md:top-3 md:left-3
											text-[10px] md:text-xs font-semibold
											bg-red-500 text-white px-2 py-1 rounded-full'
										>
											-{book.discount}%
										</span>
									)}
								</div>

								{/* Info */}
								<div className='p-3 md:p-4'>
									<h4 className='font-semibold text-gray-900 text-sm md:text-base line-clamp-1'>
										{book.title}
									</h4>

									<p className='text-xs md:text-sm text-gray-500 mb-2'>
										{book.author}
									</p>

									<div className='flex flex-wrap items-center gap-x-2 gap-y-1'>
										<span className='font-semibold text-indigo-600 text-sm md:text-base'>
											{formatPrice(finalPrice)}
										</span>

										{book.discount > 0 && (
											<span className='text-xs md:text-sm text-gray-400 line-through'>
												{formatPrice(book.price)}
											</span>
										)}
									</div>

									<div className='flex items-center justify-between mt-3 md:mt-4'>
										<span
											className='text-[10px] md:text-xs px-2 md:px-3 py-1
											rounded-full bg-indigo-50 text-indigo-600'
										>
											{book.category}
										</span>

										<button
											onClick={() => router.push('/auth/sign-in')}
											className='text-xs md:text-sm font-medium
											text-indigo-600 hover:text-indigo-700 cursor-pointer'
										>
											🛒 Add
										</button>
									</div>
								</div>
							</div>
						)
					})}
				</div>

				{/* Pagination */}
				{totalPages > 1 && (
					<div className='flex flex-wrap justify-center items-center gap-1 md:gap-2 mt-8 md:mt-12'>
						<button
							onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
							disabled={currentPage === 1}
							className='px-3 py-2 rounded border text-xs md:text-sm
							disabled:opacity-40'
						>
							Prev
						</button>

						{Array.from({ length: totalPages }).map((_, i) => {
							const page = i + 1
							const isActive = page === currentPage

							return (
								<button
									key={page}
									onClick={() => setCurrentPage(page)}
									className={`px-3 py-2 rounded text-xs md:text-sm border
									${
										isActive
											? 'bg-indigo-600 text-white border-indigo-600'
											: 'bg-white hover:bg-gray-100'
									}`}
								>
									{page}
								</button>
							)
						})}

						<button
							onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
							disabled={currentPage === totalPages}
							className='px-3 py-2 rounded border text-xs md:text-sm
							disabled:opacity-40'
						>
							Next
						</button>
					</div>
				)}
			</div>
		</section>
	)
}
