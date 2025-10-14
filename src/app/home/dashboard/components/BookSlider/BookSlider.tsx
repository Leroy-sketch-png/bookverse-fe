'use client'

import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import BookCard from './BookCard'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

interface Book {
	id: string
	title: string
	author: string
	cover: string
	rating: number
	price: number
	category: string
}

interface BookSliderProps {
	books: Book[]
	title?: string
	subtitle?: string
}

const BookSlider = ({ books }: BookSliderProps) => {
	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)

	return (
		<div className='w-full'>
			{/* Slider */}
			<Swiper
				modules={[Navigation, Pagination, Autoplay]}
				spaceBetween={20}
				slidesPerView={1}
				breakpoints={{
					640: { slidesPerView: 2 },
					768: { slidesPerView: 3 },
					1024: { slidesPerView: 4 },
					1280: { slidesPerView: 5 },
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
					delay: 5000,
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
						<BookCard book={book} />
					</SwiperSlide>
				))}
			</Swiper>

			<div className='book-slider-pagination flex justify-center gap-1 mt-3' />

			<div className='flex items-center justify-end md:mb-3 mb-2'>
				<div className='flex gap-2'>
					<button
						ref={prevRef}
						className='p-2 rounded-full bg-white border border-gray-200 hover:bg-indigo-50 hover:border-indigo-200 text-gray-600 hover:text-indigo-600 transition-all duration-300 shadow-sm'
					>
						<ChevronLeft className='w-5 h-5' />
					</button>
					<button
						ref={nextRef}
						className='p-2 rounded-full bg-white border border-gray-200 hover:bg-indigo-50 hover:border-indigo-200 text-gray-600 hover:text-indigo-600 transition-all duration-300 shadow-sm'
					>
						<ChevronRight className='w-5 h-5' />
					</button>
				</div>
			</div>
		</div>
	)
}

export default BookSlider
