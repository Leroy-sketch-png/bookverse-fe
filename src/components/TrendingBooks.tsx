'use client'

import routes from '@/configs/routes'
import { ChevronLeft, ChevronRight, ShoppingCart, Star } from 'lucide-react'
import Link from 'next/link'
import { useRef } from 'react'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import Image from 'next/image'

const TrendingBooks = () => {
	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)

	const books = [
		{
			id: 1,
			title: 'The Art of Thinking Clearly',
			author: 'Rolf Dobelli',
			price: 14.99,
			discount: 20,
			rating: 4.5,
			reviews: 1320,
			url: '/images/books/it/clean-code.jpg',
		},
		{
			id: 2,
			title: 'Atomic Habits',
			author: 'James Clear',
			price: 18.5,
			discount: 10,
			rating: 4.8,
			reviews: 5600,
			url: '/images/books/it/clean-code.jpg',
		},
		{
			id: 3,
			title: 'Deep Work',
			author: 'Cal Newport',
			price: 16.99,
			rating: 4.3,
			reviews: 980,
			url: '/images/books/it/clean-code.jpg',
		},
		{
			id: 4,
			title: 'Thinking, Fast and Slow',
			author: 'Daniel Kahneman',
			price: 19.5,
			rating: 4.6,
			reviews: 4100,
			url: '/images/books/it/clean-code.jpg',
		},
		{
			id: 5,
			title: 'The Psychology of Money',
			author: 'Morgan Housel',
			price: 17.99,
			discount: 15,
			rating: 4.7,
			reviews: 2900,
			url: '/images/books/it/clean-code.jpg',
		},
		{
			id: 6,
			title: 'The Psychology of Money',
			author: 'Morgan Housel',
			price: 17.99,
			discount: 15,
			rating: 4.7,
			reviews: 2900,
			url: '/images/books/it/clean-code.jpg',
		},
		{
			id: 7,
			title: 'The Psychology of Money',
			author: 'Morgan Housel',
			price: 17.99,
			discount: 15,
			rating: 4.7,
			reviews: 2900,
			url: '/images/books/it/clean-code.jpg',
		},
	]

	const renderStars = (rating: number) => (
		<div className='flex items-center gap-1.5'>
			<div className='flex'>
				{[1, 2, 3, 4, 5].map(i => (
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
					/>
				))}
			</div>
			<span className='text-xs font-semibold text-slate-700'>
				{rating.toFixed(1)}
			</span>
		</div>
	)

	return (
		<section className='relative w-full mb-3'>
			<div
				className='
					absolute -bottom-9 z-10 flex items-center gap-2
					left-1/2 -translate-x-1/2
					md:left-auto md:right-0 md:translate-x-0
				'
			>
				<button
					ref={prevRef}
					className='bg-white border border-gray-200 shadow-md rounded-full p-2 hover:bg-gray-100 transition'
				>
					<ChevronLeft className='w-5 h-5 text-gray-600' />
				</button>

				<button
					ref={nextRef}
					className='bg-white border border-gray-200 shadow-md rounded-full p-2 hover:bg-gray-100 transition'
				>
					<ChevronRight className='w-5 h-5 text-gray-600' />
				</button>
			</div>

			{/* Swiper */}
			<Swiper
				modules={[Navigation, Autoplay]}
				spaceBetween={20}
				slidesPerView={1}
				pagination={{
					clickable: true,
					bulletClass: 'swiper-pagination-bullet bg-gray-300 opacity-70',
					bulletActiveClass: 'bg-blue-500 opacity-100',
					el: '',
				}}
				autoplay={{
					delay: 3000,
					disableOnInteraction: false,
				}}
				breakpoints={{
					0: { slidesPerView: 1 },
					480: { slidesPerView: 2 },
					768: { slidesPerView: 3 },
					1024: { slidesPerView: 4 },
					1280: { slidesPerView: 5 },
				}}
				navigation={{
					prevEl: prevRef.current,
					nextEl: nextRef.current,
				}}
				onBeforeInit={swiper => {
					if (typeof swiper.params.navigation !== 'boolean') {
						// eslint-disable-next-line @typescript-eslint/ban-ts-comment
						// @ts-expect-error
						swiper.params.navigation.prevEl = prevRef.current
						// eslint-disable-next-line @typescript-eslint/ban-ts-comment
						// @ts-expect-error
						swiper.params.navigation.nextEl = nextRef.current
					}
					swiper.navigation.init()
					swiper.navigation.update()
				}}
			>
				{books.map(book => (
					<SwiperSlide key={book.id} className='pb-4'>
						<Link href={routes.books.detail(book.id.toString())}>
							<div
								className='relative bg-white rounded-2xl border
							 border-slate-100 shadow-sm hover:shadow-lg transition group'
							>
								{/* Action */}
								<button
									className='absolute top-3 right-3 z-10 bg-white p-2 rounded-full shadow hover:bg-indigo-50 transition'
									onClick={e => e.preventDefault()}
								>
									<ShoppingCart className='w-4 h-4 text-indigo-600' />
								</button>

								{/* Cover */}
								<div
									className='relative h-55 overflow-hidden rounded-t-2xl 
									bg-slate-100'
								>
									<Image
										src={book.url}
										alt={book.title}
										fill
										className='group-hover:scale-105 transition-transform duration-300'
									/>

									{book.discount && (
										<div className='absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold'>
											-{book.discount}%
										</div>
									)}
								</div>

								{/* Content */}
								<div className='p-4 flex flex-col h-[150px]'>
									<h3 className='font-semibold text-slate-800 line-clamp-2 min-h-[3rem] group-hover:text-indigo-600 transition'>
										{book.title}
									</h3>

									<p className='text-sm text-slate-600 line-clamp-1'>
										{book.author}
									</p>

									<div className='mt-2'>{renderStars(book.rating)}</div>

									<div className='mt-auto flex items-center justify-between'>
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
											{book.reviews.toLocaleString('en-US')} reviews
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
