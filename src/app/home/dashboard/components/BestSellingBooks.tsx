'use client'

import { useState, useEffect } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from 'lucide-react'

interface Book {
	id: string
	title: string
	author: string
	cover: string
	price: number
	rating: number
	reviews: number
	discount?: number
}

const BestSellingBooks = () => {
	const [currentSlide, setCurrentSlide] = useState(0)
	const [books, setBooks] = useState<Book[]>([])

	// Mock data - trong thực tế bạn sẽ fetch từ API
	useEffect(() => {
		const mockBooks: Book[] = [
			{
				id: '1',
				title: 'The Midnight Library',
				author: 'Matt Haig',
				cover: '/api/placeholder/200/300',
				price: 15.99,
				rating: 4.5,
				reviews: 2341,
				discount: 20,
			},
			{
				id: '2',
				title: 'Atomic Habits',
				author: 'James Clear',
				cover: '/api/placeholder/200/300',
				price: 18.5,
				rating: 4.8,
				reviews: 1895,
				discount: 15,
			},
			{
				id: '3',
				title: 'It Ends With Us',
				author: 'Colleen Hoover',
				cover: '/api/placeholder/200/300',
				price: 12.99,
				rating: 4.3,
				reviews: 3120,
			},
			{
				id: '4',
				title: 'The Four Winds',
				author: 'Kristin Hannah',
				cover: '/api/placeholder/200/300',
				price: 16.75,
				rating: 4.6,
				reviews: 1567,
				discount: 10,
			},
			{
				id: '5',
				title: 'Project Hail Mary',
				author: 'Andy Weir',
				cover: '/api/placeholder/200/300',
				price: 21.99,
				rating: 4.7,
				reviews: 2876,
			},
			{
				id: '6',
				title: 'The Silent Patient',
				author: 'Alex Michaelides',
				cover: '/api/placeholder/200/300',
				price: 14.25,
				rating: 4.2,
				reviews: 4321,
			},
		]
		setBooks(mockBooks)
	}, [])

	const slidesToShow = 4
	const totalSlides = Math.ceil(books.length / slidesToShow)

	const nextSlide = () => {
		setCurrentSlide(prev => (prev + 1) % totalSlides)
	}

	const prevSlide = () => {
		setCurrentSlide(prev => (prev - 1 + totalSlides) % totalSlides)
	}

	const getVisibleBooks = () => {
		const start = currentSlide * slidesToShow
		return books.slice(start, start + slidesToShow)
	}

	const renderStars = (rating: number) => {
		return (
			<div className='flex items-center gap-1'>
				{[1, 2, 3, 4, 5].map(star => (
					<StarIcon
						key={star}
						size={14}
						className={
							star <= rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'
						}
					/>
				))}
				<span className='text-xs text-gray-600 ml-1'>({rating})</span>
			</div>
		)
	}

	if (books.length === 0) {
		return (
			<div className='w-full mx-auto px-6 py-12'>
				<div className='flex justify-between items-center mb-8'>
					<h2 className='text-3xl font-bold text-slate-800'>
						Best Selling Books
					</h2>
				</div>
				<div className='flex justify-center items-center h-48'>
					<p className='text-gray-500'>Loading books...</p>
				</div>
			</div>
		)
	}

	return (
		<div className='relative md:px-6 px-3 md:py-4 py-2'>
			<div className='flex justify-between items-center md:mb-4 mb-2'>
				<div className='flex flex-col'>
					<h2 className='text-xl font-bold text-slate-800'>
						Best Selling Books
					</h2>
					<p className='text-sm text-slate-600'>
						Discover the most loved and trending books that readers can&apos;t
						put down
					</p>
				</div>

				<div className='flex items-center gap-4'>
					<button
						onClick={prevSlide}
						disabled={currentSlide === 0}
						className='p-2 rounded-full bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm'
					>
						<ChevronLeftIcon size={20} className='text-slate-600' />
					</button>
					<button
						onClick={nextSlide}
						disabled={currentSlide === totalSlides - 1}
						className='p-2 rounded-full bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm'
					>
						<ChevronRightIcon size={20} className='text-slate-600' />
					</button>
				</div>
			</div>

			{/* Slider Container */}
			<div className='relative'>
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
					{getVisibleBooks().map(book => (
						<div
							key={book.id}
							className='bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 group cursor-pointer'
						>
							{/* Book Cover */}
							<div className='relative overflow-hidden rounded-t-2xl'>
								<div className='w-full h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center'>
									<div className='text-center'>
										<div className='w-16 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg mx-auto mb-2'></div>
										<span className='text-xs text-slate-600 font-medium'>
											Book Cover
										</span>
									</div>
								</div>

								{/* Discount Badge */}
								{book.discount && (
									<div className='absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold'>
										-{book.discount}%
									</div>
								)}

								{/* Hover Overlay */}
								<div className='absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center'>
									<button className='opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white text-blue-600 px-6 py-2 rounded-full font-semibold text-sm shadow-lg'>
										Add to Cart
									</button>
								</div>
							</div>

							{/* Book Info */}
							<div className='p-4'>
								<h3 className='font-semibold text-slate-800 line-clamp-2 mb-1 group-hover:text-blue-600 transition-colors'>
									{book.title}
								</h3>
								<p className='text-sm text-slate-600 mb-2'>{book.author}</p>

								{/* Rating */}
								{renderStars(book.rating)}

								{/* Price */}
								<div className='flex items-center justify-between mt-3'>
									<div className='flex items-center gap-2'>
										<span className='text-lg font-bold text-slate-800'>
											${book.price.toFixed(2)}
										</span>
										{book.discount && (
											<span className='text-sm text-slate-400 line-through'>
												${(book.price / (1 - book.discount / 100)).toFixed(2)}
											</span>
										)}
									</div>
									<span className='text-xs text-slate-500'>
										{book.reviews.toLocaleString()} reviews
									</span>
								</div>
							</div>
						</div>
					))}
				</div>

				{/* Slide Indicators */}
				<div className='flex justify-center gap-2 mt-8'>
					{Array.from({ length: totalSlides }).map((_, index) => (
						<button
							key={index}
							onClick={() => setCurrentSlide(index)}
							className={`w-2 h-2 rounded-full transition-all duration-300 ${
								index === currentSlide
									? 'bg-blue-600 w-6'
									: 'bg-slate-300 hover:bg-slate-400'
							}`}
						/>
					))}
				</div>
			</div>
		</div>
	)
}

export default BestSellingBooks
