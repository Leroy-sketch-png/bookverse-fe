'use client'

import BookSlide from '@/components/BookSlide'
import { Listing } from '@/lib/@types'
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react'
import { useRef } from 'react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

interface BookSliderProps {
	books: Listing[]
	title?: string
	subtitle?: string
}

const BookSlider = ({ books, title, subtitle }: BookSliderProps) => {
	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)

	if (books.length === 0) {
		return (
			<section className='flex flex-col items-center justify-center py-16'>
				<BookOpen className='w-12 h-12 text-gray-400 mb-4' />
				<p className='text-gray-500 text-center text-lg'>
					No books found matching your search.
				</p>
			</section>
		)
	}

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

			{/* Navigation Buttons */}
			<div className='absolute -bottom-8 z-10 flex items-center gap-2 left-1/2 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-0'>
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

			<Swiper
				modules={[Navigation, Pagination, Autoplay]}
				spaceBetween={20}
				slidesPerView={1}
				loop={books.length >= 5} // Only enable loop when we have enough slides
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
				pagination={{
					clickable: true,
					el: '',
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
			>
				{books.map(listing => (
					<SwiperSlide key={listing.id} className='pb-6'>
						<BookSlide listing={listing} />
					</SwiperSlide>
				))}
			</Swiper>
		</section>
	)
}

export default BookSlider
