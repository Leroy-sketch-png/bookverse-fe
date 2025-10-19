'use client'

import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

interface Book {
	id: string
	title: string
	author: string
	cover?: string
	rating: number
	price: number
	category: string
}

interface BookSliderProps {
	books: Book[]
	title?: string
	subtitle?: string
}

const BookSlider = ({ books, title, subtitle }: BookSliderProps) => {
	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)

	return (
		<section className='relative w-full'>
			{/* Header */}
			<div className='flex flex-col md:mb-5 mb-3'>
				{title && (
					<h2 className='text-xl font-bold text-slate-800 tracking-tight'>
						{title}
					</h2>
				)}
				{subtitle && <p className='text-sm text-slate-600'>{subtitle}</p>}
			</div>

			<Swiper
				modules={[Navigation, Pagination, Autoplay]}
				spaceBetween={20}
				slidesPerView={1}
				breakpoints={{
					640: { slidesPerView: 2 },
					768: { slidesPerView: 3 },
					1024: { slidesPerView: 4 },
					1280: { slidesPerView: 4 },
				}}
				navigation={{
					prevEl: prevRef.current,
					nextEl: nextRef.current,
				}}
				pagination={{
					clickable: true,
					el: '.book-slider-pagination',
				}}
				autoplay={{
					delay: 4500,
					disableOnInteraction: false,
				}}
				onInit={swiper => {
					// eslint-disable-next-line @typescript-eslint/ban-ts-comment
					// @ts-expect-error
					swiper.params.navigation.prevEl = prevRef.current
					// eslint-disable-next-line @typescript-eslint/ban-ts-comment
					// @ts-expect-error
					swiper.params.navigation.nextEl = nextRef.current
					swiper.navigation.init()
					swiper.navigation.update()
				}}
				className='!pb-12'
			>
				{books.map(book => (
					<SwiperSlide key={book.id}>
						<div className='bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 p-3 flex flex-col'>
							{/* Image placeholder */}
							<div className='relative w-full h-48 bg-gray-100 rounded-lg mb-3 flex items-center justify-center'>
								<span className='text-gray-400 text-sm'>Book Cover</span>
								<button className='absolute top-2 right-2 bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-full shadow-md transition-all duration-300'>
									<ShoppingCart className='w-4 h-4' />
								</button>
							</div>

							{/* Info */}
							<div className='flex flex-col flex-grow'>
								<h3 className='text-base font-semibold text-slate-800 line-clamp-2'>
									{book.title}
								</h3>
								<p className='text-sm text-slate-500 mt-1'>{book.author}</p>

								<div className='flex items-center justify-between mt-3'>
									<span className='text-indigo-600 font-bold'>
										${book.price.toFixed(2)}
									</span>
									<span className='text-yellow-500 text-sm'>
										⭐ {book.rating.toFixed(1)}
									</span>
								</div>
							</div>
						</div>
					</SwiperSlide>
				))}

				<div className='flex justify-end gap-2 mt-4'>
					<button
						ref={prevRef}
						className='bg-white p-2 rounded-full shadow-sm border border-gray-200 hover:bg-indigo-50 hover:border-indigo-200 text-gray-600 hover:text-indigo-600 transition-all duration-300'
						aria-label='Previous'
					>
						<ChevronLeft className='w-5 h-5' />
					</button>
					<button
						ref={nextRef}
						className='bg-white p-2 rounded-full shadow-sm border border-gray-200 hover:bg-indigo-50 hover:border-indigo-200 text-gray-600 hover:text-indigo-600 transition-all duration-300'
						aria-label='Next'
					>
						<ChevronRight className='w-5 h-5' />
					</button>
				</div>
			</Swiper>

			<div className='book-slider-pagination flex justify-center gap-1 [&_.swiper-pagination-bullet]:w-2.5 [&_.swiper-pagination-bullet]:h-2.5 [&_.swiper-pagination-bullet]:bg-slate-300 [&_.swiper-pagination-bullet-active]:bg-indigo-500' />
		</section>
	)
}

export default BookSlider
