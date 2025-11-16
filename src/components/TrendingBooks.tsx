'use client'

import React from 'react'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import { Star, ShoppingCart } from 'lucide-react'
import routes from '@/configs/routes'

const TrendingBooks = () => {
	const books = [
		{
			id: 1,
			title: 'The Art of Thinking Clearly',
			author: 'Rolf Dobelli',
			price: 14.99,
			discount: 20,
			rating: 4.5,
			reviews: 1320,
		},
		{
			id: 2,
			title: 'Atomic Habits',
			author: 'James Clear',
			price: 18.5,
			discount: 10,
			rating: 4.8,
			reviews: 5600,
		},
		{
			id: 3,
			title: 'Deep Work',
			author: 'Cal Newport',
			price: 16.99,
			rating: 4.3,
			reviews: 980,
		},
		{
			id: 4,
			title: 'Thinking, Fast and Slow',
			author: 'Daniel Kahneman',
			price: 19.5,
			rating: 4.6,
			reviews: 4100,
		},
		{
			id: 5,
			title: 'The Psychology of Money',
			author: 'Morgan Housel',
			price: 17.99,
			discount: 15,
			rating: 4.7,
			reviews: 2900,
		},
	]

	const renderStars = (rating: number) => {
		const stars = []
		for (let i = 1; i <= 5; i++) {
			stars.push(
				<Star
					key={i}
					size={14}
					className={
						i <= Math.floor(rating)
							? 'text-yellow-400 fill-yellow-400'
							: i - rating < 1
								? 'text-yellow-400 fill-yellow-200'
								: 'text-slate-300'
					}
				/>,
			)
		}
		return (
			<div className='flex items-center gap-1.5'>
				<div className='flex'>{stars}</div>
				<span className='text-xs font-semibold text-slate-700'>
					{rating.toFixed(1)}
				</span>
			</div>
		)
	}

	return (
		<section className='w-full'>
			<div className='flex items-end justify-between md:mb-5 mb-3'>
				<div>
					<h2 className='text-xl font-bold text-slate-800'>
						Trending Books in Vietnam
					</h2>
					<p className='text-sm text-slate-600'>
						Discover the most popular books that readers across Vietnam are
						loving right now.
					</p>
				</div>

				<button
					className='text-sm font-medium text-indigo-600 
	hover:text-indigo-700 cursor-pointer transition-colors 
	hover:bg-indigo-50 px-3 py-1.5 rounded-md'
				>
					See all →
				</button>
			</div>

			<Swiper
				modules={[Navigation, Autoplay]}
				slidesPerView={4}
				spaceBetween={20}
				navigation
				breakpoints={{
					1280: { slidesPerView: 4 },
					1024: { slidesPerView: 3 },
					768: { slidesPerView: 2 },
					480: { slidesPerView: 1 },
				}}
				autoplay={{
					delay: 3000,
					disableOnInteraction: false,
				}}
				className='w-full'
			>
				{books.map(book => (
					<SwiperSlide key={book.id} className='pb-4'>
						<Link href={routes.books.detail(book.id.toString())}>
							<div className='relative bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 group cursor-pointer'>
								<button
									className='absolute top-3 right-3 z-10 bg-white p-2 rounded-full shadow-md hover:bg-blue-50 transition'
									aria-label='Add to cart'
									onClick={e => e.preventDefault()}
								>
									<ShoppingCart className='w-5 h-5 text-blue-600' />
								</button>

								<div className='relative overflow-hidden rounded-t-2xl'>
									<div className='w-full h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center'></div>

									{book.discount && (
										<div className='absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold'>
											-{book.discount}%
										</div>
									)}
								</div>

								<div className='p-4'>
									<h3 className='font-semibold text-slate-800 line-clamp-2 mb-1 group-hover:text-blue-600 transition-colors'>
										{book.title}
									</h3>
									<p className='text-sm text-slate-600 mb-2'>{book.author}</p>

									{renderStars(book.rating)}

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
						</Link>
					</SwiperSlide>
				))}
			</Swiper>
		</section>
	)
}

export default TrendingBooks
